-- Run in Supabase SQL editor for post-estimate workflow fields
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS final_price JSONB;
ALTER TABLE public.orders ADD COLUMN IF NOT EXISTS arrival_status TEXT;
