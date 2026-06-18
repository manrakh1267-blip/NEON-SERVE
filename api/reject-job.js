 /* ============================================================
   NeonServe — Reject Job API (Vercel Serverless Function)

   POST /api/reject-job
   Body: { orderId, smId, reason }

   Uses the Supabase service role key (server-side only) to
   bypass RLS and perform the full reject + reassign logic.
   ============================================================ */

'use strict';

const SUPABASE_URL = 'https://scabvygsdaibzpoeonsm.supabase.co';

// Service role key — set this in Vercel environment variables as SUPABASE_SERVICE_KEY
// NEVER expose this in client-side code.
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY || '';

// ── HTTP helpers ──────────────────────────────────────────────────────────────

function json(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.end(JSON.stringify(body));
}

function sbHeaders() {
  return {
    'apikey': SUPABASE_SERVICE_KEY,
    'Authorization': `Bearer ${SUPABASE_SERVICE_KEY}`,
    'Content-Type': 'application/json',
    'Prefer': 'return=representation',
  };
}

async function sbSelect(table, query) {
  const url = `${SUPABASE_URL}/rest/v1/${encodeURIComponent(table)}?${query}`;
  const r = await fetch(url, { headers: sbHeaders() });
  const text = await r.text();
  if (!r.ok) throw new Error(`Supabase SELECT ${table} failed: ${r.status} ${text}`);
  return JSON.parse(text);
}

async function sbUpdate(table, matchQuery, updates) {
  const url = `${SUPABASE_URL}/rest/v1/${encodeURIComponent(table)}?${matchQuery}`;
  const r = await fetch(url, {
    method: 'PATCH',
    headers: sbHeaders(),
    body: JSON.stringify(updates),
  });
  const text = await r.text();
  if (!r.ok) throw new Error(`Supabase UPDATE ${table} failed: ${r.status} ${text}`);
  return JSON.parse(text || '[]');
}

// Push a notification to a serviceman's notifications column
async function pushSmNotification(smId, msg) {
  try {
    const rows = await sbSelect('servicemen', `id=eq.${encodeURIComponent(smId)}&select=notifications`);
    const existing = Array.isArray(rows[0]?.notifications) ? rows[0].notifications : [];
    const notif = { message: msg, date: new Date().toISOString(), read: false };
    await sbUpdate('servicemen', `id=eq.${encodeURIComponent(smId)}`, {
      notifications: [...existing, notif],
    });
  } catch (e) {
    // Non-fatal — don't block the reject flow
    console.warn('pushSmNotification failed:', e.message);
  }
}

// Simple pincode → city map (mirrors the one in ns-store.js)
const CITY_PINCODE_MAP = {};  // extend if needed — city is also on the order object

function resolveCityFromPincode(pincode) {
  return CITY_PINCODE_MAP[String(pincode || '').trim()] || null;
}

// ── Core reject + reassign logic ──────────────────────────────────────────────

async function declineBargainAndReassign(orderId, smId, reason) {
  const rows = await sbSelect('orders', `id=eq.${encodeURIComponent(orderId)}&select=*`);
  const order = rows[0];
  if (!order) return { error: 'order_not_found' };

  const logEntry = {
    smId,
    smName: order.smName,
    reason,
    date: new Date().toISOString(),
    lastBargain: order.bargainAmount,
  };

  const isPreferred =
    (order.type || '').toLowerCase().includes('preferred') ||
    (order.type || '').includes('⭐');

  if (isPreferred) {
    // Notify the rejecting SM
    await pushSmNotification(smId,
      `📋 You have declined the Preferred booking (${orderId}). The system will attempt to reassign it.`
    );

    // Fetch all active SMs + all orders for load balancing
    const [activeSMs, allOrds] = await Promise.all([
      sbSelect('servicemen', 'status=eq.active&select=*'),
      sbSelect('orders', 'select=id,smId,type,status').catch(() => []),
    ]);

    const pin     = order.pincode || '';
    const city    = ((order.city || resolveCityFromPincode(order.pincode) || '').split(',')[0]).trim().toLowerCase();
    const svcName = (order.service || '').toLowerCase();

    const pool = (activeSMs || []).filter(sm => {
      if (sm.is_online === false) return false;
      if (sm.status !== 'active') return false;
      if (String(sm.id) === String(smId)) return false;
      if (!sm.spec) return false;
      const smSpec = sm.spec.trim().toLowerCase();
      if (smSpec !== svcName && !svcName.includes(smSpec) && !smSpec.includes(svcName.split(' ')[0])) return false;

      const smPins = Array.isArray(sm.pincs) ? sm.pincs.map(String) : [];
      const pinMatch = smPins.includes(String(pin));

      let cityMatch = false;
      if (!pinMatch && city) {
        const pwc = Array.isArray(sm.pincs_with_city) ? sm.pincs_with_city : [];
        cityMatch = pwc.some(e => {
          const c = typeof e === 'object' ? (e.city || '') : String(e || '');
          const sc = c.split(',')[0].trim().toLowerCase();
          return sc && (sc.includes(city) || city.includes(sc));
        });
      }
      if (!pinMatch && !cityMatch) return false;

      const slotMatch = !order.time || order.time === '—' ||
        (Array.isArray(sm.slots) && sm.slots.includes(order.time));
      return slotMatch;
    });

    const rejectionLog = Array.isArray(order.rejectionLog) ? [...order.rejectionLog] : [];
    rejectionLog.push(logEntry);

    if (pool.length === 0) {
      // No SM in city — convert to Standard and keep pending (do NOT cancel)
      await sbUpdate('orders', `id=eq.${encodeURIComponent(orderId)}`, {
        rejectionLog,
        smId: null,
        smName: 'Pending',
        status: 'pending',
        type: '✅ Standard',
        assignedAt: null,
        estimate: null,
        bargainAmount: null,
        counterBargain: null,
        preferred_transfer_note:
          'Your preferred service professional cancelled this booking. We have converted it to a Standard booking, but no service professional is currently available in your area. We will notify you as soon as one becomes available. Thank you for your patience.',
        preferred_no_sm_pending: true,
      });
      await pushSmNotification(smId,
        `ℹ️ Booking ${orderId} — no available professionals found in the city. Booking kept as pending Standard.`
      );
      return { no_sm_pending: true };
    }

    // 5-tier ranking
    const smStats = {};
    pool.forEach(sm => {
      const smOrds = (allOrds || []).filter(o => String(o.smId) === String(sm.id));
      smStats[sm.id] = {
        stdActive: smOrds.filter(o => (o.type || '').includes('Standard') && ['pending', 'assigned', 'accepted_by_sm'].includes(o.status)).length,
        completed: smOrds.filter(o => o.status === 'completed').length,
        ipActive:  smOrds.filter(o => ((o.type || '').includes('Instant') || (o.type || '').includes('Priority')) && ['pending', 'assigned', 'accepted_by_sm'].includes(o.status)).length,
      };
    });

    const eligible = pool.filter(sm => (smStats[sm.id]?.stdActive || 0) < 2);
    let newSm = null;

    if (eligible.length > 0) {
      const sorted = [...eligible].sort((a, b) => {
        const ca = smStats[a.id]?.completed || 0, cb = smStats[b.id]?.completed || 0;
        if (ca !== cb) return ca - cb;
        const ia = smStats[a.id]?.ipActive || 0, ib = smStats[b.id]?.ipActive || 0;
        if (ia !== ib) return ia - ib;
        return (b.rating || 0) - (a.rating || 0);
      });
      newSm = sorted[0];
    } else {
      pool.sort((a, b) => (smStats[a.id]?.stdActive || 0) - (smStats[b.id]?.stdActive || 0));
      newSm = pool[0];
    }

    if (newSm) {
      await sbUpdate('orders', `id=eq.${encodeURIComponent(orderId)}`, {
        rejectionLog,
        smId: newSm.id,
        smName: newSm.name,
        status: 'assigned',
        type: '✅ Standard',
        assignedAt: new Date().toISOString(),
        estimate: null,
        bargainAmount: null,
        counterBargain: null,
        preferred_transfer_note:
          'Your preferred serviceman rejected this booking. It has been automatically transferred to another available professional as a Standard booking.',
      });
      await pushSmNotification(newSm.id,
        `🔔 New Standard job transferred to you (${orderId}). Originally a Preferred booking — please accept promptly.`
      );
      return { transferred: true, newSmId: newSm.id, newSmName: newSm.name };
    }

    // All SMs overloaded → keep as pending Standard (do NOT cancel)
    await sbUpdate('orders', `id=eq.${encodeURIComponent(orderId)}`, {
      rejectionLog,
      smId: null,
      smName: 'Pending',
      status: 'pending',
      type: '✅ Standard',
      assignedAt: null,
      estimate: null,
      bargainAmount: null,
      counterBargain: null,
      preferred_transfer_note:
        'Your preferred service professional cancelled this booking. We have converted it to a Standard booking, but no service professional is currently available in your area. We will notify you as soon as one becomes available. Thank you for your patience.',
      preferred_no_sm_pending: true,
    });
    return { no_sm_pending: true };
  }

  // ── STANDARD / INSTANT: random reassignment ──────────────────────────────
  const activeSMs = await sbSelect('servicemen', 'status=eq.active&select=*');

  const candidates = (activeSMs || []).filter(s =>
    s.is_online !== false &&
    s.spec === order.service &&
    (Array.isArray(s.pincs) ? s.pincs.map(String).includes(String(order.pincode)) : s.pincs?.includes?.(order.pincode) || false || !s.pincs?.length) &&
    (Array.isArray(s.slots) ? (s.slots.includes(order.time) || order.time === '—' || !s.slots.length) : true) &&
    (order.service === 'Relocation' && order.vehicleType ? s.vehicle === order.vehicleType : true) &&
    String(s.id) !== String(smId)
  );

  let newSmId = '';
  let newSmName = 'Pending';
  let newStatus = 'pending';

  if (candidates.length > 0) {
    const nextSM = candidates[Math.floor(Math.random() * candidates.length)];
    newSmId = nextSM.id;
    newSmName = nextSM.name;
    newStatus = 'assigned';
  }

  const rejectionLog = Array.isArray(order.rejectionLog) ? [...order.rejectionLog] : [];
  rejectionLog.push(logEntry);

  await sbUpdate('orders', `id=eq.${encodeURIComponent(orderId)}`, {
    rejectionLog,
    smId: newSmId,
    smName: newSmName,
    status: newStatus,
    assignedAt: newSmId ? new Date().toISOString() : null,
    estimate: null,
    bargainAmount: null,
    counterBargain: null,
  });

  return { reassigned: true, newSmId, newSmName, newStatus };
}

// ── Vercel handler ────────────────────────────────────────────────────────────

module.exports = async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.statusCode = 200;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    return json(res, 405, { error: 'Method not allowed' });
  }

  if (!SUPABASE_SERVICE_KEY) {
    return json(res, 500, { error: 'Server misconfigured: SUPABASE_SERVICE_KEY not set.' });
  }

  try {
    let body = {};
    if (typeof req.body === 'object' && req.body !== null) {
      body = req.body;
    } else {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      body = JSON.parse(Buffer.concat(chunks).toString());
    }

    const { orderId, smId, reason } = body;

    if (!orderId || !smId || !reason || !reason.trim()) {
      return json(res, 400, { error: 'orderId, smId, and reason are required.' });
    }

    const result = await declineBargainAndReassign(orderId, smId, reason.trim());

    if (result?.error === 'order_not_found') {
      return json(res, 404, { error: 'Order not found.' });
    }

    return json(res, 200, { ok: true, ...result });

  } catch (e) {
    console.error('[reject-job]', e);
    return json(res, 500, { error: e?.message || String(e) });
  }
};
