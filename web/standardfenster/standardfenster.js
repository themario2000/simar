'use strict';

(() => {
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const catalog = window.SimarCatalog;
  const models = catalog.byId;
  const colors = catalog.colors;
  const eur = new Intl.NumberFormat('de-DE', {style:'currency', currency:'EUR'});
  const number = new Intl.NumberFormat('de-DE');
  const state = {model:'futur-70', sizeIndex:1, color:'white', quantity:1, opening:'right', width:1000, height:1200, view:'3d', yaw:-.36, pitch:-.11, open:false, progress:0, tilt:false, louverAngle:55, customSize:null, equipmentWish:'', installation:false};
  const canvas = $('#scene');
  const ctx = canvas.getContext('2d');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lastFocus;
  let animation = 0;
  let activeCategory = 'windows';
  let editingIndex = null;
  let dimensionsValid = true;
  let basket = [];
  let storageAvailable = true;
  const basketKey = 'simar-inquiry-v1';
  const dialogFocus = new Map();
  const cost = () => catalog.calculate(state);
  const create = (tag, text, className) => {
    const element = document.createElement(tag);
    if (text !== undefined) element.textContent = text;
    if (className) element.className = className;
    return element;
  };

  function renderModels(category) {
    activeCategory = category;
    const products = catalog.products.filter(model => model.category === category);
    $$('[data-category]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.category === category)));
    $('#model-count').textContent = `${products.length} ${catalog.categories[category].name} · ${catalog.products.length} Systeme und Zubehörgruppen insgesamt`;
    $('#model-grid').replaceChildren(...products.map(model => {
      const button = create('button', undefined, 'model');
      button.type = 'button'; button.dataset.model = model.id;
      const photo = create('img');
      photo.src = `../assets/${model.photo}`;
      photo.alt = `${model.name} – Originalabbildung von SIMAR`;
      photo.loading = 'lazy'; photo.decoding = 'async';
      photo.width = 800; photo.height = 1000;
      if (model.containPhoto) photo.className = 'contain';
      const body = create('span', undefined, 'model-body');
      body.append(create('span', model.sourceLabel || `KATALOG DE · SEITE ${model.page}`, 'model-tag'), create('strong', model.name), create('span', model.specs.slice(0,2).map(([value,label]) => `${value} ${label}`).join(' · '), 'model-specs'));
      const bottom = create('span', undefined, 'model-bottom');
      const lowest=catalog.lowestPrice(model);
      const price=create('span',lowest?'Vorläufig ab':'Individuelles Angebot');
      const amount=create('b',lowest?eur.format(lowest.unit):'Preis auf Anfrage');
      if(!lowest) amount.className='on-request';
      price.append(amount,create('small',lowest?`${catalog.formatSize(lowest.size)} · ${lowest.color==='standard'?'Standardfarbe offen':'Weiß'}`:'Maße und Farbe konfigurieren','model-size'));
      bottom.append(price, create('span', 'Auswählen ↗', 'select-label'));
      body.append(bottom); button.append(photo,body);
      return button;
    }));
    markSelectedModel();
  }

  function markSelectedModel() {
    $$('.model').forEach(button => {
      const selected = button.dataset.model === state.model;
      button.setAttribute('aria-pressed', String(selected));
      button.classList.toggle('selected', selected);
      button.querySelector('.select-label').textContent = selected ? 'Ausgewählt ✓' : 'Auswählen ↗';
    });
  }

  function populateChoices() {
    const model = models[state.model];
    $('#model-select').value = model.id;
    $('#size').replaceChildren(new Option('Eigenes Planungsmaß', 'custom', false, Boolean(state.customSize)), ...model.sizes.map((size,index) => new Option(catalog.formatSize(size), String(index), false, !state.customSize && index === state.sizeIndex)));
    $('#width-input').value = catalog.selectedSize(state).width || ''; $('#height-input').value = catalog.selectedSize(state).height || '';
    for (const input of [$('#width-input'),$('#height-input')]) {
      input.required=!model.allowNoSize; input.min=model.dimensionMinimum || 300;
      input.placeholder=model.allowNoSize?'Optional':'';
    }
    $('[for="size"]').textContent=model.allowNoSize?'Maße nach Wunsch':'Oder ein vorgeschlagenes Maß wählen';
    $('#size-note').textContent = model.sizeNote || catalog.categories[model.category].sizeNote;
    $('#opening-label').textContent = model.optionLabel;
    $('#opening-note').textContent = model.optionNote;
    $('#opening').replaceChildren(...model.options.map(option => new Option(option.label,option.id,false,option.id === state.opening)));
    $('#opening-cards').replaceChildren(...model.options.map(option => {
      const button=create('button',undefined,'option-card'); button.type='button'; button.dataset.opening=option.id;
      button.append(create('strong',option.label));
      const explanation=option.id==='left'?'Bänder links, Griff rechts – aus der Innenansicht.':option.id==='right'?'Bänder rechts, Griff links – aus der Innenansicht.':model.optionNote;
      button.append(create('span',explanation)); return button;
    }));
    $('#color-options').replaceChildren(...model.colors.map(id => {
      const button = create('button', undefined, 'color');
      button.type = 'button'; button.dataset.color = id;
      const swatch = create('i'); swatch.style.setProperty('--swatch', colors[id].swatch); swatch.setAttribute('aria-hidden','true');
      button.append(swatch,create('span',model.id === 'nature' ? 'Holzfurnier innen' : colors[id].name));
      return button;
    }));
  }

  function syncView() {
    const model = models[state.model];
    const hasSize=state.width>0 && state.height>0;
    if (state.view === '3d' && (!ctx || !model.schematic || !hasSize)) state.view = 'photo';
    if (state.view === 'profile' && !model.detail) state.view = 'photo';
    const is3d = state.view === '3d';
    $$('[data-view]').forEach(button => {
      button.hidden = button.dataset.view === '3d' ? !model.schematic || !ctx || !hasSize : button.dataset.view === 'profile' ? !model.detail : false;
      button.setAttribute('aria-pressed',String(button.dataset.view === state.view));
    });
    $('[data-view="profile"]').textContent = model.detailLabel;
    $('#scene-wrap').hidden = !is3d; $('#scene-tools').hidden = !is3d; $('#motion-controls').hidden = !is3d; $('#product-photo').hidden = is3d;
    $('#viewer-photo').src = `../assets/${state.view === 'profile' ? model.detail : model.photo}`;
    $('#viewer-photo').alt = `${model.name} – ${state.view === 'profile' ? model.detailLabel : 'Originalabbildung'} aus den SIMAR-Unterlagen`;
    $('#product-photo').classList.toggle('profile',state.view === 'profile' || model.containPhoto);
    $('#photo-caption').textContent = `Original-SIMAR-Abbildung: ${model.name}. Bild zeigt ein Herstellerbeispiel und nicht Ihre gewählte Ausführung.`;
    $('#viewer-note').textContent = is3d
      ? 'Ziehen oder Pfeiltasten zum Drehen. Schematische 3D-Ansicht; Öffnungsbewegungen, Aufteilung und Details dienen der Veranschaulichung. Kein originalgetreues SIMAR-CAD-Modell. Farben können am Bildschirm abweichen.'
      : 'Originalabbildung aus den SIMAR-Unterlagen. Das Bild verändert sich bei der Größen- und Farbauswahl nicht; Ihre Wünsche stehen in der Konfiguration.';
  }

  function update() {
    const model = models[state.model], price = cost(), size = catalog.selectedSize(state);
    state.width = size.width; state.height = size.height;
    state.leaves=price.geometry?.leaves || (size.width<=600?1:2); state.crossRail=Boolean(price.geometry?.crossRail || (model.category==='shutters' && size.height>=2000));
    $('#config-title').textContent = model.name;
    $('#model-description').textContent = model.description;
    $('#model-select').value = model.id;
    markSelectedModel();
    $$('.color').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.color === state.color)));
    $('#color-note').textContent = (model.colorNote || catalog.colorDescription(state))+(!price.known && !model.colorNote?' Preis und Ausführung werden im Angebot bestätigt.':'');
    $('#specs').replaceChildren(...model.specs.map(([value,label]) => {
      const div = create('div'); div.append(create('b',value),create('span',label)); return div;
    }));
    $('#technical-note').textContent = `${model.sizeNote || catalog.categories[model.category].sizeNote} Technische Angaben und Abbildungen laut SIMAR-Katalog; die konkrete Ausführung bestätigen wir im Angebot.`;
    $('#catalog-source').href = model.sourceHref || `${catalog.source}#page=${model.page}`;
    $('#catalog-source').textContent = `${model.sourceLabel || `Modell im Katalog · Seite ${model.page}`} ↗`;
    $('#unit-price').textContent=price.known?eur.format(price.unit):'Preis auf Anfrage';
    $('#unit-price').classList.toggle('on-request',!price.known);
    $('#base-price').textContent=price.known?eur.format(price.unit):'Auf Anfrage';
    $('#color-price-row').hidden=true; $('#option-price-row').hidden=true;
    $('#unit-label').textContent=price.known?'pro Element inkl. 19 % MwSt., zzgl. Lieferung':'Individuelles Angebot für Ihre Auswahl';
    $('#subtotal-label').textContent=`Warenwert · ${state.quantity} ${state.quantity===1?'Element':'Elemente'}`;
    $('#subtotal').textContent=price.known?eur.format(price.subtotal):'Auf Anfrage';
    $('#shipping-price').textContent='Auf Anfrage';
    $('#total').textContent='Im Angebot';
    $('#mobile-price').textContent=price.known?eur.format(price.subtotal):'Auf Anfrage';
    $('#mobile-price').classList.toggle('on-request',!price.known);
    $('#price-configuration').textContent=[price.reason,price.configuration,...price.notes].filter(Boolean).join(' ');
    $('#price-note').textContent='Vorläufige Preisorientierung, Stand der Preisgrundlage 2024.2. Aktuelle Gültigkeit, Ausführung, Lieferung und Lieferzeit bestätigen wir im persönlichen Angebot. Montage ist nicht enthalten.';
    $('#quantity').value = state.quantity;
    $('#minus').disabled = state.quantity <= 1; $('#plus').disabled = state.quantity >= 20;
    $('#dimension-w').textContent = `${number.format(state.width)} mm`; $('#dimension-h').textContent = `${number.format(state.height)} mm`;
    syncMotionControls();
    $('#config-status').textContent = `${model.name}, ${catalog.formatSize(size)}, ${catalog.colorDescription(state)}, ${state.quantity} Stück. ${price.known?'Vorläufiger Warenwert '+eur.format(price.subtotal)+' inkl. MwSt.':'Preis auf Anfrage'}. Lieferung auf Anfrage.`;
    syncStudio(); syncView(); render();window.SimarMarketing?.reference();
  }

  function selectModel(id, scroll = false) {
    if (!models[id]) return;
    stopMotion();
    state.model = id;
    const model = models[id];
    state.customSize=null; state.equipmentWish=''; state.installation=false; dimensionsValid=true;
    $('#dimension-error').hidden=true; $('#width-input').removeAttribute('aria-invalid'); $('#height-input').removeAttribute('aria-invalid');
    state.sizeIndex = model.defaultSize; state.color = model.colors[0]; state.opening = model.options[0].id;
    state.open = false; state.progress = 0; state.tilt = false; state.yaw = -.36; state.pitch = -.11;
    state.view = model.schematic && ctx ? '3d' : 'photo';
    if (activeCategory !== model.category) renderModels(model.category);
    populateChoices(); update();
    if (scroll) {
      $('#config-title').focus({preventScroll:true});
      $('#konfiguration').scrollIntoView({behavior:reducedMotion ? 'instant' : 'smooth',block:'start'});
    }
  }

  function stopMotion() { cancelAnimationFrame(animation); animation = 0; }
  function syncMotionControls() {
    const model = models[state.model], category=model.category;
    const openLabels={windows:'Flügel öffnen',sliding:'Aufschieben',doors:'Tür öffnen',shutters:'Läden aufklappen'};
    const closeLabels={windows:'Flügel schließen',sliding:'Zuschieben',doors:'Tür schließen',shutters:'Läden zuklappen'};
    const isOpen=state.open && !state.tilt;
    $('#open-window').textContent=isOpen?closeLabels[category]:openLabels[category];
    $('#open-window').setAttribute('aria-pressed',String(isOpen));
    $('#tilt-window').hidden=(category!=='windows' && model.id!=='parallel-schiebe-kipp') || model.id==='schwingfenster';
    if(model.id==='schwingfenster') $('#open-window').textContent=isOpen?'Schwingflügel schließen':'Schwingflügel öffnen';
    $('#tilt-window').textContent=state.tilt && state.open?'Kippstellung schließen':'Kippen';
    $('#tilt-window').setAttribute('aria-pressed',String(state.tilt && state.open));
    $('#motion-label').textContent=state.tilt?'Kippstellung':category==='sliding'?'Schiebeöffnung':category==='shutters'?'Ladenöffnung':'Öffnung';
    $('#opening-progress').value=Math.round(state.progress*100);
    const label=state.progress<.005?'Geschlossen':`${Math.round(state.progress*100)} % geöffnet`;
    $('#opening-value').textContent=label;
    $('#opening-progress').setAttribute('aria-valuetext',label);
    $('#louver-control').hidden=!(model.id==='lumina' && state.opening==='adjustable');
    let note=category==='sliding'
      ? (state.opening==='three-rails'?'Beispiel mit drei Flügeln auf drei Schienen. Die beweglichen Flügel schieben nach rechts.':'Beispiel mit linkem Schiebeflügel und rechtem Festfeld. Schieberichtung nach rechts.')
      : category==='shutters'?`${state.leaves===1?'Ein Flügel klappt':'Zwei Flügel klappen'} nach außen.${state.crossRail?' Mit Querprofil.':''} Öffnungswinkel sind schematisch.`
      : category==='doors'?(model.id==='tuer-klimablind'?'Tür mit geschlossener Füllung. Anschlag aus der Innenansicht.':'Verglaste Tür als Preisgrundlage. Individuelle Türfüllungen erhalten Sie auf Anfrage. Anschlag aus der Innenansicht.')
      : 'Einflügeliges Beispiel: nach innen drehen oder kippen.';
    if(model.id==='fibralux') note+=' Der Flügel hebt sich vor dem Schieben leicht an.';
    if(model.id==='hebe-schiebe') note='Schematisches Beispiel mit Schiebeflügel und Festfeld. Der Flügel hebt sich vor dem Schieben leicht an. Die tatsächliche Aufteilung stimmen wir im Angebot ab.';
    if(model.id==='schwingfenster') note='Der Flügel schwingt um eine horizontale Mittelachse. Öffnungswinkel und Details sind schematisch.';
    if(model.id==='parallel-schiebe-kipp') note+=' Vor dem Schieben stellt sich der Flügel parallel nach innen aus. Kippen ist separat möglich.';
    if(model.id==='nature') note+=' Holzfurnier innen; neutrale Außenfarbe als Beispiel.';
    $('#motion-note').textContent=note;
    canvas.setAttribute('aria-label',`Schematische 3D-Ansicht: ${model.name}. ${label}. Durch Ziehen oder mit Pfeiltasten drehen. Öffnung über die Schaltflächen und den Regler einstellen.`);
  }
  function setProgress(target, animate=true) {
    stopMotion();
    target=Math.max(0,Math.min(1,target));
    state.open=target>0;
    if(!animate || reducedMotion) {
      state.progress=target; syncMotionControls(); render(); return;
    }
    const from=state.progress,start=performance.now(),duration=700*Math.max(.3,Math.abs(target-from));
    function step(now) {
      const t=Math.min(1,(now-start)/duration),ease=t*t*(3-2*t);
      state.progress=from+(target-from)*ease;syncMotionControls();render();
      if(t<1) animation=requestAnimationFrame(step); else animation=0;
    }
    animation=requestAnimationFrame(step);
  }
  function resetMotion() { stopMotion(); state.open=false; state.progress=0; state.tilt=false; }

  // Actual 3D vertices, articulated leaves and depth-sorted projected faces.
  // A local canvas renderer keeps the schematic viewer independent of a CDN.
  function render() {
    if (!ctx || state.view !== '3d') return;
    const rect=canvas.getBoundingClientRect();
    if(!rect.width || !rect.height) return;
    const dpr=Math.min(window.devicePixelRatio || 1,2),cw=rect.width,ch=rect.height;
    if(canvas.width!==Math.round(cw*dpr) || canvas.height!==Math.round(ch*dpr)) {
      canvas.width=Math.round(cw*dpr);canvas.height=Math.round(ch*dpr);
    }
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,cw,ch);
    const model=models[state.model],cy=Math.cos(state.yaw),sy=Math.sin(state.yaw),cp=Math.cos(state.pitch),sp=Math.sin(state.pitch);
    const rotate=([x,y,z])=>{const xx=x*cy+z*sy,zz=-x*sy+z*cy;return [xx,y*cp-zz*sp,y*sp+zz*cp];};
    const perspective=([x,y,z])=>{const p=8/(8-z);return [x*p,y*p,z];};
    const meshes=window.SimarGeometry.build(model,state,colors);
    // Fit the complete motion envelope so opening does not make the camera jump.
    let maxX=.1,maxY=.1;
    for(const progress of [0,.5,1]) for(const mesh of window.SimarGeometry.build(model,{...state,progress},colors)) for(const p of mesh.points) {
      const q=perspective(rotate(p));maxX=Math.max(maxX,Math.abs(q[0]));maxY=Math.max(maxY,Math.abs(q[1]));
    }
    const scale=Math.min((cw-100)/(2*maxX),(ch-108)/(2*maxY));
    const project=p=>{const q=perspective(p);return [cw/2-5+q[0]*scale,ch/2-15-q[1]*scale];};
    const surfaces=[],faces=[[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[3,7,6,2],[0,1,5,4]];
    for(const mesh of meshes) {
      const verts=mesh.points.map(rotate);
      for(const indices of faces) {
        const points=indices.map(i=>verts[i]);
        const u=points[1].map((v,i)=>v-points[0][i]),v=points[2].map((q,i)=>q-points[0][i]);
        const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
        const center=[0,1,2].map(i=>points.reduce((s,p)=>s+p[i],0)/4);
        if(n[0]*-center[0]+n[1]*-center[1]+n[2]*(8-center[2])<=0) continue;
        const length=Math.hypot(...n)||1,light=.66+.34*Math.max(0,(-n[0]*.45+n[1]*.65+n[2]*.65)/length);
        surfaces.push({points:points.map(project),z:center[2],color:mesh.color.map(c=>Math.round(c*light)),kind:mesh.kind});
      }
    }
    ctx.save();ctx.translate(cw/2,ch/2+state.height/2000*scale+4);ctx.scale(1,.11);
    const radius=Math.max(30,state.width/1000*scale*.67),shadow=ctx.createRadialGradient(0,0,0,0,0,radius);
    shadow.addColorStop(0,'rgba(18,43,44,.18)');shadow.addColorStop(1,'rgba(18,43,44,0)');
    ctx.fillStyle=shadow;ctx.beginPath();ctx.arc(0,0,radius,0,Math.PI*2);ctx.fill();ctx.restore();
    surfaces.sort((a,b)=>a.z-b.z);
    for(const face of surfaces) {
      ctx.beginPath();face.points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();
      ctx.fillStyle=`rgb(${face.color.join(',')})`;ctx.fill();
      if(face.kind!=='reflection') {ctx.strokeStyle=face.kind==='glass'?'rgba(75,121,128,.18)':'rgba(12,32,34,.16)';ctx.lineWidth=.5;ctx.stroke();}
    }
    const front=Math.cos(state.yaw)>=0;
    $('#view-side').textContent=(model.category==='shutters'?front:!front)?'Außenansicht':'Innenansicht';
  }

  function setView(view) { state.view = view; syncView(); render(); }
  const groups = Object.entries(catalog.categories).map(([id,category]) => {
    const group = create('optgroup'); group.label = category.name;
    group.append(...catalog.products.filter(model => model.category === id).map(model => new Option(model.name,model.id,false,model.id === state.model)));
    return group;
  });
  $('#model-select').replaceChildren(...groups);
  $('#model-select').addEventListener('change',event => selectModel(event.target.value));
  $$('[data-category]').forEach(button => button.addEventListener('click',() => renderModels(button.dataset.category)));
  $('#model-grid').addEventListener('click',event => {
    const button = event.target.closest('button[data-model]');
    if (button) { selectModel(button.dataset.model); $('#product-dialog').close(); }
  });
  $('#color-options').addEventListener('click',event => {
    const button = event.target.closest('button[data-color]');
    if (button && models[state.model].colors.includes(button.dataset.color)) { state.color = button.dataset.color; update(); }
  });
  $('#size').addEventListener('change',event => {
    if(event.target.value==='custom') { $('#width-input').focus(); return; }
    state.sizeIndex = Number(event.target.value); state.customSize=null; dimensionsValid=true;
    $('#dimension-error').hidden=true; $('#width-input').removeAttribute('aria-invalid'); $('#height-input').removeAttribute('aria-invalid');
    const size=catalog.selectedSize(state); $('#width-input').value=size.width || ''; $('#height-input').value=size.height || '';
    resetMotion(); update();
  });
  $('#opening').addEventListener('change',event => { state.opening = event.target.value; resetMotion(); update(); });
  const setQuantity = value => { state.quantity = Math.max(1,Math.min(20,Math.round(Number(value) || 1))); update(); };
  $('#quantity').addEventListener('change',event => setQuantity(event.target.value));
  $('#minus').addEventListener('click',() => setQuantity(state.quantity - 1)); $('#plus').addEventListener('click',() => setQuantity(state.quantity + 1));
  $$('[data-view]').forEach(button => button.addEventListener('click',() => setView(button.dataset.view)));
  $('#reset-view').addEventListener('click',() => { state.yaw = -.36; state.pitch = -.11; resetMotion(); syncMotionControls(); render(); });
  $('#turn-left').addEventListener('click',() => { state.yaw -= .3; render(); }); $('#turn-right').addEventListener('click',() => { state.yaw += .3; render(); });
  $('#open-window').addEventListener('click',() => {
    const wasTilt=state.tilt;
    if(wasTilt) {resetMotion();state.tilt=false;}
    setProgress(wasTilt || !state.open?1:0);
  });
  $('#tilt-window').addEventListener('click',() => {
    const wasTilt=state.tilt,wasOpen=state.open;
    if(!wasTilt) resetMotion();
    state.tilt=true;setProgress(wasTilt && wasOpen?0:1);
  });
  $('#opening-progress').addEventListener('input',event=>setProgress(Number(event.target.value)/100,false));
  $('#louver-angle').addEventListener('input',event=>{state.louverAngle=Number(event.target.value);render();});
  canvas.addEventListener('keydown',event => {
    if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'ArrowLeft') state.yaw -= .15; if (event.key === 'ArrowRight') state.yaw += .15;
    if (event.key === 'ArrowUp') state.pitch = Math.min(.45,state.pitch + .08); if (event.key === 'ArrowDown') state.pitch = Math.max(-.45,state.pitch - .08);
    if (event.key === 'Home') { state.yaw = -.36; state.pitch = -.11; } render();
  });
  let drag = null;
  canvas.addEventListener('pointerdown',event => { if (event.pointerType === 'mouse' && event.button !== 0) return; drag = {x:event.clientX,y:event.clientY,type:event.pointerType};canvas.setPointerCapture(event.pointerId);canvas.classList.add('dragging'); });
  canvas.addEventListener('pointermove',event => { if (!drag) return; state.yaw += (event.clientX-drag.x)*.009;if(drag.type === 'mouse')state.pitch=Math.max(-.45,Math.min(.45,state.pitch+(event.clientY-drag.y)*.004));drag.x=event.clientX;drag.y=event.clientY;render(); });
  const endDrag = () => { drag = null; canvas.classList.remove('dragging'); };
  canvas.addEventListener('pointerup',endDrag);canvas.addEventListener('pointercancel',endDrag);canvas.addEventListener('lostpointercapture',endDrag);
  new ResizeObserver(() => render()).observe(canvas);


  function snapshot() {
    return {model:state.model,sizeIndex:state.sizeIndex,customSize:state.customSize?{...state.customSize}:null,
      color:state.color,quantity:state.quantity,opening:state.opening,equipmentWish:state.equipmentWish.trim(),installation:state.installation};
  }
  function syncStudio() {
    const model=models[state.model],size=catalog.selectedSize(state),price=cost();
    const option=model.options.find(o=>o.id===state.opening);
    $('#selected-product-image').src=`../assets/${model.photo}`;
    $('#selected-product-name').textContent=model.name;
    $('#selected-category').textContent=catalog.categories[model.category].name;
    $('#summary-model').textContent=model.name;
    $('#goods-label').textContent=`Warenwert · ${state.quantity} ${state.quantity===1?'Element':'Elemente'}`;
    $('#goods-price').textContent=price.known?eur.format(price.subtotal):'Auf Anfrage';
    $('#summary-dimensions').textContent=catalog.formatSize(size);
    $('#summary-finish').textContent=`${colors[state.color].name} · ${option.label}`;
    $('#opening-tile-title').textContent=model.category==='accessories'?'Ausführung':model.category==='sliding' || model.category==='shutters'?'Aufteilung & Öffnung':'Öffnungsrichtung';
    $('#opening-selection').textContent=option.label;
    $('#color-selection').textContent=model.id==='nature'?'Holzfurnier innen':colors[state.color].name;
    $('#selected-swatch').style.background=colors[state.color].swatch;
    $('#equipment-tile-title').textContent=model.category==='shutters' || model.category==='accessories'?'Ausstattung & Wünsche':'Glas & Ausstattung';
    $('#equipment-selection').textContent=state.equipmentWish.trim()?'Zusatzwünsche · Preis auf Anfrage':'Grundausführung ansehen';
    $('#service-selection').textContent=state.installation?'Bitte separat anbieten':'Nicht angefragt';
    $('#equipment-base').textContent=price.configuration || model.description;
    $('#equipment-options').textContent=(model.catalogOptions||[]).join(' ');
    $('#equipment-wish').value=state.equipmentWish; $('#installation').checked=state.installation;
    $$('[data-opening]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.opening===state.opening)));
    $('#add-position').textContent=editingIndex===null?'Zur Anfrageliste hinzufügen +':'Position aktualisieren ✓';
    $('#mobile-inquiry').textContent=editingIndex===null?'Hinzufügen +':'Aktualisieren ✓';
    $('#cancel-edit').hidden=editingIndex===null;
    $('#add-position').disabled=!dimensionsValid; $('#mobile-inquiry').disabled=!dimensionsValid;
    $('#position-status').textContent=editingIndex===null?'':`Sie bearbeiten Position ${editingIndex+1}.`;
    window.SimarCommerce?.selectionChanged();
  }
  function readDimensions() {
    const model=models[state.model],minimum=model.dimensionMinimum || 300;
    const bothEmpty=$('#width-input').value==='' && $('#height-input').value==='';
    if(model.allowNoSize && bothEmpty) {
      dimensionsValid=true;state.customSize=null;state.sizeIndex=0;
      $('#dimension-error').hidden=true;$('#width-input').removeAttribute('aria-invalid');$('#height-input').removeAttribute('aria-invalid');
      $('#size').value='0';resetMotion();update();return true;
    }
    const width=Number($('#width-input').value),height=Number($('#height-input').value);
    const widthOK=Number.isInteger(width)&&width>=minimum&&width<=6000;
    const heightOK=Number.isInteger(height)&&height>=minimum&&height<=4000;
    dimensionsValid=widthOK&&heightOK;
    $('#width-input').setAttribute('aria-invalid',String(!widthOK)); $('#height-input').setAttribute('aria-invalid',String(!heightOK));
    $('#dimension-error').hidden=dimensionsValid;
    $('#dimension-error').textContent=dimensionsValid?'':`Bitte Breite und Höhe vollständig als ganze Millimeter eingeben: Breite ${minimum}–6.000, Höhe ${minimum}–4.000.${model.allowNoSize?' Alternativ beide Maße offen lassen.':''} Der Eingabebereich ist keine Zusage zur technischen Ausführbarkeit.`;
    $('#add-position').disabled=!dimensionsValid; $('#mobile-inquiry').disabled=!dimensionsValid;
    window.SimarCommerce?.selectionChanged();
    if(!dimensionsValid) return false;
    const prior=catalog.selectedSize(state);
    if(width===prior.width && height===prior.height) return true;
    const index=models[state.model].sizes.findIndex(size=>size.width===width && size.height===height);
    state.customSize=index<0?{width,height}:null;
    if(index>=0) state.sizeIndex=index;
    $('#size').value=index<0?'custom':String(index);
    resetMotion();update(); return true;
  }
  function showDialog(id) {
    const dialog=$('#'+id); dialogFocus.set(dialog,document.activeElement); dialog.showModal();
  }
  $('#choose-product').addEventListener('click',()=>{renderModels(models[state.model].category); showDialog('product-dialog');});
  $$('[data-panel]').forEach(button=>button.addEventListener('click',()=>{
    const panel=button.dataset.panel;
    for(const key of ['opening','color','equipment','service']) $('#panel-'+key).hidden=key!==panel;
    $('#options-title').textContent={opening:models[state.model].category==='accessories'?'Gewünschte Ausführung':'Öffnung & Aufteilung',color:'Ihre Farbgestaltung',equipment:'Ausstattung & Wünsche',service:'Montage für Ihr Projekt'}[panel];
    showDialog('options-dialog');
  }));
  $$('[data-close-dialog]').forEach(button=>button.addEventListener('click',()=>button.closest('dialog').close()));
  for(const key of ['product-dialog','options-dialog','basket-dialog']) $('#'+key).addEventListener('close',()=>dialogFocus.get($('#'+key))?.focus());
  $('#opening-cards').addEventListener('click',event=>{
    const button=event.target.closest('[data-opening]');
    if(button && models[state.model].options.some(option=>option.id===button.dataset.opening)) {
      state.opening=button.dataset.opening; $('#opening').value=state.opening;resetMotion(); update();
    }
  });
  $('#width-input').addEventListener('input',readDimensions); $('#height-input').addEventListener('input',readDimensions);
  $('#width-input').addEventListener('change',readDimensions); $('#height-input').addEventListener('change',readDimensions);
  $('#equipment-wish').addEventListener('input',event=>{state.equipmentWish=event.target.value.slice(0,500); update();});
  $('#installation').addEventListener('change',event=>{state.installation=event.target.checked; update();});
  function restoreBasket() {
    try {
      const stored=JSON.parse(localStorage.getItem(basketKey)||'[]');
      if(Array.isArray(stored)) basket=stored.slice(0,20).filter(item=>{
        try { if(typeof item.equipmentWish!=='string'||item.equipmentWish.length>500||typeof item.installation!=='boolean')return false; catalog.calculate(item);return true; } catch {return false;}
      });
    } catch {storageAvailable=false;}
  }
  function saveBasket() {
    try {localStorage.setItem(basketKey,JSON.stringify(basket));storageAvailable=true;}catch {storageAvailable=false;}
    renderBasket();
  }
  function renderBasket() {
    $$('[data-basket-count]').forEach(el=>el.textContent=String(basket.length));
    $('#request-basket').disabled=basket.length===0;
    let knownCents=0,missing=0;
    const rows=basket.map((selection,index)=>{
      const model=models[selection.model],price=catalog.calculate(selection),size=catalog.selectedSize(selection);
      if(price.known) knownCents+=price.unitCents*selection.quantity; else missing++;
      const row=create('article',undefined,'basket-item');
      const img=create('img');img.src=`../assets/${model.photo}`;img.alt='';img.width=84;img.height=100;
      const body=create('div',undefined,'basket-item-body');body.append(create('h3',`${index+1}. ${model.name}`));
      body.append(create('p',`${selection.quantity} × ${catalog.formatSize(size)} · ${colors[selection.color].name}`));
      body.append(create('p',model.options.find(o=>o.id===selection.opening).label));
      if(selection.equipmentWish) body.append(create('p',`Zusatzwünsche: ${selection.equipmentWish}`));
      if(selection.installation) body.append(create('p','Montage separat anbieten'));
      body.append(create('strong',price.known?`${eur.format(price.subtotal)} · vorläufig inkl. MwSt.`:'Preis auf Anfrage'));
      const actions=create('div',undefined,'basket-item-actions');
      for(const [action,label] of [['edit','Bearbeiten'],['remove','Entfernen']]) {
        const button=create('button',label);button.type='button';button.dataset.basketAction=action;button.dataset.index=String(index);button.setAttribute('aria-label',`${model.name}, Position ${index+1}: ${label}`);actions.append(button);
      }
      body.append(actions);row.append(img,body);return row;
    });
    $('#basket-items').replaceChildren(...(rows.length?rows:[create('p','Ihre Liste ist noch leer. Konfigurieren Sie ein Produkt und fügen Sie es hier hinzu.','basket-empty')]));
    $('#basket-totals').replaceChildren();
    if(rows.length) {
      $('#basket-totals').append(create('span',missing && missing<rows.length?'Berechenbarer Teilwarenwert':'Vorläufiger Warenwert'),create('strong',missing===rows.length?'Auf Anfrage':eur.format(knownCents/100)));
      $('#basket-totals').append(create('p',`${missing?`${missing} ${missing===1?'Position noch':'Positionen noch'} ohne Preis. `:''}Inkl. 19 % MwSt., zzgl. Lieferung und ggf. Montage. Den vollständigen Gesamtpreis erhalten Sie im Angebot.`));
    }
    $('#basket-storage').textContent=storageAvailable?'Ihre Anfrageliste wird auf diesem Gerät gespeichert. Erst mit dem Absenden Ihrer E-Mail übermitteln Sie die Auswahl.':'Ihre Liste bleibt in dieser geöffneten Seite verfügbar. Das Speichern auf diesem Gerät ist derzeit nicht möglich.';
  }
  function addPosition() {
    if(!readDimensions()) {$('#width-input').focus();return;}
    if(editingIndex===null && basket.length>=20) {$('#position-status').textContent='Ihre Liste enthält bereits 20 Positionen. Bitte diese Anfrage zuerst abschließen.';return;}
    const edited=editingIndex!==null;
    if(edited) basket[editingIndex]=snapshot(); else basket.push(snapshot());
    editingIndex=null;saveBasket();syncStudio();
    $('#position-status').textContent=edited?'Position aktualisiert.':`${models[state.model].name} zur Anfrageliste hinzugefügt.`;
  }
  $('#add-position').addEventListener('click',addPosition);
  $('#cancel-edit').addEventListener('click',()=>{editingIndex=null;syncStudio();});
  $$('[data-basket-open]').forEach(button=>button.addEventListener('click',()=>{renderBasket();showDialog('basket-dialog');}));
  $('#basket-items').addEventListener('click',event=>{
    const button=event.target.closest('[data-basket-action]');if(!button)return;
    const index=Number(button.dataset.index);if(!basket[index])return;
    if(button.dataset.basketAction==='remove') {
      basket.splice(index,1);if(editingIndex===index)editingIndex=null;else if(editingIndex>index)editingIndex--;saveBasket();syncStudio();$('#request-basket').focus();
    } else {
      window.SimarCommerce?.cancelEdit();
      const selection=basket[index];selectModel(selection.model);Object.assign(state,selection,{customSize:selection.customSize?{...selection.customSize}:null});
      editingIndex=index;populateChoices();update();$('#basket-dialog').close();$('#choose-product').focus();$('#konfiguration').scrollIntoView({behavior:reducedMotion?'instant':'smooth'});
    }
  });
  function combinedInquiry(selections) {
    let knownCents=0,missing=0;
    const lines=selections.map((selection,index)=>{
      const model=models[selection.model],price=catalog.calculate(selection);
      if(price.known)knownCents+=price.unitCents*selection.quantity;else missing++;
      return `POSITION ${index+1} – ${model.name}\n${catalog.formatSize(catalog.selectedSize(selection))} · ${selection.quantity} Stück\n${catalog.colorDescription(selection)}\n${model.options.find(o=>o.id===selection.opening).label}\nZusatzwünsche: ${selection.equipmentWish||'Keine'}\nMontage: ${selection.installation?'Bitte separat anbieten':'Nicht angefragt'}\n${price.configuration||'Ausführung im Angebot abzustimmen.'}\n${price.notes.join(' ')}\n${price.known?`Vorläufig je ${eur.format(price.unit)}, Position ${eur.format(price.subtotal)} inkl. 19 % MwSt.`:`Preis auf Anfrage: ${price.reason}`}`;
    });
    return `Guten Tag MG Haus,\n\nbitte erstellen Sie mir ein unverbindliches Angebot für diese ${selections.length} Positionen:\n\n${lines.join('\n\n')}\n\n${missing && missing<selections.length?'Berechenbarer Teilwarenwert':'Vorläufiger Warenwert'} inkl. 19 % MwSt.: ${missing===selections.length?'Auf Anfrage':eur.format(knownCents/100)}\n${missing?`${missing} Position(en) noch ohne Preis.\n`:''}Lieferung und ggf. Montage: separat auf Anfrage. Vollständiger Gesamtpreis und Lieferzeit: im Angebot.\nPreisgrundlage SIMAR 2024.2, vorläufig; aktuelle Gültigkeit, technische Ausführbarkeit, vollständige Ausstattung und Verfügbarkeit bitte bestätigen. Dies ist keine Bestellung.\n\nName:\nTelefon:\nLieferadresse / PLZ:\nGewünschter Liefertermin:\n\nVielen Dank!`;
  }
  $('#request-basket').addEventListener('click',()=>{if(basket.length)openInquiry(basket);});
  function openInquiry(selections = [snapshot()]) {
    if(!selections.length) return;
    lastFocus = document.activeElement;
    const text=selections.length===1?catalog.inquiryText(selections[0]):combinedInquiry(selections);
    $('#inquiry-summary').value=text;
    const subject=selections.length===1?'SIMAR Produktanfrage – '+models[selections[0].model].name:`SIMAR Projektanfrage – ${selections.length} Positionen`;
    const url=`mailto:info@mg-haus.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    const long=url.length>6500;
    $('#email-inquiry').href=long?`mailto:info@mg-haus.com?subject=${encodeURIComponent(subject)}`:url;
    $('#email-inquiry').textContent=long?'E-Mail öffnen ↗':'E-Mail mit Auswahl vorbereiten ↗';
    $('#email-note').textContent=long?'Ihre Anfrage ist umfangreich. Bitte zuerst die Zusammenfassung kopieren und anschließend in die geöffnete E-Mail einfügen.':'';
    $('#copy-status').textContent=''; $('#inquiry-dialog').showModal();
  }
  $('#configuration-form').addEventListener('submit',event => { event.preventDefault(); if(readDimensions()) openInquiry(); });
  $('#mobile-inquiry').addEventListener('click',()=>window.SimarCommerce?.addCart());
  $('#close-dialog').addEventListener('click',() => $('#inquiry-dialog').close());
  $('#inquiry-dialog').addEventListener('close',() => lastFocus?.focus());
  $('#copy-inquiry').addEventListener('click',async() => {
    try { await navigator.clipboard.writeText($('#inquiry-summary').value); $('#copy-status').textContent = 'Konfiguration kopiert. Sie können sie in Ihre Nachricht einfügen.'; }
    catch { $('#inquiry-summary').focus(); $('#inquiry-summary').select(); $('#copy-status').textContent = 'Der Text ist markiert. Bitte über das Menü Ihres Geräts kopieren.'; }
  });
  window.SimarConfigurator=Object.freeze({
    snapshot, isValid:()=>dimensionsValid,
    reprice(){renderModels(activeCategory);update();renderBasket();},
    inquirySnapshot:()=>JSON.parse(JSON.stringify(basket)),
    validate:readDimensions,
    load(selection) {
      catalog.calculate(selection); editingIndex=null;selectModel(selection.model);
      Object.assign(state,selection,{customSize:selection.customSize?{...selection.customSize}:null});
      populateChoices();update();$('#konfiguration').scrollIntoView({behavior:reducedMotion?'instant':'smooth'});
    },
    request(selections) {openInquiry(selections);},
    addInquiry(selection) {
      catalog.calculate(selection);
      if(basket.length>=20)throw new Error('Die Anfrageliste enthält bereits 20 Positionen.');
      basket.push(JSON.parse(JSON.stringify(selection)));saveBasket();
    }
  });
  restoreBasket(); renderModels(activeCategory); populateChoices(); update(); renderBasket();
})();
