/* ============================================================
   NeonServe — Mark Lead as Converted
   POST /api/convert-lead
   Body: { lead_id, order_id }
   Called from ns-store.js createBooking() after order is inserted.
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

async function supabaseUpdate(table, match, updates) {
  const query = Object.entries(match).map(([k,v]) => `${k}=eq.${v}`).join('&');
  const url = `${SUPABASE_URL}/rest/v1/${table}?${query}`;
  const r = await fetch(url, {
    method: 'PATCH',
    headers: {
      'apikey': SUPABASE_SERVICE_KEY,
      'Authorization': `Bearer ${SUPABASE_SERVICE_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updates),
  });
  if (!r.ok) { const d = await r.json(); throw new Error(d.message || `Update failed: ${r.status}`); }
  return true;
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

  const { lead_id, order_id } = body;
  if (!lead_id || !order_id) return json(res, 400, { error: 'lead_id and order_id required' });

  try {
    await supabaseUpdate('marketing_leads', { id: lead_id }, {
      lead_status:  'converted',
      order_id:     order_id,
      converted_at: new Date().toISOString(),
    });
    return json(res, 200, { success: true });
  } catch (e) {
    return json(res, 500, { error: e.message });
  }
};
