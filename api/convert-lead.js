/* ============================================================
   NeonServe — Mark Lead as Converted
   POST /api/convert-lead

   FIX 2: Atomic idempotent conversion using conditional UPDATE
   (only updates rows where lead_status != 'converted').
   Simultaneous requests cannot double-convert.

   FIX 3: Rate limiting, server-side validation, service key
   never exposed to frontend.

   Validations:
   1. lead_id must exist and not already be 'converted'
   2. order_id must exist in orders table
   3. customer_id on lead must match order's customerId (if set)
   4. Atomic update — DB-level condition prevents race condition
   ============================================================ */
'use strict';

const SUPABASE_URL         = process.env.SUPABASE_URL         || 'https://scabvygsdaibzpoeonsm.supabase.co';
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY || '';

// ── Rate limiting — per IP ───────────────────────────────────
const RATE_STORE  = new Map();
const RATE_LIMIT  = 20;
const RATE_WINDOW = 60 * 60 * 1000; // 1 hour

function isRateLimited(ip) {
  const now = Date.now();
  const entry = RATE_STORE.get(ip) || { count: 0, resetAt: now + RATE_WINDOW };
  if (now > entry.resetAt) { RATE_STORE.set(ip, { count: 1, resetAt: now + RATE_WINDOW }); return false; }
  if (entry.count >= RATE_LIMIT) return true;
  entry.count++;
  RATE_STORE.set(ip, entry);
  return false;
}

function json(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.end(JSON.stringify(body));
}

async function dbGet(table, col, val) {
  const url = `${SUPABASE_URL}/rest/v1/${table}?${col}=eq.${encodeURIComponent(val)}&limit=1`;
  const r = await fetch(url, {
    headers: {
      'apikey': SUPABASE_SERVICE_KEY,
      'Authorization': `Bearer ${SUPABASE_SERVICE_KEY}`,
    },
  });
  if (!r.ok) throw new Error(`DB read failed: ${r.status}`);
  const rows = await r.json();
  return Array.isArray(rows) ? rows[0] || null : null;
}

async function dbAtomicConvert(lead_id, order_id) {
  // FIX 2: Atomic conditional UPDATE
  // Only updates if lead_status is NOT already 'converted'
  // Supabase REST supports row filters on PATCH — this is atomic at DB level
  const url = `${SUPABASE_URL}/rest/v1/marketing_leads`
            + `?id=eq.${encodeURIComponent(lead_id)}`
            + `&lead_status=neq.converted`;   // ← condition: only if not yet converted

  const r = await fetch(url, {
    method: 'PATCH',
    headers: {
      'apikey':        SUPABASE_SERVICE_KEY,
      'Authorization': `Bearer ${SUPABASE_SERVICE_KEY}`,
      'Content-Type':  'application/json',
      'Prefer':        'return=minimal,count=exact', // get row count back
    },
    body: JSON.stringify({
      lead_status:  'converted',
      order_id:     order_id,
      converted_at: new Date().toISOString(),
    }),
  });

  if (!r.ok) {
    const d = await r.json().catch(() => ({}));
    throw new Error(d.message || `Update failed: ${r.status}`);
  }

  // Content-Range header tells us how many rows were updated
  // e.g. "0-0/1" = 1 row updated, "*/0" = 0 rows (already converted)
  const contentRange = r.headers.get('content-range') || '';
  const rowsUpdated = contentRange.endsWith('/0') ? 0 : 1;
  return rowsUpdated;
}

module.exports = async (req, res) => {
  if (req.method === 'OPTIONS') { res.statusCode = 204; res.end(); return; }
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' });

  if (!SUPABASE_SERVICE_KEY) {
    return json(res, 500, { error: 'Server misconfigured' });
  }

  // ── Rate limiting ───────────────────────────────────────
  const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim()
          || req.socket?.remoteAddress || 'unknown';
  if (isRateLimited(ip)) {
    return json(res, 429, { error: 'Too many requests' });
  }

  // ── Parse body ──────────────────────────────────────────
  let body = {};
  try {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    body = JSON.parse(Buffer.concat(chunks).toString());
  } catch { return json(res, 400, { error: 'Invalid JSON body' }); }

  const { lead_id, order_id } = body;

  // ── Input validation ────────────────────────────────────
  if (!lead_id || !order_id) {
    return json(res, 400, { error: 'lead_id and order_id are required' });
  }
  if (!/^[0-9a-f-]{36}$/i.test(lead_id)) {
    return json(res, 400, { error: 'Invalid lead_id format' });
  }
  if (typeof order_id !== 'string' || order_id.length < 3 || order_id.length > 50) {
    return json(res, 400, { error: 'Invalid order_id format' });
  }

  try {
    // ── 1. Validate lead exists ──────────────────────────
    const lead = await dbGet('marketing_leads', 'id', lead_id);
    if (!lead) return json(res, 404, { error: 'Lead not found' });

    // ── 2. Idempotency check ─────────────────────────────
    if (lead.lead_status === 'converted') {
      return json(res, 200, {
        success: true,
        skipped: true,
        message: 'Lead already converted',
        order_id: lead.order_id,
      });
    }

    // ── 3. Validate order exists ─────────────────────────
    const order = await dbGet('orders', 'id', order_id);
    if (!order) return json(res, 404, { error: `Order ${order_id} not found` });

    // ── 4. Validate customer relationship ────────────────
    if (lead.customer_id && order.customerId) {
      if (String(lead.customer_id) !== String(order.customerId)) {
        return json(res, 403, { error: 'Lead customer does not match order customer' });
      }
    }

    // ── 5. Atomic conditional UPDATE ─────────────────────
    // DB-level filter: only updates if still not 'converted'
    // Handles simultaneous requests — second request updates 0 rows
    const rowsUpdated = await dbAtomicConvert(lead_id, order_id);

    if (rowsUpdated === 0) {
      // Race condition — another request converted it first
      return json(res, 200, {
        success: true,
        skipped: true,
        message: 'Lead already converted (concurrent request)',
      });
    }

    return json(res, 200, { success: true, lead_id, order_id });

  } catch (e) {
    console.error('[convert-lead] Error:', e.message);
    return json(res, 500, { error: 'Conversion failed. Please retry.' });
  }
};
