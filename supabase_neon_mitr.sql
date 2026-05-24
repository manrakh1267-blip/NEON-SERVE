-- ============================================================
-- NEONSERVE — SUPABASE MIGRATION SCRIPT
-- Features: Neon Mitr Network, Category commissions & Pincodes
-- ============================================================

-- 1. Create commissions control table
CREATE TABLE IF NOT EXISTS public.category_commissions (
    category_name TEXT PRIMARY KEY,
    base_rate NUMERIC(5,2) DEFAULT 15.00
);

-- Seed default commissions
INSERT INTO public.category_commissions (category_name, base_rate) VALUES
('Cleaning', 15.00),
('Plumbing', 15.00),
('Electrical', 15.00),
('Painting', 15.00),
('Carpentry', 15.00),
('AC Service', 15.00),
('Relocation', 15.00),
('Solar', 10.00),         -- Solar base rate (10%)
('Water Pump', 12.00)     -- Water Pump base rate (12%)
ON CONFLICT (category_name) DO UPDATE SET base_rate = EXCLUDED.base_rate;

-- 2. Create Pincode Territories classification table
CREATE TABLE IF NOT EXISTS public.pincode_territories (
    pincode TEXT PRIMARY KEY,
    zone_type TEXT NOT NULL CHECK (zone_type IN ('urban', 'rural')),
    base_commission_override NUMERIC(5,2) DEFAULT NULL
);

-- Seed default testing pincodes (Anand/Nadiad presets as rural, metro as urban)
INSERT INTO public.pincode_territories (pincode, zone_type, base_commission_override) VALUES
('110001', 'urban', NULL),
('400058', 'urban', NULL),
('560001', 'urban', NULL),
('600001', 'urban', NULL),
('700001', 'urban', NULL),
-- Rural presets for launch pilot in Anand area:
('388001', 'rural', 10.00),
('388315', 'rural', 8.00),
('388120', 'rural', 10.00),
('388430', 'rural', 10.00)
ON CONFLICT (pincode) DO UPDATE SET 
  zone_type = EXCLUDED.zone_type, 
  base_commission_override = EXCLUDED.base_commission_override;

-- 3. Create Neon Mitr profile table
CREATE TABLE IF NOT EXISTS public.neon_mitrs (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    village TEXT NOT NULL,
    upi_id TEXT NOT NULL,
    completed_bookings INT DEFAULT 0,
    current_cycle_bookings INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Seed a test Neon Mitr
INSERT INTO public.neon_mitrs (id, name, phone, village, upi_id) VALUES
('NSMITR108', 'Rajeshbhai Patel', '9876543210', 'Dharampur', 'rajeshpatel@okaxis')
ON CONFLICT (id) DO NOTHING;

-- 4. Add commission tracking to orders table
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS neon_mitr_id TEXT;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS category_name TEXT DEFAULT 'Electrical';
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS base_commission_percent NUMERIC(5,2) DEFAULT 0.00;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS mitr_commission_earned NUMERIC(10,2) DEFAULT 0.00;
