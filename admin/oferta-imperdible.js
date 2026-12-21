import {MARCA_OFERTA_IMPERDIBLE,esOfertaImperdible,informacionOferta,enlaceOferta} from '../lib/oferta-imperdible.js';
const $=id=>document.getElementById(id);let clave=sessionStorage.getItem('adminPassword')||'',items=[],imagenActual='',ocupado=false;
function mensaje(texto,error=false){$('mensaje').textContent=texto;$('mensaje').classList.toggle('error',error);}
function bloquear(valor){ocupado=valor;$('campos').disabled=valor;$('recargar').disabled=valor;for(const b of $('lista').querySelectorAll('button'))b.disabled=valor;}
async function api(path,options={}){const r=await fetch(path,{...options,cache:'no-store',headers:{'Content-Type':'application/json','x-admin-password':clave,...options.headers}});const data=await r.json();if(!r.ok)throw new Error(data.error||'No fue posible completar la operación.');return data;}
function limpiar(){if(ocupado)return;$('oferta-form').reset();$('oferta-id').value='';imagenActual='';$('imagen-preview').hidden=true;$('imagen-preview').removeAttribute('src');$('form-titulo').textContent='Nueva oferta';}
function editar(item){if(ocupado)return;limpiar();$('oferta-id').value=item.id;$('titulo').value=item.titulo||'';$('informacion').value=informacionOferta(item);$('precio').value=item.precio_publicado||'';$('enlace').value=enlaceOferta(item);$('orden').value=Number(item.orden)||0;$('activo').checked=item.activo!==false;imagenActual=item.imagen_url||'';$('imagen-preview').src=imagenActual;$('imagen-preview').hidden=!imagenActual;$('form-titulo').textContent='Editar oferta';$('titulo').focus();}
function pintar(){
 $('lista').replaceChildren();if(!items.length){$('lista').textContent='Aún no has agregado ofertas a este banner.';return;}
 for(const item of items){const row=document.createElement('article'),title=document.createElement('strong'),info=document.createElement('p'),edit=document.createElement('button'),toggle=document.createElement('button');
  title.textContent=item.titulo;info.textContent=`${item.precio_publicado||'Sin precio'} · Orden ${item.orden||0} · ${item.activo===false?'Desactivada':'Activa'}`;edit.textContent='Editar';toggle.textContent=item.activo===false?'Activar':'Desactivar';edit.type=toggle.type='button';edit.addEventListener('click',()=>editar(item));
  toggle.addEventListener('click',async()=>{if(ocupado)return;bloquear(true);try{await api('/api/admin-publicidad',{method:'PUT',body:JSON.stringify({id:item.id,activo:item.activo===false})});await cargar();mensaje('Estado actualizado.');}catch(e){mensaje(e.message,true);}finally{bloquear(false);}});row.append(title,info,edit,document.createTextNode(' '),toggle);$('lista').append(row);
 }
}
async function cargar(){const data=await api('/api/admin-publicidad');items=(Array.isArray(data)?data:[]).filter(esOfertaImperdible).sort((a,b)=>(Number(a.orden)||0)-(Number(b.orden)||0)||Number(a.id)-Number(b.id));pintar();sessionStorage.setItem('adminPassword',clave);$('acceso').hidden=true;$('editor').hidden=false;}
async function abrir(){bloquear(true);try{await cargar();mensaje('Ofertas cargadas.');}catch(e){$('acceso').hidden=false;$('editor').hidden=true;mensaje(e.message,true);}finally{bloquear(false);}}
async function prepararImagen(file){
 if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>10*1024*1024)throw new Error('Selecciona una imagen PNG, JPG o WebP de hasta 10 MB.');
 const bmp=await createImageBitmap(file);try{const ratio=Math.min(1,1200/Math.max(bmp.width,bmp.height));const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(bmp.width*ratio));canvas.height=Math.max(1,Math.round(bmp.height*ratio));canvas.getContext('2d').drawImage(bmp,0,0,canvas.width,canvas.height);return canvas.toDataURL('image/webp',.85);}finally{bmp.close();}
}
$('login').addEventListener('submit',e=>{e.preventDefault();clave=$('clave').value;abrir();});$('nueva').addEventListener('click',limpiar);$('recargar').addEventListener('click',abrir);
$('salir').addEventListener('click',()=>{if(ocupado)return;clave='';items=[];sessionStorage.removeItem('adminPassword');limpiar();$('lista').replaceChildren();$('clave').value='';$('editor').hidden=true;$('acceso').hidden=false;mensaje('Sesión cerrada.');});
$('oferta-form').addEventListener('submit',async e=>{
 e.preventDefault();if(ocupado)return;
 const id=Number($('oferta-id').value),link=$('enlace').value.trim(),precio=$('precio').value.trim(),file=$('imagen').files[0];
 if(!enlaceOferta({enlace:link})){mensaje('Usa un enlace HTTPS de Mercado Libre o Amazon.',true);return;}
 if(!/^\$?\s*\d[\d,.\s]*$/.test(precio)){mensaje('Escribe un precio, por ejemplo $298.52.',true);return;}
 if(!file&&!imagenActual){mensaje('Selecciona la imagen del producto.',true);return;}
 const amazon=/amazon\.|amzn\.to/.test(new URL(link).hostname);
 const payload={titulo:$('titulo').value.trim(),descripcion:MARCA_OFERTA_IMPERDIBLE+' '+$('informacion').value.trim(),precio_publicado:precio.startsWith('$')?precio:'$'+precio,imagen_url:imagenActual,enlace_mercado_libre:amazon?'':link,enlace_amazon:amazon?link:'',plataforma:amazon?'amazon':'mercadolibre',secciones:['ofertas_dia'],activo:$('activo').checked,orden:Number($('orden').value)||0,...(id?{id}:{})};
 bloquear(true);mensaje('Guardando oferta...');
 try{if(file){const data_url=await prepararImagen(file);const image=await api('/api/admin-publicidad-imagen',{method:'POST',body:JSON.stringify({data_url,nombre:file.name})});payload.imagen_url=image.imagen_url;imagenActual=payload.imagen_url;}
  await api('/api/admin-publicidad',{method:id?'PUT':'POST',body:JSON.stringify(payload)});await cargar();bloquear(false);limpiar();mensaje('Oferta guardada. Se verá en el banner al abrir o actualizar la página.');
 }catch(error){mensaje(error.message,true);}finally{bloquear(false);}
});
if(clave)abrir();
