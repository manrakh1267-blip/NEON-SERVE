-- ============================================================
-- NEONSERVE — SUPABASE EXPANSION MIGRATION
-- Features: Assigned Pincodes list & Partner Territory Requests
-- ============================================================

-- 1. Add assigned_pincodes array to neon_mitrs
ALTER TABLE public.neon_mitrs ADD COLUMN IF NOT EXISTS assigned_pincodes TEXT[] DEFAULT '{}';

-- Seed assigned pincodes for our pilot Mitr
UPDATE public.neon_mitrs 
SET assigned_pincodes = '{388001, 388315, 388120, 388430}'
WHERE id = 'NSMITR108';

-- 2. Create territory request log table
CREATE TABLE IF NOT EXISTS public.mitr_pincode_requests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    mitr_id TEXT REFERENCES public.neon_mitrs(id) ON DELETE CASCADE,
    pincode TEXT NOT NULL,
    city TEXT NOT NULL,
    state TEXT NOT NULL,
    status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);
