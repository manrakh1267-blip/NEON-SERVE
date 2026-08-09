/* ============================================================
   NeonServe — Marketing Stats API
   GET /api/marketing-stats?period=7d|30d|90d|custom&from=YYYY-MM-DD&to=YYYY-MM-DD

   Uses service role key server-side — never exposed to frontend.
   Returns all marketing analytics data for the admin dashboard.
   ============================================================ */
'use strict';

const SUPABASE_URL         = process.env.SUPABASE_URL         || 'https://scabvygsdaibzpoeonsm.supabase.co';
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY || '';

function json(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.end(JSON.stringify(body));
}

async function dbQuery(table, query) {
  const url = `${SUPABASE_URL}/rest/v1/${table}${query ? '?' + query : ''}`;
  const r = await fetch(url, {
    headers: {
      'apikey':        SUPABASE_SERVICE_KEY,
      'Authorization': `Bearer ${SUPABASE_SERVICE_KEY}`,
      'Content-Type':  'application/json',
    },
  });
  if (!r.ok) {
    const err = await r.json().catch(() => ({}));
    throw new Error(err.message || `Query failed on ${table}: ${r.status}`);
  }
  return r.json();
}

function getPeriodDates(period, from, to) {
  const now   = new Date();
  const today = now.toISOString().slice(0, 10);

  if (period === 'custom' && from && to) {
    return { from, to };
  }
  const days = period === '7d' ? 7 : period === '90d' ? 90 : 30;
  const start = new Date(now);
  start.setDate(start.getDate() - (days - 1));
  return { from: start.toISOString().slice(0, 10), to: today };
}

module.exports = async (req, res) => {
  if (req.method === 'OPTIONS') { res.statusCode = 204; res.end(); return; }
  if (req.method !== 'GET')     return json(res, 405, { error: 'Method not allowed' });
  if (!SUPABASE_SERVICE_KEY)    return json(res, 500, { error: 'Server misconfigured' });

  const params = new URL(req.url, 'http://localhost').searchParams;
  const period = params.get('period') || '30d';
  const from   = params.get('from') || '';
  const to     = params.get('to')   || '';

  // ── FIX 1: Validate period parameter ───────────────────
  const VALID_PERIODS = new Set(['7d', '30d', '90d', 'custom']);
  if (!VALID_PERIODS.has(period)) {
    return json(res, 400, { error: 'Invalid period. Use: 7d, 30d, 90d, or custom with from/to' });
  }
  if (period === 'custom' && (!from || !to)) {
    return json(res, 400, { error: 'custom period requires from and to query params (YYYY-MM-DD)' });
  }

  // ── FIX 2: Validate date format to prevent injection ───
  const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
  if (period === 'custom' && (!DATE_RE.test(from) || !DATE_RE.test(to))) {
    return json(res, 400, { error: 'from and to must be in YYYY-MM-DD format' });
  }

  const { from: dateFrom, to: dateTo } = getPeriodDates(period, from, to);

  try {
    // ── Fetch all data in parallel ──────────────────────────
    const [platformSummary, campaignPerf, dailyTrends, recentLeads, campaigns] = await Promise.all([

      // Platform summary view (pre-calculated)
      dbQuery('vw_marketing_platform_summary', 'select=*&order=total_leads.desc'),

      // Campaign performance view
      dbQuery('vw_marketing_campaign_perf', 'select=*&order=total_leads.desc'),

      // Daily trends filtered by period
      dbQuery('vw_marketing_daily_trends',
        `select=*&date=gte.${dateFrom}&date=lte.${dateTo}&order=date.asc`),

      // Recent 20 leads
      dbQuery('marketing_leads',
        `select=id,platform,service,lead_status,utm_source,utm_medium,utm_campaign,created_at,converted_at&order=created_at.desc&limit=20`),

      // Active campaigns
      dbQuery('marketing_campaigns',
        `select=*&status=eq.active&order=created_at.desc`),
    ]);

    // ── Aggregate KPIs ──────────────────────────────────────
    const totalLeads       = platformSummary.reduce((s, r) => s + (Number(r.total_leads)  || 0), 0);
    const totalConversions = platformSummary.reduce((s, r) => s + (Number(r.conversions)  || 0), 0);
    const totalSpend       = platformSummary.reduce((s, r) => s + (Number(r.total_spend)  || 0), 0);
    const conversionRate   = totalLeads > 0 ? ((totalConversions / totalLeads) * 100).toFixed(2) : '0.00';
    const cpl              = totalLeads > 0 ? (totalSpend / totalLeads).toFixed(2) : '0.00';
    const costPerConv      = totalConversions > 0 ? (totalSpend / totalConversions).toFixed(2) : '0.00';

    // ── Service breakdown from leads ────────────────────────
    const serviceLeads = await dbQuery('marketing_leads',
      `select=service,lead_status&service=not.is.null&created_at=gte.${dateFrom}&created_at=lte.${dateTo}`);

    const serviceMap = {};
    for (const l of serviceLeads) {
      if (!l.service) continue;
      if (!serviceMap[l.service]) serviceMap[l.service] = { service: l.service, leads: 0, conversions: 0 };
      serviceMap[l.service].leads++;
      if (l.lead_status === 'converted') serviceMap[l.service].conversions++;
    }
    const servicePerf = Object.values(serviceMap)
      .map(s => ({
        ...s,
        conversion_rate_pct: s.leads > 0 ? ((s.conversions / s.leads) * 100).toFixed(2) : '0.00',
      }))
      .sort((a, b) => b.leads - a.leads);

    return json(res, 200, {
      period:         { from: dateFrom, to: dateTo },
      kpis: {
        total_leads:        totalLeads,
        total_conversions:  totalConversions,
        conversion_rate:    conversionRate,
        total_spend:        totalSpend,
        cpl,
        cost_per_conversion: costPerConv,
      },
      platform_summary: platformSummary,
      campaign_perf:    campaignPerf,
      daily_trends:     dailyTrends,
      service_perf:     servicePerf,
      recent_leads:     recentLeads,
      active_campaigns: campaigns,
    });

  } catch (e) {
    // FIX 3: Log internally but never leak DB details to browser
    console.error('[marketing-stats] Error:', e.message);
    return json(res, 500, { error: 'Failed to load marketing stats. Please try again.' });
  }
};
