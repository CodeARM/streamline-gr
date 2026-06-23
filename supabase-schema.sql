-- Run this in your Supabase SQL editor to create the required tables

-- Contact form submissions
create table public.contact_submissions (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now() not null,
  first_name text not null,
  last_name text not null,
  email text not null,
  business_name text,
  reason text not null,
  message text not null
);

-- Enable Row Level Security
alter table public.contact_submissions enable row level security;

-- Only allow inserts from anonymous users (the contact form)
create policy "Anyone can submit contact form"
  on public.contact_submissions
  for insert
  to anon
  with check (true);

-- Only allow reads via service role key (for your own admin use)
create policy "Service role can read submissions"
  on public.contact_submissions
  for select
  to service_role
  using (true);


-- Quiz submissions
create table public.quiz_submissions (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now() not null,
  answers jsonb not null,
  result_profile text not null,
  email text
);

alter table public.quiz_submissions enable row level security;

create policy "Anyone can submit quiz"
  on public.quiz_submissions
  for insert
  to anon
  with check (true);

create policy "Service role can read quiz submissions"
  on public.quiz_submissions
  for select
  to service_role
  using (true);
