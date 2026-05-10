/* ============================================================
   NeonServe — AI Insights (Vercel Serverless Function)

   - Pulls data from Supabase and computes metrics
   - Generates an admin-friendly summary using deterministic rules (NO API REQUIRED)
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

function generateLocalInsights(data) {
  const { rangeDays, metrics, citySummaryTop, topServicesOverall, bottomServicesOverall, servicemenRiskTop } = data;
  let report = `# 📊 Admin Analytics Report (Last ${rangeDays} Days)\n\n`;

  // 1. Bookings & Cities
  report += `## 1. Bookings Overview\n`;
  report += `- **Total Orders:** ${metrics.ordersCount} bookings.\n`;
  if (citySummaryTop.length > 0) {
    report += `- **Top Regions:**\n`;
    citySummaryTop.slice(0, 3).forEach(c => {
      report += `  - **${c.city}**: ${c.total} bookings. Top service: ${c.topServices[0]?.name || 'N/A'}\n`;
    });
  } else {
    report += `- No booking data available for this timeframe.\n`;
  }
  report += `\n`;

  // 2. Serviceman Risks
  report += `## 2. Risk & Performance Monitoring\n`;
  report += `- **Total Job Rejections/Transfers:** ${metrics.rejectionEventsCount}\n`;
  report += `- **Total Chat Safety Violations:** ${metrics.chatViolationsCount}\n\n`;
  
  if (servicemenRiskTop.length > 0) {
    report += `**High-Risk Servicemen (Action Required):**\n`;
    servicemenRiskTop.slice(0, 3).forEach(sm => {
      report += `- **${sm.smName || sm.smId}** (Risk Score: ${sm.score})\n`;
      report += `  - Rejections: ${sm.rejectionEvents} | Violations: ${sm.chatViolations}\n`;
      if (sm.reasons.length > 0) {
        report += `  - *Flags:* ${sm.reasons.map(r => r.reason.replace(/_/g, ' ')).join(', ')}\n`;
      }
    });
  } else {
    report += `- ✅ **No high-risk servicemen detected.** Chat safety and rejection rates are nominal.\n`;
  }
  report += `\n`;

  // 3. Service Popularity
  report += `## 3. Service Popularity\n`;
  if (topServicesOverall.length > 0) {
    report += `**🔥 High Demand (Focus Marketing Here):**\n`;
    topServicesOverall.slice(0, 4).forEach(s => {
      report += `- ${s.name}: ${s.count} bookings\n`;
    });
    report += `\n**📉 Low Demand (Consider Promotions or Removing):**\n`;
    bottomServicesOverall.slice(0, 4).forEach(s => {
      report += `- ${s.name}: ${s.count} bookings\n`;
    });
  } else {
    report += `- Insufficient data to determine service popularity.\n`;
  }

  report += `\n---\n*This report was generated instantly by the NeonServe Smart Engine.*`;
  return report;
}

module.exports = async (req, res) => {
  try {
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

    // Generate deterministic report without API
    const summaryText = generateLocalInsights({
      rangeDays: days,
      metrics: { ordersCount, rejectionEventsCount, chatViolationsCount },
      citySummaryTop: citySummary.slice(0, 8),
      topServicesOverall,
      bottomServicesOverall,
      servicemenRiskTop: smRisks,
    });

    return json(res, 200, {
      metrics: { ordersCount, rejectionEventsCount, chatViolationsCount },
      summaryText,
      debug: {
        rangeDays: days,
        note: 'Generated using deterministic rules. No external API used.',
      },
    });
  } catch (e) {
    return json(res, 500, { error: e?.message || String(e) });
  }
};
