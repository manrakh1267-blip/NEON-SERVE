-- ============================================================
-- NeonServe — Paid Cancellation Charge Workflow
-- Run in Supabase SQL Editor
-- ============================================================

-- Cancellation metadata (amounts, pin, payment mode, splits)
ALTER TABLE public.orders
  ADD COLUMN IF NOT EXISTS cancellation JSONB;

ALTER TABLE public.orders
  ADD COLUMN IF NOT EXISTS cancellation_pin VARCHAR(10);

ALTER TABLE public.orders
  ADD COLUMN IF NOT EXISTS cancelled_at TIMESTAMPTZ;

-- Optional: index for serviceman batch / admin queries
CREATE INDEX IF NOT EXISTS idx_orders_cancelled_at ON public.orders (cancelled_at)
  WHERE cancelled_at IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_orders_awaiting_cancel_pay ON public.orders (status)
  WHERE status = 'awaiting_cancellation_payment';

-- Ensure completion pins are random 4-digit (not formula-based fallbacks)
UPDATE public.orders
SET completion_pin = LPAD(FLOOR(RANDOM() * 9000 + 1000)::TEXT, 4, '0')
WHERE completion_pin IS NULL OR LENGTH(TRIM(completion_pin)) <> 4;

COMMENT ON COLUMN public.orders.cancellation IS
  'Paid cancellation: customer_charge, travel, service, service_half, neonserve_amount, sm_amount, pin, payment, reason, type (free|paid), settled_at';

COMMENT ON COLUMN public.orders.cancellation_pin IS
  'Random 4-digit PIN customer gives serviceman for offline cancellation payment confirmation';
