-- Oficios: espacio para notas (después de la respuesta enviada). Ejecutar UNA vez.
alter table public.oficios add column if not exists notas text;
notify pgrst, 'reload schema';
select count(*) as oficios from public.oficios;
