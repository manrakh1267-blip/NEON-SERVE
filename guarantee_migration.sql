-- ============================================================
-- NeonServe Guarantee QR System - Supabase Migration
-- Generated: 2026-08-07
-- Safe to run multiple times (idempotent)
-- ============================================================


-- ============================================================
-- SECTION 1: Create guarantee_qr_codes table
-- ============================================================

CREATE TABLE IF NOT EXISTS guarantee_qr_codes (
    id                UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
    qr_code_value     TEXT        UNIQUE NOT NULL,
    status            TEXT        NOT NULL DEFAULT 'UNASSIGNED'
                                  CHECK (status IN ('UNASSIGNED', 'ASSIGNED_TO_SM', 'ACTIVATED', 'VOID')),

    -- Nullable FK to servicemen.id (application-managed auth — stored as TEXT)
    assigned_sm_id    TEXT        REFERENCES servicemen(id) ON DELETE SET NULL,

    -- Nullable batch identifier for bulk QR assignments
    assigned_batch_id TEXT,

    -- Nullable FK to orders.id (linked once QR is activated against a booking)
    booking_id        TEXT        REFERENCES orders(id) ON DELETE SET NULL,

    created_at        TIMESTAMPTZ DEFAULT NOW(),
    assigned_at       TIMESTAMPTZ,
    activated_at      TIMESTAMPTZ
);

COMMENT ON TABLE guarantee_qr_codes IS
    'Stores all Guarantee QR codes issued by NeonServe. Each QR moves through '
    'UNASSIGNED → ASSIGNED_TO_SM → ACTIVATED (or VOID) lifecycle states.';

COMMENT ON COLUMN guarantee_qr_codes.assigned_sm_id IS
    'References servicemen.id (TEXT). NeonServe uses its own auth system, not Supabase Auth.';

COMMENT ON COLUMN guarantee_qr_codes.assigned_batch_id IS
    'Optional batch/dispatch identifier when QR codes are issued in bulk to a serviceman.';

COMMENT ON COLUMN guarantee_qr_codes.booking_id IS
    'Set when the QR code is activated and linked to a specific order/booking.';


-- ============================================================
-- SECTION 2: Add columns to orders table (idempotent)
-- ============================================================

DO $$
BEGIN

    -- guarantee_required
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'orders' AND column_name = 'guarantee_required'
    ) THEN
        ALTER TABLE orders
            ADD COLUMN guarantee_required BOOLEAN DEFAULT FALSE;
        RAISE NOTICE 'Added column: orders.guarantee_required';
    ELSE
        RAISE NOTICE 'Column already exists, skipping: orders.guarantee_required';
    END IF;

    -- guarantee_status
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'orders' AND column_name = 'guarantee_status'
    ) THEN
        ALTER TABLE orders
            ADD COLUMN guarantee_status TEXT DEFAULT 'NOT_APPLICABLE'
            CHECK (guarantee_status IN ('NOT_APPLICABLE', 'PENDING_QR', 'ACTIVATED'));
        RAISE NOTICE 'Added column: orders.guarantee_status';
    ELSE
        RAISE NOTICE 'Column already exists, skipping: orders.guarantee_status';
    END IF;

    -- guarantee_qr_id
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'orders' AND column_name = 'guarantee_qr_id'
    ) THEN
        ALTER TABLE orders
            ADD COLUMN guarantee_qr_id UUID
            REFERENCES guarantee_qr_codes(id) ON DELETE SET NULL;
        RAISE NOTICE 'Added column: orders.guarantee_qr_id';
    ELSE
        RAISE NOTICE 'Column already exists, skipping: orders.guarantee_qr_id';
    END IF;

    -- warranty_start_date
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'orders' AND column_name = 'warranty_start_date'
    ) THEN
        ALTER TABLE orders
            ADD COLUMN warranty_start_date DATE;
        RAISE NOTICE 'Added column: orders.warranty_start_date';
    ELSE
        RAISE NOTICE 'Column already exists, skipping: orders.warranty_start_date';
    END IF;

    -- warranty_end_date
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'orders' AND column_name = 'warranty_end_date'
    ) THEN
        ALTER TABLE orders
            ADD COLUMN warranty_end_date DATE;
        RAISE NOTICE 'Added column: orders.warranty_end_date';
    ELSE
        RAISE NOTICE 'Column already exists, skipping: orders.warranty_end_date';
    END IF;

    -- appliance_model (entered by SM at QR registration)
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'orders' AND column_name = 'appliance_model'
    ) THEN
        ALTER TABLE orders
            ADD COLUMN appliance_model TEXT;
        RAISE NOTICE 'Added column: orders.appliance_model';
    ELSE
        RAISE NOTICE 'Column already exists, skipping: orders.appliance_model';
    END IF;

    -- appliance_serial (optional serial/model number entered by SM)
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_name = 'orders' AND column_name = 'appliance_serial'
    ) THEN
        ALTER TABLE orders
            ADD COLUMN appliance_serial TEXT;
        RAISE NOTICE 'Added column: orders.appliance_serial';
    ELSE
        RAISE NOTICE 'Column already exists, skipping: orders.appliance_serial';
    END IF;

END $$;

COMMENT ON COLUMN orders.guarantee_required IS
    'TRUE when the service type mandates a physical QR-backed guarantee card.';

COMMENT ON COLUMN orders.guarantee_status IS
    'Tracks the guarantee lifecycle for this order: '
    'NOT_APPLICABLE (default), PENDING_QR (awaiting QR activation), ACTIVATED.';

COMMENT ON COLUMN orders.guarantee_qr_id IS
    'FK to guarantee_qr_codes.id — set once the serviceman activates a QR code for this order.';

COMMENT ON COLUMN orders.warranty_start_date IS
    'Date the warranty period begins (set at QR activation time).';

COMMENT ON COLUMN orders.warranty_end_date IS
    'Date the warranty period expires (computed from service type warranty duration).';


-- ============================================================
-- SECTION 3: Indexes
-- ============================================================

-- guarantee_qr_codes indexes
CREATE INDEX IF NOT EXISTS idx_guarantee_qr_codes_qr_code_value
    ON guarantee_qr_codes (qr_code_value);

CREATE INDEX IF NOT EXISTS idx_guarantee_qr_codes_assigned_sm_id
    ON guarantee_qr_codes (assigned_sm_id);

CREATE INDEX IF NOT EXISTS idx_guarantee_qr_codes_status
    ON guarantee_qr_codes (status);

CREATE INDEX IF NOT EXISTS idx_guarantee_qr_codes_assigned_batch_id
    ON guarantee_qr_codes (assigned_batch_id);

-- orders index
CREATE INDEX IF NOT EXISTS idx_orders_guarantee_status
    ON orders (guarantee_status);


-- ============================================================
-- SECTION 4: Row Level Security (RLS) on guarantee_qr_codes
-- ============================================================

-- NOTE ON AUTH MODEL:
-- NeonServe uses its own custom authentication system and does NOT use Supabase Auth
-- (auth.uid() is not set during NeonServe API calls). The RLS policies below are
-- PERMISSIVE by design and act as a safety layer. Actual access control and ownership
-- validation is enforced at the application level (NeonServe API / service layer)
-- before any Supabase calls are made. The service_role key is used for all privileged
-- server-side operations.

ALTER TABLE guarantee_qr_codes ENABLE ROW LEVEL SECURITY;

-- ----------------------------------------------------------------
-- Policy: Full access for service_role (NeonServe backend)
-- The backend always uses the service_role key which bypasses RLS,
-- but this policy is explicit for clarity and future tooling.
-- ----------------------------------------------------------------
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies
        WHERE tablename = 'guarantee_qr_codes'
          AND policyname = 'service_role_full_access'
    ) THEN
        EXECUTE $policy$
            CREATE POLICY service_role_full_access
                ON guarantee_qr_codes
                FOR ALL
                TO service_role
                USING (true)
                WITH CHECK (true)
        $policy$;
        RAISE NOTICE 'Created policy: service_role_full_access on guarantee_qr_codes';
    ELSE
        RAISE NOTICE 'Policy already exists, skipping: service_role_full_access';
    END IF;
END $$;

-- ----------------------------------------------------------------
-- Policy: Authenticated users may SELECT their own assigned codes
-- IMPORTANT: auth.uid()::text is only valid if a user is logged in
-- via Supabase Auth. Since NeonServe uses custom auth, this policy
-- is permissive/advisory — the app layer controls who can call what.
-- ----------------------------------------------------------------
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies
        WHERE tablename = 'guarantee_qr_codes'
          AND policyname = 'authenticated_select_own'
    ) THEN
        EXECUTE $policy$
            CREATE POLICY authenticated_select_own
                ON guarantee_qr_codes
                FOR SELECT
                TO authenticated
                USING (assigned_sm_id = auth.uid()::text)
        $policy$;
        RAISE NOTICE 'Created policy: authenticated_select_own on guarantee_qr_codes';
    ELSE
        RAISE NOTICE 'Policy already exists, skipping: authenticated_select_own';
    END IF;
END $$;

-- ----------------------------------------------------------------
-- Policy: Authenticated users may UPDATE their own assigned codes
-- Same caveat as SELECT — application-level validation is primary.
-- ----------------------------------------------------------------
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_policies
        WHERE tablename = 'guarantee_qr_codes'
          AND policyname = 'authenticated_update_own'
    ) THEN
        EXECUTE $policy$
            CREATE POLICY authenticated_update_own
                ON guarantee_qr_codes
                FOR UPDATE
                TO authenticated
                USING (assigned_sm_id = auth.uid()::text)
                WITH CHECK (assigned_sm_id = auth.uid()::text)
        $policy$;
        RAISE NOTICE 'Created policy: authenticated_update_own on guarantee_qr_codes';
    ELSE
        RAISE NOTICE 'Policy already exists, skipping: authenticated_update_own';
    END IF;
END $$;


-- ============================================================
-- Migration complete
-- ============================================================
