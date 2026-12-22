(() => {
 const paths={
  urgent:'M12 3 2 21h20L12 3Zm0 6v5m0 3v1',
  planned:'M4 5h16v16H4z M8 3v5m8-5v5M4 10h16m-11 5h6',
  area:'M12 22s8-8 8-14a8 8 0 0 0-16 0c0 6 8 14 8 14Z M15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
  help:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm-3-13c0-4 7-4 7 0 0 3-4 3-4 6m0 3v1',
  drop:'M12 2C8 8 4 12 4 16a8 8 0 0 0 16 0c0-4-4-8-8-14Z M8 16c0 2 2 4 4 4'
 };
 const icon=key=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(paths[key]||paths.drop)+'"/></svg>';
 const root=document.createElement('aside');root.className='aq-assistant';
 root.innerHTML='<button class="assistant-launch" type="button" aria-haspopup="dialog"><span class="assistant-launch-icon">'+icon('drop')+'</span><span>Assistant AquaFix</span></button>'+
 '<dialog class="assistant-dialog" aria-labelledby="assistant-title"><div class="assistant-shell">'+
 '<aside class="assistant-visual"><div class="assistant-mark">'+icon('drop')+'<span>AquaFix</span></div>'+
 '<div class="assistant-art"><div class="art-orbit orbit-one"></div><div class="art-orbit orbit-two"></div><img src="/photos/aqua15/assistant.svg" alt="" width="320" height="340"></div>'+
 '<div class="assistant-intro"><span class="assistant-eyebrow">ASSISTANT VIRTUEL</span><h2 id="assistant-title">Un coup de main<br>pour votre demande.</h2><p>Urgence ou projet planifié, je vous guide vers la bonne démarche.</p></div></aside>'+
 '<section class="assistant-conversation"><header class="assistant-header"><div><span class="assistant-eyebrow">GUIDE AQUAFIX</span><strong>Votre demande</strong></div><button class="assistant-close" type="button" aria-label="Fermer l’assistant">×</button></header>'+
 '<div class="assistant-progress" aria-label="Progression du guide"><span class="progress-label">Étape 1 sur 4</span><div class="progress-track"><i></i></div></div>'+
 '<div class="assistant-log" role="log" aria-live="polite" aria-relevant="additions"></div>'+
 '<form class="assistant-form"><label class="sr-only" for="assistant-message">Votre message</label><input id="assistant-message" maxlength="500" placeholder="Ou écrivez votre message…" autocomplete="off"><button type="submit">Envoyer</button></form>'+
 '<footer class="assistant-footer"><button class="assistant-reset" type="button">Recommencer</button><span>Créneaux à confirmer</span></footer></section></div></dialog>';
 document.body.append(root);
 const dialog=root.querySelector('dialog'), launcher=root.querySelector('.assistant-launch'), log=root.querySelector('.assistant-log'), form=root.querySelector('form'), input=root.querySelector('input'), progress=root.querySelector('.assistant-progress');
 let state='start', data={}, returnFocus=null;
 const scroll=()=>{log.scrollTop=log.scrollHeight};
 function step(n,label){progress.querySelector('.progress-label').textContent=label||('Étape '+n+' sur 4');progress.querySelector('i').style.width=(n*25)+'%'}
 function bubble(text,who='bot'){
  const el=document.createElement('div');el.className='assistant-bubble '+who;el.textContent=text;log.append(el);scroll();
 }
 function choices(items,rich=false){
  const box=document.createElement('div');box.className='assistant-choices'+(rich?' rich':'');
  items.forEach(([label,action,detail,symbol])=>{
   const b=document.createElement('button');b.type='button';
   if(rich){b.innerHTML='<span class="choice-icon">'+icon(symbol)+'</span><span class="choice-copy"><strong></strong><small></small></span>';b.querySelector('strong').textContent=label;b.querySelector('small').textContent=detail||''}
   else b.textContent=label;
   b.addEventListener('click',()=>{box.remove();bubble(label,'user');action()});box.append(b);
  });
  log.append(box);scroll();
 }
 function action(label,fn){const b=document.createElement('button');b.type='button';b.className='assistant-action';b.textContent=label;b.addEventListener('click',fn);log.append(b);scroll()}
 function start(){
  data={};state='start';log.replaceChildren();step(1);
  input.placeholder='Ou écrivez votre message…';
  bubble('Bonjour ! Comment pouvons-nous vous accompagner aujourd’hui ?');
  choices([
   ['Urgence en cours',urgent,'Une fuite ou un incident immédiat','urgent'],
   ['Intervention planifiée',services,'Installation, remplacement ou entretien','planned'],
   ['Vérifier mon secteur',postal,'Consulter la zone d’intervention','area'],
   ['Je ne sais pas',unsure,'Être guidé selon la situation','help']
  ],true);
 }
 function urgent(){
  data.priority='urgent';state='urgent';step(2);
  bubble('Quel type de situation souhaitez-vous signaler ?');
  choices([['Fuite active',()=>describe('fuites',true)],['Évacuation bouchée',()=>describe('evacuation',true)],['Gaz ou danger électrique',danger],['Autre urgence',()=>describe('',true)]]);
 }
 function unsure(){
  state='unsure';step(1);
  bubble('Y a-t-il un écoulement important, une odeur de gaz ou de l’eau près d’une installation électrique ?');
  choices([['Danger possible',danger],['Fuite active',()=>describe('fuites',true)],['Projet sans urgence',services]]);
 }
 function services(){
  data.priority='normal';state='service';step(2);
  bubble('Quelle prestation souhaitez-vous préparer ?');
  choices([...AquaServices.map(s=>[s.name,()=>describe(s.id,false)]),['Autre besoin',()=>describe('',false)]]);
 }
 function describe(service,urgentFlag){
  data.service=service;data.priority=urgentFlag?'urgent':'normal';state='description';step(2);
  if(service==='fuites'&&urgentFlag)bubble('Si cela peut se faire sans danger, coupez l’arrivée d’eau accessible. Éloignez-vous des zones électriques humides.');
  if(service==='evacuation'&&urgentFlag)bubble('Évitez d’utiliser les appareils concernés par la remontée.');
  bubble('Décrivez votre besoin, l’équipement concerné et le résultat souhaité. En cas de panne, précisez depuis quand elle se manifeste.');
  input.placeholder='Ex. Remplacer le mitigeur de la cuisine…';
 }
 function danger(){
  state='danger';data.priority='urgent';step(2);
  bubble('En cas d’odeur de gaz, éloignez-vous du lieu, évitez les interrupteurs et les flammes, puis appelez depuis l’extérieur. En France, Urgence Sécurité Gaz est joignable au 0 800 47 33 33.');
  bubble('Si de l’eau touche une installation électrique, restez à distance et ne touchez pas les équipements. En cas de danger immédiat, appelez le 112 ou le 18.');
  choices([['Je suis en sécurité, poursuivre',()=>describe('',true)],['Terminer',()=>{state='done';bubble('Vous pouvez revenir lorsque la situation est sécurisée.')} ]]);
 }
 function postal(){
  state='postal';step(3);
  bubble('Quel est votre code postal ? Saisissez les 5 chiffres.');
  input.placeholder='Ex. 69003';
 }
 function checkPostal(value){
  if(!/^\d{5}$/.test(value)){bubble('Merci de saisir un code postal à 5 chiffres.');return}
  data.postal=value;
  bubble(AquaConfig.postalCodes.includes(value)?'Ce code postal figure dans la zone proposée. L’atelier devra confirmer votre adresse.':'Ce code postal est hors de la zone proposée. L’atelier devra confirmer si une intervention est possible.');
  if(!data.description){
   state='area-done';choices([['Décrire une urgence',urgent],['Préparer une intervention',services]]);return;
  }
  slots();
 }
 function slots(){
  state='slot';step(4);input.placeholder='Ou écrivez votre message…';
  const list=aquaSlots(data.priority==='urgent',3);
  bubble(list.length?'Voici les prochains créneaux indicatifs. L’atelier doit confirmer leur disponibilité.':'Aucun créneau indicatif n’est affiché. Vous pouvez demander à convenir d’un horaire.');
  choices([...list.map(s=>[s.label,()=>{data.slot=s.id;summary()}]),['À convenir',()=>{data.slot='À convenir';summary()}]]);
 }
 function summary(){
  state='summary';step(4,'Récapitulatif');if(!data.service)data.service='autre';
  const service=AquaServices.find(s=>s.id===data.service);
  const slot=data.slot==='À convenir'?'À convenir':aquaSlotLabel(new Date(data.slot));
  bubble('Récapitulatif\n'+(data.priority==='urgent'?'Urgence':'Intervention planifiée')+' · '+(service?.name||'Autre besoin')+'\nCode postal : '+data.postal+'\nCréneau souhaité : '+slot+'\n'+data.description);
  action('Préparer ma demande',()=>{
   try{sessionStorage.setItem('aqua15-draft',JSON.stringify(data))}catch{bubble('Impossible de conserver le brouillon dans ce navigateur.');return}
   location.href='/demos/aqua-demande.html';
  });
  choices([['Modifier le parcours',start]]);
 }
 function open(mode){
  if(!dialog.open){returnFocus=document.activeElement;dialog.showModal();document.body.classList.add('assistant-open')}
  if(mode==='urgent'){start();bubble('Urgence en cours','user');urgent()}
  else if(mode==='area'){start();log.replaceChildren();postal()}
  else if(mode==='availability'){
   start();log.replaceChildren();step(1);
   const list=aquaSlots(false,3);bubble('Prochains créneaux planifiés à titre indicatif : '+(list.map(s=>s.label).join(' · ')||'à convenir')+'. L’atelier doit les confirmer.');
   choices([['Préparer une demande',services],['Signaler une urgence',urgent]]);
  }else if(!Object.keys(data).length||mode==='start'||!log.children.length)start();
 }
 function close(){if(dialog.open)dialog.close()}
 dialog.addEventListener('close',()=>{document.body.classList.remove('assistant-open');if(returnFocus&&returnFocus.isConnected)returnFocus.focus();else launcher.focus()});
 launcher.addEventListener('click',()=>open());
 root.querySelector('.assistant-close').addEventListener('click',close);
 root.querySelector('.assistant-reset').addEventListener('click',start);
 document.addEventListener('click',e=>{const b=e.target.closest('[data-chat]');if(b){e.preventDefault();open(b.dataset.chat)}});
 form.addEventListener('submit',e=>{
  e.preventDefault();const value=input.value.trim();if(!value)return;input.value='';
  log.querySelectorAll('.assistant-choices').forEach(el=>el.remove());bubble(value,'user');
  const norm=value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  if((/odeur.*gaz|fuite.*gaz|gaz.*(odeur|fuite)|prise.*eau|eau.*prise|fumee|etincell|danger electrique/.test(norm)||(state==='urgent'&&/\bgaz\b/.test(norm)))&&state!=='danger'){danger();return}
  if(['start','unsure','service'].includes(state)&&/^(comment|quand|quel|quelle|quels|quelles|ou|pourquoi|est ce|pouvez|voir|consulter|combien)\b/.test(norm)&&window.TelyorKnowledge){
   const results=TelyorKnowledge.search(value,'water');
   if(results.length){
    const best=results[0];bubble(best.answer);
    const a=document.createElement('a');a.className='assistant-action';a.href=best.href;a.textContent=best.label;log.append(a);
    choices([['Revenir au guide',start]]);return;
   }
  }
  if(state==='description'){data.description=value;if(!data.service){const found=AquaServices.find(s=>norm.includes(s.id)||norm.includes(s.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()));if(found)data.service=found.id}postal()}
  else if(state==='postal')checkPostal(value);
  else if(['start','unsure','urgent','service'].includes(state)){
   data.priority=/urgent|inond|fuite active/.test(norm)||state==='urgent'?'urgent':'normal';
   data.service='';data.description=value;
   const found=AquaServices.find(s=>norm.includes(s.id)||norm.includes(s.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()));
   if(found)data.service=found.id;
   if(data.priority==='urgent')bubble('Éloignez-vous des zones électriques humides. Coupez l’eau uniquement si cela peut se faire sans danger.');
   postal();
  }else bubble('Pour une nouvelle demande, utilisez Recommencer.');
 });
 window.AquaChat={open};
 let internalDemo=false;
 try{const ref=new URL(document.referrer);internalDemo=ref.origin===location.origin&&ref.pathname.startsWith('/demos/')}catch{}
 const home=location.pathname.endsWith('/plombier.html');
 // La page d’accueil affiche toujours le guide à son chargement.
 if(home||!internalDemo)setTimeout(()=>{if(!dialog.open)open()},450);
})();
