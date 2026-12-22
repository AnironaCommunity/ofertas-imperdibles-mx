import { descomponerPrecioOferta } from '../lib/precio-oferta.js';
import {ofertasImperdibles,informacionOferta,enlaceOferta} from '../lib/oferta-imperdible.js';
export const INTERVALO_OFERTA_IMPERDIBLE=3500;
const DURACION_TRANSICION=240;
let indice=0,firma='',lista=[],seccion,puntos,tarjeta,track,observador,temporizador=null,registrarActual;
let sobreBanner=false,focoDentro=false,gesto=null,destino=null,finTransicion=null,suprimirClickHasta=0;
const circular=posicion=>(posicion+lista.length)%lista.length;
function detenerRotacion(){if(temporizador!==null){window.clearInterval(temporizador);temporizador=null;}}
function iniciarRotacion(){
 detenerRotacion();
 if(lista.length<2||seccion?.hidden||document.hidden||sobreBanner||focoDentro||gesto)return;
 temporizador=window.setInterval(()=>{if(destino===null&&!gesto)animarHacia(1);},INTERVALO_OFERTA_IMPERDIBLE);
}
function cancelarGesto(){
 if(!gesto)return;const actual=gesto;gesto=null;if(actual.horizontal)suprimirClickHasta=Date.now()+700;
 try{if(tarjeta.hasPointerCapture?.(actual.id))tarjeta.releasePointerCapture(actual.id);}catch{}
}
function cancelarTransicion(){if(finTransicion!==null)window.clearTimeout(finTransicion);finTransicion=null;destino=null;}
function finalizarTransicion(){if(destino===null)return;indice=destino;cancelarTransicion();pintar();}
function animarHacia(direccion){
 if(lista.length<2)return;finalizarTransicion();destino=circular(indice+direccion);
 track.style.transition=`transform ${DURACION_TRANSICION}ms ease`;
 track.style.transform=`translate3d(${direccion>0?-200:0}%,0,0)`;
 finTransicion=window.setTimeout(finalizarTransicion,DURACION_TRANSICION+40);
}
function seleccionarOferta(posicion){if(posicion<0||posicion>=lista.length)return;cancelarTransicion();cancelarGesto();indice=posicion;pintar();iniciarRotacion();}
function prepararPuntos(){
 if(puntos.children.length!==lista.length){
  puntos.replaceChildren();
  lista.forEach((item,posicion)=>{const boton=document.createElement('button');boton.type='button';boton.className='oferta-imperdible-punto';boton.addEventListener('click',()=>seleccionarOferta(posicion));puntos.append(boton);});
 }
 Array.from(puntos.children).forEach((boton,posicion)=>{boton.setAttribute('aria-label',`Mostrar oferta ${posicion+1} de ${lista.length}`);boton.title=String(lista[posicion].titulo||'');});
 puntos.hidden=lista.length<2;seccion.classList.toggle('oferta-imperdible-con-puntos',lista.length>1);
}
function crearTarjeta(item,activa){
 const link=document.createElement('a');link.className='oferta-imperdible-tarjeta';link.href=enlaceOferta(item);link.target='_blank';link.rel='noopener noreferrer';link.draggable=false;
 link.setAttribute('aria-label',`Ir al producto: ${item.titulo}, ${item.precio_publicado}`);
 if(!activa){link.setAttribute('aria-hidden','true');link.tabIndex=-1;link.inert=true;}
 const img=document.createElement('img');img.className='oferta-imperdible-imagen';img.src=item.imagen_url;img.alt='';img.decoding='async';img.draggable=false;
 const copy=document.createElement('div');copy.className='oferta-imperdible-copy';
 const cabecera=document.createElement('div');cabecera.className='oferta-imperdible-cabecera';
 for(const [clase,texto,tag] of [['insignia','OFERTA IMPERDIBLE','span'],['titulo',item.titulo,'strong']]){
  const el=document.createElement(tag);el.className='oferta-imperdible-'+clase;el.textContent=String(texto||'');el.title=String(texto||'');cabecera.append(el);
 }
 const descripcion=document.createElement('span');descripcion.className='oferta-imperdible-informacion';descripcion.textContent=informacionOferta(item);descripcion.title=informacionOferta(item);
 const pie=document.createElement('div');pie.className='oferta-imperdible-pie';
 const precio=document.createElement('strong');precio.className='oferta-imperdible-precio';precio.setAttribute('aria-label',String(item.precio_publicado||''));
 const partes=descomponerPrecioOferta(item.precio_publicado);
 const entero=document.createElement('span');entero.className='oferta-imperdible-precio-entero';entero.textContent=partes.entero;precio.append(entero);
 if(partes.centavos){const centavos=document.createElement('sup');centavos.className='oferta-imperdible-precio-centavos';centavos.textContent=partes.centavos;precio.append(centavos);}
 const accion=document.createElement('span');accion.className='oferta-imperdible-accion';accion.textContent='Ir al producto';
 pie.append(precio,accion);copy.append(cabecera,descripcion,pie);link.append(img,copy);
 link.addEventListener('click',event=>{if(!activa||Date.now()<suprimirClickHasta&&event.detail!==0){event.preventDefault();return;}registrarActual?.(item.id);});return link;
}
function pintar(){
 const item=lista[indice];if(!item)return;
 track.style.transition='none';
 if(lista.length>1){track.replaceChildren(crearTarjeta(lista[circular(indice-1)],false),crearTarjeta(item,true),crearTarjeta(lista[circular(indice+1)],false));track.style.transform='translate3d(-100%,0,0)';}
 else{track.replaceChildren(crearTarjeta(item,true));track.style.transform='translate3d(0,0,0)';}
 // Confirmar la posición central antes de la próxima animación, sin salto visible.
 void track.offsetWidth;
 Array.from(puntos.children).forEach((boton,posicion)=>boton.setAttribute('aria-current',posicion===indice?'true':'false'));
 seccion.querySelector('.oferta-imperdible-estado').textContent=`Oferta ${indice+1} de ${lista.length}`;
}
function volverAlCentro(){if(track){track.style.transition=`transform ${DURACION_TRANSICION}ms ease`;track.style.transform=lista.length>1?'translate3d(-100%,0,0)':'translate3d(0,0,0)';}}
function terminarGesto(event,cancelado=false){
 if(!gesto||event.pointerId!==gesto.id)return;
 const actual=gesto;gesto=null;
 if(actual.horizontal){
  suprimirClickHasta=Date.now()+700;
  const ancho=tarjeta.getBoundingClientRect().width||tarjeta.clientWidth||1;
  if(!cancelado&&Math.abs(actual.dx)>=Math.min(60,Math.max(28,ancho*.15)))animarHacia(actual.dx<0?1:-1);else volverAlCentro();
 }
 try{if(tarjeta.hasPointerCapture?.(actual.id))tarjeta.releasePointerCapture(actual.id);}catch{}
 iniciarRotacion();
}
function prepararGestos(){
 tarjeta.addEventListener('dragstart',event=>event.preventDefault());
 tarjeta.addEventListener('click',event=>{if(Date.now()<suprimirClickHasta&&event.detail!==0){event.preventDefault();event.stopImmediatePropagation();}},{capture:true});
 tarjeta.addEventListener('pointerdown',event=>{
  if(lista.length<2||event.isPrimary===false||event.pointerType==='mouse'&&event.button!==0)return;
  finalizarTransicion();detenerRotacion();gesto={id:event.pointerId,x:event.clientX,y:event.clientY,dx:0,horizontal:false,vertical:false};
 });
 tarjeta.addEventListener('pointermove',event=>{
  if(!gesto||event.pointerId!==gesto.id||gesto.vertical)return;
  const dx=event.clientX-gesto.x,dy=event.clientY-gesto.y;
  if(!gesto.horizontal){
   if(Math.abs(dy)>8&&Math.abs(dy)>Math.abs(dx)){gesto.vertical=true;return;}
   if(Math.abs(dx)<=8||Math.abs(dx)<=Math.abs(dy)*1.1)return;
   gesto.horizontal=true;try{tarjeta.setPointerCapture(event.pointerId);}catch{}
  }
  if(event.cancelable)event.preventDefault();
  const ancho=tarjeta.getBoundingClientRect().width||tarjeta.clientWidth||1;
  gesto.dx=Math.max(-ancho,Math.min(ancho,dx));track.style.transition='none';track.style.transform=`translate3d(calc(-100% + ${gesto.dx}px),0,0)`;
 },{passive:false});
 window.addEventListener('pointerup',event=>terminarGesto(event));
 window.addEventListener('pointercancel',event=>terminarGesto(event,true));
 // La captura implícita de un toque comienza en el hijo pulsado (imagen/texto).
 // Al transferirla al viewport, lostpointercapture del hijo burbujea hasta aquí.
 // Solo una pérdida del propio viewport cancela el arrastre que controla.
 tarjeta.addEventListener('lostpointercapture',event=>{
  if(event.target!==tarjeta)return;
  terminarGesto(event,true);
 });
}
export function renderizarOfertaImperdible(items,registrar){
 seccion=document.getElementById('oferta-imperdible');if(!seccion)return;registrarActual=registrar;
 const nuevas=ofertasImperdibles(items),nuevaFirma=JSON.stringify(nuevas);
 if(!nuevas.length){detenerRotacion();cancelarTransicion();cancelarGesto();lista=[];firma='';indice=0;seccion.hidden=true;track?.replaceChildren();puntos?.replaceChildren();return;}
 if(!tarjeta){
  tarjeta=seccion.querySelector('.oferta-imperdible-contenido');puntos=seccion.querySelector('.oferta-imperdible-puntos');
  track=document.createElement('div');track.className='oferta-imperdible-track';tarjeta.append(track);
  track.addEventListener('transitionend',event=>{if(event.target===track&&event.propertyName==='transform')finalizarTransicion();});prepararGestos();
  seccion.addEventListener('pointerenter',event=>{if(event.pointerType==='touch')return;sobreBanner=true;detenerRotacion();});
  seccion.addEventListener('pointerleave',()=>{sobreBanner=false;iniciarRotacion();});
  seccion.addEventListener('focusin',()=>{focoDentro=true;detenerRotacion();});
  seccion.addEventListener('focusout',event=>{focoDentro=Boolean(event.relatedTarget&&seccion.contains(event.relatedTarget));if(!focoDentro)iniciarRotacion();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelarGesto();finalizarTransicion();volverAlCentro();detenerRotacion();}else iniciarRotacion();});
  const amarillo=document.querySelector('.hero-promo-imagen');
  const medir=()=>{const alto=amarillo?.getBoundingClientRect().height;if(alto>0){cancelarGesto();finalizarTransicion();volverAlCentro();const escritorio=window.matchMedia('(min-width: 760px)').matches;seccion.style.setProperty('--oferta-banner-alto',`${escritorio?alto/2:alto}px`);}};
  if(amarillo&&'ResizeObserver'in window){observador=new ResizeObserver(medir);observador.observe(amarillo);}
  window.addEventListener('resize',medir,{passive:true});window.addEventListener('load',medir,{once:true});medir();
 }
 seccion.hidden=false;if(nuevaFirma===firma)return;
 cancelarTransicion();cancelarGesto();const actual=lista[indice]?.id;lista=nuevas;indice=Math.max(0,lista.findIndex(i=>i.id===actual));firma=nuevaFirma;prepararPuntos();pintar();iniciarRotacion();
}
