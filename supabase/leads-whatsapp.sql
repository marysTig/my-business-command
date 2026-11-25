-- Leads — résultat du contrôle WhatsApp, enregistré une seule fois.
-- À exécuter une fois dans l'éditeur SQL de Supabase : le CLI ne peut pas faire
-- de DDL sur ce projet.
--
--   null   : jamais vérifié
--   'yes'  : le numéro a bien un compte WhatsApp
--   'no'   : le numéro n'a pas WhatsApp (ou n'est pas joignable)
--
-- Tant que ce script n'a pas tourné, le dashboard fonctionne normalement : la
-- colonne « WhatsApp vérifié » affiche seulement « SQL à exécuter ».

alter table public.leads add column if not exists whatsapp_status text;

create index if not exists leads_whatsapp_status_idx on public.leads (whatsapp_status);
