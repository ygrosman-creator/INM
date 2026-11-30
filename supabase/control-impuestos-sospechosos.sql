-- Control (solo lectura): impuestos pagados desde noviembre 2026 cuyo importe es
-- 5 veces o más el importe habitual de ese mismo impuesto (posible cero de más).
-- "habitual" = la mediana de los demás períodos cargados de ese impuesto.
select pr.direccion                               as inmueble,
       i.concepto                                 as impuesto,
       to_char(ip.periodo, 'MM/YYYY')             as periodo,
       ip.importe                                 as importe_cargado,
       round(m.mediana::numeric, 2)               as importe_habitual,
       round(ip.importe / nullif(m.mediana, 0), 1) as veces_mas,
       ip.fecha_pago
from public.impuestos_periodos ip
join public.impuestos i on i.id = ip.impuesto
left join public.propiedades pr on pr.id = i.inmueble
cross join lateral (
  select percentile_cont(0.5) within group (order by x.importe) as mediana
  from public.impuestos_periodos x
  where x.impuesto = ip.impuesto and x.id <> ip.id and x.importe > 0
) m
where ip.pagado
  and ip.importe > 0
  and coalesce(ip.fecha_pago, ip.periodo) >= '2026-11-01'
  and ip.importe >= 5 * m.mediana
order by ip.importe desc;
