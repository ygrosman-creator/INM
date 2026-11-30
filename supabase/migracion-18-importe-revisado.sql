-- Impuestos: "Está bien" en los importes marcados para revisar.
-- Guarda el importe que alguien confirmó como correcto. Si después se cambia el importe,
-- deja de coincidir y la página lo vuelve a revisar.
alter table public.impuestos_periodos add column if not exists importe_revisado numeric;
notify pgrst, 'reload schema';
select count(*) as periodos, count(importe_revisado) as revisados from public.impuestos_periodos;
