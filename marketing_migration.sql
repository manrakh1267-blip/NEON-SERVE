-- ============================================================
-- NeonServe — Marketing Analytics Migration
-- Run this in Supabase SQL Editor
-- Safe to run multiple times (uses IF NOT EXISTS / OR REPLACE)
-- Does NOT touch existing orders, customers, servicemen tables
-- ============================================================

-- ─────────────────────────────────────────────────────────────
-- FIX 5: PRE-FLIGHT SCHEMA VERIFICATION
-- Checks that required existing tables exist before proceeding.
-- If any check fails, the DO block raises an exception and
-- the entire migration stops — nothing is created/modified.
-- ─────────────────────────────────────────────────────────────
DO $$
DECLARE
  tbl TEXT;
  col_type TEXT;
BEGIN
  -- 1. Verify orders table exists
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.tables
    WHERE table_schema = 'public' AND table_name = 'orders'
  ) THEN
    RAISE EXCEPTION 'PREFLIGHT FAILED: public.orders table not found. Aborting migration.';
  END IF;

  -- 2. Verify customers table exists
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.tables
    WHERE table_schema = 'public' AND table_name = 'customers'
  ) THEN
    RAISE EXCEPTION 'PREFLIGHT FAILED: public.customers table not found. Aborting migration.';
  END IF;

  -- 3. Verify orders.id data type (must be TEXT to match our FK design)
  SELECT data_type INTO col_type
  FROM information_schema.columns
  WHERE table_schema = 'public'
    AND table_name   = 'orders'
    AND column_name  = 'id';

  IF col_type IS NULL THEN
    RAISE EXCEPTION 'PREFLIGHT FAILED: orders.id column not found.';
  END IF;

  IF col_type NOT IN ('text','character varying') THEN
    RAISE EXCEPTION 'PREFLIGHT FAILED: orders.id is % — expected text/varchar. Check FK compatibility before running.', col_type;
  END IF;

  -- 4. Check set_updated_at does NOT already exist with conflicting signature
  --    (we use ns_marketing_set_updated_at so this is just informational)
  IF EXISTS (
    SELECT 1 FROM information_schema.routines
    WHERE routine_schema = 'public'
      AND routine_name   = 'set_updated_at'
  ) THEN
    RAISE NOTICE 'INFO: public.set_updated_at() already exists in your schema. This migration uses ns_marketing_set_updated_at() instead — no conflict.';
  END IF;

  -- 5. Check marketing tables don't already exist (warn if partial run)
  IF EXISTS (
    SELECT 1 FROM information_schema.tables
    WHERE table_schema = 'public' AND table_name = 'marketing_campaigns'
  ) THEN
    RAISE NOTICE 'INFO: marketing_campaigns already exists — migration will safely update it.';
  END IF;

  RAISE NOTICE 'PREFLIGHT PASSED: All checks OK. Proceeding with migration.';
END $$;

-- ─────────────────────────────────────────────────────────────
-- STEP 1: marketing_campaigns
-- FIX 3: CREATE TABLE IF NOT EXISTS for base structure,
--   then ALTER TABLE ADD COLUMN IF NOT EXISTS for each column
--   so existing tables get missing columns added safely.
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.marketing_campaigns (
  id         UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  platform   TEXT        NOT NULL,
  campaign_name TEXT     NOT NULL,
  status     TEXT        NOT NULL DEFAULT 'active',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.marketing_campaigns ADD COLUMN IF NOT EXISTS service    TEXT NULL;
ALTER TABLE public.marketing_campaigns ADD COLUMN IF NOT EXISTS start_date DATE NULL;
ALTER TABLE public.marketing_campaigns ADD COLUMN IF NOT EXISTS end_date   DATE NULL;

-- Add status constraint only if missing
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema = 'public'
      AND table_name   = 'marketing_campaigns'
      AND constraint_name = 'marketing_campaigns_status_check'
  ) THEN
    ALTER TABLE public.marketing_campaigns
      ADD CONSTRAINT marketing_campaigns_status_check
      CHECK (status IN ('active','paused','completed','archived'));
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_mc_platform   ON public.marketing_campaigns(platform);
CREATE INDEX IF NOT EXISTS idx_mc_status     ON public.marketing_campaigns(status);
CREATE INDEX IF NOT EXISTS idx_mc_service    ON public.marketing_campaigns(service);

-- ─────────────────────────────────────────────────────────────
-- STEP 2: marketing_spend
-- FIX 3: Same pattern — base table + ALTER for each column
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.marketing_spend (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  campaign_id UUID        NOT NULL REFERENCES public.marketing_campaigns(id) ON DELETE CASCADE,
  spend_date  DATE        NOT NULL,
  amount      NUMERIC     NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.marketing_spend ADD COLUMN IF NOT EXISTS currency TEXT NULL DEFAULT 'INR';
ALTER TABLE public.marketing_spend ADD COLUMN IF NOT EXISTS notes    TEXT NULL;

-- Add amount positive constraint only if missing
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema = 'public'
      AND table_name   = 'marketing_spend'
      AND constraint_name = 'marketing_spend_amount_positive'
  ) THEN
    ALTER TABLE public.marketing_spend
      ADD CONSTRAINT marketing_spend_amount_positive CHECK (amount >= 0);
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_ms_campaign_id ON public.marketing_spend(campaign_id);
CREATE INDEX IF NOT EXISTS idx_ms_spend_date  ON public.marketing_spend(spend_date);

-- ─────────────────────────────────────────────────────────────
-- STEP 3: marketing_leads
-- FIX 3: Uses ALTER TABLE ADD COLUMN IF NOT EXISTS for each column
--   so re-running on existing table adds only missing columns safely.
-- FIX 1: idempotency_key column added with UNIQUE constraint
--   prevents duplicate leads from same session+action.
-- NOTE: orders.customerId is TEXT (NB- prefix), customers.id is TEXT
--       So we use TEXT for customer_id / order_id to match existing schema
-- ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.marketing_leads (
  id            UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  platform      TEXT        NOT NULL,
  lead_status   TEXT        NOT NULL DEFAULT 'new',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT marketing_leads_status_check
    CHECK (lead_status IN ('new','contacted','qualified','converted','lost'))
);

-- Add each column independently — safe if already exists
ALTER TABLE public.marketing_leads ADD COLUMN IF NOT EXISTS campaign_id   UUID        NULL REFERENCES public.marketing_campaigns(id) ON DELETE SET NULL;
ALTER TABLE public.marketing_leads ADD COLUMN IF NOT EXISTS utm_source    TEXT        NULL;
ALTER TABLE public.marketing_leads ADD COLUMN IF NOT EXISTS utm_medium    TEXT        NULL;
ALTER TABLE public.marketing_leads ADD COLUMN IF NOT EXISTS utm_campaign  TEXT        NULL;
ALTER TABLE public.marketing_leads ADD COLUMN IF NOT EXISTS utm_content   TEXT        NULL;
ALTER TABLE public.marketing_leads ADD COLUMN IF NOT EXISTS utm_term      TEXT        NULL;
ALTER TABLE public.marketing_leads ADD COLUMN IF NOT EXISTS customer_id   TEXT        NULL;
ALTER TABLE public.marketing_leads ADD COLUMN IF NOT EXISTS order_id      TEXT        NULL;
ALTER TABLE public.marketing_leads ADD COLUMN IF NOT EXISTS service       TEXT        NULL;
ALTER TABLE public.marketing_leads ADD COLUMN IF NOT EXISTS converted_at  TIMESTAMPTZ NULL;

-- FIX 1: Idempotency key — unique per session+action, prevents duplicate rows
ALTER TABLE public.marketing_leads ADD COLUMN IF NOT EXISTS idempotency_key TEXT NULL;

-- Add unique constraint on idempotency_key only if not already present
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema = 'public'
      AND table_name   = 'marketing_leads'
      AND constraint_name = 'uq_ml_idempotency_key'
  ) THEN
    ALTER TABLE public.marketing_leads
      ADD CONSTRAINT uq_ml_idempotency_key UNIQUE (idempotency_key);
  END IF;
END $$;

-- Add lead_status constraint only if not already present
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema = 'public'
      AND table_name   = 'marketing_leads'
      AND constraint_name = 'marketing_leads_status_check'
  ) THEN
    ALTER TABLE public.marketing_leads
      ADD CONSTRAINT marketing_leads_status_check
      CHECK (lead_status IN ('new','contacted','qualified','converted','lost'));
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_ml_platform     ON public.marketing_leads(platform);
CREATE INDEX IF NOT EXISTS idx_ml_campaign_id  ON public.marketing_leads(campaign_id);
CREATE INDEX IF NOT EXISTS idx_ml_service      ON public.marketing_leads(service);
CREATE INDEX IF NOT EXISTS idx_ml_lead_status  ON public.marketing_leads(lead_status);
CREATE INDEX IF NOT EXISTS idx_ml_created_at   ON public.marketing_leads(created_at);
CREATE INDEX IF NOT EXISTS idx_ml_converted_at ON public.marketing_leads(converted_at);
CREATE INDEX IF NOT EXISTS idx_ml_customer_id  ON public.marketing_leads(customer_id);
CREATE INDEX IF NOT EXISTS idx_ml_order_id     ON public.marketing_leads(order_id);
-- idempotency_key already indexed via UNIQUE constraint (uq_ml_idempotency_key)

-- ─────────────────────────────────────────────────────────────
-- STEP 4: updated_at trigger — uses a MARKETING-SPECIFIC function name
-- to avoid any conflict with existing set_updated_at() if it exists
-- ─────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.ns_marketing_set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_ml_updated_at ON public.marketing_leads;
CREATE TRIGGER trg_ml_updated_at
  BEFORE UPDATE ON public.marketing_leads
  FOR EACH ROW EXECUTE FUNCTION public.ns_marketing_set_updated_at();

-- ─────────────────────────────────────────────────────────────
-- STEP 5: Analytics VIEW — platform summary
--
-- FIX 1: campaign_id NULL leads (direct/organic) are included
--   by reading platform directly from marketing_leads, not via
--   JOIN to marketing_campaigns. This ensures uncampaigned leads
--   are never dropped from platform stats.
-- FIX 2: spend is pre-aggregated in a CTE before joining leads
--   to prevent fan-out multiplication.
-- ─────────────────────────────────────────────────────────────
CREATE OR REPLACE VIEW public.vw_marketing_platform_summary AS
WITH lead_stats AS (
  -- Aggregate leads per platform directly from marketing_leads
  -- campaign_id NULL leads ARE included here
  SELECT
    platform,
    COUNT(id)                                              AS total_leads,
    COUNT(id) FILTER (WHERE lead_status = 'converted')    AS conversions
  FROM public.marketing_leads
  GROUP BY platform
),
platform_spend AS (
  -- Aggregate spend per platform via campaigns
  -- Only leads WITH a campaign_id contribute spend
  SELECT
    mc.platform,
    SUM(ms.amount) AS total_spend
  FROM public.marketing_spend ms
  JOIN public.marketing_campaigns mc ON mc.id = ms.campaign_id
  GROUP BY mc.platform
)
SELECT
  ls.platform,
  ls.total_leads,
  ls.conversions,
  ROUND(
    ls.conversions::NUMERIC / NULLIF(ls.total_leads, 0) * 100, 2
  )                                                        AS conversion_rate_pct,
  COALESCE(ps.total_spend, 0)                              AS total_spend,
  ROUND(
    COALESCE(ps.total_spend, 0) / NULLIF(ls.total_leads, 0), 2
  )                                                        AS cost_per_lead,
  ROUND(
    COALESCE(ps.total_spend, 0) / NULLIF(ls.conversions, 0), 2
  )                                                        AS cost_per_conversion
FROM lead_stats ls
LEFT JOIN platform_spend ps ON ps.platform = ls.platform;

-- ─────────────────────────────────────────────────────────────
-- STEP 6: Analytics VIEW — campaign performance
-- Same fix: spend aggregated separately before joining leads
-- ─────────────────────────────────────────────────────────────
CREATE OR REPLACE VIEW public.vw_marketing_campaign_perf AS
WITH campaign_spend AS (
  SELECT
    campaign_id,
    SUM(amount) AS total_spend
  FROM public.marketing_spend
  GROUP BY campaign_id
),
campaign_leads AS (
  SELECT
    campaign_id,
    COUNT(id)                                              AS total_leads,
    COUNT(id) FILTER (WHERE lead_status = 'converted')    AS conversions
  FROM public.marketing_leads
  GROUP BY campaign_id
)
SELECT
  mc.id                                                    AS campaign_id,
  mc.campaign_name,
  mc.platform,
  mc.service,
  mc.status,
  mc.start_date,
  mc.end_date,
  COALESCE(cl.total_leads, 0)                              AS total_leads,
  COALESCE(cl.conversions, 0)                              AS conversions,
  ROUND(
    COALESCE(cl.conversions, 0)::NUMERIC
    / NULLIF(COALESCE(cl.total_leads, 0), 0) * 100, 2
  )                                                        AS conversion_rate_pct,
  COALESCE(cs.total_spend, 0)                              AS total_spend,
  ROUND(
    COALESCE(cs.total_spend, 0)
    / NULLIF(COALESCE(cl.total_leads, 0), 0), 2
  )                                                        AS cost_per_lead,
  ROUND(
    COALESCE(cs.total_spend, 0)
    / NULLIF(COALESCE(cl.conversions, 0), 0), 2
  )                                                        AS cost_per_conversion
FROM public.marketing_campaigns mc
LEFT JOIN campaign_leads cl ON cl.campaign_id = mc.id
LEFT JOIN campaign_spend cs ON cs.campaign_id = mc.id;

-- ─────────────────────────────────────────────────────────────
-- STEP 7: Analytics VIEW — daily trends
-- FIX 4: spend-only days show even when leads = 0
--   Uses FULL OUTER JOIN between daily_leads and daily_spend
--   so spend rows without any leads still appear in results
-- NULL campaign_id leads included via direct platform read
-- ─────────────────────────────────────────────────────────────
CREATE OR REPLACE VIEW public.vw_marketing_daily_trends AS
WITH daily_spend AS (
  SELECT
    mc.platform,
    ms.spend_date,
    SUM(ms.amount) AS spend
  FROM public.marketing_spend ms
  JOIN public.marketing_campaigns mc ON mc.id = ms.campaign_id
  GROUP BY mc.platform, ms.spend_date
),
daily_leads AS (
  -- Read platform directly from leads — includes NULL campaign_id rows
  SELECT
    DATE(created_at)                                       AS lead_date,
    platform,
    COUNT(id)                                              AS leads,
    COUNT(id) FILTER (WHERE lead_status = 'converted')    AS conversions
  FROM public.marketing_leads
  GROUP BY DATE(created_at), platform
)
SELECT
  COALESCE(dl.lead_date, ds.spend_date)                    AS date,
  COALESCE(dl.platform,  ds.platform)                      AS platform,
  COALESCE(dl.leads,       0)                              AS leads,
  COALESCE(dl.conversions, 0)                              AS conversions,
  COALESCE(ds.spend,       0)                              AS spend
FROM daily_leads dl
FULL OUTER JOIN daily_spend ds
  ON ds.platform   = dl.platform
 AND ds.spend_date = dl.lead_date
ORDER BY date DESC;

-- ─────────────────────────────────────────────────────────────
-- STEP 8: Row Level Security
-- ─────────────────────────────────────────────────────────────

ALTER TABLE public.marketing_campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.marketing_spend     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.marketing_leads     ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "admin_all_campaigns"  ON public.marketing_campaigns;
DROP POLICY IF EXISTS "admin_all_spend"      ON public.marketing_spend;
DROP POLICY IF EXISTS "anon_insert_leads"    ON public.marketing_leads;
DROP POLICY IF EXISTS "admin_all_leads"      ON public.marketing_leads;

CREATE POLICY "admin_all_campaigns" ON public.marketing_campaigns
  FOR ALL USING (auth.role() = 'service_role');

CREATE POLICY "admin_all_spend" ON public.marketing_spend
  FOR ALL USING (auth.role() = 'service_role');

-- Anon can INSERT a lead (tracking), but cannot read any leads
CREATE POLICY "anon_insert_leads" ON public.marketing_leads
  FOR INSERT WITH CHECK (true);

CREATE POLICY "admin_all_leads" ON public.marketing_leads
  FOR ALL USING (auth.role() = 'service_role');

-- ─────────────────────────────────────────────────────────────
-- DONE
-- Verify with:
-- SELECT table_name FROM information_schema.tables
-- WHERE table_schema = 'public' AND table_name LIKE 'marketing%';
-- ─────────────────────────────────────────────────────────────
