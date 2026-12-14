-- Cars for sale ("Car Buyers" page → "Cars" tab).
-- Run in the Supabase SQL editor (safe to run again):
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
  status text default 'Not sold',
  updated_at timestamptz default now(),
  user_id uuid
);

-- The table may already exist without "status": add it and fill old rows.
alter table public.cars add column if not exists status text default 'Not sold';

update public.cars set status = 'Not sold' where status is null or status = '';

alter table public.cars alter column status set default 'Not sold';

create index if not exists cars_name_idx on public.cars (name);

alter table public.cars enable row level security;

drop policy if exists "open access" on public.cars;
create policy "open access" on public.cars for all to anon, authenticated using (true) with check (true);

grant select, insert, update, delete on public.cars to anon, authenticated;
grant all on public.cars to service_role;

-- Ask PostgREST to reload its schema cache, so the API sees the new column
-- immediately. Without this, inserts can fail with:
-- "Could not find the 'status' column of 'cars' in the schema cache".
notify pgrst, 'reload schema';
