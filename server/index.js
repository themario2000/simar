import catalog from './catalog-runtime.js';
import {marketingRoute,isAdmin,getPricing} from './marketing.js';
const COOKIE='__Host-simar-visitor';
const MAX_ITEMS=20,MAX_BODY=60000;
const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin'};
const json=(body,status=200,extra={})=>new Response(JSON.stringify(body),{status,headers:{...headers,...extra}});
class InputError extends Error {}
function cleanSelection(value) {
  if(!value || typeof value!=='object')throw new InputError('Ungültige Auswahl.');
  const model=catalog.byId[value.model];if(!model)throw new InputError('Unbekanntes Modell.');
  const selection={model:model.id,sizeIndex:Number.isInteger(value.sizeIndex)?value.sizeIndex:model.defaultSize,
    customSize:value.customSize?{width:value.customSize.width,height:value.customSize.height}:null,
    color:value.color,opening:value.opening,quantity:value.quantity,
    equipmentWish:typeof value.equipmentWish==='string'?value.equipmentWish.trim().slice(0,500):'',installation:value.installation===true};
  try{catalog.calculate(selection);}catch{throw new InputError('Ungültige Auswahl.');}return selection;
}
const validID=value=>typeof value==='string'&&/^[a-zA-Z0-9_-]{16,64}$/.test(value);
const hash=async value=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))),n=>n.toString(16).padStart(2,'0')).join('');
async function owner(request) {
  let token=request.headers.get('cookie')?.split(';').map(s=>s.trim()).find(s=>s.startsWith(COOKIE+'='))?.slice(COOKIE.length+1);
  const fresh=!token || !/^[a-f0-9]{64}$/.test(token);
  if(fresh)token=Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join('');
  const guestKey=await hash(token);
  // Sites dispatch supplies verified identity headers. Never accept identity from JSON,
  // query parameters, browser storage, or an email address supplied by the visitor.
  const userId=request.headers.get('oai-authenticated-user-id');
  const email=request.headers.get('oai-authenticated-user-email');
  const user=userId&&email?{email}:null;
  return {key:user?'account:'+await hash(userId):guestKey,guestKey,user,
    cookie:fresh?`${COOKIE}=${token}; Path=/; Max-Age=31536000; HttpOnly; Secure; SameSite=Lax`:null,fresh};
}
function parseRow(row) {
  if(!row)return {items:[],revision:0};
  const items=JSON.parse(row.items);if(!Array.isArray(items))throw new Error('Collection storage malformed');
  return {items,revision:row.revision};
}
async function readCollection(db,key,kind) {
  return parseRow(await db.prepare('SELECT items, revision FROM shop_collections WHERE owner_hash = ? AND kind = ?').bind(key,kind).first());
}
function publicCollection(collection,pricing) {
  return {...collection,items:collection.items.map(item=>({...item,price:catalog.calculate(item.selection,pricing)}))};
}
async function mutate(db,key,kind,operation) {
  if(!operation || typeof operation!=='object')throw new InputError('Ungültige Auswahl.');
  if(!['add','update','remove','clear','merge'].includes(operation.action))throw new InputError('Unbekannte Aktion.');
  if(!['clear','merge'].includes(operation.action)&&!validID(operation.id))throw new InputError('Ungültige Position.');
  const selection=['add','update'].includes(operation.action)?cleanSelection(operation.selection):null;
  const additions=operation.action==='merge'?operation.items.map(item=>({id:item.id,selection:cleanSelection(item.selection)})):[];
  await db.prepare('INSERT OR IGNORE INTO shop_collections (owner_hash, kind, items, revision, updated_at) VALUES (?, ?, ?, 0, ?)').bind(key,kind,'[]',Date.now()).run();
  for(let retry=0;retry<4;retry++) {
    const current=await readCollection(db,key,kind);let items=current.items;
    if(operation.action==='merge') {
      for(const item of additions)if(!items.some(existing=>existing.id===item.id || (kind==='favorites'&&JSON.stringify(existing.selection)===JSON.stringify(item.selection))))items=[...items,item];
      if(items.length>MAX_ITEMS)return {error:'Die gemeinsame Liste würde mehr als 20 Positionen enthalten. Bitte entfernen Sie zuerst einzelne Positionen. Es wurde nichts übernommen.',status:409};
    }
    else if(operation.action==='clear')items=[];
    else if(operation.action==='remove')items=items.filter(item=>item.id!==operation.id);
    else if(operation.action==='update') {
      if(!items.some(item=>item.id===operation.id))return {error:'Diese Position wurde bereits entfernt. Bitte laden Sie die Liste neu.',status:409};
      items=items.map(item=>item.id===operation.id?{...item,selection}:item);
    } else if(!items.some(item=>item.id===operation.id)) {
      if(kind==='favorites' && items.some(item=>JSON.stringify(item.selection)===JSON.stringify(selection)))return publicCollection(current);
      if(items.length>=MAX_ITEMS)return {error:'Diese Liste enthält bereits 20 Positionen.',status:409};
      items=[...items,{id:operation.id,selection}];
    }
    const result=await db.prepare('UPDATE shop_collections SET items = ?, revision = revision + 1, updated_at = ? WHERE owner_hash = ? AND kind = ? AND revision = ?').bind(JSON.stringify(items),Date.now(),key,kind,current.revision).run();
    if(result.meta.changes===1)return publicCollection({items,revision:current.revision+1});
  }
  return {error:'Die Liste wurde gleichzeitig geändert. Bitte versuchen Sie es erneut.',status:409};
}

async function projects(db,key) {
  const result=await db.prepare('SELECT id, name, items, revision, updated_at AS updatedAt FROM shop_projects WHERE owner_hash = ? ORDER BY updated_at DESC, id').bind(key).all();
  return result.results.map(row=>({...row,items:JSON.parse(row.items)}));
}
async function changeProject(db,key,operation) {
  if(!operation||!validID(operation.id)||!['create','rename','remove'].includes(operation.action))throw new InputError('Ungültiges Projekt.');
  if(operation.action==='remove') {
    await db.prepare('DELETE FROM shop_projects WHERE owner_hash = ? AND id = ?').bind(key,operation.id).run();
  } else {
    const name=typeof operation.name==='string'?operation.name.trim():'';
    if(!name || name.length>80)throw new InputError('Bitte einen Projektnamen mit höchstens 80 Zeichen eingeben.');
    if(operation.action==='create') {
      if(!Array.isArray(operation.items)||!operation.items.length||operation.items.length>MAX_ITEMS)throw new InputError('Ein Projekt benötigt 1 bis 20 Positionen.');
      const items=operation.items.map(cleanSelection);
      // The count check and insert are one statement, so concurrent creates respect the limit.
      await db.prepare('INSERT OR IGNORE INTO shop_projects (owner_hash, id, name, items, revision, updated_at) SELECT ?, ?, ?, ?, 0, ? WHERE (SELECT COUNT(*) FROM shop_projects WHERE owner_hash = ?) < 20').bind(key,operation.id,name,JSON.stringify(items),Date.now(),key).run();
      const saved=await db.prepare('SELECT id FROM shop_projects WHERE owner_hash = ? AND id = ?').bind(key,operation.id).first();
      if(!saved)return {error:'Sie können bis zu 20 Projekte speichern. Bitte entfernen Sie zuerst ein altes Projekt.',status:409};
    } else {
      if(!Number.isInteger(operation.revision))throw new InputError('Bitte das Projekt neu laden.');
      const result=await db.prepare('UPDATE shop_projects SET name = ?, revision = revision + 1, updated_at = ? WHERE owner_hash = ? AND id = ? AND revision = ?').bind(name,Date.now(),key,operation.id,operation.revision).run();
      if(result.meta.changes!==1)return {error:'Das Projekt wurde zwischenzeitlich geändert oder entfernt. Bitte laden Sie es neu.',status:409};
    }
  }
  return {projects:await projects(db,key)};
}
export default {
  async fetch(request,env) {
    const url=new URL(request.url);
    if(url.pathname.startsWith('/api/admin/')||url.pathname.startsWith('/api/newsletter/')||url.pathname==='/api/shop/pricing')return marketingRoute(request,env);
    if(!url.pathname.startsWith('/api/shop/'))return env.ASSETS.fetch(request);
    try {
      if(request.headers.get('sec-fetch-site')==='cross-site'||(request.headers.get('origin')&&request.headers.get('origin')!==url.origin))return json({error:'Zugriff nicht erlaubt.'},403);
      if(url.pathname==='/api/shop/checkout')return json({enabled:false,reason:'Online-Bestellungen sind noch nicht freigeschaltet. Verbindliche Produktpreise, Lieferkosten, Zahlungsbedingungen und Lieferzeiten erhalten Sie im persönlichen Angebot.'});
      if(url.pathname==='/api/shop/orders')return json({error:'Verbindliche Online-Bestellungen sind noch nicht freigeschaltet. Es wurde keine Bestellung angelegt.',code:'CHECKOUT_NOT_RELEASED'},409);
      if(!env.DB)return json({error:'Ihre Listen sind vorübergehend nicht erreichbar. Bitte versuchen Sie es später erneut.'},503);
      const identity=await owner(request);
      const extra=identity.cookie?{'Set-Cookie':identity.cookie}:{};
      if(url.pathname==='/api/shop/account'&&request.method==='GET') {
        const guestCounts={cart:0,favorites:0};
        if(identity.user&&!identity.fresh)for(const kind of ['cart','favorites'])guestCounts[kind]=(await readCollection(env.DB,identity.guestKey,kind)).items.length;
        return json({user:identity.user,scope:identity.key,guestCounts,isAdmin:isAdmin(request,env)},200,extra);
      }
      if(url.pathname==='/api/shop/projects'&&!identity.user)return json({error:'Bitte melden Sie sich an, um Ihre Projekte zu öffnen.',code:'SIGN_IN_REQUIRED'},401,extra);
      if(url.pathname==='/api/shop/projects'&&request.method==='GET')return json({projects:await projects(env.DB,identity.key),scope:identity.key},200,extra);
      if(url.pathname==='/api/shop/collections'&&request.method==='GET') {
        const [cart,favorites]=await Promise.all(['cart','favorites'].map(kind=>readCollection(env.DB,identity.key,kind)));
        const pricing=await getPricing(env.DB);
        return json({cart:publicCollection(cart,pricing),favorites:publicCollection(favorites,pricing),scope:identity.key,user:identity.user,pricing},200,extra);
      }
      const kind=url.pathname.split('/').pop();
      const collectionRoute=['cart','favorites'].includes(kind)&&url.pathname===`/api/shop/collections/${kind}`;
      const importRoute=['cart','favorites'].includes(kind)&&url.pathname===`/api/shop/account/import/${kind}`;
      if(!collectionRoute&&!importRoute&&url.pathname!=='/api/shop/projects')return json({error:'Nicht gefunden.'},404);
      if(request.method!=='POST')return json({error:'Methode nicht erlaubt.'},405,{'Allow':'POST'});
      if(identity.fresh)return json({error:'Bitte laden Sie Ihre Listen neu, bevor Sie Änderungen speichern.'},409,extra);
      if(request.headers.get('origin')!==url.origin||!request.headers.get('content-type')?.startsWith('application/json'))return json({error:'Ungültige Anfrage.'},403);
      if(request.headers.get('x-simar-scope')!==identity.key)return json({error:'Ihre Anmeldung hat sich geändert. Bitte laden Sie die Seite neu.',code:'IDENTITY_CHANGED'},409);
      if(Number(request.headers.get('content-length')||0)>MAX_BODY)return json({error:'Die Anfrage ist zu groß.'},413);
      const body=await request.text();if(body.length>MAX_BODY)return json({error:'Die Anfrage ist zu groß.'},413);
      let operation;try{operation=JSON.parse(body);}catch{return json({error:'Ungültige Anfrage.'},400);}
      let result;
      if(url.pathname==='/api/shop/projects')result=await changeProject(env.DB,identity.key,operation);
      else if(importRoute) {
        if(!identity.user)return json({error:'Bitte melden Sie sich zuerst an.'},401);
        const guest=await readCollection(env.DB,identity.guestKey,kind);
        result=await mutate(env.DB,identity.key,kind,{action:'merge',items:guest.items});
      } else {
        // Merge is an internal operation, never a client-supplied bulk write.
        if(operation?.action==='merge')throw new InputError('Unbekannte Aktion.');
        result=await mutate(env.DB,identity.key,kind,operation);
      }
      if(result.error)return json({error:result.error},result.status);
      if(collectionRoute||importRoute){const pricing=await getPricing(env.DB);return json({...publicCollection(result,pricing),pricing});}
      return json(result);
    } catch(error) {
      if(error instanceof InputError)return json({error:error.message},400);
      console.error('Shop collection service failed',error?.name);
      return json({error:'Ihre Listen konnten nicht geladen oder gespeichert werden. Ihre Auswahl bleibt in dieser Seite erhalten. Bitte versuchen Sie es erneut.'},503);
    }
  }
};
