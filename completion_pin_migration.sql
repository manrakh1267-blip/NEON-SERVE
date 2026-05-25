-- ============================================================
-- NeonServe — Secure Completion PIN Columns
-- Run this SQL in your Supabase SQL Editor to add columns
-- ============================================================

-- 1. Add completion_pin column to public.orders if not exists
ALTER TABLE public.orders 
ADD COLUMN IF NOT EXISTS completion_pin VARCHAR(10);

-- 2. Add completion_pin column to public.hostel_bookings if not exists
ALTER TABLE public.hostel_bookings 
ADD COLUMN IF NOT EXISTS completion_pin VARCHAR(10);

-- 3. Populate existing rows with random PINs so they don't break
UPDATE public.orders 
SET completion_pin = LPAD(FLOOR(RANDOM() * 9000 + 1000)::TEXT, 4, '0') 
WHERE completion_pin IS NULL;

UPDATE public.hostel_bookings 
SET completion_pin = LPAD(FLOOR(RANDOM() * 9000 + 1000)::TEXT, 4, '0') 
WHERE completion_pin IS NULL;
