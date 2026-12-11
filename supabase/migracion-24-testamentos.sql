-- Testamentos: cada caso testamentario, con el testador, un contacto alternativo, los inmuebles del legado,
-- los archivos (copia del testamento, partida de defunción, declaratoria…), notas y la bitácora de seguimiento.
-- Lo ven admin, editor y lector; lo modifican admin y editor (igual que Oficios y Cartas documento).
-- Ejecutar UNA vez en el SQL Editor.

create table if not exists public.testamentos(
  id uuid primary key default gen_random_uuid(), created_at timestamptz default now(),
  estado text not null default 'Activo' check (estado in ('Activo','En sucesión','Ejecutado','Archivado')),
  inmuebles uuid[] not null default '{}',          -- inmuebles del legado (propiedades.id)
  -- Testador
  testador_persona uuid references public.personas(id) on delete set null,   -- si está cargado en Personas
  testador_nombre text,
  testador_dni text,
  testador_nacimiento date,
  testador_fallecimiento date,
  testador_tel text,
  testador_mail text,
  fecha_testamento date,
  escribania text,                                 -- escribanía, registro, protocolo, folio
  -- Contacto alternativo / referente
  alt_nombre text,
  alt_relacion text,                               -- albacea, familiar, abogado, escribano, apoderado…
  alt_tel text,
  alt_mail text,
  -- Archivos, notas y seguimiento
  adjuntos jsonb not null default '[]',            -- [{id,url,name,fecha}]
  notas text,
  bitacora jsonb not null default '[]',            -- [{id,f,por,t,rec,hecho}] f = fecha y hora, rec = próximo recordatorio
  por text);

alter table public.testamentos enable row level security;
drop policy if exists "leer" on public.testamentos;
drop policy if exists "escribir" on public.testamentos;
create policy "leer" on public.testamentos for select to authenticated using (public.es_personal());
create policy "escribir" on public.testamentos for all to authenticated using (public.puede_editar()) with check (public.puede_editar());
drop trigger if exists auditar_testamentos on public.testamentos;
create trigger auditar_testamentos after insert or update or delete on public.testamentos for each row execute function public.auditar();
do $$ begin
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and tablename = 'testamentos') then
    alter publication supabase_realtime add table public.testamentos;
  end if;
end $$;
notify pgrst, 'reload schema';
select 'testamentos='||count(*)||' policies='||(select count(*) from pg_policies where tablename='testamentos') as r from public.testamentos;
