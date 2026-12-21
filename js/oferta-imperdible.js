import {ofertasImperdibles,informacionOferta,enlaceOferta} from '../lib/oferta-imperdible.js';
export const INTERVALO_OFERTA_IMPERDIBLE=3500;
let indice=0,firma='',lista=[],seccion,puntos,tarjeta,observador,temporizador=null,registrarActual;
let sobreBanner=false,focoDentro=false;
function detenerRotacion(){if(temporizador!==null){window.clearInterval(temporizador);temporizador=null;}}
function iniciarRotacion(){
 detenerRotacion();
 if(lista.length<2||seccion?.hidden||document.hidden||sobreBanner||focoDentro)return;
 temporizador=window.setInterval(()=>{indice=(indice+1)%lista.length;pintar();},INTERVALO_OFERTA_IMPERDIBLE);
}
function seleccionarOferta(posicion){if(posicion<0||posicion>=lista.length)return;indice=posicion;pintar();iniciarRotacion();}
function prepararPuntos(){
 if(puntos.children.length!==lista.length){
  puntos.replaceChildren();
  lista.forEach((item,posicion)=>{const boton=document.createElement('button');boton.type='button';boton.className='oferta-imperdible-punto';boton.addEventListener('click',()=>seleccionarOferta(posicion));puntos.append(boton);});
 }
 Array.from(puntos.children).forEach((boton,posicion)=>{boton.setAttribute('aria-label',`Mostrar oferta ${posicion+1} de ${lista.length}`);boton.title=String(lista[posicion].titulo||'');});
 puntos.hidden=lista.length<2;
}
function pintar(){
 const item=lista[indice];if(!item)return;
 const link=document.createElement('a');link.className='oferta-imperdible-tarjeta';link.href=enlaceOferta(item);link.target='_blank';link.rel='noopener noreferrer';link.setAttribute('aria-label',`Ir al producto: ${item.titulo}, ${item.precio_publicado}`);
 const img=document.createElement('img');img.className='oferta-imperdible-imagen';img.src=item.imagen_url;img.alt='';img.decoding='async';
 const copy=document.createElement('div');copy.className='oferta-imperdible-copy';
 for(const [clase,texto,tag] of [['insignia','OFERTA IMPERDIBLE','span'],['titulo',item.titulo,'strong'],['informacion',informacionOferta(item),'span']]){
  const el=document.createElement(tag);el.className='oferta-imperdible-'+clase;el.textContent=String(texto||'');el.title=String(texto||'');copy.append(el);
 }
 const pie=document.createElement('div');pie.className='oferta-imperdible-pie';
 const precio=document.createElement('strong');precio.className='oferta-imperdible-precio';precio.textContent=String(item.precio_publicado||'');
 const accion=document.createElement('span');accion.className='oferta-imperdible-accion';accion.textContent='Ir al producto';
 pie.append(precio,accion);copy.append(pie);
 link.append(img,copy);link.addEventListener('click',()=>registrarActual?.(item.id));tarjeta.replaceChildren(link);
 Array.from(puntos.children).forEach((boton,posicion)=>boton.setAttribute('aria-current',posicion===indice?'true':'false'));
 seccion.querySelector('.oferta-imperdible-estado').textContent=`Oferta ${indice+1} de ${lista.length}`;
}
export function renderizarOfertaImperdible(items,registrar){
 seccion=document.getElementById('oferta-imperdible');if(!seccion)return;registrarActual=registrar;
 const nuevas=ofertasImperdibles(items),nuevaFirma=JSON.stringify(nuevas);
 if(!nuevas.length){detenerRotacion();lista=[];firma='';indice=0;seccion.hidden=true;tarjeta?.replaceChildren();puntos?.replaceChildren();return;}
 if(!tarjeta){
  tarjeta=seccion.querySelector('.oferta-imperdible-contenido');puntos=seccion.querySelector('.oferta-imperdible-puntos');
  seccion.addEventListener('pointerenter',()=>{sobreBanner=true;detenerRotacion();});
  seccion.addEventListener('pointerleave',()=>{sobreBanner=false;iniciarRotacion();});
  seccion.addEventListener('focusin',()=>{focoDentro=true;detenerRotacion();});
  seccion.addEventListener('focusout',event=>{focoDentro=Boolean(event.relatedTarget&&seccion.contains(event.relatedTarget));if(!focoDentro)iniciarRotacion();});
  document.addEventListener('visibilitychange',()=>document.hidden?detenerRotacion():iniciarRotacion());
  const amarillo=document.querySelector('.hero-promo-imagen');
  const medir=()=>{const alto=amarillo?.getBoundingClientRect().height;if(alto>0){const escritorio=window.matchMedia('(min-width: 760px)').matches;seccion.style.setProperty('--oferta-banner-alto',`${escritorio?alto/2:alto}px`);}};
  if(amarillo&&'ResizeObserver'in window){observador=new ResizeObserver(medir);observador.observe(amarillo);}
  window.addEventListener('resize',medir,{passive:true});window.addEventListener('load',medir,{once:true});medir();
 }
 seccion.hidden=false;if(nuevaFirma===firma)return;
 const actual=lista[indice]?.id;lista=nuevas;indice=Math.max(0,lista.findIndex(i=>i.id===actual));firma=nuevaFirma;prepararPuntos();pintar();iniciarRotacion();
}
