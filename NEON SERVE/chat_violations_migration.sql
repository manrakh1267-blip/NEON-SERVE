-- ============================================================
-- NeonServe — Chat Violations Table Migration
-- Run this SQL in your Supabase SQL Editor
-- ============================================================

CREATE TABLE IF NOT EXISTS public.chat_violations (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sm_id           TEXT,
  sm_name         TEXT,
  customer_id     TEXT,
  customer_name   TEXT,
  order_id        TEXT,
  message_text    TEXT,
  violation_type  TEXT NOT NULL CHECK (violation_type IN ('phone_number', 'forbidden_keyword')),
  sender_role     TEXT NOT NULL CHECK (sender_role IN ('serviceman', 'customer')),
  violated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  reviewed        BOOLEAN NOT NULL DEFAULT FALSE,
  reviewed_by     TEXT,
  reviewed_at     TIMESTAMPTZ
);

-- Enable Row Level Security (allow admin full access)
ALTER TABLE public.chat_violations ENABLE ROW LEVEL SECURITY;

-- Policy: Allow INSERT from authenticated/anon (chat clients write violations)
CREATE POLICY "allow_insert_violations" ON public.chat_violations
  FOR INSERT TO anon, authenticated WITH CHECK (true);

-- Policy: Allow SELECT and UPDATE for admin (authenticated)
CREATE POLICY "allow_admin_read_update" ON public.chat_violations
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Index for fast filtering
CREATE INDEX IF NOT EXISTS idx_cv_order_id       ON public.chat_violations (order_id);
CREATE INDEX IF NOT EXISTS idx_cv_sm_id          ON public.chat_violations (sm_id);
CREATE INDEX IF NOT EXISTS idx_cv_violated_at    ON public.chat_violations (violated_at DESC);
CREATE INDEX IF NOT EXISTS idx_cv_reviewed       ON public.chat_violations (reviewed);
CREATE INDEX IF NOT EXISTS idx_cv_violation_type ON public.chat_violations (violation_type);
