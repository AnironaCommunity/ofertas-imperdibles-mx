import { normalizarDiseno } from '../lib/diseno-tarjetas.js';
export default async function handler(req,res) {
  res.setHeader('Cache-Control','no-store');
  const action = String(req.query?.action || 'publicado');
  if (!['publicado','borrador','guardar','publicar','descartar','restaurar'].includes(action)) return res.status(400).json({error:'Acción no válida.'});
  const metodo = ['publicado','borrador'].includes(action) ? 'GET' : 'POST';
  if (req.method !== metodo) {res.setHeader('Allow',metodo);return res.status(405).json({error:'Método no permitido.'});}
  if (action !== 'publicado' && (!process.env.ADMIN_PASSWORD || req.headers['x-admin-password'] !== process.env.ADMIN_PASSWORD)) return res.status(401).json({error:'Contraseña de administrador incorrecta.'});
  const url=String(process.env.SUPABASE_URL||'').trim().replace(/^["']|["']$/g,'').replace(/\/rest\/v1\/?$/i,'').replace(/\/+$/,'');
  const key=process.env.SUPABASE_SECRET_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!url||!key) return res.status(500).json({error:'Falta la configuración de Supabase.'});
  async function db(path, options={}) {
    const r=await fetch(url+'/rest/v1/diseno_tarjetas?'+path,{...options,headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',...(options.headers||{})}});
    if(!r.ok)throw new Error('No fue posible acceder al diseño. Verifica que ejecutaste el SQL v5_29_diseno_privado.');
    return r.status===204?null:await r.json();
  }
  try {
    if(action==='publicado') {
      const row=(await db('id=eq.1&select=publicado'))?.[0];
      return res.status(200).json({diseno:row?.publicado ? normalizarDiseno(row.publicado):null});
    }
    const row=(await db('id=eq.1&select=borrador,publicado,revision'))?.[0];
    if(!row) return res.status(503).json({error:'Ejecuta el SQL del modo privado antes de usarlo.'});
    if(action==='borrador')return res.status(200).json({borrador:normalizarDiseno(row.borrador),publicado:row.publicado?normalizarDiseno(row.publicado):null,revision:row.revision});
    if(!Number.isInteger(req.body?.revision)||req.body.revision!==row.revision) return res.status(409).json({error:'El diseño cambió en otra sesión. Recarga antes de continuar.'});
    const next={revision:row.revision+1,actualizado_en:new Date().toISOString()};
    if(action==='guardar') {
      try {next.borrador=normalizarDiseno(req.body.diseno);}catch(e){return res.status(400).json({error:e.message});}
    }
    if(action==='publicar') next.publicado=normalizarDiseno(row.borrador);
    if(action==='descartar') next.borrador=row.publicado||normalizarDiseno();
    if(action==='restaurar') {next.publicado=null;next.borrador=normalizarDiseno();}
    const rows=await db('id=eq.1&revision=eq.'+row.revision,{method:'PATCH',headers:{Prefer:'return=representation'},body:JSON.stringify(next)});
    if(!rows?.length)return res.status(409).json({error:'El diseño cambió mientras se guardaba. Recarga para revisar la última versión.'});
    const updated=rows[0];
    return res.status(200).json({borrador:normalizarDiseno(updated.borrador),publicado:updated.publicado?normalizarDiseno(updated.publicado):null,revision:updated.revision});
  } catch(e){return res.status(502).json({error:e.message});}
}
