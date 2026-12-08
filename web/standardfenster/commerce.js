'use strict';
(() => {
  const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
  const C=window.SimarCatalog,F=window.SimarConfigurator;
  const euro=new Intl.NumberFormat('de-DE',{style:'currency',currency:'EUR'});
  const collections={cart:{items:[]},favorites:{items:[]}};
  let ready=false,loading=null,busy=false,editingCart=null,shared=[],scope=null,generation=0;
  const focusTargets=new Map();
  const pendingAdds=new Map();
  const create=(tag,text,className)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(className)e.className=className;return e;};
  const uid=()=>crypto.randomUUID().replaceAll('-','');
  const messages=['commerce-status','cart-status','favorites-status','shared-status'];
  function status(text) {for(const id of messages)$('#'+id).textContent=text;}
  async function api(path,operation) {
    const epoch=generation;
    const response=await fetch('/api/shop/'+path,{method:operation?'POST':'GET',credentials:'same-origin',headers:operation?{'Content-Type':'application/json','X-Simar-Scope':scope||''}:{},body:operation?JSON.stringify(operation):undefined,cache:'no-store'});
    let value;try{value=await response.json();}catch{throw new Error('Die Listen sind gerade nicht erreichbar. Bitte versuchen Sie es erneut.');}
    if(epoch!==generation)throw new Error('Ihre Anmeldung wird neu geprüft. Bitte öffnen Sie die Liste erneut.');
    if(!response.ok){if(value.code==='IDENTITY_CHANGED')invalidate();throw new Error(value.error||'Speichern derzeit nicht möglich.');}return value;
  }
  async function load() {
    if(loading)return loading;
    loading=(async()=>{status('Ihre Listen werden geladen …');try{
      const data=await api('collections');if(scope&&scope!==data.scope)invalidate();
      scope=data.scope;collections.cart=data.cart;collections.favorites=data.favorites;ready=true;status('');
      if(data.pricing)window.SimarMarketing?.acceptPricing(data.pricing);
      $$('[data-account-storage]').forEach(el=>el.textContent=data.user?'In Ihrem Konto gespeichert. Nach der Anmeldung auch auf anderen Geräten verfügbar.':'Als Gast in diesem Browser gespeichert. Mit „Mein Konto“ können Sie Listen geräteübergreifend nutzen.');
      render();return true;
    }catch(error){status(error.message);return false;}finally{loading=null;}})();return loading;
  }
  async function change(kind,operation) {
    if(busy){status('Ihre vorherige Änderung wird noch gespeichert.');return false;}
    const pendingKey=operation.action==='add'?kind+JSON.stringify(validSelection(operation.selection)):null;
    busy=true;selectionChanged();
    try {
      if(!ready && !(await load()))return false;
      if(pendingKey){if(pendingAdds.has(pendingKey))operation.id=pendingAdds.get(pendingKey);else pendingAdds.set(pendingKey,operation.id);}
      status('Wird gespeichert …');const result=await api('collections/'+kind,operation);
      if(result.pricing)window.SimarMarketing?.acceptPricing(result.pricing);
      collections[kind]=result;if(pendingKey)pendingAdds.delete(pendingKey);status('Gespeichert.');render();return true;
    } catch(error){status(error.message+' Ihre Auswahl wurde nicht verworfen.');return false;}
    finally {busy=false;selectionChanged();}
  }
  function validSelection(value) {
    if(!value || typeof value!=='object')throw new Error('Ungültige Konfiguration.');
    const model=C.byId[value.model];if(!model)throw new Error('Unbekanntes Modell.');
    const s={model:model.id,sizeIndex:Number.isInteger(value.sizeIndex)?value.sizeIndex:model.defaultSize,customSize:value.customSize?{width:value.customSize.width,height:value.customSize.height}:null,color:value.color,opening:value.opening,quantity:value.quantity,equipmentWish:typeof value.equipmentWish==='string'?value.equipmentWish.trim().slice(0,500):'',installation:value.installation===true};
    C.calculate(s);return s;
  }
  function selectionChanged() {
    const valid=F.isValid();$('#add-cart').disabled=!valid||busy;$('#save-favorite').disabled=!valid||busy;
    $('#add-cart').textContent=editingCart?'Warenkorb-Position speichern ✓':'In den Warenkorb +';
    $('#mobile-inquiry').textContent=editingCart?'Speichern ✓':'In Warenkorb'; $('#mobile-inquiry').disabled=!valid||busy;
    $('#cancel-cart-edit').hidden=!editingCart;
    let saved=false;try{const selection=JSON.stringify(validSelection(F.snapshot()));saved=collections.favorites.items.some(item=>JSON.stringify(validSelection(item.selection))===selection);}catch{}
    $('#save-favorite').setAttribute('aria-pressed',String(saved));
    $('#save-favorite').textContent=saved?'♥ Als Favorit gespeichert':'♡ Als Favorit speichern';
  }
  function cancelEdit() {editingCart=null;selectionChanged();}
  function dialog(id) {const el=$('#'+id);focusTargets.set(el,document.activeElement);el.showModal();}
  for(const id of ['cart-dialog','favorites-dialog','checkout-dialog','favorite-email-dialog','shared-dialog'])$('#'+id).addEventListener('close',()=>focusTargets.get($('#'+id))?.focus());
  function row(item,index,kind) {
    const s=item.selection,model=C.byId[s.model],price=C.calculate(s);
    const article=create('article',undefined,'basket-item commerce-item');
    const img=create('img');img.src='../assets/'+model.photo;img.alt='';img.width=84;img.height=100;
    const body=create('div',undefined,'basket-item-body');body.append(create('h3',`${index+1}. ${model.name}`));
    body.append(create('p',`${C.formatSize(C.selectedSize(s))} · ${C.colors[s.color].name}`),create('p',model.options.find(o=>o.id===s.opening).label));
    if(s.equipmentWish)body.append(create('p','Zusatzwünsche: '+s.equipmentWish));
    if(s.installation)body.append(create('p','Montage separat anbieten'));
    body.append(create('strong',price.known?`${euro.format(price.unit)} je Element · vorläufig inkl. MwSt.`:'Preis auf Anfrage'));
    if(kind==='cart') {
      const quantity=create('div',undefined,'cart-quantity');const label=create('label','Stückzahl');label.htmlFor='cart-quantity-'+item.id;
      const input=create('input');input.type='number';input.min='1';input.max='20';input.step='1';input.value=s.quantity;input.inputMode='numeric';input.id=label.htmlFor;input.dataset.quantityId=item.id;
      quantity.append(label,input,create('span',price.known?euro.format(price.subtotal):'Auf Anfrage'));body.append(quantity);
    }else body.append(create('p',`${s.quantity} ${s.quantity===1?'Stück':'Stück'}`));
    const actions=create('div',undefined,'basket-item-actions');
    const available=kind==='cart'?[['edit','Bearbeiten'],['favorite','Merken'],['remove','Entfernen']]:kind==='favorites'?[['cart','In den Warenkorb'],['configure','Konfigurieren'],['inquiry','Zur Anfrageliste'],['email','Per E-Mail teilen'],['remove','Entfernen']]:[['cart','In den Warenkorb'],['favorite','Als Favorit speichern'],['configure','Konfigurieren']];
    for(const [action,label] of available){const button=create('button',label);button.type='button';button.dataset.commerceAction=action;button.dataset.collection=kind;button.dataset.itemId=item.id;button.setAttribute('aria-label',`${model.name}, Position ${index+1}: ${label}`);actions.append(button);}
    body.append(actions);article.append(img,body);return article;
  }
  function totals(selections) {
    let cents=0,unknown=0;
    for(const s of selections){const p=C.calculate(s);if(p.known)cents+=p.unitCents*s.quantity;else unknown++;}
    return {label:unknown && unknown<selections.length?'Berechenbarer Teilwarenwert':'Vorläufiger Warenwert',amount:unknown===selections.length?'Auf Anfrage':euro.format(cents/100),unknown};
  }
  function render() {
    for(const kind of ['cart','favorites']){
      const items=collections[kind].items;
      $$('[data-'+kind+'-count]').forEach(el=>el.textContent=ready?String(items.length):'–');
      const empty=!ready?'Ihre Listen werden beim Öffnen geladen.':kind==='cart'?'Ihr Warenkorb ist noch leer. Fügen Sie Ihre gewünschte Konfiguration hinzu.':'Noch keine Favoriten. Merken Sie eine Konfiguration über das Herz am Produkt.';
      $('#'+kind+'-items').replaceChildren(...(items.length?items.map((item,i)=>row(item,i,kind)):[create('p',empty,'basket-empty')]));
    }
    const cart=collections.cart.items;$('#cart-totals').replaceChildren();
    if(cart.length){const sum=totals(cart.map(i=>i.selection));$('#cart-totals').append(create('span',sum.label),create('strong',sum.amount),create('p',`${sum.unknown?`${sum.unknown} Position(en) noch ohne Preis. `:''}Inkl. 19 % MwSt., zzgl. Lieferung und ggf. Montage. Der verbindliche Gesamtbetrag wird vor einer Bestellung bestätigt.`));}
    $('#review-checkout').disabled=!cart.length;$('#cart-to-inquiry').disabled=!cart.length;$('#email-all-favorites').disabled=!collections.favorites.items.length;
    selectionChanged();
  }
  async function addCurrent(kind) {
    if(!F.validate())return;
    const selection=validSelection(F.snapshot());const id=kind==='cart' && editingCart?editingCart:uid();
    const ok=await change(kind,{action:kind==='cart' && editingCart?'update':'add',id,selection});
    if(ok){if(kind==='cart')cancelEdit();status(kind==='cart'?'Im Warenkorb gespeichert.':'In Ihren Favoriten gespeichert.');}
  }
  $('#add-cart').addEventListener('click',()=>addCurrent('cart'));
  $('#save-favorite').addEventListener('click',()=>addCurrent('favorites'));
  $('#cancel-cart-edit').addEventListener('click',cancelEdit);
  $$('[data-save-project]').forEach(button=>button.addEventListener('click',async()=>{
    const source=button.dataset.saveProject;
    if(source==='current'){if(F.validate())window.SimarAccount.save([F.snapshot()]);return;}
    if(source==='inquiry'){window.SimarAccount.save(F.inquirySnapshot());return;}
    if(await load())window.SimarAccount.save(collections[source].items.map(item=>item.selection));
  }));
  $$('[data-cart-open]').forEach(button=>button.addEventListener('click',()=>{dialog('cart-dialog');load();}));
  $$('[data-favorites-open]').forEach(button=>button.addEventListener('click',()=>{dialog('favorites-dialog');load();}));
  for(const kind of ['cart','favorites','shared'])$('#'+kind+'-items').addEventListener('click',async event=>{
    const button=event.target.closest('[data-commerce-action]');if(!button)return;
    const item=(kind==='shared'?shared:collections[kind].items).find(i=>i.id===button.dataset.itemId);if(!item)return;
    const action=button.dataset.commerceAction;
    if(action==='remove'){const ok=await change(kind,{action:'remove',id:item.id});if(ok&&editingCart===item.id)cancelEdit();return;}
    if(action==='email'){shareEmail([item.selection]);return;}
    if(action==='inquiry'){try{F.addInquiry(item.selection);status('Zur Anfrageliste hinzugefügt.');}catch(error){status(error.message);}return;}
    if(action==='configure'||action==='edit'){
      cancelEdit();F.load(item.selection);if(action==='edit')editingCart=item.id;
      $('#'+(kind==='shared'?'shared':kind==='favorites'?'favorites':'cart')+'-dialog').close();selectionChanged();return;
    }
    const target=action==='favorite'?'favorites':'cart';const ok=await change(target,{action:'add',id:uid(),selection:item.selection});
    if(ok)status(target==='cart'?'Zum Warenkorb hinzugefügt.':'Als Favorit gespeichert.');
  });
  $('#cart-items').addEventListener('change',async event=>{
    const id=event.target.dataset.quantityId;if(!id)return;
    const item=collections.cart.items.find(i=>i.id===id);if(!item)return;
    const quantity=Number(event.target.value);
    if(!Number.isInteger(quantity)||quantity<1||quantity>20){event.target.value=item.selection.quantity;status('Bitte eine Stückzahl von 1 bis 20 wählen.');return;}
    const ok=await change('cart',{action:'update',id,selection:{...item.selection,quantity}});
    if(!ok)event.target.value=item.selection.quantity;
  });
  function cartInquiry() {if(collections.cart.items.length)F.request(collections.cart.items.map(item=>item.selection));}
  $('#cart-to-inquiry').addEventListener('click',cartInquiry);$('#checkout-to-inquiry').addEventListener('click',cartInquiry);
  $('#review-checkout').addEventListener('click',async()=>{
    if(!collections.cart.items.length)return;
    const selections=collections.cart.items.map(i=>i.selection),sum=totals(selections);
    $('#checkout-items').replaceChildren(...selections.map((s,index)=>{
      const el=create('div',undefined,'checkout-item');el.append(create('strong',`${index+1}. ${C.byId[s.model].name}`),create('p',`${s.quantity} × ${C.formatSize(C.selectedSize(s))} · ${C.colors[s.color].name}`));return el;
    }));
    $('#checkout-goods-label').textContent=sum.label+' inkl. 19 % MwSt.';$('#checkout-goods').textContent=sum.amount;
    dialog('checkout-dialog');
    try{const result=await api('checkout');$('#checkout-reason').textContent=result.reason;}catch{$('#checkout-reason').textContent='Online-Bestellungen sind noch nicht freigeschaltet. Bitte fordern Sie ein persönliches Angebot an.';}
  });
  function encodeSelections(selections) {
    const bytes=new TextEncoder().encode(JSON.stringify({v:1,items:selections.map(validSelection)}));
    return btoa(Array.from(bytes,b=>String.fromCharCode(b)).join('')).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
  }
  function shareEmail(selections) {
    const normalized=selections.map(validSelection);
    const url=new URL(location.href);url.hash='auswahl='+encodeSelections(normalized);url.search='';
    const text='Hier ist meine SIMAR-Auswahl bei MG Haus:\n\n'+normalized.map((s,i)=>`${i+1}. ${C.byId[s.model].name}\n${C.formatSize(C.selectedSize(s))} · ${s.quantity} Stück\n${C.colorDescription(s)}\n${C.byId[s.model].options.find(o=>o.id===s.opening).label}${s.equipmentWish?'\nZusatzwünsche: '+s.equipmentWish:''}${s.installation?'\nMontage separat anbieten':''}`).join('\n\n')+'\n\nKonfigurationen öffnen:\n'+url.href+'\n\nPreise und Lieferbarkeit werden auf der Website bzw. im persönlichen Angebot geprüft.';
    $('#favorite-email-text').value=text;
    const subject=encodeURIComponent('Meine SIMAR-Favoriten · MG Haus');const mail='mailto:?subject='+subject+'&body='+encodeURIComponent(text);
    const long=mail.length>6500;
    $('#favorite-email-link').href=long?'mailto:?subject='+subject:mail;
    $('#favorite-email-link').textContent=long?'E-Mail öffnen ↗':'E-Mail mit Favoriten vorbereiten ↗';
    $('#favorite-email-note').textContent=long?'Bitte zuerst den Text kopieren und in die geöffnete E-Mail einfügen. Die vollständige Auswahl ist für manche E-Mail-Programme zu lang.':'Ihr E-Mail-Programm öffnet einen Entwurf. Die Nachricht wird erst versendet, wenn Sie dort auf Senden klicken.';
    $('#favorite-copy-status').textContent='';dialog('favorite-email-dialog');
  }
  $('#email-all-favorites').addEventListener('click',()=>shareEmail(collections.favorites.items.map(i=>i.selection)));
  $('#copy-favorite-email').addEventListener('click',async()=>{
    try{await navigator.clipboard.writeText($('#favorite-email-text').value);$('#favorite-copy-status').textContent='Text inklusive Konfigurationslink kopiert.';}catch{$('#favorite-email-text').focus();$('#favorite-email-text').select();$('#favorite-copy-status').textContent='Bitte den markierten Text über Ihr Gerät kopieren.';}
  });
  function openShared() {
    if(!location.hash.startsWith('#auswahl='))return;
    try {
      const encoded=location.hash.slice(9);if(encoded.length>100000)throw new Error();
      const decoded=new TextDecoder().decode(Uint8Array.from(atob(encoded.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0)));
      const data=JSON.parse(decoded);if(data.v!==1||!Array.isArray(data.items)||!data.items.length||data.items.length>20)throw new Error();
      shared=data.items.map(value=>({id:uid(),selection:validSelection(value)}));
      $('#shared-items').replaceChildren(...shared.map((item,i)=>row(item,i,'shared')));$('#shared-status').textContent='';dialog('shared-dialog');
    } catch {$('#shared-items').replaceChildren();$('#shared-status').textContent='Dieser Konfigurationslink ist unvollständig oder nicht mehr gültig. Bitte lassen Sie sich die Auswahl erneut senden.';dialog('shared-dialog');}
  }
  window.SimarCommerce=Object.freeze({selectionChanged,cancelEdit,reprice:render,addCart:()=>addCurrent('cart')});
  render();openShared();
  if(location.hash==='#warenkorb'){dialog('cart-dialog');load();}
  if(location.hash==='#favoriten'){dialog('favorites-dialog');load();}
  function invalidate(){generation++;scope=null;ready=false;loading=null;editingCart=null;pendingAdds.clear();collections.cart={items:[]};collections.favorites={items:[]};shared=[];
    for(const id of ['cart-dialog','favorites-dialog','checkout-dialog','favorite-email-dialog','shared-dialog'])if($('#'+id).open)$('#'+id).close();
    $('#checkout-items').replaceChildren();$('#checkout-goods').textContent='';$('#shared-items').replaceChildren();$('#favorite-email-text').value='';$('#favorite-email-link').href='mailto:';render();}
  window.addEventListener('pagehide',invalidate);
  window.addEventListener('pageshow',event=>{if(event.persisted)load();});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&ready&&!busy)load();});
  window.addEventListener('focus',()=>{if(ready&&!busy)load();});
  // Loading on use creates the identifier only when visitors access their saved lists.
})();
