import {ofertasImperdibles,informacionOferta,enlaceOferta} from '../lib/oferta-imperdible.js';
let indice=0,firma='',lista=[],seccion,anterior,siguiente,tarjeta,observador;
function pintar(registrar){
 const item=lista[indice];if(!item)return;
 const link=document.createElement('a');link.className='oferta-imperdible-tarjeta';link.href=enlaceOferta(item);link.target='_blank';link.rel='noopener noreferrer';link.setAttribute('aria-label',`Ver ${item.titulo}, ${item.precio_publicado}`);
 const img=document.createElement('img');img.className='oferta-imperdible-imagen';img.src=item.imagen_url;img.alt='';img.decoding='async';
 const copy=document.createElement('div');copy.className='oferta-imperdible-copy';
 for(const [clase,texto,tag] of [['insignia','OFERTA IMPERDIBLE','span'],['titulo',item.titulo,'strong'],['informacion',informacionOferta(item),'span'],['precio',item.precio_publicado,'strong']]){
  const el=document.createElement(tag);el.className='oferta-imperdible-'+clase;el.textContent=String(texto||'');el.title=String(texto||'');copy.append(el);
 }
 link.append(img,copy);link.addEventListener('click',()=>registrar?.(item.id));tarjeta.replaceChildren(link);
 anterior.hidden=siguiente.hidden=lista.length<2;
 anterior.disabled=indice===0;siguiente.disabled=indice===lista.length-1;
 seccion.querySelector('.oferta-imperdible-estado').textContent=`Oferta ${indice+1} de ${lista.length}`;
}
export function renderizarOfertaImperdible(items,registrar){
 seccion=document.getElementById('oferta-imperdible');if(!seccion)return;
 const nuevas=ofertasImperdibles(items),nuevaFirma=JSON.stringify(nuevas);
 if(!nuevas.length){lista=[];firma='';indice=0;seccion.hidden=true;tarjeta?.replaceChildren();return;}
 if(!tarjeta){
  tarjeta=seccion.querySelector('.oferta-imperdible-contenido');anterior=seccion.querySelector('[data-oferta-anterior]');siguiente=seccion.querySelector('[data-oferta-siguiente]');
  anterior.addEventListener('click',()=>{if(indice>0){indice--;pintar(registrar);}});siguiente.addEventListener('click',()=>{if(indice<lista.length-1){indice++;pintar(registrar);}});
  const amarillo=document.querySelector('.hero-promo-imagen');
  const medir=()=>{const alto=amarillo?.getBoundingClientRect().height;if(alto>0)seccion.style.setProperty('--oferta-banner-alto',`${alto}px`);};
  if(amarillo&&'ResizeObserver'in window){observador=new ResizeObserver(medir);observador.observe(amarillo);}
  window.addEventListener('resize',medir,{passive:true});window.addEventListener('load',medir,{once:true});medir();
 }
 seccion.hidden=false;if(nuevaFirma===firma)return;
 const actual=lista[indice]?.id;lista=nuevas;indice=Math.max(0,lista.findIndex(i=>i.id===actual));firma=nuevaFirma;pintar(registrar);
}
