-- Testamentos: tipo (Ológrafo / Por escritura) y dirección del bien tal como figura en el testamento
-- (sirve aunque el bien todavía no esté cargado como inmueble).
-- Ejecutar UNA vez en el SQL Editor.
alter table public.testamentos add column if not exists tipo text check (tipo in ('Ológrafo','Por escritura'));
alter table public.testamentos add column if not exists direccion text;
