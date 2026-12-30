-- MYO — section séparée : commandes, revenu mensuel et dépenses.
-- Exécuter dans l'éditeur SQL Supabase :
-- https://supabase.com/dashboard/project/urkumpgexcdszbdtybmi/sql/new

create table if not exists public.myo_orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  name text not null,
  address text,
  phone text,
  item text not null,
  price numeric default 0,
  created_by text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.myo_expenses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  label text not null,
  amount numeric default 0,
  currency text default 'DZD',
  expense_date text not null default to_char(now(), 'YYYY-MM-DD'),
  created_by text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.myo_revenues (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  revenue_date text not null default to_char(now(), 'YYYY-MM-DD'),
  amount numeric default 0,
  currency text default 'DZD',
  created_by text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists myo_orders_name_idx on public.myo_orders (name);
create index if not exists myo_expenses_expense_date_idx on public.myo_expenses (expense_date desc);
create index if not exists myo_revenues_revenue_date_idx on public.myo_revenues (revenue_date desc);

alter table public.myo_orders enable row level security;
alter table public.myo_expenses enable row level security;
alter table public.myo_revenues enable row level security;

drop policy if exists "open access" on public.myo_orders;
create policy "open access" on public.myo_orders
  for all to anon, authenticated using (true) with check (true);

drop policy if exists "open access" on public.myo_expenses;
create policy "open access" on public.myo_expenses
  for all to anon, authenticated using (true) with check (true);

drop policy if exists "open access" on public.myo_revenues;
create policy "open access" on public.myo_revenues
  for all to anon, authenticated using (true) with check (true);

grant select, insert, update, delete on public.myo_orders to anon, authenticated;
grant select, insert, update, delete on public.myo_expenses to anon, authenticated;
grant select, insert, update, delete on public.myo_revenues to anon, authenticated;
grant all on public.myo_orders to service_role;
grant all on public.myo_expenses to service_role;
grant all on public.myo_revenues to service_role;

do $$
begin
  if exists (select 1 from pg_proc where proname = 'touch_updated_at') then
    drop trigger if exists myo_orders_touch_updated_at on public.myo_orders;
    create trigger myo_orders_touch_updated_at
      before update on public.myo_orders
      for each row execute function public.touch_updated_at();
    drop trigger if exists myo_expenses_touch_updated_at on public.myo_expenses;
    create trigger myo_expenses_touch_updated_at
      before update on public.myo_expenses
      for each row execute function public.touch_updated_at();
    drop trigger if exists myo_revenues_touch_updated_at on public.myo_revenues;
    create trigger myo_revenues_touch_updated_at
      before update on public.myo_revenues
      for each row execute function public.touch_updated_at();
  end if;
end $$;

notify pgrst, 'reload schema';
