-- SQL Updates for Residential Relocation Service 

-- Add vehicle_type to servicemen to track the truck/tempo choice
ALTER TABLE public.servicemen 
ADD COLUMN IF NOT EXISTS vehicle_type TEXT;

-- Add drop location fields to orders to store Relocation destination
ALTER TABLE public.orders 
ADD COLUMN IF NOT EXISTS drop_pincode TEXT,
ADD COLUMN IF NOT EXISTS drop_state TEXT,
ADD COLUMN IF NOT EXISTS drop_city TEXT,
ADD COLUMN IF NOT EXISTS drop_address TEXT;
