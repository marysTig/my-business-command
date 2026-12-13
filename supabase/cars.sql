-- Cars for sale ("Car Buyers" page → "Cars" tab).
-- Run once in the Supabase SQL editor:
-- https://supabase.com/dashboard/project/urkumpgexcdszbdtybmi/sql/new
--
-- Same conventions as the other tables: uuid id, created_by / created_at /
-- updated_at, and the "open access" policy used across the project.

create table if not exists public.cars (
  created_at timestamptz default now(),
  created_by text,
  description text,
  id uuid primary key default gen_random_uuid(),
  my_price numeric,
  name text not null,
  price numeric,
  sadek text,
  updated_at timestamptz default now(),
  user_id uuid
);

create index if not exists cars_name_idx on public.cars (name);

alter table public.cars enable row level security;

drop policy if exists "open access" on public.cars;
create policy "open access" on public.cars for all to anon, authenticated using (true) with check (true);

grant select, insert, update, delete on public.cars to anon, authenticated;
grant all on public.cars to service_role;
