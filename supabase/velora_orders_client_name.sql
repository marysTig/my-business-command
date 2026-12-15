-- Velora — le nom du client d'une commande est un simple texte (client_name).
-- La table velora_clients n'est plus utilisée par l'interface.

alter table public.velora_orders add column if not exists client_name text;

-- Reprend le nom des commandes déjà liées à un client.
update public.velora_orders o
set client_name = c.name
from public.velora_clients c
where o.client_id = c.id::text
  and (o.client_name is null or o.client_name = '');

notify pgrst, 'reload schema';
