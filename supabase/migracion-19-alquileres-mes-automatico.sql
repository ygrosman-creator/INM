-- Alquileres: fila del mes automática + importe actualizado al aplicar un ajuste.
--  1) El día 1 de cada mes (00:05 hora Argentina) se agrega, para cada contrato vigente,
--     la fila del mes en "alquiler_pagos" con el monto actual del contrato (sin marcar como pagada).
--  2) Cuando se aplica un ajuste (se registra en contratos_ajustes), la fila de ese mes y las
--     siguientes que todavía NO estén cobradas pasan al monto nuevo.
-- Ejecutar UNA vez en el SQL Editor.

create or replace function public.crear_meses_alquiler(p_mes date default null)
returns integer language plpgsql security definer set search_path = public as $$
declare m date := date_trunc('month', coalesce(p_mes, (now() at time zone 'America/Argentina/Buenos_Aires')::date))::date;
        n integer;
begin
  insert into alquiler_pagos (contrato, periodo, importe)
  select c.id, m, c.monto
  from contratos c
  where c.activo is distinct from false
    and c.monto is not null
    and (c.inicio is null or c.inicio < (m + interval '1 month')::date)
    and (c.fin is null or c.fin >= m)
  on conflict (contrato, periodo) do nothing;
  get diagnostics n = row_count;
  return n;
end $$;

create or replace function public.ajuste_actualiza_meses() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  if new.monto_nuevo is not null and new.fecha is not null then
    update alquiler_pagos
       set importe = new.monto_nuevo
     where contrato = new.contrato
       and periodo >= date_trunc('month', new.fecha)::date
       and pagado is not true;
  end if;
  return new;
end $$;

drop trigger if exists ajuste_actualiza_meses on public.contratos_ajustes;
create trigger ajuste_actualiza_meses after insert on public.contratos_ajustes
  for each row execute function public.ajuste_actualiza_meses();

-- Todos los días 1 a las 03:05 UTC (00:05 en Argentina)
do $$ begin
  perform cron.unschedule('alquileres-fila-del-mes') where exists (select 1 from cron.job where jobname = 'alquileres-fila-del-mes');
  perform cron.schedule('alquileres-fila-del-mes', '5 3 1 * *', 'select public.crear_meses_alquiler()');
end $$;

-- Ya mismo: el mes actual (si una fila ya existía, no se toca)
select public.crear_meses_alquiler() as filas_agregadas_este_mes;
