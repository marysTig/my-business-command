-- Velora — une nouvelle commande ne demande que client, article, montant et note.
-- Les colonnes obligatoires ont donc une valeur par défaut.

alter table public.velora_orders alter column currency set default 'DZD';
alter table public.velora_orders alter column status set default 'New';
alter table public.velora_orders alter column financing_status set default 'None';

-- Remplace les valeurs nulles éventuelles avant de garder des colonnes saines.
update public.velora_orders set currency = 'DZD' where currency is null;
update public.velora_orders set status = 'New' where status is null;
update public.velora_orders set financing_status = 'None' where financing_status is null;

notify pgrst, 'reload schema';
