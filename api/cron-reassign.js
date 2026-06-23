/* ============================================================
  NeonServe — Cron Auto Reassign API (Vercel Serverless Function)

  GET /api/cron-reassign

  Polls Supabase for any orders that have been in 'assigned'
  status for more than 10 minutes and automatically reassigns them
  (or triggers City Broadcast/Cancellation) just like a manual reject.
  ============================================================ */

'use strict';

const SUPABASE_URL = 'https://scabvygsdaibzpoeonsm.supabase.co';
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

module.exports = async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.statusCode = 200;
    res.end();
    return;
  }

  if (req.method !== 'GET' && req.method !== 'POST') {
    return json(res, 405, { error: 'Method not allowed' });
  }

  if (!SUPABASE_SERVICE_KEY) {
    return json(res, 500, { error: 'Server misconfigured' });
  }

  try {
    // 1. Fetch orders in 'assigned' state
    const url = `${SUPABASE_URL}/rest/v1/orders?status=eq.assigned&select=id,smId,assignedAt,type`;
    const r = await fetch(url, { headers: sbHeaders() });
    if (!r.ok) throw new Error('Failed to fetch orders');
    const orders = await r.json();

    const now = new Date();
    const expiredOrders = orders.filter(o => {
      if (!o.assignedAt) return true; // if missing, assume expired
      const assignedTime = new Date(o.assignedAt);
      const diffMs = now - assignedTime;
      const isPreferred = (o.type || '').toLowerCase().includes('preferred') || (o.type || '').includes('⭐');
      const limitMs = isPreferred ? (30 * 60 * 1000) : (10 * 60 * 1000);
      return diffMs >= limitMs;
    });

    if (expiredOrders.length === 0) {
      return json(res, 200, { ok: true, message: 'No expired orders found', processed: 0 });
    }

    // 2. Call the reject-job API internally for each expired order
    let processed = 0;
    const protocol = req.headers['x-forwarded-proto'] || 'http';
    const host = req.headers.host || 'localhost';
    const rejectApiUrl = `${protocol}://${host}/api/reject-job`;

    for (const order of expiredOrders) {
      const payload = {
        orderId: order.id,
        smId: order.smId,
        reason: '10-minute timeout expired',
      };

      try {
        const rejRes = await fetch(rejectApiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        if (rejRes.ok) {
          processed++;
        } else {
          console.error(`Failed to reject order ${order.id}: ${rejRes.status}`);
        }
      } catch (err) {
        console.error(`Error processing order ${order.id}:`, err);
      }
    }

    return json(res, 200, { ok: true, message: 'Processed expired orders', processed });

  } catch (e) {
    console.error('[cron-reassign]', e);
    return json(res, 500, { error: e?.message || String(e) });
  }
};
