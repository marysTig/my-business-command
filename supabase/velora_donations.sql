-- Velora — dons (nom et nombre d'articles donnés).
-- Exécuter via : node scripts/apply-sql.mjs supabase/velora_donations.sql

create table if not exists public.velora_donations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  name text not null,
  quantity numeric,
  created_by text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists velora_donations_name_idx on public.velora_donations (name);

alter table public.velora_donations enable row level security;

drop policy if exists "open access" on public.velora_donations;
create policy "open access" on public.velora_donations
  for all to anon, authenticated using (true) with check (true);

grant select, insert, update, delete on public.velora_donations to anon, authenticated;
grant all on public.velora_donations to service_role;

-- Reuse the shared updated_at trigger if it exists.
do $$
begin
  if exists (select 1 from pg_proc where proname = 'touch_updated_at') then
    drop trigger if exists velora_donations_touch_updated_at on public.velora_donations;
    create trigger velora_donations_touch_updated_at
      before update on public.velora_donations
      for each row execute function public.touch_updated_at();
  end if;
end $$;

notify pgrst, 'reload schema';
