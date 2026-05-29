-- ============================================================
-- NeonServe — Enable Supabase Realtime (paste in SQL Editor)
-- Dashboard → SQL → New query → Run entire script
-- ============================================================

-- ─────────────────────────────────────────────
-- 1. Add tables to the realtime publication
--    (Safe: skips tables already in publication)
-- ─────────────────────────────────────────────

DO $$
DECLARE
  t text;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'orders',
    'servicemen',
    'messages',
    'settings',
    'issue_commission_rules'
  ]
  LOOP
    IF NOT EXISTS (
      SELECT 1
      FROM pg_publication_tables
      WHERE pubname = 'supabase_realtime'
        AND schemaname = 'public'
        AND tablename = t
    ) THEN
      EXECUTE format('ALTER PUBLICATION supabase_realtime ADD TABLE public.%I', t);
      RAISE NOTICE 'Added public.% to supabase_realtime', t;
    ELSE
      RAISE NOTICE 'public.% already in supabase_realtime', t;
    END IF;
  END LOOP;
END $$;

-- Optional: full row data on UPDATE/DELETE events (helps some clients)
ALTER TABLE public.orders REPLICA IDENTITY FULL;
ALTER TABLE public.servicemen REPLICA IDENTITY FULL;

-- ─────────────────────────────────────────────
-- 2. RLS — Realtime only sends rows the anon key can SELECT
--    NeonServe uses the anon key on customer/serviceman/booking pages
-- ─────────────────────────────────────────────

ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.servicemen ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;

-- orders — customer dashboard + serviceman job live updates
DROP POLICY IF EXISTS "neonserve_realtime_select_orders" ON public.orders;
CREATE POLICY "neonserve_realtime_select_orders"
  ON public.orders
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- servicemen — booking page live slot updates
DROP POLICY IF EXISTS "neonserve_realtime_select_servicemen" ON public.servicemen;
CREATE POLICY "neonserve_realtime_select_servicemen"
  ON public.servicemen
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- messages — chat live updates
DROP POLICY IF EXISTS "neonserve_realtime_select_messages" ON public.messages;
CREATE POLICY "neonserve_realtime_select_messages"
  ON public.messages
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- settings + commission rules — serviceman commission live updates
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'settings') THEN
    EXECUTE 'ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY';
    EXECUTE 'DROP POLICY IF EXISTS "neonserve_realtime_select_settings" ON public.settings';
    EXECUTE 'CREATE POLICY "neonserve_realtime_select_settings" ON public.settings FOR SELECT TO anon, authenticated USING (true)';
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema = 'public' AND table_name = 'issue_commission_rules') THEN
    EXECUTE 'ALTER TABLE public.issue_commission_rules ENABLE ROW LEVEL SECURITY';
    EXECUTE 'DROP POLICY IF EXISTS "neonserve_realtime_select_issue_commission_rules" ON public.issue_commission_rules';
    EXECUTE 'CREATE POLICY "neonserve_realtime_select_issue_commission_rules" ON public.issue_commission_rules FOR SELECT TO anon, authenticated USING (true)';
  END IF;
END $$;

-- ─────────────────────────────────────────────
-- 3. Verify (results shown in SQL output)
-- ─────────────────────────────────────────────

SELECT pubname, schemaname, tablename
FROM pg_publication_tables
WHERE pubname = 'supabase_realtime'
  AND tablename IN ('orders', 'servicemen', 'messages', 'settings', 'issue_commission_rules')
ORDER BY tablename;
