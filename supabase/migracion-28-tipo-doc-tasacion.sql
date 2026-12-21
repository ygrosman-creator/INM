-- Nuevo tipo de documento: Tasación (aparece en el desplegable al adjuntar documentos)
insert into opciones(lista, valor, orden) values ('tipo_documento','Tasación',15)
on conflict (lista, valor) do nothing;

select valor, orden from opciones where lista = 'tipo_documento' order by orden;
