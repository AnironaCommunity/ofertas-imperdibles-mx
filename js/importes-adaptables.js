const ESPACIO_SEPARADOR = 16;
export function cabenImportes(anchos, disponible) {
  return anchos.reduce((total, ancho) => total + ancho, 0)
    + Math.max(0, anchos.length - 1) * ESPACIO_SEPARADOR <= disponible - 0.5;
}
function anchoNatural(textos) {
  // Medir sin modificar el contenido visible ni depender de si ya está apilado.
  const copia = textos.cloneNode(true);
  copia.setAttribute('aria-hidden', 'true');
  const estilos = {position:'absolute',visibility:'hidden','pointer-events':'none',
    width:'max-content','max-width':'none','min-width':'0',display:'inline-flex',
    'flex-wrap':'nowrap','white-space':'nowrap',inset:'auto'};
  for (const [nombre, valor] of Object.entries(estilos)) copia.style.setProperty(nombre, valor, 'important');
  for (const hijo of copia.children) {
    hijo.style.setProperty('white-space', 'nowrap', 'important');
    hijo.style.setProperty('flex', '0 0 auto', 'important');
  }
  textos.parentNode.append(copia);
  const ancho = copia.getBoundingClientRect().width;
  copia.remove();
  return ancho;
}
export function actualizarImportes(panel) {
  const disponible = panel.getBoundingClientRect().width;
  if (disponible <= 0) return; // Se medirá cuando su pestaña vuelva a estar visible.
  const textos = [...panel.children].map(dato => dato.querySelector('.hc16-panel-textos')).filter(Boolean);
  const apilados = !cabenImportes(textos.map(anchoNatural), disponible);
  const valor = String(apilados);
  if (panel.dataset.importesApilados !== valor) panel.dataset.importesApilados = valor;
}
const observados = new WeakSet();
const observador = typeof ResizeObserver === 'function'
  ? new ResizeObserver(entradas => { for (const entrada of entradas) actualizarImportes(entrada.target); })
  : null;
export function observarImportes(panel) {
  if (observados.has(panel)) return;
  observados.add(panel);
  observador?.observe(panel);
  requestAnimationFrame(() => actualizarImportes(panel));
}
function revisarVisibles() {
  document.querySelectorAll('#cupones .hc24-textos > .hc16-panel-importes').forEach(actualizarImportes);
}
if (typeof document !== 'undefined') {
  document.fonts?.ready.then(revisarVisibles);
  document.fonts?.addEventListener('loadingdone', revisarVisibles);
  if (!observador && typeof window !== 'undefined') window.addEventListener('resize', revisarVisibles);
}
