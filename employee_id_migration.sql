-- ============================================================
-- NeonServe — Support Employee 8-Digit ID Migration
-- Run this SQL in your Supabase SQL Editor
-- ============================================================

-- 1. Add employee_code column to public.employees if not exists
ALTER TABLE public.employees 
ADD COLUMN IF NOT EXISTS employee_code VARCHAR(8) UNIQUE;

-- 2. Add support_owner_code column to public.orders if not exists
ALTER TABLE public.orders 
ADD COLUMN IF NOT EXISTS support_owner_code VARCHAR(8);

-- 3. Populate existing employees with random 8-digit IDs
UPDATE public.employees 
SET employee_code = LPAD(FLOOR(RANDOM() * 90000000 + 10000000)::TEXT, 8, '0') 
WHERE employee_code IS NULL;
