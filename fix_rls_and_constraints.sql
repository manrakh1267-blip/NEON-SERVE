-- ============================================================
-- NeonServe — Fix All RLS + Constraint Issues
-- Run this ENTIRE script in Supabase SQL Editor
-- ============================================================

-- ─────────────────────────────────────────────
-- 1. FIX chat_violations: expand CHECK constraint
--    (The old one only allowed 2 types but code sends 6)
-- ─────────────────────────────────────────────

-- Drop the restrictive constraint
ALTER TABLE public.chat_violations
  DROP CONSTRAINT IF EXISTS chat_violations_violation_type_check;

-- Add the correct expanded constraint
ALTER TABLE public.chat_violations
  ADD CONSTRAINT chat_violations_violation_type_check
  CHECK (violation_type IN (
    'phone_number',
    'forbidden_keyword',
    'email_address',
    'upi_id',
    'external_link',
    'social_handle'
  ));

-- ─────────────────────────────────────────────
-- 2. FIX chat_violations RLS: allow anon to SELECT
--    (Support portal uses anon key and needs to read violations)
-- ─────────────────────────────────────────────

-- Drop old restrictive read policy
DROP POLICY IF EXISTS "allow_admin_read_update" ON public.chat_violations;

-- New policy: anyone with the anon or authenticated key can read
CREATE POLICY "allow_read_violations" ON public.chat_violations
  FOR SELECT TO anon, authenticated USING (true);

-- New policy: authenticated users can update (mark reviewed)
CREATE POLICY "allow_update_violations" ON public.chat_violations
  FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

-- Make sure INSERT policy still exists
DROP POLICY IF EXISTS "allow_insert_violations" ON public.chat_violations;
CREATE POLICY "allow_insert_violations" ON public.chat_violations
  FOR INSERT TO anon, authenticated WITH CHECK (true);

-- ─────────────────────────────────────────────
-- 3. FIX employees table: allow anon INSERT + SELECT
--    (Admin uses anon key to create and list employees)
-- ─────────────────────────────────────────────

-- Enable RLS if not already enabled
ALTER TABLE public.employees ENABLE ROW LEVEL SECURITY;

-- Drop any conflicting old policies
DROP POLICY IF EXISTS "allow_all_employees" ON public.employees;
DROP POLICY IF EXISTS "allow_read_employees" ON public.employees;
DROP POLICY IF EXISTS "allow_insert_employees" ON public.employees;
DROP POLICY IF EXISTS "allow_update_employees" ON public.employees;

-- Allow full access via anon key (admin panel uses anon key)
CREATE POLICY "allow_all_employees" ON public.employees
  FOR ALL TO anon, authenticated USING (true) WITH CHECK (true);

-- ─────────────────────────────────────────────
-- 4. Ensure employees table has correct columns
-- ─────────────────────────────────────────────
ALTER TABLE public.employees
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ DEFAULT NOW();

-- ─────────────────────────────────────────────
-- VERIFICATION QUERIES (run after the above)
-- Check violations exist and are readable:
-- SELECT COUNT(*) FROM public.chat_violations;
-- Check employees are readable:
-- SELECT * FROM public.employees LIMIT 5;
-- ─────────────────────────────────────────────
