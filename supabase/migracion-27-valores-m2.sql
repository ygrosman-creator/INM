-- Valores de referencia del m² para el gráfico "Capital estimado" (se actualizan solos desde la app)
create table if not exists public.valores_m2(
  clave text primary key,            -- 'caba' (IDECBA) o 'gba' (Zonaprop, carga manual)
  datos jsonb not null,
  actualizado timestamptz not null default now());
alter table public.valores_m2 enable row level security;
create policy "leer" on public.valores_m2 for select to authenticated using (true);
create policy "escribir" on public.valores_m2 for all to authenticated using (public.puede_editar()) with check (public.puede_editar());
