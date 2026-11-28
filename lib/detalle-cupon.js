function importe(value) {
  const raw=String(value??'').trim();
  if(!/^\$?\s*\d[\d.,\s]*$/.test(raw))return '';
  let number=raw.replace(/[$\s]/g,'');
  if(/^\d{1,3}(?:\.\d{3})+$/.test(number)) number=number.replace(/\./g,'');
  else number=number.replace(/,/g,'');
  const n=Number(number);
  return Number.isFinite(n)&&n>=0?'$'+new Intl.NumberFormat('es-MX',{maximumFractionDigits:2}).format(n):'';
}
export function generarDetalleCupon(cupon={}) {
  const titulo=String(cupon.titulo||'').trim();
  const minimo=importe(cupon.compra_minima),maximo=importe(cupon.ahorro_maximo);
  const porcentaje=titulo.match(/(\d+(?:[.,]\d+)?)\s*%/);
  if(porcentaje){
    const hasta=/\bhasta\b/i.test(titulo)?'hasta ':'';
    return `Obtén ${hasta}${porcentaje[1]}% de descuento${minimo?' en compras desde '+minimo:''}.${maximo?' Descuento máximo de '+maximo+'.':''}`;
  }
  const fijo=titulo.match(/\$\s*\d[\d.,]*/);
  if(fijo){const ahorro=importe(fijo[0]);if(ahorro)return `Ahorra ${ahorro}${minimo?' en compras desde '+minimo:''}.${maximo && maximo!==ahorro?' Descuento máximo de '+maximo+'.':''}`;}
  return [minimo?'Compra mínima de '+minimo+'.':'',maximo?'Descuento máximo de '+maximo+'.':''].filter(Boolean).join(' ');
}
// Solo actualiza textos vacíos o que siguen siendo el texto automático anterior.
export function actualizarDetalleAutomatico(actual,anterior,nuevo) {
  return !String(actual||'').trim() || actual===anterior ? nuevo : actual;
}
