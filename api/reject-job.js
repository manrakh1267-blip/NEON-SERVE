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
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY || '';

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

async function pushSmNotification(smId, msg) {
  try {
    const rows = await sbSelect('servicemen', `id=eq.${encodeURIComponent(smId)}&select=notifications`);
    const existing = Array.isArray(rows[0]?.notifications) ? rows[0].notifications : [];
    const notif = { message: msg, date: new Date().toISOString(), read: false };
    await sbUpdate('servicemen', `id=eq.${encodeURIComponent(smId)}`, {
      notifications: [...existing, notif],
    });
  } catch (e) {
    console.warn('pushSmNotification failed:', e.message);
  }
}

const CITY_PINCODE_MAP = {
  '400058':'Mumbai','400051':'Mumbai','400001':'Mumbai','400070':'Mumbai',
  '400002':'Mumbai','400069':'Mumbai','400053':'Mumbai','400052':'Mumbai',
  '400050':'Mumbai','400060':'Mumbai','400063':'Mumbai','400068':'Mumbai',
  '110001':'New Delhi','110011':'New Delhi','110020':'New Delhi',
  '560001':'Bengaluru','560008':'Bengaluru','560037':'Bengaluru',
  '600001':'Chennai','700001':'Kolkata',
  '388315':'Anand','388001':'Anand','388120':'Anand','388430':'Anand',
  '395001':'Surat','395002':'Surat','395003':'Surat','395004':'Surat',
  '395005':'Surat','395006':'Surat','395007':'Surat','395008':'Surat',
  '395009':'Surat','395010':'Surat',
  '394101':'Surat','394105':'Surat','394107':'Surat','394110':'Surat','394210':'Surat',
};

function resolveCityFromPincode(pincode) {
  return CITY_PINCODE_MAP[String(pincode || '').trim()] || null;
}

// Unified triggerCityBroadcast 
async function triggerCityBroadcast(orderId, order, cityName, excludePincode) {
  const cityRaw = (cityName || order.city || resolveCityFromPincode(order.pincode) || '').trim();
  const city = cityRaw.toLowerCase();
  const exPin = String(excludePincode || order.pincode || '').trim();

  const [activeSMs, allOrds] = await Promise.all([
    sbSelect('servicemen', 'status=eq.active&select=*'),
    sbSelect('orders', 'select=id,smId,type,status').catch(() => [])
  ]);

  const svcName = (order.service || '').split(' ')[0].trim().toLowerCase();
  const existingCb = order.city_broadcast || {};
  const rejectedSmIds = Array.isArray(existingCb.rejectedSmIds) ? [...existingCb.rejectedSmIds] : [];

  const cityPool = (activeSMs || []).filter(s => {
    if (s.is_online === false || s.status !== 'active') return false;
    // if (exPin) {
    //   const smPins = Array.isArray(s.pincs) ? s.pincs.map(String) : [];
    //   if (smPins.includes(exPin)) return false;
    // }
    if (rejectedSmIds.includes(s.id)) return false;

    const slotMatches = !order.time || order.time === '—' || (Array.isArray(s.slots) && s.slots.includes(order.time));
    if (!slotMatches) return false;

    const smOrds = (allOrds || []).filter(o => o.smId === s.id);
    const stdActive = smOrds.filter(o =>
      (o.type || '').includes('Standard') && ['pending', 'assigned', 'accepted_by_sm'].includes(o.status)
    ).length;
    if (stdActive > 2) return false;

    const specMatch = s.spec && (
      svcName.includes(s.spec.toLowerCase()) || s.spec.toLowerCase().includes(svcName)
    );
    if (!specMatch) return false;

    const pwc = Array.isArray(s.pincs_with_city) ? s.pincs_with_city : [];
    const smCities = [];
    pwc.forEach(entry => {
      const c = (typeof entry === 'object' ? entry.city : String(entry || ''));
      const mainCity = (c.split(',')[0] || '').trim().toLowerCase();
      if (mainCity) smCities.push(mainCity);
    });
    const smPinsFallback = Array.isArray(s.pincs) ? s.pincs : String(s.pincs || '').split(',').map(p => p.trim()).filter(Boolean);
    smPinsFallback.forEach(p => {
      const mc = resolveCityFromPincode(p);
      if (mc) smCities.push(mc.toLowerCase());
    });

    if (!smCities.length) return true; // fallback
    return smCities.some(c => c.includes(city) || city.includes(c));
  });

  if (!cityPool.length) {
    await sbUpdate('orders', `id=eq.${encodeURIComponent(orderId)}`, {
      status: 'cancelled',
      smId: null, smName: 'Cancelled',
      cancellation_reason: 'All service professionals are busy, therefore your request is being auto-cancelled. Sorry for the inconvenience.',
    });
    return { success: false, reason: 'no_city_sm_auto_cancelled' };
  }

  const notifiedSMs = cityPool.map(s => s.id);
  await sbUpdate('orders', `id=eq.${encodeURIComponent(orderId)}`, {
    status: 'city_broadcast',
    city_broadcast: {
      city: cityRaw,
      notifiedSMs,
      excludedPincode: exPin || null,
      rejectedSmIds,
      estimates: [],
      broadcastAt: new Date().toISOString(),
    },
    smId: null, smName: null,
  });

  for (const sm of cityPool) {
    await pushSmNotification(sm.id,
      `📢 City Broadcast: Customer needs ${order.service}. First to claim gets it! (Job: ${orderId})`
    );
  }
  return { success: true, notifiedCount: notifiedSMs.length };
}

// Unified standard reassignment + 5 tier rule
async function findNextStandardCandidateOrBroadcast(order, currentSmId, currentSmName, failReason, extraUpdates = {}) {
  const rejectionLog = Array.isArray(order.rejectionLog) ? [...order.rejectionLog] : [];
  rejectionLog.push({
    smId: currentSmId,
    smName: currentSmName,
    reason: failReason,
    date: new Date().toISOString()
  });

  const maxAttempts = 3;

  if (rejectionLog.length >= maxAttempts) {
    await sbUpdate('orders', `id=eq.${encodeURIComponent(order.id)}`, { ...extraUpdates, rejectionLog, status: 'pending', smId: null, smName: 'Pending' });
    await triggerCityBroadcast(order.id, order, null, order.pincode);
    return { updated: true, broadcast: true };
  }

  const pastRejectors = rejectionLog.map(r => r.smId);
  const [activeSMs, allOrds] = await Promise.all([
    sbSelect('servicemen', 'status=eq.active&select=*'),
    sbSelect('orders', 'select=id,smId,type,status').catch(() => [])
  ]);

  const svcName = (order.service || '').replace(/^[^\w]+/, '').trim().toLowerCase();

  const pool = [];
  const smStats = {};

  for (const sm of (activeSMs || [])) {
    if (sm.is_online === false || sm.status !== 'active') continue;
    if (pastRejectors.includes(sm.id)) continue;
    
    const smSpec = (sm.spec || '').trim().toLowerCase();
    if (!smSpec || (smSpec !== svcName && !smSpec.includes(svcName.split(' ')[0]) && !svcName.includes(smSpec))) continue;

    const smPins = Array.isArray(sm.pincs) ? sm.pincs : String(sm.pincs || '').split(',').map(p => p.trim());
    if (smPins.length > 0 && !smPins.includes(String(order.pincode))) continue;
    
    const smSlots = Array.isArray(sm.slots) ? sm.slots : [];
    if (smSlots.length > 0 && order.time !== '—' && !smSlots.includes(order.time)) continue;
    if (order.service === 'Relocation' && order.vehicleType && sm.vehicle !== order.vehicleType) continue;

    const smOrds = (allOrds || []).filter(o => String(o.smId) === String(sm.id));
    const stdActive = smOrds.filter(o => (o.type || '').includes('Standard') && ['pending', 'assigned', 'accepted_by_sm'].includes(o.status)).length;
    
    if (stdActive > 2) continue;

    const stdCompletedCount = smOrds.filter(o => o.status === 'completed' && (o.type || '').includes('Standard')).length;
    const totalCompletedCount = smOrds.filter(o => o.status === 'completed').length;

    smStats[sm.id] = { stdActive, stdCompletedCount, totalCompletedCount };
    pool.push(sm);
  }

  if (pool.length === 0) {
    await sbUpdate('orders', `id=eq.${encodeURIComponent(order.id)}`, { ...extraUpdates, rejectionLog, status: 'pending', smId: null, smName: 'Pending' });
    await triggerCityBroadcast(order.id, order, null, order.pincode);
    return { updated: true, broadcast: true };
  }

  // 5-Tier Rule Sort
  const shuffled = pool.sort(() => Math.random() - 0.5);
  const sorted = shuffled.sort((a, b) => {
    const statsA = smStats[a.id];
    const statsB = smStats[b.id];
    if (statsA.stdActive !== statsB.stdActive) return statsA.stdActive - statsB.stdActive;
    const rA = a.rating || 0;
    const rB = b.rating || 0;
    if (rA !== rB) return rB - rA;
    if (statsA.stdCompletedCount !== statsB.stdCompletedCount) return statsA.stdCompletedCount - statsB.stdCompletedCount;
    if (statsA.totalCompletedCount !== statsB.totalCompletedCount) return statsA.totalCompletedCount - statsB.totalCompletedCount;
    return 0;
  });

  const nextSM = sorted[0];

  await sbUpdate('orders', `id=eq.${encodeURIComponent(order.id)}`, {
    ...extraUpdates,
    rejectionLog,
    smId: nextSM.id,
    smName: nextSM.name,
    status: 'assigned',
    assignedAt: new Date().toISOString(),
    estimate: null,
    bargainAmount: null,
    counterBargain: null,
  });

  await pushSmNotification(nextSM.id, `🔔 New Standard job assigned to you! Order ${order.id}. You have 10 minutes to accept.`);
  return { updated: true, broadcast: false };
}

async function declineBargainAndReassign(orderId, smId, reason) {
  const rows = await sbSelect('orders', `id=eq.${encodeURIComponent(orderId)}&select=*`);
  const order = rows[0];
  if (!order) return { error: 'order_not_found' };

  const isPreferred = (order.type || '').toLowerCase().includes('preferred') || (order.type || '').includes('⭐');

  if (isPreferred) {
    await pushSmNotification(smId, `📋 You have declined or timed out the Preferred booking (${orderId}). The system is initiating a City Broadcast.`);
    
    // Instead of converting to Standard and cascading, immediately trigger City Broadcast
    order.type = '✅ Standard';
    const extraUpdates = {
      type: '✅ Standard',
      preferred_transfer_note: 'Your preferred service professional declined the booking or timed out. We are broadcasting it to all available professionals in your city.',
      preferred_no_sm_pending: false,
      rejectionLog: Array.isArray(order.rejectionLog) ? [...order.rejectionLog, { smId, smName: order.smName, reason: reason || 'Preferred SM declined/timeout', date: new Date().toISOString() }] : [{ smId, smName: order.smName, reason: reason || 'Preferred SM declined/timeout', date: new Date().toISOString() }]
    };
    await sbUpdate('orders', `id=eq.${encodeURIComponent(order.id)}`, { ...extraUpdates, status: 'pending', smId: null, smName: 'Pending' });
    
    // Call triggerCityBroadcast directly. The target pool keeps the panel limits as requested.
    return await triggerCityBroadcast(order.id, order, null, order.pincode);
  }

  if (order.status === 'city_broadcast') {
    const cb = order.city_broadcast || {};
    const rejectedSmIds = Array.isArray(cb.rejectedSmIds) ? [...cb.rejectedSmIds] : [];
    const notifiedSMs   = Array.isArray(cb.notifiedSMs)   ? [...cb.notifiedSMs]   : [];
    if (!rejectedSmIds.includes(smId)) rejectedSmIds.push(smId);
    const estimates = (Array.isArray(cb.estimates) ? cb.estimates : []).filter(e => e.smId !== smId);
    const updatedCb = { ...cb, rejectedSmIds, estimates };

    const allRejected = notifiedSMs.length > 0 && notifiedSMs.every(id => rejectedSmIds.includes(id));

    if (allRejected) {
      await sbUpdate('orders', `id=eq.${encodeURIComponent(orderId)}`, {
        status: 'cancelled',
        smId: null, smName: 'Cancelled',
        city_broadcast: updatedCb,
        cancellation_reason: 'All service professionals are busy, therefore your request is being auto-cancelled. Sorry for the inconvenience.',
      });
      return { cancelled: true, reason: 'all_rejected' };
    }
    await sbUpdate('orders', `id=eq.${encodeURIComponent(orderId)}`, { city_broadcast: updatedCb });
    return { updated: true, remainingSMs: notifiedSMs.length - rejectedSmIds.length };
  }

  if (order.city_broadcast && order.city_broadcast.notifiedSMs && order.status !== 'city_broadcast') {
    const cb = order.city_broadcast;
    const rejectedSmIds = Array.isArray(cb.rejectedSmIds) ? [...cb.rejectedSmIds] : [];
    if (!rejectedSmIds.includes(smId)) rejectedSmIds.push(smId);
    await sbUpdate('orders', `id=eq.${encodeURIComponent(orderId)}`, {
      city_broadcast: { ...cb, rejectedSmIds }
    });
    await triggerCityBroadcast(orderId, order, null, cb.excludedPincode);
    return { re_broadcasted: true };
  }

  // STANDARD: 3-strike rule + 5-Tier sort + City Broadcast
  if ((order.type || '').includes('Standard') || (order.type || '').includes('Instant')) {
    return await findNextStandardCandidateOrBroadcast(order, smId, order.smName, reason);
  }

  return { error: 'unsupported_order_type' };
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
