'use strict';
(() => {
  const $=s=>document.querySelector(s),C=window.SimarCatalog;
  const page=document.body.hasAttribute('data-account-page');
  const create=(tag,text,cls)=>{const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el;};
  const uid=()=>crypto.randomUUID().replaceAll('-','');
  const draftKey='simar-project-signin-draft-v1';
  let account=null,generation=0,projectList=[],pending=[],pendingID=null,returnFocus=null,busy=false;
  async function api(path,operation) {
    const epoch=generation;
    const response=await fetch('/api/shop/'+path,{method:operation?'POST':'GET',credentials:'same-origin',cache:'no-store',headers:operation?{'Content-Type':'application/json','X-Simar-Scope':account?.scope||''}:{},body:operation?JSON.stringify(operation):undefined});
    const value=await response.json();
    if(epoch!==generation)throw new Error('Bitte öffnen Sie den Kundenbereich erneut.');
    if(!response.ok)throw new Error(value.error||'Der Kundenbereich ist gerade nicht erreichbar. Bitte versuchen Sie es erneut.');
    return value;
  }
  function normalized(items) {
    if(!Array.isArray(items)||!items.length||items.length>20)throw new Error('Bitte wählen Sie 1 bis 20 Positionen aus.');
    return items.map(value=>{const item=JSON.parse(JSON.stringify(value));C.calculate(item);return item;});
  }
  function encoded(items) {const bytes=new TextEncoder().encode(JSON.stringify({v:1,items:normalized(items)}));return btoa(Array.from(bytes,b=>String.fromCharCode(b)).join('')).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');}
  const configLink=items=>'/standardfenster/#auswahl='+encoded(items);
  const euro=new Intl.NumberFormat('de-DE',{style:'currency',currency:'EUR'});
  function projectCard(project) {
    const card=create('article',undefined,'account-project');card.append(create('h3',project.name));
    card.append(create('p',`${project.items.length} Position(en) · gespeichert am ${new Date(project.updatedAt).toLocaleDateString('de-DE')}`));
    const list=create('ol');
    for(const item of project.items){const model=C.byId[item.model],price=C.calculate(item);list.append(create('li',`${model.name} · ${item.quantity} Stück · ${C.formatSize(C.selectedSize(item))} · ${C.colors[item.color].name} · ${price.known?euro.format(price.unit)+' je Element, vorläufig inkl. MwSt.':'Preis auf Anfrage'}`));}
    card.append(list);const actions=create('div',undefined,'account-actions');
    const open=create('a','Im Konfigurator öffnen →','primary');open.href=configLink(project.items);actions.append(open);
    const rename=create('button','Umbenennen','secondary');rename.type='button';rename.addEventListener('click',()=>renameProject(project));actions.append(rename);
    const remove=create('button','Projekt entfernen','secondary account-remove');remove.type='button';remove.addEventListener('click',async()=>{
      if(busy||!window.confirm(`Projekt „${project.name}“ aus Ihrem Konto entfernen? Warenkorb und Favoriten bleiben erhalten.`))return;
      busy=true;try{const value=await api('projects',{action:'remove',id:project.id});projectList=value.projects;renderProjects();$('#account-status').textContent='Projekt entfernt.';}catch(error){$('#account-status').textContent=error.message;}finally{busy=false;}
    });actions.append(remove);card.append(actions);return card;
  }
  function renderProjects(){ $('#account-project-list').replaceChildren(...(projectList.length?projectList.map(projectCard):[create('p','Noch kein Projekt gespeichert. Beginnen Sie im Konfigurator und wählen Sie dort „Als Projekt speichern“.','account-panel')])); }
  async function loadPage() {
    const epoch=++generation;account=null;projectList=[];$('#account-private').hidden=true;$('#account-guest').hidden=true;$('#account-project-list').replaceChildren();$('#account-email').textContent='';$('#account-status').textContent='Kundenbereich wird geladen …';
    try {
      const data=await api('account');if(epoch!==generation)return;account=data;
      if(!data.user){$('#account-guest').hidden=false;$('#account-status').textContent='';return;}
      const result=await api('projects');if(epoch!==generation||result.scope!==account.scope)throw new Error('Ihre Anmeldung hat sich geändert. Bitte laden Sie die Seite neu.');
      projectList=result.projects;$('#account-email').textContent=data.user.email;renderProjects();$('#account-private').hidden=false;$('#account-status').textContent='';$('#account-admin').hidden=!data.isAdmin;
      $('#account-import').hidden=!Object.values(data.guestCounts).some(Boolean);
      for(const kind of ['cart','favorites']){const n=data.guestCounts[kind];$('#import-'+kind).hidden=!n;$('#import-'+kind).textContent=`Gast-${kind==='cart'?'Warenkorb':'Favoriten'} kopieren (${n})`;}
    }catch(error){if(epoch===generation){$('#account-status').textContent=error.message+' Sie können weiterhin ohne Konto konfigurieren.';$('#account-guest').hidden=false;}}
  }
  const modal=create('dialog',undefined,'account-project-dialog');modal.setAttribute('aria-labelledby','account-project-title');
  const close=create('button','×','account-dialog-close');close.type='button';close.setAttribute('aria-label','Projektfenster schließen');close.addEventListener('click',()=>modal.close());
  const title=create('h2','Projekt speichern');title.id='account-project-title';const note=create('p');
  const form=create('form',undefined,'account-project-form');const label=create('label','Projektname');label.htmlFor='account-project-name';const input=create('input');input.id=label.htmlFor;input.required=true;input.maxLength=80;input.placeholder='Zum Beispiel: Erdgeschoss · Neubau';
  const submit=create('button','In meinem Konto speichern','primary');submit.type='submit';form.append(label,input,submit);
  const login=create('a','Mit ChatGPT anmelden ↗','primary');login.target='_top';
  const status=create('p',undefined,'account-status');status.setAttribute('role','status');
  modal.append(close,title,note,form,login,status);document.body.append(modal);
  modal.addEventListener('close',()=>returnFocus?.focus());let renameTarget=null;
  async function save(items) {
    if(busy)return;
    try{pending=normalized(items);}catch(error){window.alert(error.message);return;}
    renameTarget=null;pendingID=uid();returnFocus=document.activeElement;title.textContent='Als Projekt speichern';input.value='';status.textContent='Anmeldung wird geprüft …';form.hidden=true;login.hidden=true;login.textContent='Mit ChatGPT anmelden ↗';login.target='_top';note.textContent='';modal.showModal();
    try{account=await api('account');if(!modal.open)return;
      form.hidden=!account.user;login.hidden=!!account.user;status.textContent='';
      if(account.user){note.textContent=`${pending.length} Position(en) als eigene Kopie in Ihrem Konto speichern. Warenkorb, Favoriten und Anfrageliste bleiben erhalten.`;input.focus();}
      else{note.textContent='Zum geräteübergreifenden Speichern melden Sie sich freiwillig mit Ihrem ChatGPT-Konto an. Ihre Auswahl wird nach der Anmeldung wieder geöffnet.';login.href='/signin-with-chatgpt?return_to='+encodeURIComponent('/standardfenster/#projekt-entwurf');}
    }catch(error){status.textContent=error.message;}
  }
  function renameProject(project){if(busy)return;renameTarget=project;returnFocus=document.activeElement;title.textContent='Projekt umbenennen';input.value=project.name;note.textContent='Die gespeicherten Konfigurationen bleiben erhalten.';form.hidden=false;login.hidden=true;status.textContent='';modal.showModal();input.focus();}
  login.addEventListener('click',event=>{
    if(!login.getAttribute('href')?.startsWith('/signin-with-chatgpt'))return;
    try{sessionStorage.setItem(draftKey,JSON.stringify({items:pending,createdAt:Date.now()}));}
    catch{event.preventDefault();status.textContent='Dieser Browser kann den Entwurf für die Anmeldung nicht zwischenspeichern. Speichern Sie die Auswahl zuerst als Gast im Warenkorb und melden Sie sich danach über „Mein Konto“ an.';}
  });
  form.addEventListener('submit',async event=>{
    event.preventDefault();if(busy||!form.reportValidity())return;busy=true;submit.disabled=true;close.disabled=true;status.textContent='Projekt wird gespeichert …';
    try {const operation=renameTarget?{action:'rename',id:renameTarget.id,revision:renameTarget.revision,name:input.value}:{action:'create',id:pendingID,name:input.value,items:pending};const result=await api('projects',operation);
      if(page){projectList=result.projects;renderProjects();}form.hidden=true;note.textContent='Ihr Projekt ist gespeichert. Sie finden es unter „Mein Konto“ – auch nach der Anmeldung auf einem anderen Gerät.';status.textContent='Gespeichert.';login.textContent='Meine Projekte ansehen →';login.href='/konto/';login.target='_self';login.hidden=false;
    }catch(error){status.textContent=error.message+' Ihre Eingaben bleiben erhalten.';}finally{busy=false;submit.disabled=false;close.disabled=false;}
  });
  window.SimarAccount=Object.freeze({save,reprice(){if(page&&account?.user)renderProjects();}});
  if(page){
    for(const kind of ['cart','favorites'])$('#import-'+kind).addEventListener('click',async()=>{
      if(busy)return;busy=true;$('#import-status').textContent='Auswahl wird kopiert …';
      try{await api('account/import/'+kind,{});$('#import-status').textContent='Die Gastliste wurde ins Konto kopiert. Bereits übernommene Positionen werden nicht doppelt angelegt.';}catch(error){$('#import-status').textContent=error.message;}finally{busy=false;}
    });
    loadPage();
  }
  if(!page&&location.hash==='#projekt-entwurf'){
    try{const data=JSON.parse(sessionStorage.getItem(draftKey));if(!data||Date.now()-data.createdAt>86400000)throw new Error();const items=normalized(data.items);save(items);sessionStorage.removeItem(draftKey);history.replaceState(null,'',location.pathname+location.search);}catch{status.textContent='Der zwischengespeicherte Projektentwurf ist nicht mehr verfügbar. Öffnen Sie Ihre gespeicherte Auswahl im Warenkorb oder in den Favoriten.';form.hidden=true;login.hidden=true;if(!modal.open)modal.showModal();}
  }
  window.addEventListener('pagehide',()=>{generation++;account=null;projectList=[];if(page){$('#account-private').hidden=true;$('#account-email').textContent='';$('#account-project-list').replaceChildren();}if(modal.open)modal.close();});
  window.addEventListener('pageshow',event=>{if(event.persisted&&page)loadPage();});
  async function checkIdentity(){if(!page||busy||!account)return;try{const data=await api('account');if(data.scope!==account?.scope){if(modal.open)modal.close();loadPage();}}catch{}}
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')checkIdentity();});
  window.addEventListener('focus',checkIdentity);
})();
