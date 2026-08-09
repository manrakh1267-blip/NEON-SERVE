/* ============================================================
   NeonServe — Marketing Lead Tracking API
   POST /api/track-lead
   Body: { platform, campaign_id?, service?, customer_id?,
           utm_source?, utm_medium?, utm_campaign?,
           utm_content?, utm_term? }
   Called from frontend when a user lands via a tracked source.
   Safe — no secret exposed, inserts only, RLS protected.
   ============================================================ */
'use strict';

const SUPABASE_URL         = process.env.SUPABASE_URL || 'https://scabvygsdaibzpoeonsm.supabase.co';
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY || '';

function json(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.end(JSON.stringify(body));
}

async function supabaseInsert(table, row) {
  const url = `${SUPABASE_URL}/rest/v1/${table}`;
  const r = await fetch(url, {
    method: 'POST',
    headers: {
      'apikey': SUPABASE_SERVICE_KEY,
      'Authorization': `Bearer ${SUPABASE_SERVICE_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation',
    },
    body: JSON.stringify(row),
  });
  const data = await r.json();
  if (!r.ok) throw new Error(data.message || `Insert failed: ${r.status}`);
  return Array.isArray(data) ? data[0] : data;
}

module.exports = async (req, res) => {
  if (req.method === 'OPTIONS') { res.statusCode = 204; res.end(); return; }
  if (req.method !== 'POST') return json(res, 405, { error: 'Method not allowed' });
  if (!SUPABASE_SERVICE_KEY) return json(res, 500, { error: 'Server misconfigured' });

  let body = {};
  try {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    body = JSON.parse(Buffer.concat(chunks).toString());
  } catch { return json(res, 400, { error: 'Invalid JSON' }); }

  const VALID_PLATFORMS = ['Instagram','Facebook','YouTube','Google','X','WhatsApp','Direct','Referral','Other'];
  const platform = body.platform || 'Direct';

  try {
    const lead = await supabaseInsert('marketing_leads', {
      platform:     VALID_PLATFORMS.includes(platform) ? platform : 'Other',
      campaign_id:  body.campaign_id  || null,
      service:      body.service      || null,
      customer_id:  body.customer_id  || null,
      utm_source:   body.utm_source   || null,
      utm_medium:   body.utm_medium   || null,
      utm_campaign: body.utm_campaign || null,
      utm_content:  body.utm_content  || null,
      utm_term:     body.utm_term     || null,
      lead_status:  'new',
    });
    return json(res, 200, { success: true, lead_id: lead.id });
  } catch (e) {
    return json(res, 500, { error: e.message });
  }
};
