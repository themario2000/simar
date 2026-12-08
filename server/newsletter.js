import {json,digest,readBody,MarketingInputError} from './marketing.js';
export const CONSENT='Ich möchte einmal im Monat den SIMAR Newsletter von MG Haus GmbH mit Neuigkeiten und Angeboten rund um Fenster und Türen per E-Mail erhalten. Meine Einwilligung kann ich jederzeit über den Abmeldelink widerrufen. Weitere Informationen stehen in den Datenschutzhinweisen.';
export const newsletterDefaults={subject:'SIMAR × MG Haus · Ihre Fensterideen im {{monat}}',body:'Guten Tag,\n\nplanen Sie neue Fenster, eine Haustür oder ein Schiebeelement? Entdecken Sie unsere SIMAR-Auswahl und stellen Sie Ihr Projekt im Konfigurator zusammen.\n\nWir beraten Sie persönlich zu Maßen, Ausstattung und Montage. Den verbindlichen Preis und die Lieferzeit erhalten Sie in Ihrem individuellen Angebot.\n\nViele Grüße\nDaniel Göttler & Fabrizio Mannarino\nMG Haus GmbH',day:1,requestedMonthly:true};
const random=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join('');
const configured=env=>!!(env.RESEND_API_KEY&&env.NEWSLETTER_FROM);
const escape=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function resend(env,body,key){
  const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json','Idempotency-Key':key},body:JSON.stringify(body)});
  if(!response.ok)throw new Error('Die Bestätigungsmail konnte noch nicht versendet werden.');const data=await response.json();if(!data.id)throw new Error('Versandantwort unvollständig.');return data;
}
export async function newsletterSummary(env){const rows=(await env.DB.prepare('SELECT status, COUNT(*) AS count FROM shop_newsletter_subscribers GROUP BY status').all()).results;return {counts:Object.fromEntries(rows.map(r=>[r.status,r.count])),mailConfigured:configured(env),monthlyActive:!!env.NEWSLETTER_AUTOMATION_ID};}
export function newsletterPreview(value,origin,now=Date.now()){
  const month=new Intl.DateTimeFormat('de-DE',{month:'long',year:'numeric',timeZone:'Europe/Berlin'}).format(new Date(now));
  const subject=value.subject.replaceAll('{{monat}}',month),text=value.body.replaceAll('{{monat}}',month)+'\n\nKonfigurator: '+origin+'/standardfenster/\n\nMG Haus GmbH · Schloßstraße 13 · 86745 Hohenaltheim\ninfo@mg-haus.com\n\nNewsletter abbestellen: {{{RESEND_UNSUBSCRIBE_URL}}}';
  const html='<div style="font-family:Arial,sans-serif;color:#112f32;max-width:640px;margin:auto"><div style="background:#005b60;color:white;padding:28px;font-size:24px;font-weight:bold">SIMAR × MG HAUS</div><div style="padding:28px;line-height:1.7">'+escape(value.body.replaceAll('{{monat}}',month)).split('\n\n').map(p=>'<p>'+p.replaceAll('\n','<br>')+'</p>').join('')+'<p><a style="background:#005b60;color:white;display:inline-block;padding:14px 20px" href="'+origin+'/standardfenster/">Fenster konfigurieren</a></p><hr><p style="font-size:13px">MG Haus GmbH · Schloßstraße 13 · 86745 Hohenaltheim<br>info@mg-haus.com</p><p><a href="{{{RESEND_UNSUBSCRIBE_URL}}}">Newsletter abbestellen</a></p></div></div>';
  return {subject,text,html};
}
export async function saveNewsletter(env,input,origin){
  const subject=typeof input.subject==='string'?input.subject.trim():'',body=typeof input.body==='string'?input.body.trim():'',day=Number(input.day);
  if(!subject||subject.length>150||/[\r\n]/.test(subject)||!body||body.length>6000||!Number.isInteger(day)||day<1||day>28||!Number.isInteger(input.revision))throw new MarketingInputError('Bitte Betreff, Newsletter-Text und einen Versandtag zwischen 1 und 28 eingeben.');
  const data={subject,body,day,requestedMonthly:input.requestedMonthly===true},token=crypto.randomUUID();
  const result=await env.DB.prepare('UPDATE shop_marketing_settings SET data = ?, revision = revision + 1, write_token = ? WHERE key = ? AND revision = ?').bind(JSON.stringify(data),token,'newsletter',input.revision).run();
  if(result.meta.changes!==1)throw new MarketingInputError('Der Newsletter wurde zwischenzeitlich geändert. Bitte laden Sie die Verwaltung neu.');
  return {newsletter:{...data,revision:input.revision+1},preview:newsletterPreview(data,origin),status:await newsletterSummary(env)};
}
async function limit(db,key,max,now){
  const row=await db.prepare('INSERT INTO shop_newsletter_rate (key, count, expires_at) VALUES (?, 1, ?) ON CONFLICT(key) DO UPDATE SET count = CASE WHEN expires_at <= ? THEN 1 ELSE count + 1 END, expires_at = CASE WHEN expires_at <= ? THEN ? ELSE expires_at END RETURNING count').bind(key,now+3600000,now,now,now+3600000).first();return row.count<=max;
}
export async function newsletterRoute(request,env){
  const url=new URL(request.url),db=env.DB;
  if(url.pathname==='/api/newsletter/status'&&request.method==='GET')return json({mailConfigured:configured(env),consent:CONSENT});
  if(request.method!=='POST')return json({error:'Nicht gefunden.'},404);
  if(request.headers.get('origin')!==url.origin||!request.headers.get('content-type')?.startsWith('application/json'))return json({error:'Ungültige Anfrage.'},403);
  const input=await readBody(request,5000),now=Date.now();
  if(url.pathname==='/api/newsletter/subscribe'){
    const email=typeof input.email==='string'?input.email.trim().toLowerCase():'';
    if(input.consent!==true||email.length>254||! /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email))return json({error:'Bitte eine gültige E-Mail-Adresse eingeben und die Newsletter-Einwilligung bestätigen.'},400);
    const message=configured(env)?'Wenn Ihre Anmeldung noch bestätigt werden muss, erhalten Sie eine E-Mail mit einem Bestätigungslink. Bitte prüfen Sie auch Ihren Spam-Ordner.':'Ihre Newsletter-Anmeldung ist vorgemerkt. Der Versand ist noch nicht gestartet; eine Bestätigungsmail wurde noch nicht versendet. Erst nach Ihrer E-Mail-Bestätigung erhalten Sie Newsletter.';
    if(input.website)return json({message},202);
    const addressHash=await digest(email),ip=request.headers.get('cf-connecting-ip')||request.headers.get('x-real-ip')||'unknown';
    if(!await limit(db,'ip:'+await digest(ip),20,now)||!await limit(db,'email:'+addressHash,3,now))return json({error:'Bitte versuchen Sie die Anmeldung später erneut.'},429);
    await db.prepare('DELETE FROM shop_newsletter_rate WHERE expires_at < ?').bind(now-86400000).run();
    const existing=await db.prepare('SELECT id, status, requested_at, sent_at FROM shop_newsletter_subscribers WHERE email = ?').bind(email).first();
    if(existing?.status==='confirmed'||(existing?.sent_at&&now-existing.sent_at<600000))return json({message},202);
    const id=existing?.id||crypto.randomUUID(),token=random(),unsubscribe=random(),tokenHash=await digest(token),unsubscribeHash=await digest(unsubscribe);
    const saved=await db.batch([
      db.prepare('INSERT INTO shop_newsletter_subscribers (id,email,status,consent,requested_at,confirmed_at,unsubscribed_at,token_hash,token_expires,unsubscribe_hash,sent_at,provider_synced) VALUES (?, ?, \'pending\', ?, ?, NULL, NULL, ?, ?, ?, NULL, 0) ON CONFLICT(email) DO UPDATE SET status = \'pending\', consent = excluded.consent, requested_at = excluded.requested_at, confirmed_at = NULL, unsubscribed_at = NULL, token_hash = excluded.token_hash, token_expires = excluded.token_expires, unsubscribe_hash = excluded.unsubscribe_hash, sent_at = NULL, provider_synced = 0 WHERE shop_newsletter_subscribers.status != \'confirmed\' AND shop_newsletter_subscribers.requested_at <= ?').bind(id,email,CONSENT,now,tokenHash,now+172800000,unsubscribeHash,now-600000),
      db.prepare('INSERT OR IGNORE INTO shop_newsletter_consent_events (id, subscriber_id, kind, consent, occurred_at) SELECT ?, id, \'requested\', consent, requested_at FROM shop_newsletter_subscribers WHERE email = ? AND token_hash = ?').bind(tokenHash+'-request',email,tokenHash)
    ]);
    if(saved[0].meta.changes!==1)return json({message},202);
    if(configured(env)){
      const confirm=url.origin+'/newsletter/#bestaetigen='+token,stop=url.origin+'/newsletter/#abmelden='+unsubscribe;
      try{await resend(env,{from:env.NEWSLETTER_FROM,to:[email],subject:'Bitte bestätigen Sie Ihre SIMAR Newsletter-Anmeldung',text:'Bitte bestätigen Sie, dass Sie den monatlichen SIMAR Newsletter von MG Haus GmbH erhalten möchten:\n\n'+confirm+'\n\nDer Link gilt 48 Stunden. Ohne Bestätigung erhalten Sie keinen Newsletter. Falls Sie sich nicht angemeldet haben, ignorieren Sie diese Nachricht.\n\nVormerkung widerrufen: '+stop+'\n\n'+CONSENT+'\n\nMG Haus GmbH · Schloßstraße 13 · 86745 Hohenaltheim\ninfo@mg-haus.com'},'simar-doi-'+tokenHash);
        await db.prepare('UPDATE shop_newsletter_subscribers SET sent_at = ? WHERE id = ? AND token_hash = ?').bind(now,id,tokenHash).run();
      }catch{return json({message:'Ihre Anmeldung ist vorgemerkt. Die Bestätigungsmail konnte noch nicht versendet werden. Bitte versuchen Sie es später erneut; ohne Bestätigung erhalten Sie keinen Newsletter.'},202);}
    }
    return json({message},202);
  }
  if(!/^[a-f0-9]{64}$/.test(input.token||''))return json({error:'Dieser Link ist unvollständig oder ungültig.'},400);
  const tokenHash=await digest(input.token);
  if(url.pathname==='/api/newsletter/confirm'){
    const row=await db.prepare('SELECT id FROM shop_newsletter_subscribers WHERE token_hash = ? AND token_expires > ? AND sent_at IS NOT NULL AND status = \'pending\'').bind(tokenHash,now).first();
    if(!row)return json({error:'Dieser Bestätigungslink ist abgelaufen oder wurde bereits verwendet. Sie können sich erneut anmelden.'},400);
    const result=await db.batch([
      db.prepare('UPDATE shop_newsletter_subscribers SET status = \'confirmed\', confirmed_at = ?, token_hash = NULL, token_expires = NULL WHERE id = ? AND token_hash = ? AND status = \'pending\'').bind(now,row.id,tokenHash),
      db.prepare('INSERT OR IGNORE INTO shop_newsletter_consent_events (id, subscriber_id, kind, consent, occurred_at) SELECT ?, id, \'confirmed\', consent, confirmed_at FROM shop_newsletter_subscribers WHERE id = ? AND confirmed_at = ? AND status = \'confirmed\'').bind(tokenHash+'-confirm',row.id,now)
    ]);
    if(result[0].meta.changes!==1)return json({error:'Dieser Link wurde bereits verwendet.'},400);
    return json({message:'Vielen Dank! Ihre Newsletter-Anmeldung ist bestätigt. Der Newsletter erscheint einmal im Monat; in jeder Ausgabe können Sie sich wieder abmelden.'});
  }
  if(url.pathname==='/api/newsletter/unsubscribe'){
    await db.batch([
      db.prepare('UPDATE shop_newsletter_subscribers SET status = \'unsubscribed\', unsubscribed_at = ?, token_hash = NULL, token_expires = NULL WHERE unsubscribe_hash = ? AND status != \'unsubscribed\'').bind(now,tokenHash),
      db.prepare('INSERT OR IGNORE INTO shop_newsletter_consent_events (id, subscriber_id, kind, consent, occurred_at) SELECT ?, id, \'withdrawn\', consent, unsubscribed_at FROM shop_newsletter_subscribers WHERE unsubscribe_hash = ? AND status = \'unsubscribed\'').bind(tokenHash+'-withdraw',tokenHash)
    ]);
    return json({message:'Die Anmeldung zu diesem Link wurde widerrufen. Sie erhalten darüber keine weiteren Newsletter.'});
  }
  return json({error:'Nicht gefunden.'},404);
}
