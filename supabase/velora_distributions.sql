-- Velora — articles distribués (nom, quantité, prix).
-- Run once in the Supabase SQL editor, or via scripts/apply-velora-distributions.mjs:
-- https://supabase.com/dashboard/project/urkumpgexcdszbdtybmi/sql/new
--
-- Same conventions as the other tables: uuid id, created_by / created_at /
-- updated_at, and the "open access" policy used across the project.

create table if not exists public.velora_distributions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  name text not null,
  quantity numeric,
  price numeric,
  created_by text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists velora_distributions_name_idx on public.velora_distributions (name);

alter table public.velora_distributions enable row level security;

drop policy if exists "open access" on public.velora_distributions;
create policy "open access" on public.velora_distributions
  for all to anon, authenticated using (true) with check (true);

grant select, insert, update, delete on public.velora_distributions to anon, authenticated;
grant all on public.velora_distributions to service_role;

-- Reuse the shared updated_at trigger if it exists.
do $$
begin
  if exists (select 1 from pg_proc where proname = 'touch_updated_at') then
    drop trigger if exists velora_distributions_touch_updated_at on public.velora_distributions;
    create trigger velora_distributions_touch_updated_at
      before update on public.velora_distributions
      for each row execute function public.touch_updated_at();
  end if;
end $$;

notify pgrst, 'reload schema';
