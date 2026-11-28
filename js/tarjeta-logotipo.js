import {generarDetalleCupon} from '../lib/detalle-cupon.js';
export function prepararTarjetaLogotipo(tarjeta,cupon) {
  const textos=tarjeta.querySelector('.hc24-textos');
  if(!textos)return;
  let detalle=textos.querySelector('.nc30-descripcion');
  if(!detalle){detalle=document.createElement('p');detalle.className='nc30-descripcion';textos.append(detalle);}
  detalle.textContent=String(cupon.detalle_bancario||'').trim()||generarDetalleCupon(cupon);
}
