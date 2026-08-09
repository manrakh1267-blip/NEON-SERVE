-- ============================================================
-- NeonServe — Marketing Analytics Migration
-- Run this in Supabase SQL Editor
-- Safe to run multiple times (uses IF NOT EXISTS / OR REPLACE)
-- Does NOT touch existing orders, customers, servicemen tables
-- ============================================================

-- ─────────────────────────────────────────────────────────────
-- STEP 1: marketing_campaigns
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.marketing_campaigns (
  id            UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  platform      TEXT        NOT NULL,
  campaign_name TEXT        NOT NULL,
  service       TEXT        NULL,        -- matches orders.service text value
  status        TEXT        NOT NULL DEFAULT 'active',
  start_date    DATE        NULL,
  end_date      DATE        NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),

  CONSTRAINT marketing_campaigns_status_check
    CHECK (status IN ('active','paused','completed','archived'))
);

CREATE INDEX IF NOT EXISTS idx_mc_platform   ON public.marketing_campaigns(platform);
CREATE INDEX IF NOT EXISTS idx_mc_status     ON public.marketing_campaigns(status);
CREATE INDEX IF NOT EXISTS idx_mc_service    ON public.marketing_campaigns(service);

-- ─────────────────────────────────────────────────────────────
-- STEP 2: marketing_spend  (daily spend per campaign)
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.marketing_spend (
  id            UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id   UUID        NOT NULL REFERENCES public.marketing_campaigns(id) ON DELETE CASCADE,
  spend_date    DATE        NOT NULL,
  amount        NUMERIC     NOT NULL DEFAULT 0,
  currency      TEXT        NOT NULL DEFAULT 'INR',
  notes         TEXT        NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),

  CONSTRAINT marketing_spend_amount_positive CHECK (amount >= 0)
);

CREATE INDEX IF NOT EXISTS idx_ms_campaign_id ON public.marketing_spend(campaign_id);
CREATE INDEX IF NOT EXISTS idx_ms_spend_date  ON public.marketing_spend(spend_date);

-- ─────────────────────────────────────────────────────────────
-- STEP 3: marketing_leads
-- NOTE: orders.customerId is TEXT (NB- prefix), customers.id is TEXT
--       So we use TEXT for customer_id / order_id to match existing schema
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.marketing_leads (
  id            UUID        PRIMARY KEY DEFAULT gen_random_uuid(),

  -- Traffic source
  platform      TEXT        NOT NULL,
  campaign_id   UUID        NULL REFERENCES public.marketing_campaigns(id) ON DELETE SET NULL,

  -- UTM parameters
  utm_source    TEXT        NULL,
  utm_medium    TEXT        NULL,
  utm_campaign  TEXT        NULL,
  utm_content   TEXT        NULL,
  utm_term      TEXT        NULL,

  -- Link to existing tables (TEXT to match existing schema)
  customer_id   TEXT        NULL,   -- matches customers.id
  order_id      TEXT        NULL,   -- matches orders.id (NB-XXXX format)

  -- Service interest
  service       TEXT        NULL,   -- matches orders.service text

  -- Lead lifecycle
  lead_status   TEXT        NOT NULL DEFAULT 'new',
  converted_at  TIMESTAMPTZ NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now(),

  CONSTRAINT marketing_leads_status_check
    CHECK (lead_status IN ('new','contacted','qualified','converted','lost'))
);

CREATE INDEX IF NOT EXISTS idx_ml_platform    ON public.marketing_leads(platform);
CREATE INDEX IF NOT EXISTS idx_ml_campaign_id ON public.marketing_leads(campaign_id);
CREATE INDEX IF NOT EXISTS idx_ml_service     ON public.marketing_leads(service);
CREATE INDEX IF NOT EXISTS idx_ml_lead_status ON public.marketing_leads(lead_status);
CREATE INDEX IF NOT EXISTS idx_ml_created_at  ON public.marketing_leads(created_at);
CREATE INDEX IF NOT EXISTS idx_ml_converted_at ON public.marketing_leads(converted_at);
CREATE INDEX IF NOT EXISTS idx_ml_customer_id ON public.marketing_leads(customer_id);
CREATE INDEX IF NOT EXISTS idx_ml_order_id    ON public.marketing_leads(order_id);

-- ─────────────────────────────────────────────────────────────
-- STEP 4: updated_at auto-trigger for marketing_leads
-- ─────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_ml_updated_at ON public.marketing_leads;
CREATE TRIGGER trg_ml_updated_at
  BEFORE UPDATE ON public.marketing_leads
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ─────────────────────────────────────────────────────────────
-- STEP 5: Analytics VIEW — platform summary
-- CPL and conversion rate are CALCULATED, not stored
-- ─────────────────────────────────────────────────────────────
CREATE OR REPLACE VIEW public.vw_marketing_platform_summary AS
SELECT
  mc.platform,
  COUNT(DISTINCT ml.id)                                          AS total_leads,
  COUNT(DISTINCT ml.id) FILTER (WHERE ml.lead_status = 'converted') AS conversions,
  ROUND(
    COUNT(DISTINCT ml.id) FILTER (WHERE ml.lead_status = 'converted')::NUMERIC
    / NULLIF(COUNT(DISTINCT ml.id), 0) * 100, 2
  )                                                              AS conversion_rate_pct,
  COALESCE(SUM(ms.amount), 0)                                    AS total_spend,
  ROUND(
    COALESCE(SUM(ms.amount), 0)
    / NULLIF(COUNT(DISTINCT ml.id), 0), 2
  )                                                              AS cost_per_lead,
  ROUND(
    COALESCE(SUM(ms.amount), 0)
    / NULLIF(COUNT(DISTINCT ml.id) FILTER (WHERE ml.lead_status = 'converted'), 0), 2
  )                                                              AS cost_per_conversion
FROM public.marketing_campaigns mc
LEFT JOIN public.marketing_leads  ml ON ml.campaign_id = mc.id
LEFT JOIN public.marketing_spend  ms ON ms.campaign_id = mc.id
GROUP BY mc.platform;

-- ─────────────────────────────────────────────────────────────
-- STEP 6: Analytics VIEW — campaign performance
-- ─────────────────────────────────────────────────────────────
CREATE OR REPLACE VIEW public.vw_marketing_campaign_perf AS
SELECT
  mc.id                                                          AS campaign_id,
  mc.campaign_name,
  mc.platform,
  mc.service,
  mc.status,
  mc.start_date,
  mc.end_date,
  COUNT(DISTINCT ml.id)                                          AS total_leads,
  COUNT(DISTINCT ml.id) FILTER (WHERE ml.lead_status = 'converted') AS conversions,
  ROUND(
    COUNT(DISTINCT ml.id) FILTER (WHERE ml.lead_status = 'converted')::NUMERIC
    / NULLIF(COUNT(DISTINCT ml.id), 0) * 100, 2
  )                                                              AS conversion_rate_pct,
  COALESCE(SUM(ms.amount), 0)                                    AS total_spend,
  ROUND(
    COALESCE(SUM(ms.amount), 0)
    / NULLIF(COUNT(DISTINCT ml.id), 0), 2
  )                                                              AS cost_per_lead,
  ROUND(
    COALESCE(SUM(ms.amount), 0)
    / NULLIF(COUNT(DISTINCT ml.id) FILTER (WHERE ml.lead_status = 'converted'), 0), 2
  )                                                              AS cost_per_conversion
FROM public.marketing_campaigns mc
LEFT JOIN public.marketing_leads  ml ON ml.campaign_id = mc.id
LEFT JOIN public.marketing_spend  ms ON ms.campaign_id = mc.id
GROUP BY mc.id, mc.campaign_name, mc.platform, mc.service, mc.status, mc.start_date, mc.end_date;

-- ─────────────────────────────────────────────────────────────
-- STEP 7: Analytics VIEW — daily trends
-- ─────────────────────────────────────────────────────────────
CREATE OR REPLACE VIEW public.vw_marketing_daily_trends AS
SELECT
  DATE(ml.created_at)                                            AS date,
  ml.platform,
  COUNT(*)                                                       AS leads,
  COUNT(*) FILTER (WHERE ml.lead_status = 'converted')          AS conversions,
  COALESCE(SUM(ms.amount), 0)                                    AS spend
FROM public.marketing_leads ml
LEFT JOIN public.marketing_campaigns mc ON ml.campaign_id = mc.id
LEFT JOIN public.marketing_spend ms
  ON ms.campaign_id = mc.id
  AND ms.spend_date = DATE(ml.created_at)
GROUP BY DATE(ml.created_at), ml.platform
ORDER BY date DESC;

-- ─────────────────────────────────────────────────────────────
-- STEP 8: Row Level Security
-- ─────────────────────────────────────────────────────────────

-- marketing_campaigns — admin only write, anon read blocked
ALTER TABLE public.marketing_campaigns ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_all_campaigns"    ON public.marketing_campaigns;
DROP POLICY IF EXISTS "anon_no_campaigns"      ON public.marketing_campaigns;

CREATE POLICY "admin_all_campaigns" ON public.marketing_campaigns
  FOR ALL
  USING (auth.role() = 'service_role');

-- marketing_spend — admin only
ALTER TABLE public.marketing_spend ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_all_spend"        ON public.marketing_spend;

CREATE POLICY "admin_all_spend" ON public.marketing_spend
  FOR ALL
  USING (auth.role() = 'service_role');

-- marketing_leads — insert allowed from anon (tracking), read admin only
ALTER TABLE public.marketing_leads ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_leads"      ON public.marketing_leads;
DROP POLICY IF EXISTS "admin_all_leads"        ON public.marketing_leads;

-- Allow frontend to INSERT a new lead (tracking pixel equivalent)
CREATE POLICY "anon_insert_leads" ON public.marketing_leads
  FOR INSERT
  WITH CHECK (true);

-- Only service_role (your API / admin) can read/update/delete
CREATE POLICY "admin_all_leads" ON public.marketing_leads
  FOR ALL
  USING (auth.role() = 'service_role');

-- ─────────────────────────────────────────────────────────────
-- DONE — Verify with:
-- SELECT table_name FROM information_schema.tables
-- WHERE table_schema = 'public' AND table_name LIKE 'marketing%';
-- ─────────────────────────────────────────────────────────────
