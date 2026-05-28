-- Stores structured customer feedback per completed booking.
-- One review per order_id, used for serviceman safety scoring.

create table if not exists public.customer_reviews (
  id uuid primary key default gen_random_uuid(),
  order_id text not null unique,
  customer_id text,
  customer_name text,
  sm_id text,
  sm_name text,
  service_name text,
  issue_name text,
  q1_stars integer not null check (q1_stars between 1 and 5),
  q2_timeliness text not null,
  q3_stars integer not null check (q3_stars between 1 and 5),
  q4_quality text not null,
  q5_experience text,
  comment text,
  total_points numeric(4,2) not null check (total_points between 0 and 8),
  safety_score numeric(4,2) not null check (safety_score between 0 and 8),
  is_safe boolean not null default false,
  submitted_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_customer_reviews_sm_id on public.customer_reviews(sm_id);
create index if not exists idx_customer_reviews_submitted_at on public.customer_reviews(submitted_at desc);
