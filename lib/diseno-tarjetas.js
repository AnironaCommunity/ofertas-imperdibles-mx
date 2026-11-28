export const CAMPOS_DISENO = {
  plantilla: {etiqueta:'Distribución de tarjetas',tipo:'opcion',opciones:{actual:'Diseño actual',logotipo:'Nuevo diseño · logo arriba'},valor:'actual'},
  columnasMovil: {etiqueta:'Columnas del nuevo diseño en móvil',tipo:'opcion',opciones:{'1':'Una tarjeta por fila','2':'Dos tarjetas por fila'},valor:'2'},
  radio: {etiqueta:'Redondeado de tarjetas', tipo:'numero', min:0, max:32, valor:6},
  espacioX: {etiqueta:'Margen interior horizontal', tipo:'numero', min:8, max:28, valor:14},
  espacioY: {etiqueta:'Margen interior vertical', tipo:'numero', min:6, max:24, valor:10},
  separacion: {etiqueta:'Separación entre tarjetas', tipo:'numero', min:6, max:32, valor:14},
  descuento: {etiqueta:'Tamaño del descuento', tipo:'numero', min:18, max:42, valor:26},
  descripcion: {etiqueta:'Tamaño de la descripción', tipo:'numero', min:10, max:18, valor:12},
  botonRadio: {etiqueta:'Redondeado del botón', tipo:'numero', min:0, max:24, valor:12},
  sombra: {etiqueta:'Intensidad de sombra', tipo:'numero', min:0, max:20, valor:9},
  fondo: {etiqueta:'Color de la tarjeta', tipo:'color', valor:'#ffffff'},
  borde: {etiqueta:'Color del borde', tipo:'color', valor:'#e8e9ef'},
  texto: {etiqueta:'Color de la descripción', tipo:'color', valor:'#293448'}
};
export function normalizarDiseno(value = {}) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Diseño no válido.');
  const result = {};
  for (const [key, field] of Object.entries(CAMPOS_DISENO)) {
    const val = value[key] ?? field.valor;
    if (field.tipo === 'opcion') {
      if (typeof val !== 'string' || !Object.hasOwn(field.opciones,val)) throw new Error('Opción no válida: '+field.etiqueta);
      result[key]=val;
    } else if (field.tipo === 'color') {
      if (typeof val !== 'string' || !/^#[0-9a-f]{6}$/i.test(val)) throw new Error('Color no válido: '+field.etiqueta);
      result[key] = val.toLowerCase();
    } else {
      if (typeof val !== 'number' || !Number.isFinite(val) || val < field.min || val > field.max) throw new Error('Valor fuera de rango: '+field.etiqueta);
      result[key] = Math.round(val);
    }
  }
  return result;
}
