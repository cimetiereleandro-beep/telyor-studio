/* Guide conversationnel du studio et des démonstrations Sillage / Ligne Verte. */
(() => {
 let root,panel,log,input,launcher,context='studio',lastTopic='',opened=false,formOpen=false;
 const icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-8 8H5l1.5-3.5A8 8 0 1 1 20 11.5Z"/><path d="M8.5 11.5h7"/></svg>';
 const prompts={
  studio:['Quels services proposez-vous ?','Quels sont vos tarifs ?','Voir les réalisations','Comment vous contacter ?'],
  restaurant:['Voir la carte','Réserver une table','Découvrir les expériences'],
  garden:['Créer un plan de jardin','Voir les avant / après','Quels sont les savoir-faire ?']
 };
 const names={studio:'Camille',restaurant:'Guide Sillage',garden:'Guide Ligne Verte'};
 function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
 function bottom(){if(log)log.scrollTop=log.scrollHeight}
 function bubble(text,who='bot'){
  const n=el('div','guide-bubble '+who,text);log.append(n);bottom();return n;
 }
 function quick(labels){
  const box=el('div','guide-quick');
  labels.forEach(label=>{const b=el('button','',label);b.type='button';b.onclick=()=>{box.remove();ask(label)};box.append(b)});
  log.append(box);bottom();
 }
 function linkTo(result){
  const a=el('a','guide-result',result.label);a.href=result.href;
  if(context==='studio')a.dataset.route='';
  a.addEventListener('click',()=>{lastTopic=topicFrom(result.href);close(false)});
  return a;
 }
 function topicFrom(href){return /(?:#|services\/)(web|identite|reseaux)/.exec(href)?.[1]||''}
 function ask(value){
  const q=value.trim().slice(0,500);if(!q)return;
  log.querySelectorAll('.guide-quick').forEach(n=>n.remove());
  bubble(q,'user');
  const norm=TelyorKnowledge.norm(q);
  if(/^(bonjour|salut|hello|bonsoir|coucou)( |$)/.test(norm)&&norm.split(' ').length<=3){
   bubble('Bonjour ! Je peux vous orienter dans les pages et répondre aux questions sur '+(context==='studio'?'les prestations du studio.':'cet univers.'));
   quick(prompts[context]);return;
  }
  if(/^(merci|super|parfait|ok|d accord)( |$)/.test(norm)&&norm.split(' ').length<=3){
   bubble('Avec plaisir. Je reste disponible pour vous orienter.');return;
  }
  if(context==='studio'&&/\b(services?|prestations?|expertises?)\b/.test(norm)&&!/logo|identit|site|web|reseau|social|instagram|facebook|prix|tarif|cout|separe|partie|seulement|uniquement|delai|temps/.test(norm)){
   bubble('Le studio propose la création d’identité visuelle, la gestion des réseaux sociaux et la création ou la refonte de sites vitrines.');
   const box=el('div','guide-links');
   TelyorKnowledge.catalog('studio').slice(0,3).forEach(r=>box.append(linkTo(r)));log.append(box);bottom();return;
  }
  const matches=TelyorKnowledge.search(q,context,lastTopic);
  if(!matches.length){
   bubble('Je n’ai pas trouvé de réponse précise dans les pages disponibles. Essayez un mot comme '+(context==='studio'?'logo, site, réseaux ou tarifs.':'carte, atelier ou prestations.'));
   quick(prompts[context]);return;
  }
  const best=matches[0];lastTopic=topicFrom(best.href);
  bubble(best.answer);
  const links=el('div','guide-links');links.append(linkTo(best));
  matches.slice(1).forEach(r=>{const b=el('button','guide-related',r.title);b.type='button';b.onclick=()=>ask(r.title);links.append(b)});
  log.append(links);bottom();
 }
 function welcome(){
  log.replaceChildren();lastTopic='';
  bubble('Bonjour ! Je peux rechercher une information et vous conduire vers la bonne page.');
  quick(prompts[context]);
 }
 function close(restore=true){
  if(!root||!opened)return;
  opened=false;panel.hidden=true;launcher.hidden=false;launcher.setAttribute('aria-expanded','false');
  if(restore)launcher.focus({preventScroll:true});
 }
 function open(){
  if(!root)init();
  if(!root)return;
  opened=true;panel.hidden=false;launcher.hidden=true;launcher.setAttribute('aria-expanded','true');
  if(!log.childElementCount)welcome();
  input.focus({preventScroll:true});
 }
 function questionnaire(){
  if(context!=='studio')return;
  if(formOpen){log.querySelector('.guide-project-form input')?.focus();return}
  formOpen=true;
  const form=el('form','guide-project-form');
  const title=el('strong','','Préparer mon projet');form.append(title);
  function field(label,control){const l=el('label','guide-field');l.append(el('span','',label),control);form.append(l)}
  const service=el('select');service.required=true;
  ['Choisir un service','Réseaux sociaux','Identité visuelle','Site internet','Autre'].forEach((v,i)=>{const o=el('option','',v);o.value=i?v:'';service.append(o)});field('Votre besoin',service);
  const name=el('input');name.required=true;name.maxLength=100;name.autocomplete='name';field('Votre nom',name);
  const email=el('input');email.type='email';email.required=true;email.maxLength=250;email.autocomplete='email';field('Votre e-mail',email);
  const message=el('textarea');message.maxLength=3000;message.rows=2;field('Quelques mots sur le projet (facultatif)',message);
  const consent=el('input');consent.type='checkbox';consent.required=true;
  const check=el('label','guide-consent');check.append(consent,el('span','','J’accepte l’utilisation de ces informations pour répondre à ma demande.'));form.append(check);
  const submit=el('button','guide-submit','Envoyer ma demande');submit.type='submit';form.append(submit);
  const status=el('p','guide-form-status');status.setAttribute('role','status');form.append(status);
  form.onsubmit=async e=>{
   e.preventDefault();submit.disabled=true;status.textContent='Envoi en cours…';
   try{
    const r=await fetch('/api/requests',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind:'questionnaire',data:{name:name.value,email:email.value,service:service.value,message:message.value,consent:consent.checked}})});
    if(!r.ok)throw Error();
    form.remove();formOpen=false;bubble('Votre demande a bien été enregistrée. Merci !');
   }catch{status.textContent='L’envoi a échoué. Vérifiez la connexion et réessayez.';submit.disabled=false}
  };
  log.append(form);bottom();service.focus();
 }
 function init(){
  if(root)return;
  const path=location.pathname;
  if(path.startsWith('/demos/')){
   if(/sillage|restaurant/.test(path))context='restaurant';
   else if(/ligne|paysagiste/.test(path))context='garden';
   else return;
  }
  root=document.querySelector('#assistant')||el('aside','');
  if(!root.isConnected)document.body.append(root);
  root.classList.add('site-guide');root.replaceChildren();
  launcher=el('button','guide-launch');launcher.type='button';launcher.setAttribute('aria-expanded','false');launcher.setAttribute('aria-controls','site-guide-panel');
  launcher.innerHTML=icon;launcher.append(el('span','',context==='studio'?'Parler à Camille':'Ouvrir le guide'));launcher.onclick=open;
  panel=el('section','guide-panel');panel.id='site-guide-panel';panel.hidden=true;panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Guide de navigation');
  const head=el('header','guide-head'),avatar=el('span','guide-avatar');
  if(context==='studio'){const img=el('img');img.src='/assets/camille.svg';img.alt='';avatar.append(img)}else avatar.innerHTML=icon;
  const headText=el('div','guide-head-text');headText.append(el('strong','',names[context]),el('small','','Guide virtuel'));
  const closeButton=el('button','guide-close','×');closeButton.type='button';closeButton.setAttribute('aria-label','Fermer le guide');closeButton.onclick=()=>close();
  head.append(avatar,headText,closeButton);
  log=el('div','guide-log');log.setAttribute('role','log');log.setAttribute('aria-live','polite');log.setAttribute('aria-relevant','additions');
  const form=el('form','guide-input');const label=el('label','sr-only','Votre question');label.htmlFor='guide-question';
  input=el('input');input.id='guide-question';input.placeholder='Posez votre question…';input.maxLength=500;input.autocomplete='off';input.required=true;
  const send=el('button','guide-submit','Envoyer');send.type='submit';form.append(label,input,send);
  form.onsubmit=e=>{e.preventDefault();const q=input.value;input.value='';ask(q);input.focus()};
  const foot=el('footer','guide-foot'),reset=el('button','','Recommencer');reset.type='button';reset.onclick=()=>{formOpen=false;welcome();input.focus()};
  foot.append(reset);
  if(context==='studio'){const project=el('button','','Préparer mon projet');project.type='button';project.onclick=questionnaire;foot.append(project)}
  panel.append(head,log,form,foot);root.append(launcher,panel);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&opened){e.preventDefault();close()}});
 }
 window.launch=init;window.openBot=open;window.closeBot=close;
 if(location.pathname.startsWith('/demos/'))document.addEventListener('DOMContentLoaded',init,{once:true});
})();
