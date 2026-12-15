-- Velora — petits réglages (ex. prix d'une seule montre en gros).
-- Run once in the Supabase SQL editor, or via scripts/apply-velora-settings.mjs:
-- https://supabase.com/dashboard/project/urkumpgexcdszbdtybmi/sql/new

create table if not exists public.velora_settings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  key text not null unique,
  value numeric,
  created_by text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.velora_settings enable row level security;

drop policy if exists "open access" on public.velora_settings;
create policy "open access" on public.velora_settings
  for all to anon, authenticated using (true) with check (true);

grant select, insert, update, delete on public.velora_settings to anon, authenticated;
grant all on public.velora_settings to service_role;

do $$
begin
  if exists (select 1 from pg_proc where proname = 'touch_updated_at') then
    drop trigger if exists velora_settings_touch_updated_at on public.velora_settings;
    create trigger velora_settings_touch_updated_at
      before update on public.velora_settings
      for each row execute function public.touch_updated_at();
  end if;
end $$;

-- Prix d'une seule montre en gros (DZD), repris de la note de dépense existante.
insert into public.velora_settings (key, value, created_by)
values ('gros_price', 2822.2, 'init')
on conflict (key) do nothing;

-- Quantité d'articles en stock au départ (50 montres achetées pour 141110 DZD).
insert into public.velora_settings (key, value, created_by)
values ('stock_qty', 50, 'init')
on conflict (key) do nothing;

notify pgrst, 'reload schema';
