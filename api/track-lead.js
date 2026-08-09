/* ============================================================
   NeonServe — Marketing Lead Tracking API
   POST /api/track-lead

   FIX 1: Duplicate lead protection via idempotency_key
   FIX 2: In-memory rate limiter kept as basic fallback only
          (documented clearly — replace with Redis for production scale)
   FIX 3: No schema assumptions — uses INSERT with conflict handling

   Body: {
     action_type: 'booking_started' | 'service_selected' | 'enquiry_submitted',
     platform,
     campaign_id?,
     service?,
     customer_id?,
     idempotency_key?,   ← client-generated unique key per user session+action
     utm_source?, utm_medium?, utm_campaign?, utm_content?, utm_term?
   }
   ============================================================ */
'use strict';

const SUPABASE_URL         = process.env.SUPABASE_URL         || 'https://scabvygsdaibzpoeonsm.supabase.co';
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY || '';

// ── Rate limiting ────────────────────────────────────────────
// NOTE: This in-memory Map resets on every Vercel cold start.
// It is a BASIC FALLBACK only — not distributed/persistent.
// For production scale (high traffic), replace with:
//   - Upstash Redis (free tier): https://upstash.com
//   - Vercel KV (built-in): https://vercel.com/storage/kv
// Current limit: 10 lead-create requests per IP per hour.
const RATE_STORE = new Map();
const RATE_LIMIT  = 10;
const RATE_WINDOW = 60 * 60 * 1000;

function isRateLimited(ip) {
  const now   = Date.now();
  const entry = RATE_STORE.get(ip) || { count: 0, resetAt: now + RATE_WINDOW };
  if (now > entry.resetAt) {
    RATE_STORE.set(ip, { count: 1, resetAt: now + RATE_WINDOW });
    return false;
  }
  if (entry.count >= RATE_LIMIT) return true;
  entry.count++;
  RATE_STORE.set(ip, entry);
  return false;
}

const VALID_ACTIONS = new Set([
  'booking_started',
  'service_selected',
  'enquiry_submitted',
]);

const PLATFORM_MAP = {
  instagram:'Instagram', ig:'Instagram',
  facebook:'Facebook',   fb:'Facebook',
  youtube:'YouTube',     yt:'YouTube',
  google:'Google',
  x:'X',                 twitter:'X',
  whatsapp:'WhatsApp',   wa:'WhatsApp',
  referral:'Referral',
  direct:'Direct',
};

function json(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.end(JSON.stringify(body));
}

async function supabaseReq(method, table, query, body) {
  const url = `${SUPABASE_URL}/rest/v1/${table}${query ? '?' + query : ''}`;
  const opts = {
    method,
    headers: {
      'apikey':        SUPABASE_SERVICE_KEY,
      'Authorization': `Bearer ${SUPABASE_SERVICE_KEY}`,
      'Content-Type':  'application/json',
      'Prefer':        'return=representation',
    },
  };
  if (body) opts.body = JSON.stringify(body);
  const r = await fetch(url, opts);
  const data = await r.json().catch(() => null);
  return { ok: r.ok, status: r.status, data, headers: r.headers };
}

module.exports = async (req, res) => {
  if (req.method === 'OPTIONS') { res.statusCode = 204; res.end(); return; }
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' });
  if (!SUPABASE_SERVICE_KEY) return json(res, 500, { error: 'Server misconfigured' });

  // ── Rate limiting ───────────────────────────────────────
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim()
          || req.socket?.remoteAddress || 'unknown';
  if (isRateLimited(ip)) {
    return json(res, 429, { error: 'Too many requests. Please try again later.' });
  }

  // ── Parse body ──────────────────────────────────────────
  let body = {};
  try {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    body = JSON.parse(Buffer.concat(chunks).toString());
  } catch { return json(res, 400, { error: 'Invalid JSON body' }); }

  // ── Validate action_type ────────────────────────────────
  if (!body.action_type || !VALID_ACTIONS.has(body.action_type)) {
    return json(res, 400, {
      error: `action_type required. Must be one of: ${[...VALID_ACTIONS].join(', ')}`,
    });
  }

  // ── Validate campaign_id format ─────────────────────────
  const campaign_id = body.campaign_id || null;
  if (campaign_id && !/^[0-9a-f-]{36}$/i.test(campaign_id)) {
    return json(res, 400, { error: 'Invalid campaign_id format' });
  }

  // ── FIX 1: Idempotency key deduplication ───────────────
  // Client sends a unique key per session+action (e.g. sessionId + action_type)
  // If the same key was already recorded, return the existing lead_id — no duplicate
  const idempotency_key = typeof body.idempotency_key === 'string'
    ? body.idempotency_key.slice(0, 128).trim() || null
    : null;

  if (idempotency_key) {
    const existing = await supabaseReq(
      'GET', 'marketing_leads',
      `idempotency_key=eq.${encodeURIComponent(idempotency_key)}&limit=1`
    );
    if (existing.ok && Array.isArray(existing.data) && existing.data.length > 0) {
      return json(res, 200, {
        success: true,
        lead_id: existing.data[0].id,
        duplicate: true,
        message: 'Lead already recorded for this session+action',
      });
    }
  }

  const sanitize = (v) =>
    typeof v === 'string' ? v.slice(0, 255).trim() || null : null;

  const rawPlatform = (body.platform || body.utm_source || 'Direct').toLowerCase().trim();
  const platform    = PLATFORM_MAP[rawPlatform] || 'Other';

  const payload = {
    platform,
    campaign_id,
    service:          sanitize(body.service),
    customer_id:      sanitize(body.customer_id),
    utm_source:       sanitize(body.utm_source),
    utm_medium:       sanitize(body.utm_medium),
    utm_campaign:     sanitize(body.utm_campaign),
    utm_content:      sanitize(body.utm_content),
    utm_term:         sanitize(body.utm_term),
    lead_status:      'new',
    idempotency_key:  idempotency_key,
  };

  try {
    const result = await supabaseReq('POST', 'marketing_leads', null, payload);
    if (!result.ok) {
      // FIX 1: Handle unique constraint violation on idempotency_key (race condition)
      if (result.status === 409 || (result.data?.code === '23505')) {
        // Duplicate — fetch existing
        if (idempotency_key) {
          const retry = await supabaseReq(
            'GET', 'marketing_leads',
            `idempotency_key=eq.${encodeURIComponent(idempotency_key)}&limit=1`
          );
          if (retry.ok && retry.data?.[0]) {
            return json(res, 200, { success: true, lead_id: retry.data[0].id, duplicate: true });
          }
        }
        return json(res, 409, { error: 'Duplicate lead' });
      }
      throw new Error(result.data?.message || `Insert failed: ${result.status}`);
    }
    const lead = Array.isArray(result.data) ? result.data[0] : result.data;
    return json(res, 200, { success: true, lead_id: lead.id });
  } catch (e) {
    console.error('[track-lead] Error:', e.message);
    return json(res, 500, { error: 'Failed to record lead' });
  }
};
