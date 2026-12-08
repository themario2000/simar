import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync, readdirSync } from 'node:fs';
import worker from '../dist/server/index.js';
import catalog from '../dist/server/catalog-runtime.js';

function database() {
  const sqlite=new DatabaseSync(':memory:');
  for(const name of readdirSync(new URL('../drizzle/',import.meta.url)).filter(n=>n.endsWith('.sql')).sort())sqlite.exec(readFileSync(new URL('../drizzle/'+name,import.meta.url),'utf8'));
  return {sqlite,async batch(statements){sqlite.exec('BEGIN');try{const results=[];for(const statement of statements)results.push(await statement.run());sqlite.exec('COMMIT');return results;}catch(error){sqlite.exec('ROLLBACK');throw error;}},prepare(sql){const query=sqlite.prepare(sql);let args=[];return {bind(...values){args=values;return this;},async first(){return query.get(...args)||null;},async all(){return {results:query.all(...args)};},async run(){return {meta:{changes:Number(query.run(...args).changes)}};}};}};
}
const origin='https://shop.example';
const selection=(model=catalog.products[0])=>({model:model.id,sizeIndex:model.defaultSize,customSize:null,color:model.colors[0],opening:model.options[0].id,quantity:1,equipmentWish:'',installation:false});
const id=()=>crypto.randomUUID().replaceAll('-','');
function client(db,user=null,cookie='') {
  return {user,cookie,scope:null,async call(path,body,overrides={}) {
    const h=new Headers({'Origin':origin,'Sec-Fetch-Site':'same-origin'});
    if(this.cookie)h.set('Cookie',this.cookie);
    if(this.user){h.set('oai-authenticated-user-id',this.user);h.set('oai-authenticated-user-email',this.user+'@example.test');}
    if(body!==undefined){h.set('Content-Type','application/json');h.set('X-Simar-Scope',this.scope||'');}
    for(const [key,value]of Object.entries(overrides))h.set(key,value);
    const response=await worker.fetch(new Request(origin+'/api/shop/'+path,{method:body===undefined?'GET':'POST',headers:h,body:body===undefined?undefined:JSON.stringify(body)}),{DB:db,ASSETS:{fetch:()=>new Response('public')}});
    const cookieHeader=response.headers.get('set-cookie');if(cookieHeader)this.cookie=cookieHeader.split(';')[0];
    const data=await response.json();if(data.scope)this.scope=data.scope;
    return {status:response.status,data,headers:response.headers};
  }};
}

test('guest persistence, cookie flags and signed accounts stay separate across devices and logout',async()=>{
  const db=database(),guest=client(db);
  const initial=await guest.call('collections');assert.equal(initial.status,200);assert.equal(initial.data.user,null);assert.match(initial.headers.get('set-cookie'),/HttpOnly; Secure; SameSite=Lax/);
  const item=id();assert.equal((await guest.call('collections/cart',{action:'add',id:item,selection:selection()})).status,200);
  const a=client(db,'account-a',guest.cookie);assert.equal((await a.call('collections')).data.cart.items.length,0);
  await a.call('collections/favorites',{action:'add',id:id(),selection:selection()});
  const otherDevice=client(db,'account-a');assert.equal((await otherDevice.call('collections')).data.favorites.items.length,1);
  const b=client(db,'account-b',guest.cookie);assert.equal((await b.call('collections')).data.favorites.items.length,0);
  const loggedOut=client(db,null,a.cookie);const after=await loggedOut.call('collections');assert.equal(after.data.favorites.items.length,0);assert.equal(after.data.cart.items[0].id,item);
  assert.match(initial.headers.get('cache-control'),/no-store/);
});

test('known item IDs and forged owner/body fields cannot cross accounts; stale scope rejected',async()=>{
  const db=database(),a=client(db,'account-a'),b=client(db,'account-b');await a.call('collections');await b.call('collections');
  const item=id();await a.call('collections/cart',{action:'add',id:item,selection:selection()});
  assert.equal((await b.call('collections/cart',{action:'update',id:item,selection:selection(),owner:a.scope})).status,409);
  await b.call('collections/cart',{action:'remove',id:item});assert.equal((await a.call('collections')).data.cart.items.length,1);
  b.scope=a.scope;assert.equal((await b.call('collections/cart',{action:'add',id:id(),selection:selection()})).data.code,'IDENTITY_CHANGED');
  const guest=client(db);await guest.call('collections');assert.equal((await guest.call('projects',{action:'create',id:id(),name:'spoof',items:[selection()],user:'account-a'})).status,401);
});

test('guest list copy is explicit, idempotent, per-list atomic and does not leak account items back to guest',async()=>{
  const db=database(),g=client(db);await g.call('collections');const item=id();await g.call('collections/cart',{action:'add',id:item,selection:selection()});
  const a=client(db,'account-a',g.cookie);const info=await a.call('account');assert.equal(info.data.guestCounts.cart,1);assert.equal((await a.call('collections')).data.cart.items.length,0);
  for(let i=0;i<2;i++)assert.equal((await a.call('account/import/cart',{})).data.items.length,1);
  await a.call('collections/cart',{action:'add',id:id(),selection:selection()});assert.equal((await g.call('collections')).data.cart.items.length,1);
  assert.equal((await a.call('collections/cart',{action:'merge',items:[]})).status,400);
  const full=client(db,'full',g.cookie);await full.call('collections');for(let i=0;i<20;i++)await full.call('collections/cart',{action:'add',id:id(),selection:selection()});
  assert.equal((await full.call('account/import/cart',{})).status,409);assert.equal((await full.call('collections')).data.cart.items.length,20);
});

test('project create, retry, cross-device load, rename conflict and owner-scoped removal',async()=>{
  const db=database(),a=client(db,'a'),b=client(db,'b');await a.call('account');await b.call('account');
  const project=id(),create={action:'create',id:project,name:'Erdgeschoss',items:[selection()]};
  assert.equal((await a.call('projects',create)).data.projects.length,1);assert.equal((await a.call('projects',create)).data.projects.length,1);
  const device=client(db,'a');await device.call('account');const loaded=await device.call('projects');assert.equal(loaded.data.projects[0].name,'Erdgeschoss');
  assert.equal((await b.call('projects')).data.projects.length,0);assert.equal((await b.call('projects',{action:'rename',id:project,name:'Other',revision:0})).status,409);
  await b.call('projects',{action:'remove',id:project});assert.equal((await a.call('projects')).data.projects.length,1);
  assert.equal((await a.call('projects',{action:'rename',id:project,name:'Neubau',revision:0})).status,200);
  assert.equal((await device.call('projects',{action:'rename',id:project,name:'Stale',revision:0})).status,409);
  await a.call('projects',{action:'remove',id:project});assert.equal((await a.call('projects')).data.projects.length,0);
});

test('all 36 catalog defaults and optional dimensions survive stored project round-trips; prices are not trusted',async()=>{
  const db=database(),a=client(db,'a');await a.call('account');
  assert.equal(catalog.products.length,36);
  for(let i=0;i<catalog.products.length;i+=20){const items=catalog.products.slice(i,i+20).map(selection);const result=await a.call('projects',{action:'create',id:id(),name:'Modelle '+i,items});assert.equal(result.status,200);for(const item of result.data.projects.find(p=>p.name==='Modelle '+i).items)catalog.calculate(item);}
  const selected=selection();await a.call('collections/cart',{action:'add',id:id(),selection:{...selected,price:1},price:1});const saved=(await a.call('collections')).data.cart.items[0];assert.equal(saved.selection.price,undefined);assert.equal(saved.price.unit,catalog.calculate(selected).unit);
});

test('project limits, invalid input, cross-origin mutations and checkout guard',async()=>{
  const db=database(),a=client(db,'a');await a.call('account');
  for(const op of [null,{action:'create',id:id(),name:'',items:[selection()]},{action:'create',id:id(),name:'x'.repeat(81),items:[selection()]},{action:'create',id:id(),name:'Bad',items:[]},{action:'create',id:id(),name:'Bad',items:[{...selection(),quantity:-1}]}])assert.equal((await a.call('projects',op)).status,400);
  const create={action:'create',id:id(),name:'Test',items:[selection()]};assert.equal((await a.call('projects',create,{Origin:'https://other.example'})).status,403);
  for(let i=0;i<20;i++)assert.equal((await a.call('projects',{...create,id:id()})).status,200);
  assert.equal((await a.call('projects',{...create,id:id()})).status,409);
  assert.equal((await a.call('checkout')).data.enabled,false);assert.equal((await a.call('orders',{})).status,409);
  const failure=await worker.fetch(new Request(origin+'/api/shop/account'),{});assert.equal(failure.status,503);
});
