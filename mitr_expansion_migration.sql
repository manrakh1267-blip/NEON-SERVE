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

-- 3. Resolve Row-Level Security (RLS) policies for client-side inserts
-- Disable RLS on the requests table so the client-side form can insert requests freely
ALTER TABLE public.mitr_pincode_requests DISABLE ROW LEVEL SECURITY;

-- As a fail-safe backup (in case the Supabase project forces RLS), add permissive public policies:
DROP POLICY IF EXISTS "Allow public select" ON public.mitr_pincode_requests;
DROP POLICY IF EXISTS "Allow public insert" ON public.mitr_pincode_requests;
DROP POLICY IF EXISTS "Allow public update" ON public.mitr_pincode_requests;
DROP POLICY IF EXISTS "Allow public delete" ON public.mitr_pincode_requests;

CREATE POLICY "Allow public select" ON public.mitr_pincode_requests FOR SELECT USING (true);
CREATE POLICY "Allow public insert" ON public.mitr_pincode_requests FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update" ON public.mitr_pincode_requests FOR UPDATE USING (true);
CREATE POLICY "Allow public delete" ON public.mitr_pincode_requests FOR DELETE USING (true);

