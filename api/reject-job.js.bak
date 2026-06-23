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
      `📋 You have declined the Preferred booking (${orderId}). The system will attempt to reassign it as a Standard booking.`
    );

    // Fetch all active SMs + all orders for load balancing
    const [activeSMs, allOrds] = await Promise.all([
      sbSelect('servicemen', 'status=eq.active&select=*'),
      sbSelect('orders', 'select=id,smId,type,status').catch(() => []),
    ]);

    const pin     = String(order.pincode || '').trim();
    const city    = ((order.city || resolveCityFromPincode(order.pincode) || '').split(',')[0]).trim().toLowerCase();
    const svcName = (order.service || '').toLowerCase();

    // Helper: spec match
    function specMatches(sm) {
      if (!sm.spec) return false;
      const smSpec = sm.spec.trim().toLowerCase();
      return smSpec === svcName || svcName.includes(smSpec) || smSpec.includes(svcName.split(' ')[0]);
    }

    // Helper: slot match
    function slotMatches(sm) {
      return !order.time || order.time === '—' ||
        (Array.isArray(sm.slots) && sm.slots.includes(order.time));
    }

    // Helper: city match via pincs_with_city
    function cityMatches(sm) {
      const pwc = Array.isArray(sm.pincs_with_city) ? sm.pincs_with_city : [];
      return pwc.some(e => {
        const c = typeof e === 'object' ? (e.city || '') : String(e || '');
        const sc = c.split(',')[0].trim().toLowerCase();
        return sc && (sc.includes(city) || city.includes(sc));
      });
    }

    const rejectionLog = Array.isArray(order.rejectionLog) ? [...order.rejectionLog] : [];
    rejectionLog.push(logEntry);

    // ── STEP 1: Pincode-level smart assignment (exclude rejecting SM) ──────
    const pincodePool = (activeSMs || []).filter(sm => {
      if (sm.is_online === false) return false;
      if (sm.status !== 'active') return false;
      if (String(sm.id) === String(smId)) return false;  // exclude rejector
      if (!specMatches(sm)) return false;
      const smPins = Array.isArray(sm.pincs) ? sm.pincs.map(String) : [];
      if (!smPins.includes(pin)) return false;
      return slotMatches(sm);
    });

    if (pincodePool.length > 0) {
      // 5-tier smart ranking on pincode pool
      const smStats = {};
      pincodePool.forEach(sm => {
        const smOrds = (allOrds || []).filter(o => String(o.smId) === String(sm.id));
        smStats[sm.id] = {
          stdActive: smOrds.filter(o => (o.type || '').includes('Standard') && ['pending', 'assigned', 'accepted_by_sm'].includes(o.status)).length,
          completed: smOrds.filter(o => o.status === 'completed').length,
          ipActive:  smOrds.filter(o => ((o.type || '').includes('Instant') || (o.type || '').includes('Priority')) && ['pending', 'assigned', 'accepted_by_sm'].includes(o.status)).length,
        };
      });
      const eligible = pincodePool.filter(sm => (smStats[sm.id]?.stdActive || 0) < 2);
      const ranked = (eligible.length > 0 ? eligible : pincodePool).sort((a, b) => {
        const ca = smStats[a.id]?.completed || 0, cb = smStats[b.id]?.completed || 0;
        if (ca !== cb) return ca - cb;
        const ia = smStats[a.id]?.ipActive || 0, ib = smStats[b.id]?.ipActive || 0;
        if (ia !== ib) return ia - ib;
        return (b.rating || 0) - (a.rating || 0);
      });
      const newSm = ranked[0];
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
          'Your preferred service professional rejected this booking. It has been automatically converted to a Standard booking and assigned to another available professional.',
        preferred_no_sm_pending: false,
      });
      await pushSmNotification(newSm.id,
        `🔔 New Standard job assigned to you (${orderId}). Originally a Preferred booking — please accept promptly.`
      );
      return { transferred: true, newSmId: newSm.id, newSmName: newSm.name };
    }

    // ── STEP 2: City Broadcast — no pincode match, broadcast to whole city ──
    const cityPool = (activeSMs || []).filter(sm => {
      if (sm.is_online === false) return false;
      if (sm.status !== 'active') return false;
      if (String(sm.id) === String(smId)) return false;  // exclude rejector
      if (!specMatches(sm)) return false;
      if (!city) return false;
      return cityMatches(sm);
      // NOTE: slot match intentionally relaxed for city broadcast — SM decides
    });

    if (cityPool.length > 0) {
      // Broadcast: set status to city_broadcast, store list of city SM ids
      const citySmIds = cityPool.map(sm => sm.id);
      await sbUpdate('orders', `id=eq.${encodeURIComponent(orderId)}`, {
        rejectionLog,
        smId: null,
        smName: 'City Broadcast',
        status: 'city_broadcast',
        type: '✅ Standard',
        assignedAt: null,
        estimate: null,
        bargainAmount: null,
        counterBargain: null,
        preferred_transfer_note:
          'Your preferred service professional rejected this booking. We have converted it to a Standard booking and broadcast it to all available professionals in your city. The first one to accept will be assigned to you.',
        preferred_no_sm_pending: false,
        city_broadcast: { smIds: citySmIds, broadcastAt: new Date().toISOString() },
      });
      // Notify all city SMs
      await Promise.all(cityPool.map(sm =>
        pushSmNotification(sm.id,
          `📢 City Broadcast: Standard job available in your city (${orderId} — ${order.service}). First to accept gets it!`
        )
      ));
      return { city_broadcast: true, citySmCount: cityPool.length };
    }

    // ── STEP 3: No SM anywhere in city → auto-cancel ─────────────────────
    await sbUpdate('orders', `id=eq.${encodeURIComponent(orderId)}`, {
      rejectionLog,
      smId: null,
      smName: 'Cancelled',
      status: 'cancelled',
      type: '✅ Standard',
      assignedAt: null,
      estimate: null,
      bargainAmount: null,
      counterBargain: null,
      preferred_transfer_note: null,
      preferred_no_sm_pending: false,
      cancellation_reason:
        'Your preferred service professional rejected this booking. We converted it to a Standard booking, but unfortunately there are no service professionals available in your city for this category at this time. Your booking has been auto-cancelled. We are sorry for the inconvenience and thank you for your patience.',
    });
    await pushSmNotification(smId,
      `ℹ️ Booking ${orderId} — no professionals found in the city. Booking auto-cancelled.`
    );
    return { cancelled: true };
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
