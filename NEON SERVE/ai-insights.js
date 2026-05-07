/* ============================================================
   NeonServe — AI Insights (Vercel Serverless Function)

   - Keeps GEMINI_API_KEY out of frontend
   - Pulls data from Supabase and computes metrics
   - Uses Gemini to write an admin-friendly summary
   ============================================================ */

'use strict';

const SUPABASE_URL = 'https://scabvygsdaibzpoeonsm.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNjYWJ2eWdzZGFpYnpwb2VvbnNtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY1NzQ0NzcsImV4cCI6MjA5MjE1MDQ3N30.SdPSAA--6aq_mDc0s1e-PFUzezhinEoI_8hZqvJUfzE';

function json(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}

function toISODate(d) {
  return new Date(d).toISOString().slice(0, 10);
}

function safeLower(x) {
  return String(x || '').toLowerCase();
}

function inc(map, key, by = 1) {
  if (!key) return;
  map[key] = (map[key] || 0) + by;
}

async function supabaseSelect(table, select, { gteCreatedAtISO } = {}) {
  const url = new URL(`${SUPABASE_URL}/rest/v1/${encodeURIComponent(table)}`);
  url.searchParams.set('select', select);
  if (gteCreatedAtISO) url.searchParams.set('createdAt', `gte.${gteCreatedAtISO}`);

  const r = await fetch(url.toString(), {
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    },
  });
  const text = await r.text();
  if (!r.ok) throw new Error(`Supabase ${table} fetch failed: ${r.status} ${text}`);
  try { return JSON.parse(text); } catch { return []; }
}

async function supabaseSelectMaybe(table, select, opts) {
  try { return await supabaseSelect(table, select, opts); } catch { return null; }
}

async function geminiGenerate({ apiKey, prompt }) {
  const endpoint = new URL('https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent');
  endpoint.searchParams.set('key', apiKey);

  const r = await fetch(endpoint.toString(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.25, maxOutputTokens: 900 },
    }),
  });
  const data = await r.json().catch(() => null);
  if (!r.ok) {
    const msg = data?.error?.message || `Gemini request failed (${r.status})`;
    throw new Error(msg);
  }
  const text = data?.candidates?.[0]?.content?.parts?.map(p => p?.text).filter(Boolean).join('') || '';
  return text.trim();
}

module.exports = async (req, res) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return json(res, 500, {
        error: 'Missing GEMINI_API_KEY on server. Add it to your deployment environment variables (do not put it in admin.js).',
      });
    }

    const days = Math.max(1, Math.min(365, parseInt(req.query?.days || '30', 10) || 30));
    const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    const sinceISO = since.toISOString();

    // Orders: select only needed columns (plus createdAt)
    const orders = await supabaseSelect('orders',
      'id,service,type,status,createdAt,date,time,area,address,pincode,smId,smName,customerId,customerName,rejectionLog',
      { gteCreatedAtISO: sinceISO }
    );

    // Chat safety: table name may differ; try common options
    const chatViolations =
      (await supabaseSelectMaybe('chat_violations', 'id,created_at,createdAt,type,sender_role,sender_id,senderid,senderId,order_id,orderid,blocked_message,message,keyword', {})) ||
      (await supabaseSelectMaybe('chat_safety_flags', 'id,created_at,type,sender_role,sender_id,order_id,blocked_message,message,keyword', {})) ||
      [];

    // Servicemen list for names mapping (optional)
    const servicemen =
      (await supabaseSelectMaybe('servicemen', 'id,name,spec,status', {})) || [];
    const smNameById = Object.fromEntries((servicemen || []).map(s => [s.id, s.name]));

    // --- Compute metrics ---
    const ordersCount = Array.isArray(orders) ? orders.length : 0;

    // bookings per city per day: infer city from "area" (best available) else pincode prefix bucket
    const bookingsByCityDay = {}; // city -> day -> count
    const serviceByCity = {};     // city -> service -> count

    // rejections/transfers
    const rejectionEventsBySm = {}; // smId -> count
    let rejectionEventsCount = 0;

    // off-deal risk scoring signals (chat + rejection)
    const riskScoreBySm = {}; // smId -> score
    const riskReasonsBySm = {}; // smId -> { reason -> count }

    for (const o of (orders || [])) {
      const created = o.createdAt || o.created_at || null;
      const day = created ? toISODate(created) : (o.date ? String(o.date) : 'unknown');
      const city = (o.area && String(o.area).trim()) ? String(o.area).trim() : (o.pincode ? `PIN-${String(o.pincode).slice(0, 3)}xx` : 'Unknown');
      const svc = (o.service || 'Unknown').toString().trim();

      bookingsByCityDay[city] ||= {};
      inc(bookingsByCityDay[city], day, 1);

      serviceByCity[city] ||= {};
      inc(serviceByCity[city], svc, 1);

      // rejections log entries count as rejection/transfer events
      const rej = Array.isArray(o.rejectionLog) ? o.rejectionLog : [];
      if (rej.length > 0) {
        rejectionEventsCount += rej.length;
        for (const r of rej) {
          const sid = r?.smId || o.smId || 'Unknown';
          inc(rejectionEventsBySm, sid, 1);
          riskScoreBySm[sid] = (riskScoreBySm[sid] || 0) + 2;
          riskReasonsBySm[sid] ||= {};
          inc(riskReasonsBySm[sid], 'job_rejections_or_timeouts', 1);
        }
      }
    }

    // Chat violations aggregation
    let chatViolationsCount = 0;
    const chatViolationsBySm = {}; // smId -> count
    const forbiddenKeywordsBySm = {}; // smId -> keyword -> count

    for (const v of (chatViolations || [])) {
      chatViolationsCount++;
      const role = v.sender_role || v.senderRole || v.role || '';
      const senderId = v.sender_id || v.senderid || v.senderId || '';
      if (safeLower(role) !== 'serviceman') continue;
      if (!senderId) continue;

      inc(chatViolationsBySm, senderId, 1);
      riskScoreBySm[senderId] = (riskScoreBySm[senderId] || 0) + 3;
      riskReasonsBySm[senderId] ||= {};
      inc(riskReasonsBySm[senderId], 'chat_violation', 1);

      const t = safeLower(v.type || '');
      if (t.includes('forbidden') || t.includes('keyword')) {
        const kw = (v.keyword || v.blocked_message || v.message || '').toString().trim();
        if (kw) {
          forbiddenKeywordsBySm[senderId] ||= {};
          inc(forbiddenKeywordsBySm[senderId], kw.slice(0, 60), 1);
          riskScoreBySm[senderId] = (riskScoreBySm[senderId] || 0) + 2;
          inc(riskReasonsBySm[senderId], 'forbidden_keyword', 1);
        }
      }
      if (t.includes('phone') || t.includes('upi') || t.includes('contact') || t.includes('whatsapp')) {
        riskScoreBySm[senderId] = (riskScoreBySm[senderId] || 0) + 4;
        inc(riskReasonsBySm[senderId], 'possible_offdeal_contact_attempt', 1);
      }
    }

    // Top services per city
    function topN(mapObj, n = 5) {
      return Object.entries(mapObj || {})
        .sort((a, b) => (b[1] || 0) - (a[1] || 0))
        .slice(0, n)
        .map(([k, v]) => ({ name: k, count: v }));
    }

    const cities = Object.keys(bookingsByCityDay);
    const citySummary = cities.map(city => {
      const dayCounts = bookingsByCityDay[city] || {};
      const total = Object.values(dayCounts).reduce((s, x) => s + (x || 0), 0);
      const topServices = topN(serviceByCity[city], 5);
      const daySeries = Object.entries(dayCounts)
        .sort((a, b) => String(a[0]).localeCompare(String(b[0])))
        .slice(-Math.min(Object.keys(dayCounts).length, 60))
        .map(([day, count]) => ({ day, count }));
      return { city, total, daySeries, topServices };
    }).sort((a, b) => b.total - a.total);

    // Risky servicemen
    const smRisks = Object.entries(riskScoreBySm || {})
      .map(([smId, score]) => ({
        smId,
        smName: smNameById[smId] || null,
        score,
        rejectionEvents: rejectionEventsBySm[smId] || 0,
        chatViolations: chatViolationsBySm[smId] || 0,
        topForbiddenKeywords: topN(forbiddenKeywordsBySm[smId], 5),
        reasons: Object.entries(riskReasonsBySm[smId] || {}).sort((a, b) => (b[1] || 0) - (a[1] || 0)).map(([reason, count]) => ({ reason, count })),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 12);

    // Compute "top" and "not top" services overall
    const serviceOverall = {};
    for (const o of (orders || [])) inc(serviceOverall, (o.service || 'Unknown').toString().trim(), 1);
    const topServicesOverall = topN(serviceOverall, 8);
    const bottomServicesOverall = Object.entries(serviceOverall)
      .sort((a, b) => (a[1] || 0) - (b[1] || 0))
      .slice(0, 8)
      .map(([name, count]) => ({ name, count }));

    // --- Gemini prompt ---
    const prompt = [
      `You are an operations analyst for a service booking platform (NeonServe).`,
      `Write a concise admin dashboard report for the last ${days} days.`,
      ``,
      `Must include:`,
      `1) Bookings history: top cities and daily trend highlights`,
      `2) Servicemen rejections/transfers: total and top servicemen`,
      `3) Servicemen who used blacklisted/forbidden words in chat (if any)`,
      `4) Off-deal risk: identify risky servicemen and why (contact attempts, keyword violations, repeated rejections)`,
      `5) Service popularity: top services by location and which services are weak/low-demand`,
      ``,
      `Use bullet points and actionable recommendations. Avoid mentioning "Supabase" or "Gemini".`,
      ``,
      `DATA (JSON):`,
      JSON.stringify({
        rangeDays: days,
        metrics: { ordersCount, rejectionEventsCount, chatViolationsCount },
        citySummaryTop: citySummary.slice(0, 8),
        topServicesOverall,
        bottomServicesOverall,
        servicemenRiskTop: smRisks,
      }),
    ].join('\n');

    const summaryText = await geminiGenerate({ apiKey, prompt });

    return json(res, 200, {
      metrics: { ordersCount, rejectionEventsCount, chatViolationsCount },
      summaryText,
      debug: {
        rangeDays: days,
        note: 'If some sections look empty, your database may not store city/violations in expected columns.',
      },
    });
  } catch (e) {
    return json(res, 500, { error: e?.message || String(e) });
  }
};

