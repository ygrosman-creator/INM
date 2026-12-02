// Arma demo.html (demo pública de Necesidades y Donaciones) a partir de index.html.
// Uso:  node demo/armar-demo.js      (desde la carpeta del proyecto)
// La demo NO se conecta a Supabase: usa datos inventados (demo-mock.js) que viven solo en la pestaña.
const fs = require('fs'), path = require('path');
const raiz = path.resolve(__dirname, '..');
let h = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8');
const mock = fs.readFileSync(path.join(__dirname, 'demo-mock.js'), 'utf8');

function cambiar(viejo, nuevo, veces = 1) {
  const n = h.split(viejo).length - 1;
  if (n !== veces) throw new Error(`Esperaba ${veces} vez/veces y encontré ${n}: ${viejo.slice(0, 80)}`);
  h = h.split(viejo).join(nuevo);
}

// 1) Sin Supabase ni claves: se reemplaza por la base de mentira
cambiar('<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"></script>', '');
cambiar('<script src="config.js"></script>', '<script>window.CFG={url:"",key:""};</script>\n<script>\n' + mock + '\n</script>');
cambiar('const sb=supabase.createClient(CFG.url,CFG.key);', 'const sb=window.DEMOSB;');

// Ningún mail real dentro de la demo
h = h.replace(/[A-Za-z0-9._%+-]+@amia\.org\.ar/g, 'admin@demo.org');

// 2) Solo la sección Donaciones
h = h.replace(/^const TT=\(\)=>.*$/m, "const TT=()=>[['don','Donaciones',vDon]];");
if (!h.includes("const TT=()=>[['don','Donaciones',vDon]];")) throw new Error('No se pudo limitar a Donaciones');

// 3) Título de la pestaña
h = h.replace(/<title>[^<]*<\/title>/, '<title>Demo · Necesidades y Donaciones · AMIA</title><meta name="robots" content="noindex">');

// 4) Franja de DEMO arriba de todo, con selector de rol y reinicio
const css = `
#demobar{background:#D60270;color:#fff;font:14px/1.4 "Open Sans",Arial,sans-serif;position:sticky;top:0;z-index:60;box-shadow:0 2px 8px rgba(0,0,0,.15)}
#demobar .in{max-width:1500px;margin:0 auto;padding:8px 16px;display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px}
#demobar b{font-family:Roboto,Arial,sans-serif;letter-spacing:.04em}
#demobar .roles{display:inline-flex;background:rgba(255,255,255,.18);border-radius:999px;padding:3px}
#demobar .roles button,#demobar .rst{border:0;background:none;color:#fff;font:600 13px "Open Sans",Arial;padding:6px 14px;border-radius:999px;cursor:pointer}
#demobar .roles button.on{background:#fff;color:#D60270}
#demobar .rst{border:1px solid rgba(255,255,255,.7)}
#demobar details{flex-basis:100%}#demobar summary{cursor:pointer;font-weight:700}
#demobar ol{margin:6px 0 4px;padding-left:22px}#demobar li{margin:2px 0}
/* en la demo no hay buscador general, menú, nombre ni salir */
#srch,.hdr-r [data-v="ini"],#me,#out,.mwrap{display:none!important}
`;
// (la primera aparición es la de la página; la otra está dentro del código de imprimir)
const ancla = '</style></head><body>', pos = h.indexOf(ancla);
if (pos < 0) throw new Error('No encontré el comienzo de la página');
h = h.slice(0, pos) + css + ancla + `
<div id="demobar" class="noprint"><div class="in">
 <b>DEMO</b><span>Datos inventados para mostrar cómo funciona. Lo que cargues queda solo en esta pestaña.</span>
 <span>Ver como:</span>
 <span class="roles"><button type="button" data-demo="admin">Administración</button><button type="button" data-demo="solicitante">Profesional que pide</button></span>
 <button type="button" class="rst" data-demo="reiniciar">Reiniciar demo</button>
 <details><summary>¿Cómo probarla?</summary><ol>
  <li><b>Profesional que pide:</b> en “Necesidades”, tocá <b>+ Nueva necesidad</b> y cargá lo que necesita una persona (puede ser más de un elemento).</li>
  <li>También puede cargar una <b>donación</b> que llegó, con la dirección donde retirarla.</li>
  <li><b>Administración:</b> en “Resumen” ve las <b>coincidencias</b> entre lo que se pide y lo que hay, y toca <b>Asignar</b>.</li>
  <li>Cuando se entrega, abre la donación y toca <b>Marcar entregada</b>. Todo queda registrado por persona.</li>
  <li>Cambiá de rol con los botones de arriba para ver qué puede hacer cada uno.</li>
 </ol></details>
</div></div>` + h.slice(pos + ancla.length);
cambiar('</script></body></html>', `
document.querySelectorAll('#demobar [data-demo]').forEach(b=>{const r=b.dataset.demo;if(r===DEMO.rol)b.classList.add('on');
  b.addEventListener('click',()=>r==='reiniciar'?DEMO.reiniciar():DEMO.ver(r))});
</script></body></html>`);

fs.writeFileSync(path.join(raiz, 'demo.html'), h);
console.log('demo.html listo:', (h.length / 1024).toFixed(0), 'KB');
