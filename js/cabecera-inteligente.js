/* Solo el nombre/logo de la página permanece visible durante el scroll. */
(() => {
 'use strict';
 const encabezado=document.querySelector('.encabezado-principal-fijo');if(!encabezado)return;
 document.body.classList.remove('cabecera-compacta','cabecera-original-pegada');encabezado.removeAttribute('data-compacta');
 let alturaAnterior=0;
 function actualizarAltura(){
  const altura=Math.ceil(encabezado.getBoundingClientRect().height);
  if(!altura||altura===alturaAnterior)return;
  alturaAnterior=altura;document.documentElement.style.setProperty('--cabecera-fija-alto',`${altura}px`);
 }
 if('ResizeObserver'in window){const observador=new ResizeObserver(actualizarAltura);observador.observe(encabezado);}
 window.addEventListener('resize',actualizarAltura,{passive:true});
 window.addEventListener('load',actualizarAltura,{once:true});
 window.addEventListener('pageshow',actualizarAltura);
 document.addEventListener('ofertas:etiquetas-cargadas',actualizarAltura);
 document.fonts?.ready?.then(actualizarAltura);
 actualizarAltura();
})();
