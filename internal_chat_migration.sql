-- ============================================================
-- NeonServe — Internal Employee Coordination Chat Migration
-- Run this SQL in your Supabase SQL Editor
-- ============================================================

CREATE TABLE IF NOT EXISTS public.internal_coordination_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id VARCHAR(50) NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
    sender_id UUID REFERENCES public.employees(id) ON DELETE CASCADE,
    sender_name VARCHAR(100) NOT NULL,
    sender_code VARCHAR(8) NOT NULL,
    recipient_code VARCHAR(8) NOT NULL,
    message_text TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    is_resolved BOOLEAN DEFAULT FALSE NOT NULL
);

-- Enable RLS and add public policies so all authenticated support employees can query and write
ALTER TABLE public.internal_coordination_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public select for internal_coordination_messages" 
ON public.internal_coordination_messages FOR SELECT USING (true);

CREATE POLICY "Allow public insert for internal_coordination_messages" 
ON public.internal_coordination_messages FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public update for internal_coordination_messages" 
ON public.internal_coordination_messages FOR UPDATE USING (true);
