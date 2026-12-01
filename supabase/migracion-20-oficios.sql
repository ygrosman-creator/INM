-- Oficios: cada oficio que ingresa, con su archivo y la respuesta enviada.
-- Los oficios del mismo tema se muestran juntos como una cadena (la página los agrupa por el tema).
-- Lo ven admin, editor y lector (como el resto de inmuebles); lo modifican admin y editor.
-- Ejecutar UNA vez en el SQL Editor.

create table if not exists public.oficios(
  id uuid primary key default gen_random_uuid(), created_at timestamptz default now(),
  fecha_ingreso date default current_date,
  tema text not null,
  adjuntos jsonb not null default '[]',   -- [{id,url,name,fecha}] en el depósito "adjuntos"
  fecha_respuesta date,
  enviada_desde text,
  respuesta text,
  por text);
create index if not exists oficios_tema on public.oficios (lower(tema));

alter table public.oficios enable row level security;
drop policy if exists "leer" on public.oficios;
drop policy if exists "escribir" on public.oficios;
create policy "leer" on public.oficios for select to authenticated using (public.es_personal());
create policy "escribir" on public.oficios for all to authenticated using (public.puede_editar()) with check (public.puede_editar());
drop trigger if exists auditar_oficios on public.oficios;
create trigger auditar_oficios after insert or update or delete on public.oficios for each row execute function public.auditar();
do $$ begin
  if not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and tablename = 'oficios') then
    alter publication supabase_realtime add table public.oficios;
  end if;
end $$;

notify pgrst, 'reload schema';
select count(*) as oficios from public.oficios;
