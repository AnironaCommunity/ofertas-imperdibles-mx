import {CAMPOS_DISENO,normalizarDiseno} from '../lib/diseno-tarjetas.js';
const $=id=>document.getElementById(id);
let clave=sessionStorage.getItem('adminPassword')||'',estado=null,ocupado=false,sucio=false;
const acciones=['propuesta','guardar','publicar','descartar','restaurar','recargar'];
function mensaje(texto,error=false){$('mensaje').textContent=texto;$('mensaje').classList.toggle('error',error);}
function leer(){const val={};for(const [k,f] of Object.entries(CAMPOS_DISENO))val[k]=f.tipo==='numero'?Number($('dt-'+k).value):$('dt-'+k).value;return normalizarDiseno(val);}
function botones(){for(const id of acciones)$(id).disabled=ocupado||!estado;$('publicar').disabled=ocupado||!estado||sucio;}
function controles(config){
  $('controles').replaceChildren();
  for(const [k,f] of Object.entries(CAMPOS_DISENO)){
    const label=document.createElement('label');
    label.textContent=f.etiqueta+(f.tipo==='numero'?(k==='sombra'?' (%)':' (px)'):'');
    const input=document.createElement(f.tipo==='opcion'?'select':'input');input.id='dt-'+k;
    if(f.tipo==='opcion'){for(const [valor,texto] of Object.entries(f.opciones)){const option=document.createElement('option');option.value=valor;option.textContent=texto;input.append(option);}}
    else{input.type=f.tipo==='numero'?'number':'color';if(f.tipo==='numero'){input.min=f.min;input.max=f.max;input.step=1;}}
    input.value=config[k];label.append(input);$('controles').append(label);
  }
}
function enviar(){if(!estado)return;try{const diseno=$('comparar').checked?estado.publicado:leer();$('preview').contentWindow?.postMessage({tipo:'diseno-tarjetas-preview',diseno},location.origin);}catch(e){mensaje(e.message,true);}}
async function api(action,body){const r=await fetch('/api/diseno-tarjetas?action='+action,{method:body?'POST':'GET',cache:'no-store',headers:{'Content-Type':'application/json','x-admin-password':clave},...(body?{body:JSON.stringify(body)}:{})});const data=await r.json();if(!r.ok)throw new Error(data.error||'No fue posible completar la acción.');return data;}
async function cargar(){ocupado=true;botones();mensaje('Cargando borrador privado...');try{const data=await api('borrador');estado=data;sessionStorage.setItem('adminPassword',clave);controles(data.borrador);sucio=false;$('acceso').hidden=true;$('editor').hidden=false;if(!$('preview').getAttribute('src'))$('preview').src='/?vista_previa_tarjetas=1';enviar();mensaje('Borrador cargado. No se ha cambiado el diseño público.');}catch(e){estado=null;$('editor').hidden=true;$('acceso').hidden=false;$('preview').removeAttribute('src');mensaje(e.message,true);}finally{ocupado=false;botones();}}
$('login').addEventListener('submit',e=>{e.preventDefault();clave=$('clave').value; cargar();});
$('controles').addEventListener('submit',e=>e.preventDefault());
$('controles').addEventListener('input',()=>{try{sucio=JSON.stringify(leer())!==JSON.stringify(estado.borrador);mensaje(sucio?'Cambios sin guardar. Guarda el borrador antes de publicar.':'Borrador guardado.');enviar();}catch(e){sucio=true;mensaje(e.message,true);}botones();});
async function ejecutar(action){if(!estado||ocupado)return;ocupado=true;botones();mensaje('Procesando...');try{const body={revision:estado.revision};if(action==='guardar')body.diseno=leer();estado=await api(action,body);controles(estado.borrador);sucio=false;enviar();mensaje(action==='publicar'?'Diseño publicado. Los visitantes lo verán al abrir o recargar la página.':action==='restaurar'?'Se restauró el diseño original para todos.':action==='descartar'?'Borrador restablecido al diseño publicado.':'Borrador guardado de forma privada.');}catch(e){mensaje(e.message,true);}finally{ocupado=false;botones();}}
for(const action of ['guardar','publicar','descartar','restaurar'])$(action).addEventListener('click',()=>ejecutar(action));
$('recargar').addEventListener('click',cargar);
$('comparar').addEventListener('change',enviar);
$('ancho').addEventListener('change',()=>{$('preview').style.width=$('ancho').value+'px';});
$('preview').addEventListener('load',enviar);
window.addEventListener('message',event=>{if(event.origin===location.origin&&event.source===$('preview').contentWindow&&event.data?.tipo==='diseno-tarjetas-listo')enviar();});
$('salir').addEventListener('click',()=>{clave='';estado=null;sucio=false;sessionStorage.removeItem('adminPassword');$('preview').src='about:blank';$('preview').removeAttribute('src');$('controles').replaceChildren();$('clave').value='';$('editor').hidden=true;$('acceso').hidden=false;mensaje('Sesión cerrada.');botones();});
window.addEventListener('beforeunload',e=>{if(sucio){e.preventDefault();e.returnValue='';}});
if(clave)cargar();

$('propuesta').addEventListener('click',()=>{
  if(!estado||ocupado)return;
  $('dt-plantilla').value='logotipo';$('dt-columnasMovil').value='2';$('comparar').checked=false;
  sucio=JSON.stringify(leer())!==JSON.stringify(estado.borrador);botones();enviar();
  mensaje('Propuesta cargada solo en tu vista previa. Guarda el borrador y publica cuando estés conforme.');
});
