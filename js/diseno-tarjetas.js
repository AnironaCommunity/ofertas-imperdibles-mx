import {normalizarDiseno} from '../lib/diseno-tarjetas.js';
export function aplicarDiseno(diseno) {
  const root=document.documentElement;
  if(!diseno){delete root.dataset.disenoTarjetas;delete root.dataset.plantillaTarjetas;return;}
  const config=normalizarDiseno(diseno);
  for(const [k,v] of Object.entries(config))root.style.setProperty('--dt-'+k,typeof v==='number'?(k==='sombra'?String(v/100):v+'px'):v);
  root.dataset.plantillaTarjetas=config.plantilla;
  root.dataset.disenoTarjetas='activo';
}
if(window.__VISTA_PREVIA_TARJETAS__) {
  window.addEventListener('message',event=>{
    if(event.source!==window.parent||event.origin!==location.origin||event.data?.tipo!=='diseno-tarjetas-preview')return;
    try{aplicarDiseno(event.data.diseno);}catch{}
  });
  window.parent.postMessage({tipo:'diseno-tarjetas-listo'},location.origin);
} else {
  async function cargar(){try{const r=await fetch('/api/diseno-tarjetas?action=publicado',{cache:'no-store'});if(r.ok)aplicarDiseno((await r.json()).diseno);}catch{}}
  cargar();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)cargar();});
}
