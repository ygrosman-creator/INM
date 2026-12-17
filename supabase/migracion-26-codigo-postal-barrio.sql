-- Inmuebles: código postal y barrio (para ubicar el inmueble y abrirlo en Google Maps).
-- Ejecutar UNA vez en el SQL Editor.
alter table public.propiedades add column if not exists codigo_postal text;
alter table public.propiedades add column if not exists barrio text;
