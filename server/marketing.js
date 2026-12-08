import catalog from './catalog-runtime.js';
import {newsletterRoute,newsletterSummary,newsletterDefaults,saveNewsletter,CONSENT} from './newsletter.js';
export class MarketingInputError extends Error {}
export const json=(body,status=200,extra={})=>new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer',...extra}});
export const digest=async value=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value))),n=>n.toString(16).padStart(2,'0')).join('');
export function isAdmin(request,env){const email=request.headers.get('oai-authenticated-user-email')?.toLowerCase();return !!request.headers.get('oai-authenticated-user-id')&&!!email&&(env.SIMAR_ADMIN_EMAILS||'').toLowerCase().split(',').map(s=>s.trim()).filter(Boolean).includes(email);}
export const priceKey=s=>{const size=catalog.selectedSize(s);return [s.model,size.width+'x'+size.height,s.color,s.opening].join('|');};
export function basePrices(){const result={};for(const m of catalog.products)for(let sizeIndex=0;sizeIndex<m.sizes.length;sizeIndex++)for(const color of m.colors)for(const option of m.options){const s={model:m.id,sizeIndex,color,opening:option.id,quantity:1},p=catalog.calculate(s,null);if(p.known)result[priceKey(s)]=p.unitCents;}return result;}
const DEFAULT_PROMOTION={enabled:false,title:'SIMAR Aktion',percent:10,startDate:'',endDate:'',startsAt:0,endsAt:0};
const DAY=86400000;
export async function settings(db,key){const row=await db.prepare('SELECT data, revision FROM shop_marketing_settings WHERE key = ?').bind(key).first();return row?{...JSON.parse(row.data),revision:row.revision}:null;}
export async function initialize(db,now=Date.now()){
  await db.batch([
    db.prepare('INSERT OR IGNORE INTO shop_marketing_settings (key, data, revision, write_token) VALUES (?, ?, 0, ?)').bind('promotion',JSON.stringify(DEFAULT_PROMOTION),'initial'),
    db.prepare('INSERT OR IGNORE INTO shop_marketing_settings (key, data, revision, write_token) VALUES (?, ?, 0, ?)').bind('newsletter',JSON.stringify(newsletterDefaults),'initial'),
    db.prepare('INSERT OR IGNORE INTO shop_price_periods (id, starts_at, ends_at, prices) SELECT ?, ?, NULL, ? WHERE NOT EXISTS (SELECT 1 FROM shop_price_periods)').bind('initial',now,JSON.stringify(basePrices()))
  ]);
}
export function berlinMidnight(date,following=false){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date))throw new MarketingInputError('Bitte Start- und Enddatum wählen.');
  const [y,m,d]=date.split('-').map(Number);let target=Date.UTC(y,m-1,d);if(new Date(target).toISOString().slice(0,10)!==date)throw new MarketingInputError('Ungültiges Datum.');if(following)target+=DAY;
  const format=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
  let epoch=target;for(let i=0;i<3;i++){const parts=Object.fromEntries(format.formatToParts(new Date(epoch)).map(x=>[x.type,x.value]));const local=Date.UTC(+parts.year,+parts.month-1,+parts.day,+parts.hour,+parts.minute,+parts.second);epoch+=target-local;}return epoch;
}
export async function getPricing(db,now=Date.now()){
  await initialize(db,now);const promotion=await settings(db,'promotion');const active=promotion.enabled&&now>=promotion.startsAt&&now<promotion.endsAt;
  const result={serverNow:now,active:!!active,startsAt:promotion.startsAt,endsAt:promotion.endsAt,rows:{},notice:'',nextChange:promotion.enabled&&now<promotion.startsAt?promotion.startsAt:active?promotion.endsAt:null};
  if(!active)return result;
  const start=promotion.startsAt,periods=(await db.prepare('SELECT starts_at, ends_at, prices FROM shop_price_periods WHERE starts_at < ? AND (ends_at IS NULL OR ends_at > ?) ORDER BY starts_at').bind(start,start-30*DAY).all()).results.map(row=>({...row,prices:JSON.parse(row.prices)}));
  const base=basePrices();let fullyComparable=true;
  for(const [key,cents]of Object.entries(base)){
    const unitCents=Math.round(cents*(10000-Math.round(promotion.percent*100))/10000);let cursor=start-30*DAY,minimum=Infinity;
    for(const p of periods){if(p.starts_at>cursor||!Number.isInteger(p.prices[key]))break;if((p.ends_at??start)>cursor){minimum=Math.min(minimum,p.prices[key]);cursor=Math.min(start,p.ends_at??start);}}
    const referenceCents=cursor>=start&&minimum>unitCents?minimum:null;
    const sameBasis=referenceCents===cents;
    result.rows[key]={unitCents,referenceCents,savingPercent:referenceCents?(sameBasis?promotion.percent:Math.floor((1-unitCents/referenceCents)*1000)/10):null};
    if(!sameBasis)fullyComparable=false;
  }
  if(fullyComparable)result.notice=`${promotion.title}: ${promotion.percent.toLocaleString('de-DE')} % auf berechenbare Produktausführungen bis ${promotion.endDate.split('-').reverse().join('.')}. Lieferung und Montage ausgenommen.`;
  return result;
}
export async function savePromotion(db,input,now=Date.now()){
  const rawPercent=Number(input.percent),percent=Math.round(rawPercent*100)/100,title=typeof input.title==='string'?input.title.trim():'';
  if(!Number.isFinite(rawPercent)||percent<=0||percent>90||Math.abs(rawPercent*100-Math.round(rawPercent*100))>1e-7||!title||title.length>80||!Number.isInteger(input.revision))throw new MarketingInputError('Bitte einen Titel (max. 80 Zeichen) und einen Rabatt über 0 bis 90 % mit höchstens zwei Nachkommastellen eingeben.');
  let startsAt=0,endsAt=0;
  if(input.enabled||input.startDate||input.endDate){startsAt=berlinMidnight(input.startDate);endsAt=berlinMidnight(input.endDate,true);if(startsAt>=endsAt)throw new MarketingInputError('Das Enddatum muss am oder nach dem Startdatum liegen.');}
  if(input.enabled&&endsAt<=now)throw new MarketingInputError('Der Aktionszeitraum ist bereits abgelaufen.');
  const data={enabled:input.enabled===true,title,percent,startDate:input.startDate||'',endDate:input.endDate||'',startsAt:input.enabled?Math.max(startsAt,now):startsAt,endsAt};
  const token=crypto.randomUUID(),base=basePrices(),discounted=Object.fromEntries(Object.entries(base).map(([key,cents])=>[key,Math.round(cents*(10000-Math.round(percent*100))/10000)]));
  const guard='EXISTS (SELECT 1 FROM shop_marketing_settings WHERE key = \'promotion\' AND write_token = ?)';
  const sql=[db.prepare('UPDATE shop_marketing_settings SET data = ?, revision = revision + 1, write_token = ? WHERE key = ? AND revision = ?').bind(JSON.stringify(data),token,'promotion',input.revision),
    db.prepare(`DELETE FROM shop_price_periods WHERE starts_at >= ? AND ${guard}`).bind(now,token),
    db.prepare(`UPDATE shop_price_periods SET ends_at = ? WHERE starts_at < ? AND (ends_at IS NULL OR ends_at > ?) AND ${guard}`).bind(now,now,now,token)];
  const add=(suffix,start,end,prices)=>sql.push(db.prepare(`INSERT INTO shop_price_periods (id, starts_at, ends_at, prices) SELECT ?, ?, ?, ? WHERE ${guard}`).bind(token+suffix,start,end,JSON.stringify(prices),token));
  if(data.enabled){if(data.startsAt>now)add('before',now,data.startsAt,base);add('action',data.startsAt,endsAt,discounted);add('after',endsAt,null,base);}else add('base',now,null,base);
  const result=await db.batch(sql);if(result[0].meta.changes!==1)throw new MarketingInputError('Die Aktion wurde zwischenzeitlich geändert. Bitte laden Sie die Verwaltung neu.');
  return {...data,revision:input.revision+1};
}
export async function readBody(request,max=30000){if(Number(request.headers.get('content-length')||0)>max)throw new MarketingInputError('Die Anfrage ist zu groß.');const body=await request.text();if(body.length>max)throw new MarketingInputError('Die Anfrage ist zu groß.');try{const v=JSON.parse(body);if(!v||typeof v!=='object')throw new MarketingInputError();return v;}catch{throw new MarketingInputError('Ungültige Anfrage.');}}
export async function marketingRoute(request,env){
  const url=new URL(request.url);try{
    if(!env.DB)return json({error:'Dieser Bereich ist vorübergehend nicht erreichbar.'},503);
    if(request.headers.get('sec-fetch-site')==='cross-site'||(request.headers.get('origin')&&request.headers.get('origin')!==url.origin))return json({error:'Zugriff nicht erlaubt.'},403);
    if(url.pathname==='/api/shop/pricing'&&request.method==='GET')return json(await getPricing(env.DB));
    if(url.pathname.startsWith('/api/newsletter/'))return await newsletterRoute(request,env);
    if(!isAdmin(request,env))return json({error:'Dieser Bereich ist nur für die freigegebene MG-Haus-Verwaltung zugänglich.'},403);
    const scope='account:'+await digest(request.headers.get('oai-authenticated-user-id'));
    await initialize(env.DB);
    if(url.pathname==='/api/admin/marketing'&&request.method==='GET')return json({scope,promotion:await settings(env.DB,'promotion'),newsletter:await settings(env.DB,'newsletter'),newsletterStatus:await newsletterSummary(env),pricing:await getPricing(env.DB),consent:CONSENT,exampleCents:basePrices()['futur-70|800x1000|white|right']});
    if(request.method!=='POST')return json({error:'Nicht gefunden.'},404);
    if(request.headers.get('origin')!==url.origin||!request.headers.get('content-type')?.startsWith('application/json')||request.headers.get('x-simar-scope')!==scope)return json({error:'Ihre Anmeldung hat sich geändert. Bitte laden Sie die Verwaltung neu.'},403);
    const body=await readBody(request);
    if(url.pathname==='/api/admin/promotion')return json({promotion:await savePromotion(env.DB,body)});
    if(url.pathname==='/api/admin/newsletter')return json(await saveNewsletter(env,body,url.origin));
    return json({error:'Nicht gefunden.'},404);
  }catch(error){console.error('Marketing request failed',error.name);return error instanceof MarketingInputError?json({error:error.message},400):json({error:'Dieser Bereich ist vorübergehend nicht erreichbar. Bitte versuchen Sie es später erneut.'},503);}
}
