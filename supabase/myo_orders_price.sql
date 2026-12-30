-- MYO — ajoute le prix d'une commande.
-- Exécuter dans l'éditeur SQL Supabase :
-- https://supabase.com/dashboard/project/urkumpgexcdszbdtybmi/sql/new

alter table public.myo_orders
  add column if not exists price numeric default 0;

notify pgrst, 'reload schema';
