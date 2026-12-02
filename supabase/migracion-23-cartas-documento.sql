-- Cartas documento: las que AMIA envía y las que recibe, encadenadas por destinatario (o remitente, si nos la mandaron).
-- Lo ven admin, editor y lector; lo modifican admin y editor (igual que Oficios).
-- Ejecutar UNA vez en el SQL Editor.

create table if not exists public.cartas_documento(
  id uuid primary key default gen_random_uuid(), created_at timestamptz default now(),
  tipo text not null check (tipo in ('enviada','recibida')),
  destinatario text not null,          -- a quién se la mandamos, o quién nos la mandó (es el título de la cadena)
  fecha date,                          -- fecha de envío (enviada) o de ingreso (recibida)
  adjuntos jsonb not null default '[]',
  notas text,
  -- solo para las que enviamos
  solicitante text,
  nro_seguimiento text,
  fecha_notificacion date,
  estado_entrega text,                 -- Entregada, Plazo vencido, Rechazada, Retorno remitente, Se mudó u Otros
  estado_otro text,                    -- texto libre cuando el estado es "Otros"
  -- ¿se responde?  'si' = sigue la cadena · 'no' = se cierra
  se_responde text check (se_responde in ('si','no')),
  por text);
create index if not exists cartas_documento_dest on public.cartas_documento (lower(destinatario));

alter table public.cartas_documento enable row level security;
drop policy if exists "leer" on public.cartas_documento;
drop policy if exists "escribir" on public.cartas_documento;
create policy "leer" on public.cartas_documento for select to authenticated using (public.es_personal());
create policy "escribir" on public.cartas_documento for all to authenticated using (public.puede_editar()) with check (public.puede_editar());
drop trigger if exists auditar_cartas_documento on public.cartas_documento;
create trigger auditar_cartas_documento after insert or update or delete on public.cartas_documento for each row execute function public.auditar();
do $$ begin
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and tablename = 'cartas_documento') then
    alter publication supabase_realtime add table public.cartas_documento;
  end if;
end $$;
notify pgrst, 'reload schema';
select 'cartas='||count(*)||' policies='||(select count(*) from pg_policies where tablename='cartas_documento') as r from public.cartas_documento;
