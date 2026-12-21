export const MARCA_OFERTA_IMPERDIBLE='[OFERTA_IMPERDIBLE]';
export function esOfertaImperdible(item){return String(item?.descripcion||'').trim().startsWith(MARCA_OFERTA_IMPERDIBLE);}
export function informacionOferta(item){return String(item?.descripcion||'').trim().slice(MARCA_OFERTA_IMPERDIBLE.length).trim();}
export function enlaceOferta(item){
  const raw=String(item?.enlace_mercado_libre||item?.enlace_amazon||item?.enlace||'').trim();
  try{const url=new URL(raw),h=url.hostname.toLowerCase();
    const allowed=h==='meli.la'||h==='mercadolibre.com.mx'||h.endsWith('.mercadolibre.com.mx')||h==='link.amazon'||h==='amzn.to'||h==='amazon.com.mx'||h.endsWith('.amazon.com.mx')||h==='amazon.com'||h.endsWith('.amazon.com');
    return url.protocol==='https:'&&!url.username&&!url.password&&allowed?url.href:'';
  }catch{return '';}
}
export function ofertasImperdibles(items,ahora=Date.now()){
 return (Array.isArray(items)?items:[]).filter(item=>esOfertaImperdible(item)&&item.activo!==false&&item.imagen_url&&item.titulo&&item.precio_publicado&&enlaceOferta(item)&&(!item.fecha_expiracion||Date.parse(item.fecha_expiracion)>ahora)).sort((a,b)=>(Number(a.orden)||0)-(Number(b.orden)||0)||(Number(a.id)||0)-(Number(b.id)||0));
}
