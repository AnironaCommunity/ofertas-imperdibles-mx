/* Se ejecuta antes de app.js: una vista de prueba nunca registra interacciones. */
(() => {
  let privada=false;
  try {privada=window.parent!==window && new URLSearchParams(location.search).get('vista_previa_tarjetas')==='1' && window.parent.location.origin===location.origin && window.parent.location.pathname.endsWith('/admin/diseno-tarjetas.html');}catch{}
  window.__VISTA_PREVIA_TARJETAS__=privada;
  if(!privada)return;
  document.addEventListener('click',event=>{
    if(event.target.closest('a, .boton-canjear, .banco-canjear, .boton-like, #boton-instalar-pwa, #menu-mas-avisos')) {
      event.preventDefault();event.stopImmediatePropagation();
    }
  },true);
  document.addEventListener('submit',event=>{event.preventDefault();event.stopImmediatePropagation();},true);
  const originalFetch=window.fetch.bind(window);
  window.fetch=(input,options={})=>{
    const url=new URL(typeof input==='string'?input:input.url,location.href);
    const method=String(options.method||(typeof input==='object'?input.method:'GET')||'GET').toUpperCase();
    if(url.origin===location.origin && (['/api/clic','/api/cupon-visita','/api/cupon-like','/api/publicidad-clic','/api/publicidad-visita'].includes(url.pathname)||method!=='GET')) {
      return Promise.resolve(new Response(JSON.stringify({clics:0,visitas:0,likes:0}),{status:200,headers:{'Content-Type':'application/json'}}));
    }
    return originalFetch(input,options);
  };
})();
