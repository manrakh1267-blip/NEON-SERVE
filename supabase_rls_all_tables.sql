-- ============================================================
-- NeonServe — RLS for ALL public app tables
-- Paste in Supabase → SQL Editor → Run entire script
--
-- WHY: Realtime only delivers rows your client can SELECT.
--      With RLS ON and NO policy → app + realtime break.
--
-- NOTE: NeonServe uses custom login + anon key (not Supabase Auth).
--       These policies mirror today's "RLS off" behavior so nothing breaks.
--       Tighten per-role later when you add Supabase Auth.
-- ============================================================

-- ─────────────────────────────────────────────
-- 1. Realtime publication (safe if already added)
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
    'issue_commission_rules',
    'commissions',
    'hostel_bookings',
    'chat_violations',
    'internal_coordination_messages',
    'notifications'
  ]
  LOOP
    IF NOT EXISTS (
      SELECT 1 FROM information_schema.tables
      WHERE table_schema = 'public' AND table_name = t
    ) THEN
      CONTINUE;
    END IF;
    IF NOT EXISTS (
      SELECT 1 FROM pg_publication_tables
      WHERE pubname = 'supabase_realtime'
        AND schemaname = 'public'
        AND tablename = t
    ) THEN
      EXECUTE format('ALTER PUBLICATION supabase_realtime ADD TABLE public.%I', t);
      RAISE NOTICE 'Realtime enabled: public.%', t;
    END IF;
  END LOOP;
END $$;

-- Better UPDATE payloads for live status / slot changes
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema='public' AND table_name='orders') THEN
    ALTER TABLE public.orders REPLICA IDENTITY FULL;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema='public' AND table_name='servicemen') THEN
    ALTER TABLE public.servicemen REPLICA IDENTITY FULL;
  END IF;
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema='public' AND table_name='messages') THEN
    ALTER TABLE public.messages REPLICA IDENTITY FULL;
  END IF;
END $$;

-- ─────────────────────────────────────────────
-- 2. Remove older NeonServe policy names (re-run safe)
-- ─────────────────────────────────────────────

DO $$
DECLARE
  r record;
BEGIN
  FOR r IN
    SELECT schemaname, tablename, policyname
    FROM pg_policies
    WHERE schemaname = 'public'
      AND (
        policyname LIKE 'neonserve_%'
        OR policyname LIKE 'allow_%'
        OR policyname = 'Allow all'
      )
  LOOP
    EXECUTE format('DROP POLICY IF EXISTS %I ON %I.%I', r.policyname, r.schemaname, r.tablename);
  END LOOP;
END $$;

-- ─────────────────────────────────────────────
-- 3. Enable RLS + full app access for anon/authenticated
--    (SELECT = required for realtime)
-- ─────────────────────────────────────────────

DO $$
DECLARE
  tbl text;
  pol text;
  tables text[] := ARRAY[
    -- Core booking / users
    'customers',
    'servicemen',
    'orders',
    'messages',
    'commissions',
    'settings',
    'customer_reviews',
    'notifications',
    -- Commission / territory config
    'issue_commission_rules',
    'category_commissions',
    'pincode_territories',
    'pincode_territory_mapping',
    -- Admin / support
    'employees',
    'chat_violations',
    'internal_coordination_messages',
    -- Hostel / PG
    'hostels',
    'hostel_bookings',
    'hostel_pricing',
    -- Mitr
    'neon_mitrs',
    'mitr_pincode_requests'
  ];
BEGIN
  FOREACH tbl IN ARRAY tables
  LOOP
    IF NOT EXISTS (
      SELECT 1 FROM information_schema.tables
      WHERE table_schema = 'public' AND table_name = tbl
    ) THEN
      RAISE NOTICE 'Skip (table missing): %', tbl;
      CONTINUE;
    END IF;

    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', tbl);

    pol := 'neonserve_app_access_' || tbl;

    EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I', pol, tbl);

    EXECUTE format(
      'CREATE POLICY %I ON public.%I FOR ALL TO anon, authenticated USING (true) WITH CHECK (true)',
      pol, tbl
    );

    RAISE NOTICE 'RLS policy applied: public.%', tbl;
  END LOOP;
END $$;

-- ─────────────────────────────────────────────
-- 4. Catch ANY other public tables not in the list
--    (so enabling RLS in UI won't break unknown tables)
-- ─────────────────────────────────────────────

DO $$
DECLARE
  r record;
  pol text;
  known text[] := ARRAY[
    'customers','servicemen','orders','messages','commissions','settings',
    'customer_reviews','notifications','issue_commission_rules',
    'category_commissions','pincode_territories','pincode_territory_mapping',
    'employees','chat_violations','internal_coordination_messages',
    'hostels','hostel_bookings','hostel_pricing','neon_mitrs','mitr_pincode_requests'
  ];
BEGIN
  FOR r IN
    SELECT tablename
    FROM pg_tables
    WHERE schemaname = 'public'
      AND tablename NOT LIKE 'pg_%'
      AND tablename NOT LIKE 'sql_%'
  LOOP
    IF r.tablename = ANY (known) THEN
      CONTINUE;
    END IF;

    EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', r.tablename);

    pol := 'neonserve_app_access_' || r.tablename;
    EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I', pol, r.tablename);
    EXECUTE format(
      'CREATE POLICY %I ON public.%I FOR ALL TO anon, authenticated USING (true) WITH CHECK (true)',
      pol, r.tablename
    );

    RAISE NOTICE 'RLS policy applied (extra table): public.%', r.tablename;
  END LOOP;
END $$;

-- ─────────────────────────────────────────────
-- 5. Verify
-- ─────────────────────────────────────────────

-- Tables with RLS on
SELECT c.relname AS table_name, c.relrowsecurity AS rls_enabled
FROM pg_class c
JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE n.nspname = 'public'
  AND c.relkind = 'r'
ORDER BY c.relname;

-- Policies created
SELECT tablename, policyname, cmd, roles
FROM pg_policies
WHERE schemaname = 'public'
  AND policyname LIKE 'neonserve_app_access_%'
ORDER BY tablename;

-- Realtime publication
SELECT tablename
FROM pg_publication_tables
WHERE pubname = 'supabase_realtime'
  AND schemaname = 'public'
ORDER BY tablename;
