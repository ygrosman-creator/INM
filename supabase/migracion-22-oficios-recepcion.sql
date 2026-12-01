-- Oficios: tilde de "Confirmación de recepción" de la respuesta enviada. Ejecutar UNA vez.
alter table public.oficios add column if not exists recepcion_confirmada boolean not null default false;
notify pgrst, 'reload schema';
select count(*) as oficios from public.oficios;
