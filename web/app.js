'use strict';

const products = {
  fenster: {
    kicker: 'Die Kollektion / Fenster & Fenstertüren', title: 'Mehr Raum für Ihren Stil.', image: 'fenster.webp', alt: 'SIMAR-Fenster mit Blick auf eine Küstenlandschaft', caption: 'Fenster und Fenstertüren von SIMAR', interest: 'Fenster & Fenstertüren', page: 7,
    description: 'Von der bewährten Basis bis zur klaren Ganzglasoptik: SIMAR bietet unterschiedliche Profilsysteme, Dekore und Ausstattungen für Ihr Zuhause.',
    details: [
      ['Futur70 & Klimeco 70', 'PVC-Fenstersysteme mit 70 mm Bautiefe. Futur70 mit fünf Kammern und zwei Dichtungen.'],
      ['KlimaLux, KlimaLux Gold & KlimaLux ALU', 'Sieben Kammern und drei Dichtungen. KlimaLux und Gold mit 80 mm Bautiefe; Gold mit 48-mm-Dreifachverglasung. Die ALU-Ausführung hat eine äußere Aluminiumverkleidung und 87 mm Bautiefe.'],
      ['Nature', 'Eckige Linien, innen Holzfurnier und ein flächenbündiges Flügeldesign ohne Glasleisten.'],
      ['KlimaGlass, KlimaTek & KlimaTek ALU', 'Klare Gestaltung ohne innere Glasleisten. KlimaTek mit außenliegender Aluminium-Glaseinfassung.'],
      ['Illumia Evo, Secur80 & Schwingfenster', 'Weitere Ausführungen für unterschiedliche Öffnungsarten und Anforderungen. Wir beraten Sie zur passenden Variante.']
    ], note: 'Die ALU-Ausführungen besitzen eine äußere Aluminiumverkleidung; es handelt sich nicht um reine Aluminiumfenster. Ausstattung und Lieferbarkeit stimmen wir projektbezogen ab.'
  },
  schieben: {
    kicker: 'Die Kollektion / Schiebesysteme', title: 'Draußen ist ganz nah.', image: 'schiebesysteme.webp', alt: 'SIMAR-Schiebesystem an einer Holzterrasse', caption: 'Große Glasflächen. Neue Verbindungen.', interest: 'Schiebesysteme', page: 26,
    description: 'Großflächige Schiebeelemente verbinden Wohnraum, Terrasse und Garten. Unterschiedliche Öffnungsprinzipien schaffen Lösungen für Ihre Architektur.',
    details: [
      ['FibraLux', 'Hebe-Schiebesystem aus glasfaserverstärktem Material mit 48-mm-Dreifachverglasung. Schmale sichtbare Profile und eine Schwelle, die innen bodenbündig ausgeführt werden kann.'],
      ['Hebe-Schiebe-System', 'Für großzügige Öffnungen zum Außenbereich. Die passende Ausführung wird entsprechend den Abmessungen Ihres Projekts gewählt.'],
      ['Parallel-Schiebe-Kipp-System', 'Als Fenster oder Fenstertür ausführbar. Kombiniert die Schiebefunktion mit einer Kippstellung.'],
      ['Inline-Schiebesystem', 'Im Sortiment mit zwei oder drei Schienen. Für flexible Öffnungen und unterschiedliche Raumsituationen.']
    ], note: 'Schwellenhöhe, Glasaufbau, Elementgröße und Montageanschluss werden für Ihr Bauvorhaben festgelegt. Produktabbildung: Beispiel aus dem SIMAR-Katalog.'
  },
  tueren: {
    kicker: 'Die Kollektion / Haustüren', title: 'Willkommen zu Hause.', image: 'haustueren.webp', alt: 'Anthrazitfarbene SIMAR-Haustür', caption: 'Ihr Eingang. Ihr erster Eindruck.', interest: 'Haustüren', page: 30,
    description: 'Form, Füllung, Farbe und Griff machen Ihren Eingang persönlich. Entdecken Sie die SIMAR-Türsysteme für unterschiedliche Anforderungen.',
    details: [
      ['Futur70', 'PVC-Türsystem mit 70 mm Bautiefe, fünf Kammern und zwei Dichtungen. Für Verglasungen und Füllungen bis 40 mm.'],
      ['KlimaLux', '80 mm Bautiefe, drei Dichtungen und ein Rahmen mit sieben Kammern. Verglasungen und Füllungen bis 48 mm; flügelüberdeckende Ausführung auf Wunsch.'],
      ['KlimaBlind', 'Verstärkte PVC-Eingangstür. In der Herstellerunterlage mit Widerstandsklasse RC3 beschrieben. Die entsprechende Ausführung und deren Nachweise sind im Angebot zu bestätigen.'],
      ['Individuelle Gestaltung', 'Verschiedene Füllungsmodelle, Glasfelder und Griffe sind projektbezogen möglich. Wir klären gemeinsam die gewünschte Kombination.']
    ], note: 'Sicherheitseigenschaften gelten für die jeweils geprüfte und angebotene Ausführung. Das Foto zeigt ein Gestaltungsbeispiel und keine pauschal zugesicherte Ausstattung.'
  },
  sichtschutz: {
    kicker: 'Die Kollektion / Sicht- & Sonnenschutz', title: 'Licht nach Ihrem Gefühl.', image: 'sichtschutz.webp', alt: 'Holzfarbene SIMAR-Fensterläden an einer weißen Hausfassade', caption: 'Privatsphäre mit Charakter.', interest: 'Sicht- & Sonnenschutz', page: 22,
    description: 'Fensterläden und ergänzende Systeme gestalten das Licht und geben Ihrer Fassade eine eigene Handschrift.',
    details: [
      ['Resin & Resin Shutter', 'Fenster- und Klappladensysteme aus glasfaserverstärktem Material. In verschiedenen Ausführungen für die gewünschte Verschattung.'],
      ['Lumina', 'Aluminium-Fensterläden mit Rahmen- oder Wandbefestigung. Optionen mit verstellbaren Lamellen oder festen Füllungen laut Präsentation.'],
      ['Klas', 'Weitere Fenster- und Klappladenvarianten aus dem SIMAR-Sortiment. Die erhältlichen Ausführungen besprechen wir persönlich.'],
      ['Ergänzungen', 'Rollladenkästen, Jalousien und Innenläden ergänzen das SIMAR-Sortiment. Verfügbare Kombinationen werden projektbezogen geklärt.']
    ], note: 'Das Motiv ist ein Anwendungsbeispiel. Farben, Lamellen, Beschläge und die Verfügbarkeit der Systeme werden im individuellen Angebot abgestimmt.'
  },
  gold: {
    kicker: 'Im Detail / KlimaLux Gold', title: 'Komfort beginnt im Detail.', image: 'klimalux-gold.webp', alt: 'Profilaufbau des SIMAR KlimaLux Gold', caption: 'KlimaLux Gold · PVC-Fenstersystem', interest: 'KlimaLux Gold', page: 10, profile: true,
    description: 'Das KlimaLux Gold kombiniert einen durchdachten Profilaufbau mit einer 48-mm-Dreifachverglasung.',
    details: [
      ['80 mm Bautiefe', 'Sieben Kammern in Rahmen und Flügel sowie drei Dichtungsebenen laut Herstellerunterlagen.'],
      ['48 mm Dreifachverglasung', 'Glas-Wärmedurchgangskoeffizient Ug = 0,6 W/(m²K) laut Präsentation. Dieser Wert beschreibt die Verglasung, nicht das komplette Fenster.'],
      ['Verstärkter Aufbau', 'Rahmen- und Flügelverstärkungen unterstützen die Stabilität und die Befestigung der Beschläge.'],
      ['Ihre konkrete Ausführung', 'Maße, Farbe, Öffnungsart, Beschläge und der Uw-Wert des vollständigen Fensters werden im Angebot festgelegt.']
    ], note: 'Quelle: Deutscher SIMAR-Katalog (Präsentation Oktober 2025), Seite 10. Leistungsangaben sind abhängig von Größe und Ausstattung.'
  }
};

Object.assign(products, {
  nature: {
    kicker: 'Fenster / Nature', title: 'Holzgefühl. Klar gedacht.', modelName: 'Nature', image: 'nature-wohnen.webp', alt: 'Nature-Fenster im Wohnraum', caption: 'Nature · Wohnbeispiel von SIMAR', interest: 'Fenster & Fenstertüren', page: 12,
    description: 'Nature verbindet ein geradliniges Fensterdesign mit einer Innenoberfläche aus Holzfurnier. Für Räume mit Wärme und Charakter.',
    details: [['Holzfurnier auf der Innenseite', 'Die Holzoberfläche ergänzt das kantige, flächenbündige Flügeldesign.'], ['80 mm Bautiefe', 'Sieben Kammern in Rahmen und Flügel sowie drei Dichtungen laut SIMAR-Präsentation.'], ['Ein ruhiges Gesamtbild', 'Ausführung ohne innere Glasleisten. Sichtbare Scharniere sind Standard; verdeckte Scharniere werden auf Anfrage angeboten.']],
    note: 'Quelle: Deutscher SIMAR-Katalog, Seite 12. Dekor, Beschläge und Ausführung werden im individuellen Angebot festgelegt.'
  },
  futur: {
    kicker: 'Fenster / Futur70', title: 'Zeitlos vielseitig.', modelName: 'Futur70', image: 'futur70-wohnen.webp', alt: 'Futur70-Fenster im modernen Wohnraum', caption: 'Futur70 · Wohnbeispiel von SIMAR', interest: 'Fenster & Fenstertüren', page: 8,
    description: 'Futur70 ist ein PVC-Fenstersystem mit klaren Konturen und unterschiedlichen Gestaltungsmöglichkeiten für Ihr Bauvorhaben.',
    details: [['70 mm Bautiefe', 'Ein System mit fünf Kammern in Rahmen und Flügel sowie zwei Dichtungen.'], ['Verglasung bis 40 mm', 'Die konkrete Verglasung wird passend zu Ihren Anforderungen ausgewählt.'], ['Verstärkter Aufbau', 'Rahmen und Flügel sind verstärkt. Maße, Öffnungsart und Ausstattung werden projektbezogen abgestimmt.']],
    note: 'Quelle: Deutscher SIMAR-Katalog, Seite 8. Die Abbildung zeigt eine beispielhafte Ausführung.'
  },
  fibralux: {
    kicker: 'Schiebesystem / FibraLux', title: 'Eine neue Weite.', modelName: 'FibraLux', image: 'fibralux-terrasse.webp', alt: 'FibraLux-Schiebesystem zur Terrasse', caption: 'FibraLux · Anwendungsbeispiel von SIMAR', interest: 'Schiebesysteme', page: 27,
    description: 'Das Hebe-Schiebesystem aus glasfaserverstärktem Material setzt auf schmale Ansichten und großzügige Glasflächen.',
    details: [['Schmale sichtbare Profile', 'Das System besitzt einen 185 mm tiefen Rahmen und einen 78 mm tiefen Flügel. Sichtbare Ansichten hängen von der Einbausituation ab.'], ['48 mm Dreifachverglasung', 'Der Glasaufbau ist in der Herstellerunterlage mit 48 mm angegeben.'], ['Übergang zur Terrasse', 'Die Schwelle kann innen bodenbündig geplant werden. Der Anschluss wird passend zum Bauvorhaben ausgeführt.']],
    note: 'Quelle: Deutscher SIMAR-Katalog, Seite 27. Maße, Glas, Schwellenaufbau und die technische Ausführung werden im Angebot festgelegt.'
  },
  lumina: {
    kicker: 'Fensterläden / Lumina', title: 'Licht mit Charakter.', modelName: 'Lumina', image: 'lumina-fassade.webp', alt: 'Graue Lumina-Fensterläden an einer weißen Fassade', caption: 'Lumina · Fassadenbeispiel von SIMAR', interest: 'Sicht- & Sonnenschutz', page: 24,
    description: 'Aluminium-Fensterläden mit geradlinigem Design. Lumina ergänzt die Architektur und hilft dabei, Licht und Privatsphäre zu gestalten.',
    details: [['Aluminium und klare Konturen', 'Abgeschrägte Rahmen- und Flügelprofile prägen die Gestaltung.'], ['Unterschiedliche Füllungen', 'Laut SIMAR sind verstellbare Lamellen sowie verschiedene feste Füllungen möglich.'], ['Passend zur Fassade', 'Befestigungen am Rahmen oder an der Wand werden abhängig von der Ausführung angeboten.']],
    note: 'Quelle: Deutscher SIMAR-Katalog, Seite 24. Farbe, Füllung und Befestigung stimmen wir für Ihr Projekt ab.'
  },
  klimablind: {
    kicker: 'Haustür / KlimaBlind', title: 'Ein starker erster Eindruck.', modelName: 'KlimaBlind', image: 'klimablind-eingang.webp', alt: 'KlimaBlind-Haustür mit geometrisch gestalteter Füllung', caption: 'KlimaBlind · Ausführungsbeispiel von SIMAR', interest: 'Haustüren', page: 33,
    description: 'KlimaBlind ist eine verstärkte PVC-Eingangstür, die auf die vorhandene Türöffnung abgestimmt werden kann.',
    details: [['Verstärkter Aufbau', 'Spezielle Profile, zusätzliche Stahlverstärkungen und eine mehrschichtige Füllung bilden die Konstruktion.'], ['Sicherheitsausführung', 'SIMAR beschreibt KlimaBlind mit Widerstandsklasse RC3. Die entsprechende Ausführung und ihre Nachweise werden im Angebot bestätigt.'], ['Individuell geplant', 'Abmessungen, Oberflächen und Gestaltung werden passend zu Ihrem Eingang abgestimmt.']],
    note: 'Quelle: Deutscher SIMAR-Katalog, Seite 33. Die Abbildung ist ein Gestaltungsbeispiel. Sicherheitseigenschaften gelten nur für die konkret geprüfte Ausführung.'
  }
});
products.gold.modelName = 'KlimaLux Gold';
const photo = (file, caption, profile = false) => ({ file, caption, profile });
products.fenster.gallery = [photo('fenster.webp', 'Fenster · Anwendungsbeispiel'), photo('klimalux-kueche.webp', 'KlimaLux · Küchenbeispiel'), photo('nature-wohnen.webp', 'Nature · Wohnbeispiel'), photo('secur80-wohnen.webp', 'Secur80 · Wohnbeispiel')];
products.schieben.gallery = [photo('schiebesysteme.webp', 'Schiebesysteme · Terrasse'), photo('showroom-hero.webp', 'Schiebesystem · Wohnbeispiel'), photo('fibralux-terrasse.webp', 'FibraLux · Terrassenbeispiel')];
products.tueren.gallery = [photo('haustueren.webp', 'Haustür · Gestaltungsbeispiel'), photo('klimalux-haustuer.webp', 'Haustür KlimaLux · Innenansicht'), photo('klimablind-eingang.webp', 'KlimaBlind · Gestaltungsbeispiel')];
products.sichtschutz.gallery = [photo('sichtschutz.webp', 'Resin · Fassadenbeispiel'), photo('resin-shutter.webp', 'Resin Shutter · Geschlossene Fensterläden'), photo('lumina-fassade.webp', 'Lumina · Aluminium-Fensterläden')];
products.gold.gallery = [photo('klimalux-gold-wohnen.webp', 'KlimaLux Gold · Wohnbeispiel'), photo('klimalux-gold.webp', 'KlimaLux Gold · Profilaufbau', true)];
products.nature.gallery = [photo('nature-wohnen.webp', 'Nature · Wohnbeispiel'), photo('nature-fenster.webp', 'Nature · Holzoberfläche und Fensteransicht', true)];
products.fibralux.gallery = [photo('fibralux-terrasse.webp', 'FibraLux · Terrassenbeispiel'), photo('fibralux-profil.webp', 'FibraLux · Profil und Schwelle', true)];

function renderProductGallery(product) {
  const pictures = product.gallery || [photo(product.image, product.caption, !!product.profile)];
  const gallery = document.getElementById('dialog-gallery');
  const visual = document.querySelector('#product-dialog .dialog-visual');
  const image = document.getElementById('dialog-image');
  const caption = document.getElementById('dialog-caption');
  gallery.replaceChildren();
  gallery.hidden = pictures.length < 2;
  visual.classList.toggle('single-image', pictures.length < 2);
  const buttons = pictures.map((picture, index) => {
    const button = document.createElement('button');
    button.type = 'button'; button.className = `gallery-thumb${picture.profile ? ' profile' : ''}`;
    button.setAttribute('aria-label', `Bild ${index + 1}: ${picture.caption}`);
    const thumb = document.createElement('img'); thumb.src = `assets/${picture.file}`; thumb.alt = ''; thumb.width = 68; thumb.height = 78;
    button.append(thumb); button.addEventListener('click', () => select(index)); gallery.append(button); return button;
  });
  function select(index) {
    const picture = pictures[index]; image.src = `assets/${picture.file}`; image.alt = picture.caption;
    visual.classList.toggle('profile', picture.profile);
    caption.textContent = pictures.length > 1 ? `${String(index + 1).padStart(2, '0')} / ${String(pictures.length).padStart(2, '0')} · ${picture.caption}` : picture.caption;
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(index === i)));
  }
  gallery.onkeydown = event => {
    const current = buttons.indexOf(document.activeElement);
    if (current < 0 || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : (current + (event.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length;
    select(next); buttons[next].focus();
  };
  select(0);
}

const menuToggle = document.querySelector('.menu-toggle');
const mobileNav = document.getElementById('mobile-nav');
function closeMenu() { mobileNav.hidden = true; menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.setAttribute('aria-label', 'Menü öffnen'); }
menuToggle.addEventListener('click', () => { const open = menuToggle.getAttribute('aria-expanded') !== 'true'; menuToggle.setAttribute('aria-expanded', String(open)); menuToggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen'); mobileNav.hidden = !open; });
mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !mobileNav.hidden) { closeMenu(); menuToggle.focus(); } });
window.matchMedia('(min-width: 721px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

const productDialog = document.getElementById('product-dialog');
let currentProduct = null;
document.querySelectorAll('[data-product]').forEach(button => button.addEventListener('click', () => {
  currentProduct = products[button.dataset.product];
  if (!currentProduct) return;
  document.getElementById('dialog-kicker').textContent = currentProduct.kicker;
  document.getElementById('dialog-title').textContent = currentProduct.title;
  document.getElementById('dialog-description').textContent = currentProduct.description;
  document.getElementById('dialog-note').textContent = currentProduct.note;
  document.getElementById('dialog-caption').textContent = currentProduct.caption;
  const img = document.getElementById('dialog-image');
  img.src = `assets/${currentProduct.image}`; img.alt = currentProduct.alt;
  img.parentElement.classList.toggle('profile', !!currentProduct.profile);
  renderProductGallery(currentProduct);
  const list = document.createElement('ul'); list.className = 'dialog-details-list';
  for (const [title, description] of currentProduct.details) { const item = document.createElement('li'); const heading = document.createElement('strong'); heading.textContent = title; item.append(heading, document.createTextNode(description)); list.append(item); }
  document.getElementById('dialog-details').replaceChildren(list);
  document.getElementById('dialog-catalog').href = `assets/SIMAR-Katalog-DE.pdf?v=202510-de#page=${currentProduct.page}`;
  productDialog.showModal(); productDialog.scrollTop = 0; document.body.classList.add('modal-open');
}));
document.getElementById('dialog-inquiry').addEventListener('click', () => {
  document.getElementById('interest').value = currentProduct?.interest || 'Mehrere Produkte / Beratung';
  const message = document.getElementById('message');
  if (currentProduct?.modelName && !message.value.trim()) message.value = `Ich interessiere mich für das Modell ${currentProduct.modelName}.`;
  productDialog.close();
  document.getElementById('kontakt').scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  window.setTimeout(() => document.getElementById('name').focus({preventScroll:true}), 200);
});

const legalDialog = document.getElementById('legal-dialog');
if(location.hash==='#datenschutz'){
  document.getElementById('legal-content').replaceChildren(document.getElementById('privacy-content').content.cloneNode(true));
  legalDialog.showModal();document.body.classList.add('modal-open');
}
document.querySelectorAll('[data-legal]').forEach(button => button.addEventListener('click', () => {
  const template = document.getElementById(`${button.dataset.legal}-content`);
  document.getElementById('legal-content').replaceChildren(template.content.cloneNode(true));
  legalDialog.showModal(); legalDialog.scrollTop = 0; document.body.classList.add('modal-open');
}));
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => document.body.classList.remove('modal-open'));
  dialog.addEventListener('click', event => { if (event.target !== dialog) return; const box = dialog.getBoundingClientRect(); if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close(); });
});

const inquiryForm = document.getElementById('inquiry-form');
const result = document.getElementById('form-result');
let inquiryText = '';
inquiryForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!inquiryForm.reportValidity()) return;
  const values = new FormData(inquiryForm);
  const name = String(values.get('name') || '').trim();
  const email = String(values.get('email') || '').trim();
  const interest = String(values.get('interest') || 'Beratung');
  const location = String(values.get('location') || '').trim();
  const message = String(values.get('message') || '').trim();
  if (!name) { document.getElementById('name').setCustomValidity('Bitte geben Sie Ihren Namen ein.'); document.getElementById('name').reportValidity(); return; }
  inquiryText = `Guten Tag MG Haus,\n\nich interessiere mich für SIMAR und möchte unverbindlich anfragen.\n\nInteresse: ${interest}\nName: ${name}\nE-Mail: ${email}\nBauort / PLZ: ${location || 'Noch offen'}\n\nMein Vorhaben:\n${message || 'Ich wünsche eine persönliche Beratung.'}\n\nBitte informieren Sie mich zu den Möglichkeiten und zur Verfügbarkeit.\n\nFreundliche Grüße\n${name}`;
  result.hidden = false;
  document.getElementById('copy-inquiry').textContent = 'Anfragetext kopieren';
  document.getElementById('copy-fallback').hidden = true;
  const subject = encodeURIComponent(`SIMAR-Anfrage: ${interest}`);
  window.location.href = `mailto:info@mg-haus.com?subject=${subject}&body=${encodeURIComponent(inquiryText)}`;
});
document.getElementById('name').addEventListener('input', event => event.target.setCustomValidity(''));
inquiryForm.addEventListener('input', () => { result.hidden = true; });
inquiryForm.addEventListener('change', () => { result.hidden = true; });
document.getElementById('copy-inquiry').addEventListener('click', async event => {
  try { await navigator.clipboard.writeText(inquiryText); event.target.textContent = 'Anfragetext kopiert ✓'; }
  catch { const fallback = document.getElementById('copy-fallback'); fallback.value = inquiryText; fallback.hidden = false; fallback.focus(); fallback.select(); event.target.textContent = 'Text unten markieren und kopieren'; }
});
document.getElementById('year').textContent = String(new Date().getFullYear());
