/* Separa centavos explícitos sin confundir las comas/puntos de miles. */
export function descomponerPrecioOferta(valor){
 const original=String(valor??'').trim();
 const partes=original.match(/^(\$?\s*\d[\d.,\s]*?)[.,](\d{1,2})$/);
 if(!partes)return {entero:original,centavos:''};
 const numeros=partes[1].replace(/[$\s]/g,'');
 if(!/^(?:\d+|\d{1,3}(?:,\d{3})+|\d{1,3}(?:\.\d{3})+)$/.test(numeros))return {entero:original,centavos:''};
 const centavos=partes[2].padEnd(2,'0');
 return {entero:partes[1].trim(),centavos:centavos==='00'?'':centavos};
}
