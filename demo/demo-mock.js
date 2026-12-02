// ===== DEMO de Necesidades y Donaciones =====
// Reemplaza a Supabase por una base de datos de mentira que vive solo en esta pestaña del navegador.
// Todos los datos son INVENTADOS. Nada se envía a ningún servidor ni se guarda en la base real.
(function(){
const Q=new URLSearchParams(location.search);
const ROLQ=Q.get('rol')==='solicitante'?'solicitante':'admin';
const USR={admin:{id:'u-admin',email:'coordinacion@demo.org'},solicitante:{id:'u-solicitante',email:'ana.torres@demo.org'}};
const UID=USR[ROLQ].id,MAIL=USR[ROLQ].email,KEY='demo-donaciones-v1';
let seq=1000;const id=()=>'x'+(seq++)+Math.random().toString(36).slice(2,6);const now=()=>new Date(Date.now()+seq).toISOString();
// fechas relativas a hoy, para que la demo nunca quede "vieja"
const dia=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
function inicial(){
 const els=[['Cama','Muebles'],['Colchón 1 plaza','Muebles'],['Colchón 2 plazas','Muebles'],['Mesa','Muebles'],['Mesa de luz','Muebles'],['Silla','Muebles'],['Sillón','Muebles'],['Placard','Muebles'],
  ['Heladera','Electrodomésticos'],['Cocina','Electrodomésticos'],['Lavarropas','Electrodomésticos'],['Microondas','Electrodomésticos'],['Estufa','Electrodomésticos'],['Televisor','Electrodomésticos'],['Ventilador','Electrodomésticos'],
  ['Ropa de cama','Otros'],['Vajilla','Otros']];
 const P=(o)=>({id:id(),created_at:now(),fecha:dia(-30),apellido:'',nombre:'',telefono:'',domicilio:'',localidad:'',elemento:'',cantidad:'1',detalle:'',prioridad:'media',estado:'pendiente',profesional:'',donacion_id:null,fecha_entrega:null,notas:'',created_by:'u-otro',...o});
 const D=(o)=>({id:id(),created_at:now(),fecha:dia(-20),elemento:'',cantidad:'1',detalle:'',estado_producto:'Bueno',donante_apellido:'',donante_nombre:'',donante_telefono:'',donante_domicilio:'',estado:'disponible',necesidad_id:null,destino_externo:'',fecha_entrega:null,notas:'',created_by:'u-otro',...o});
 const nec=[
  P({id:'n1',apellido:'Fernández',nombre:'Rosa',telefono:'11 4000-0001',domicilio:'Calle Falsa 123',localidad:'CABA',elemento:'Heladera',prioridad:'alta',profesional:'MG',fecha:dia(-25),notas:'Vive sola, la heladera actual no enfría.'}),
  P({id:'n2',apellido:'Fernández',nombre:'Rosa',telefono:'11 4000-0001',domicilio:'Calle Falsa 123',localidad:'CABA',elemento:'Colchón 1 plaza',prioridad:'media',profesional:'MG',fecha:dia(-25)}),
  P({id:'n3',apellido:'Romero',nombre:'Carlos',telefono:'11 4000-0002',domicilio:'Av. Siempreviva 742',localidad:'Avellaneda',elemento:'Cocina',prioridad:'alta',profesional:'JP',fecha:dia(-40),estado:'asignada',donacion_id:'d2'}),
  P({id:'n4',apellido:'Romero',nombre:'Carlos',telefono:'11 4000-0002',domicilio:'Av. Siempreviva 742',localidad:'Avellaneda',elemento:'Silla',cantidad:'4',prioridad:'baja',profesional:'JP',fecha:dia(-40)}),
  P({id:'n5',apellido:'Díaz',nombre:'Marta',telefono:'11 4000-0003',localidad:'Lanús',elemento:'Lavarropas',prioridad:'alta',profesional:'MG',fecha:dia(-60),estado:'entregada',donacion_id:'d3',fecha_entrega:dia(-35)}),
  P({id:'n6',apellido:'Sosa',nombre:'Luis',telefono:'11 4000-0004',localidad:'CABA',elemento:'Mesa',prioridad:'media',profesional:'AT',fecha:dia(-12),created_by:'u-solicitante'}),
  P({id:'n7',apellido:'Benítez',nombre:'Laura',telefono:'11 4000-0005',domicilio:'Pasaje Ejemplo 45',localidad:'Quilmes',elemento:'Estufa',prioridad:'alta',profesional:'AT',fecha:dia(-5),created_by:'u-solicitante',notas:'Tiene dos hijos chicos.'}),
  P({id:'n8',apellido:'Benítez',nombre:'Laura',telefono:'11 4000-0005',domicilio:'Pasaje Ejemplo 45',localidad:'Quilmes',elemento:'Ropa de cama',cantidad:'2',prioridad:'media',profesional:'AT',fecha:dia(-5),created_by:'u-solicitante'})];
 const don=[
  D({id:'d1',elemento:'Heladera',detalle:'Con freezer, 300 L',donante_apellido:'Familia Ejemplo',donante_telefono:'11 5000-0001',donante_domicilio:'Av. Demo 1500, CABA',fecha:dia(-8),notas:'Retirar de lunes a viernes por la tarde.'}),
  D({id:'d2',elemento:'Cocina',detalle:'4 hornallas',donante_apellido:'Gómez',donante_nombre:'Pedro',donante_domicilio:'Calle Prueba 900, Avellaneda',fecha:dia(-15),estado:'asignada',necesidad_id:'n3'}),
  D({id:'d3',elemento:'Lavarropas',detalle:'Carga frontal',donante_apellido:'López',donante_nombre:'Inés',fecha:dia(-45),estado:'entregada',necesidad_id:'n5',fecha_entrega:dia(-35)}),
  D({id:'d4',elemento:'Silla',cantidad:'4',detalle:'De madera',donante_apellido:'Empresa Demo S.A.',donante_domicilio:'Parque Industrial 10, Lanús',fecha:dia(-6),estado_producto:'Muy bueno'}),
  D({id:'d5',elemento:'Colchón 1 plaza',donante_apellido:'Ruiz',donante_nombre:'Sofía',donante_domicilio:'Calle Muestra 321, CABA',fecha:dia(-3),estado_producto:'Nuevo'}),
  D({id:'d6',elemento:'Mesa de luz',donante_apellido:'Herrera',donante_nombre:'Pablo',fecha:dia(-10)}),
  D({id:'d7',elemento:'Ropa de cama',cantidad:'6',detalle:'Juegos de sábanas',donante_apellido:'Grupo Solidario Demo',fecha:dia(-50),estado:'entregada',destino_externo:'Hogar de ancianos (ejemplo)',fecha_entrega:dia(-40)}),
  D({id:'d8',elemento:'Microondas',donante_apellido:'Castro',donante_nombre:'Julia',fecha:dia(-2),estado_producto:'Bueno'})];
 return{
  perfiles:[{user_id:'u-admin',email:USR.admin.email,rol:'admin'},{user_id:'u-solicitante',email:USR.solicitante.email,rol:'solicitante'}],
  elementos:els.map(([n,r])=>({id:id(),created_at:now(),nombre:n,rubro:r,activo:true})),
  equipo:[{id:id(),created_at:now(),iniciales:'MG',apellido:'Gómez',nombre:'María',sector:'Personas mayores',ubicacion:'',interno:'1201',mail:'maria.gomez@demo.org',activo:true},
   {id:id(),created_at:now(),iniciales:'JP',apellido:'Paz',nombre:'Julián',sector:'Familias',ubicacion:'',interno:'1202',mail:'julian.paz@demo.org',activo:true},
   {id:id(),created_at:now(),iniciales:'AT',apellido:'Torres',nombre:'Ana',sector:'Infancias',ubicacion:'',interno:'1203',mail:USR.solicitante.email,activo:true}],
  necesidades:nec,donaciones:don}}
let T;try{T=JSON.parse(sessionStorage.getItem(KEY)||'null')}catch(e){}
if(!T||!T.necesidades)T=inicial();
const guardar=()=>{try{sessionStorage.setItem(KEY,JSON.stringify(T))}catch(e){}};guardar();
window.DEMO={rol:ROLQ,reiniciar(){try{sessionStorage.removeItem(KEY)}catch(e){}location.reload()},ver(r){const u=new URL(location.href);u.searchParams.set('rol',r);location.href=u.toString()}};
// Permisos iguales a los de la base real: el solicitante carga y corrige lo suyo pendiente; solo administración asigna, entrega y borra
const puede=(op,t,r)=>{if(ROLQ==='admin')return true;if(!['necesidades','donaciones'].includes(t))return op==='select';
  if(op==='insert'||op==='select')return true;if(op==='delete')return false;
  return r&&r.created_by===UID&&r.estado===(t==='necesidades'?'pendiente':'disponible')};
function q(t){const st={t,op:'select',f:[],single:0,maybe:0};const b={
  select(){return b},order(){return b},range(a,z){st.rg=[a,z];return b},eq(c,v){st.f.push([c,v]);return b},neq(){return b},in(){return b},limit(){return b},
  maybeSingle(){st.maybe=1;return b},single(){st.single=1;return b},
  insert(rows){st.op='insert';st.rows=Array.isArray(rows)?rows:[rows];return b},upsert(rows){st.op='insert';st.rows=Array.isArray(rows)?rows:[rows];return b},
  update(o){st.op='update';st.o=o;return b},delete(){st.op='delete';return b},
  then(res,rej){try{res(run())}catch(e){rej(e)}}};
 function run(){const tab=T[t]||(T[t]=[]);const m=r=>st.f.every(([c,v])=>r[c]===v);
  if(st.op==='select'){let d=tab.filter(m).map(r=>({...r}));if(st.rg)d=d.slice(st.rg[0],st.rg[1]+1);if(st.maybe||st.single)return{data:d[0]||null,error:null};return{data:d,error:null}}
  if(st.op==='insert'){if(!puede('insert',t))return{data:null,error:{message:'Tu usuario no tiene permiso para esto.'}};
   const ins=st.rows.map(r=>({id:id(),created_at:now(),created_by:UID,estado:t==='necesidades'?'pendiente':t==='donaciones'?'disponible':undefined,destino_externo:'',...r}));tab.push(...ins);guardar();
   return{data:st.single?{id:ins[0].id}:ins.map(r=>({id:r.id})),error:null}}
  if(st.op==='update'){const rs=tab.filter(r=>m(r)&&puede('update',t,r));rs.forEach(r=>Object.assign(r,st.o));guardar();return{data:rs.map(r=>({id:r.id})),error:null}}
  if(st.op==='delete'){const rs=tab.filter(r=>m(r)&&puede('delete',t,r));rs.forEach(r=>tab.splice(tab.indexOf(r),1));guardar();return{data:rs.map(r=>({id:r.id})),error:null}}}
 return b}
const N=x=>T.necesidades.find(n=>n.id===x),Dn=x=>T.donaciones.find(d=>d.id===x);
window.DEMOSB={from:q,
 functions:{invoke:async()=>({error:{message:'No disponible en la demo'}})},
 channel(){const c={on(){return c},subscribe(){return c}};return c},removeChannel(){},
 rpc(name,a){return Promise.resolve((()=>{if(ROLQ!=='admin')return{error:{message:'Solo un administrador puede hacer esto.'}};
  if(name==='asignar'){const d=Dn(a.p_donacion),n=N(a.p_necesidad);if(!d||d.estado!=='disponible')return{error:{message:'La donación ya no está disponible'}};d.estado='asignada';d.necesidad_id=n.id;n.estado='asignada';n.donacion_id=d.id}
  if(name==='entregar'){const d=Dn(a.p_donacion);d.estado='entregada';d.fecha_entrega=a.p_fecha;const n=N(d.necesidad_id);if(n){n.estado='entregada';n.fecha_entrega=a.p_fecha}}
  if(name==='entregar_externo'){const d=Dn(a.p_donacion);d.estado='entregada';d.destino_externo=a.p_destino;d.fecha_entrega=a.p_fecha}
  if(name==='deshacer_asignacion'){const d=Dn(a.p_donacion),n=N(d.necesidad_id);d.estado='disponible';d.necesidad_id=null;if(n){n.estado='pendiente';n.donacion_id=null}}
  guardar();return{data:null,error:null}})())},
 auth:{getUser:async()=>({data:{user:{id:UID,email:MAIL,user_metadata:{}}}}),getSession:async()=>({data:{session:{user:{id:UID,email:MAIL}}}}),
  updateUser:async()=>({data:{},error:null}),signOut:async()=>({}),signInWithPassword:async()=>({error:{message:'No disponible en la demo'}}),onAuthStateChange(){return{data:{subscription:{unsubscribe(){}}}}}},
 storage:{from(){return{upload:async()=>({error:{message:'No disponible en la demo'}}),createSignedUrl:async()=>({data:null,error:{message:'No disponible en la demo'}})}}}};
})();
