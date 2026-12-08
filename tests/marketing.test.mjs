import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync,readdirSync } from 'node:fs';
import worker from '../dist/server/index.js';
import {initialize,getPricing,savePromotion,basePrices,berlinMidnight} from '../dist/server/marketing.js';
import catalog from '../dist/server/catalog-runtime.js';
function database(){const sqlite=new DatabaseSync(':memory:');for(const name of readdirSync(new URL('../drizzle/',import.meta.url)).filter(n=>n.endsWith('.sql')).sort())sqlite.exec(readFileSync(new URL('../drizzle/'+name,import.meta.url),'utf8'));return {sqlite,prepare(sql){const query=sqlite.prepare(sql);let args=[];return {bind(...v){args=v;return this;},async first(){return query.get(...args)||null;},async all(){return {results:query.all(...args)};},async run(){return {meta:{changes:Number(query.run(...args).changes)}};}};},async batch(items){sqlite.exec('BEGIN');try{const results=[];for(const item of items)results.push(await item.run());sqlite.exec('COMMIT');return results;}catch(e){sqlite.exec('ROLLBACK');throw e;}}};}
const DAY=86400000,sku='futur-70|800x1000|white|right';
const selection={model:'futur-70',sizeIndex:1,color:'white',opening:'right',quantity:3};
const origin='https://shop.example';
async function call(env,path,body,admin=false,headers={}){const h={'Origin':origin,'Content-Type':'application/json',...headers};if(admin){h['oai-authenticated-user-id']='owner';h['oai-authenticated-user-email']='owner@example.test';}const response=await worker.fetch(new Request(origin+path,{method:body===undefined?'GET':'POST',headers:h,body:body===undefined?undefined:JSON.stringify(body)}),env);return {status:response.status,data:await response.json()};}
test('scheduled discount starts and ends in Berlin, excludes unknown quotes and preserves integer cent totals',async()=>{
 const db=database(),now=berlinMidnight('2026-10-20');await initialize(db,now);
 const p=await savePromotion(db,{revision:0,enabled:true,title:'Herbst',percent:10,startDate:'2026-10-25',endDate:'2026-10-25'},now);
 assert.equal(p.endsAt-p.startsAt,25*3600000);assert.equal((await getPricing(db,p.startsAt-1)).active,false);
 const active=await getPricing(db,p.startsAt);assert.equal(active.rows[sku].unitCents,39327);assert.equal(active.rows[sku].referenceCents,null);assert.equal(active.notice,'');
 const context={...active,clockOffset:p.startsAt-Date.now()};const q=catalog.calculate(selection,context);assert.equal(q.unitCents,39327);assert.equal(q.subtotal,1179.81);
 assert.equal(catalog.calculate({...selection,color:'anthracite'},context).known,false);
 assert.equal((await getPricing(db,p.endsAt)).active,false);assert.equal(catalog.calculate(selection,{...active,clockOffset:p.endsAt-Date.now()}).unitCents,43697);
});
test('30-day reference uses actual history and does not advertise the configured percentage against a higher base',async()=>{
 const db=database(),now=berlinMidnight('2026-09-01');await initialize(db,now);
 const first=await savePromotion(db,{revision:0,enabled:true,title:'Oktober',percent:10,startDate:'2026-10-02',endDate:'2026-10-05'},now+1000);
 const pricing=await getPricing(db,first.startsAt);assert.equal(pricing.rows[sku].referenceCents,43697);assert.equal(pricing.rows[sku].savingPercent,10);assert.match(pricing.notice,/10 %/);
 const second=await savePromotion(db,{revision:1,enabled:true,title:'Später',percent:20,startDate:'2026-10-07',endDate:'2026-10-08'},berlinMidnight('2026-10-06'));
 const again=await getPricing(db,second.startsAt);assert.equal(again.rows[sku].referenceCents,39327);assert.equal(again.rows[sku].unitCents,34958);assert.equal(again.rows[sku].savingPercent,11.1);assert.equal(again.notice,'');
});
test('editing or stopping a campaign keeps past periods and stale concurrent revisions cannot change scheduled prices',async()=>{
 const db=database(),now=berlinMidnight('2026-10-01');await initialize(db,now);
 await savePromotion(db,{revision:0,enabled:true,title:'A',percent:10,startDate:'2026-10-01',endDate:'2026-10-10'},now+1000);
 const before=db.sqlite.prepare('SELECT COUNT(*) AS n FROM shop_price_periods').get().n;
 await assert.rejects(savePromotion(db,{revision:0,enabled:true,title:'Stale',percent:50,startDate:'2026-10-02',endDate:'2026-10-10'},now+2000),/zwischenzeitlich/);
 assert.equal(db.sqlite.prepare('SELECT COUNT(*) AS n FROM shop_price_periods').get().n,before);
 await savePromotion(db,{revision:1,enabled:false,title:'Pause',percent:10,startDate:'2026-10-01',endDate:'2026-10-10'},now+3000);
 assert.equal((await getPricing(db,now+4000)).active,false);assert.equal(catalog.calculate(selection,(await getPricing(db,now+4000))).unitCents,43697);
 assert.ok(db.sqlite.prepare('SELECT COUNT(*) AS n FROM shop_price_periods WHERE ends_at = ?').get(now+3000).n>0);
 await assert.rejects(savePromotion(db,{revision:2,enabled:true,title:'Bad',percent:10,startDate:'2026-02-31',endDate:'2026-10-10'},now),/Datum/);
});
test('valid two-decimal discount inputs survive floating-point normalization',async()=>{const db=database();await initialize(db);let revision=0;for(const percent of [10.03,19.99]){const saved=await savePromotion(db,{revision,enabled:false,title:'Entwurf',percent});assert.equal(saved.percent,percent);revision=saved.revision;}await assert.rejects(savePromotion(db,{revision,enabled:false,title:'Entwurf',percent:10.031}),/Nachkommastellen/);});
test('administration is owner-only and rejects missing origin or wrong current scope',async()=>{
 const env={DB:database(),SIMAR_ADMIN_EMAILS:'owner@example.test'};
 assert.equal((await call(env,'/api/admin/marketing')).status,403);
 const session=await call(env,'/api/admin/marketing',undefined,true);assert.equal(session.status,200);assert.equal(session.data.promotion.enabled,false);
 assert.equal((await call(env,'/api/admin/promotion',{revision:0,percent:10},true)).status,403);
 assert.equal((await call(env,'/api/admin/promotion',{revision:0,enabled:false,title:'Draft',percent:10},true,{'X-Simar-Scope':session.data.scope})).status,200);
 const publicData=await call(env,'/api/shop/pricing');assert.equal(publicData.status,200);assert.equal(JSON.stringify(publicData.data).includes('owner@example.test'),false);
});
test('newsletter never treats an unconfirmed address as subscribed and requires a sent, unused DOI token',async()=>{
 const db=database(),env={DB:db};const pending=await call(env,'/api/newsletter/subscribe',{email:'person@example.test',consent:true});assert.equal(pending.status,202);assert.match(pending.data.message,/noch nicht versendet/);assert.equal(db.sqlite.prepare('SELECT status FROM shop_newsletter_subscribers').get().status,'pending');
 assert.equal((await call(env,'/api/newsletter/subscribe',{email:'bad@example.test',consent:false})).status,400);
 assert.equal((await call(env,'/api/newsletter/confirm',{token:'a'.repeat(64)})).status,400);
 const original=globalThis.fetch;let email;
 globalThis.fetch=async(url,opts)=>{assert.equal(url,'https://api.resend.com/emails');email=JSON.parse(opts.body);return {ok:true,json:async()=>({id:'test-id'})};};
 try{
  const connected={DB:db,RESEND_API_KEY:'test-only-key',NEWSLETTER_FROM:'MG Haus <news@example.test>'};await call(connected,'/api/newsletter/subscribe',{email:'second@example.test',consent:true});assert.deepEqual(email.to,['second@example.test']);
  const token=email.text.match(/#bestaetigen=([a-f0-9]{64})/)[1],stop=email.text.match(/#abmelden=([a-f0-9]{64})/)[1];
  assert.equal((await call(connected,'/api/newsletter/confirm',{token})).status,200);assert.equal((await call(connected,'/api/newsletter/confirm',{token})).status,400);
  assert.equal((await call(connected,'/api/newsletter/unsubscribe',{token:stop})).status,200);assert.equal(db.sqlite.prepare('SELECT status FROM shop_newsletter_subscribers WHERE email = ?').get('second@example.test').status,'unsubscribed');
  const subscriber=db.sqlite.prepare('SELECT id FROM shop_newsletter_subscribers WHERE email = ?').get('second@example.test');
  assert.deepEqual(db.sqlite.prepare('SELECT kind FROM shop_newsletter_consent_events WHERE subscriber_id = ? ORDER BY occurred_at, rowid').all(subscriber.id).map(e=>e.kind),['requested','confirmed','withdrawn']);
  db.sqlite.prepare('UPDATE shop_newsletter_subscribers SET requested_at = ?, sent_at = NULL WHERE id = ?').run(Date.now()-601000,subscriber.id);
  await call(connected,'/api/newsletter/subscribe',{email:'second@example.test',consent:true});
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) AS n FROM shop_newsletter_consent_events WHERE subscriber_id = ?').get(subscriber.id).n,4);
  assert.equal(db.sqlite.prepare('SELECT status FROM shop_newsletter_subscribers WHERE id = ?').get(subscriber.id).status,'pending');
 }finally{globalThis.fetch=original;}
});
test('newsletter template cannot silently activate delivery, includes an unsubscribe placeholder, and signup is rate limited',async()=>{
 const env={DB:database(),SIMAR_ADMIN_EMAILS:'owner@example.test'};const admin=(await call(env,'/api/admin/marketing',undefined,true)).data;
 const result=await call(env,'/api/admin/newsletter',{revision:0,subject:'Monat {{monat}}',body:'Fenster & Türen <test>',day:1,requestedMonthly:true},true,{'X-Simar-Scope':admin.scope});assert.equal(result.status,200);assert.equal(result.data.status.monthlyActive,false);assert.match(result.data.preview.html,/&lt;test&gt;/);assert.match(result.data.preview.html,/RESEND_UNSUBSCRIBE_URL/);
 for(let i=0;i<3;i++)await call(env,'/api/newsletter/subscribe',{email:'rate@example.test',consent:true});assert.equal((await call(env,'/api/newsletter/subscribe',{email:'rate@example.test',consent:true})).status,429);
});
