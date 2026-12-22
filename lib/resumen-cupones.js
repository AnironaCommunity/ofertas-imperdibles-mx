export function importeResumen(valor){
 const raw=String(valor??'').trim();if(!raw)return 'Consultar';
 if(!/^\$?\s*\d[\d.,\s]*$/.test(raw))return raw;
 let n=raw.replace(/[$\s]/g,'');
 if(/^\d{1,3}(?:[.,]\d{3})+$/.test(n))n=n.replace(/[.,]/g,'');
 else{const decimal=n.match(/[.,](\d{1,2})$/);if(decimal){const index=n.length-decimal[0].length;n=n.slice(0,index).replace(/[.,]/g,'')+'.'+decimal[1];}else n=n.replace(/[.,]/g,'');}
 const value=Number(n);return Number.isFinite(value)?'$'+new Intl.NumberFormat('es-MX',{maximumFractionDigits:2}).format(value):raw;
}
export function descuentoResumen(cupon){
 const titulo=String(cupon?.titulo||'').trim();
 const porcentaje=titulo.match(/(\d+(?:[.,]\d+)?)\s*%/);
 if(porcentaje)return `${/\bhasta\b/i.test(titulo)?'Hasta ':''}${porcentaje[1]}% OFF`;
 const dinero=titulo.match(/\$\s*\d[\d.,]*/);if(dinero)return `${importeResumen(dinero[0])} OFF`;
 const numero=titulo.match(/(?:^|\s)([\d,.]+)\s*OFF\b/i);if(numero)return `${numero[1]} OFF`;
 return 'Descuento disponible';
}
export function generarTextoResumen(cupones,liga='https://www.ofertasimperdibles.store/'){
 const lineas=['🔥 𝗖𝘂𝗽𝗼𝗻𝗲𝘀 𝗱𝗶𝘀𝗽𝗼𝗻𝗶𝗯𝗹𝗲𝘀 🔥','Encuéntralos aquí 👇',String(liga||'https://www.ofertasimperdibles.store/').trim()];
 for(const cupon of cupones){lineas.push('',`🎟️ ${descuentoResumen(cupon)}`,`👉 Compra mínima: ${importeResumen(cupon.compra_minima)} | Tope: ${importeResumen(cupon.ahorro_maximo)}`);}
 return lineas.join('\n');
}
