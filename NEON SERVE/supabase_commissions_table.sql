-- Run this in Supabase SQL Editor to create the commissions table
-- Go to: https://supabase.com → Your Project → SQL Editor → New Query → Paste & Run

CREATE TABLE IF NOT EXISTS commissions (
  id                  uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  smid                text NOT NULL,
  smname              text,
  batchnumber         integer DEFAULT 1,
  orderids            text[],
  totalserviceamount  numeric(10,2) DEFAULT 0,
  commissionamount    numeric(10,2) DEFAULT 0,
  status              text DEFAULT 'pending' CHECK (status IN ('pending', 'paid')),
  createdat           timestamptz DEFAULT now(),
  paidat              timestamptz
);

-- Enable Row Level Security (allow all for now, lock down later)
ALTER TABLE commissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow all" ON commissions FOR ALL USING (true) WITH CHECK (true);

-- Optional: index for fast serviceman lookups
CREATE INDEX IF NOT EXISTS idx_commissions_smid ON commissions(smid);
CREATE INDEX IF NOT EXISTS idx_commissions_status ON commissions(status);
