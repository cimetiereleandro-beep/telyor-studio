(() => {
 const $=s=>document.querySelector(s), esc=aquaEscape;
 const methods=[
 ['Définir votre besoin','Que vous souhaitiez remplacer un robinet, installer un sanitaire ou résoudre une fuite, nous précisons votre objectif, les accès et vos disponibilités.'],
 ['Étudier la configuration','Le professionnel examine les équipements et raccordements accessibles. Selon votre projet, il précise les adaptations ou les contrôles utiles.'],
 ['Valider l’intervention','Les opérations envisagées, les adaptations éventuelles et leur périmètre sont présentés avant de convenir des travaux.'],
 ['Contrôler et transmettre','Le fonctionnement est vérifié dans le périmètre de l’intervention. Les points de vigilance et les suites utiles vous sont communiqués.']
 ];
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!reduce&&'IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target)}}),{threshold:0.08});
  document.querySelectorAll('.section-top').forEach(el=>{el.classList.add('reveal');observer.observe(el)});
 }
 const grid=$('#service-grid');
 if(grid)grid.innerHTML=AquaServices.map((s,i)=>`<a class="service-card" href="/demos/aqua-prestation.html?service=${s.id}"><img src="/photos/${s.img}" alt="" loading="lazy"><div class="card-body"><span class="card-tag">0${i+1} · ${esc(s.tag)}</span><h3>${esc(s.name)}</h3><p>${esc(s.short)}</p><span class="card-link">Découvrir la prestation</span></div></a>`).join('');
 function updateAvailability(){
  const status=$('#open-status'), next=$('#next-slot');
  if(status){const open=aquaOpen();status.textContent=open?'Permanence ouverte':'Permanence fermée';status.previousElementSibling.classList.toggle('closed',!open)}
  if(next)next.textContent=aquaSlots(false,1)[0]?.label||'À convenir';
 }
 updateAvailability(); if(grid)setInterval(updateAvailability,60000);
 const tabs=$('#method-tabs'), panel=$('#method-panel');
 if(tabs&&panel){
  function show(i){
   tabs.querySelectorAll('button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   panel.classList.remove('panel-in'); void panel.offsetWidth;
   panel.innerHTML=`<small>Étape 0${i+1} / 04</small><h3>${esc(methods[i][0])}</h3><p>${esc(methods[i][1])}</p>`;
   panel.classList.add('panel-in');
  }
  tabs.innerHTML=methods.map(([title],i)=>`<button type="button" aria-pressed="false"><span>0${i+1}</span> ${esc(title)}</button>`).join('');
  tabs.querySelectorAll('button').forEach((b,i)=>b.addEventListener('click',()=>show(i)));show(0);
 }
 const detail=$('#service-detail');
 if(detail){
  const id=new URLSearchParams(location.search).get('service'), s=AquaServices.find(x=>x.id===id)||AquaServices[0];
  document.title=s.name+' — AquaFix';
  detail.innerHTML=`<section class="aq-section aq-wrap"><a class="plain-link" href="/demos/plombier.html#services">Retour aux prestations</a><div class="detail-hero" style="margin-top:24px"><div><div class="aq-kicker"><i></i> ${esc(s.tag)}</div><h1>${esc(s.name)}</h1><p>${esc(s.intro)}</p><a class="aq-btn dark" href="/demos/aqua-demande.html?service=${s.id}">Préparer une demande</a></div><img src="/photos/${s.img}" alt="Équipement associé à la prestation"></div></section>
  <section class="aq-section detail-band"><div class="aq-wrap"><div class="section-top"><div><div class="aq-kicker"><i></i> Comprendre le besoin</div><h2>Situations et projets.</h2></div><p>Quelques situations permettent de préparer l’échange avec l’atelier.</p></div><div class="detail-columns"><article><h3 class="detail-title">Situations courantes</h3><ul>${s.signs.map(v=>'<li>'+esc(v)+'</li>').join('')}</ul></article><article><h3 class="detail-title">Avant la visite</h3><p>Précisez les équipements concernés, le résultat souhaité et les contraintes d’accès. En cas de panne, indiquez aussi depuis quand elle se manifeste. Une photo prise à distance peut aider si elle peut être réalisée sans risque.</p></article></div></div></section>
  <section class="aq-section aq-wrap"><div class="section-top"><div><div class="aq-kicker"><i></i> Déroulement</div><h2>Notre approche.</h2></div><p>Les étapes sont adaptées à la configuration et aux observations sur place.</p></div><div class="detail-steps">${s.steps.map(([t,d],i)=>`<article><small>0${i+1}</small><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`).join('')}</div></section>
  <section class="aq-section detail-band"><div class="aq-wrap"><div class="section-top"><div><div class="aq-kicker"><i></i> Questions</div><h2>À savoir.</h2></div></div><div class="detail-faq">${s.faq.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div></div></section>
  <section class="aq-section aq-wrap"><div class="section-top"><div><div class="aq-kicker"><i></i> Autres prestations</div><h2>À découvrir.</h2></div></div><div class="service-grid">${AquaServices.filter(x=>x.id!==s.id).slice(0,3).map(x=>`<a class="service-card" href="/demos/aqua-prestation.html?service=${x.id}"><img src="/photos/${x.img}" alt="" loading="lazy"><div class="card-body"><h3>${esc(x.name)}</h3><p>${esc(x.short)}</p><span class="card-link">Voir la prestation</span></div></a>`).join('')}</div></section>`;
 }
 const form=$('#request-form');
 if(form){
  const service=form.elements.service,priority=form.elements.priority,slot=form.elements.slot,result=$('#request-result');
  AquaServices.forEach(s=>service.add(new Option(s.name,s.id)));service.add(new Option('Autre besoin','autre'));
  const query=new URLSearchParams(location.search);
  let draft={};try{draft=JSON.parse(sessionStorage.getItem('aqua15-draft')||'{}')}catch{}
  const selected=draft.service||query.get('service');service.value=AquaServices.some(s=>s.id===selected)||selected==='autre'?selected:'';
  priority.value=draft.priority==='urgent'?'urgent':'normal';
  for(const key of ['postal','description'])if(typeof draft[key]==='string')form.elements[key].value=draft[key];
  function fillSlots(preferred){
   const slots=aquaSlots(priority.value==='urgent',5);
   slot.replaceChildren(new Option('À convenir','À convenir'),...slots.map(s=>new Option(s.label,s.id)));
   if(preferred==='À convenir'||slots.some(s=>s.id===preferred))slot.value=preferred;
   else if(slots.length)slot.value=slots[0].id;
  }
  fillSlots(draft.slot);priority.addEventListener('change',()=>fillSlots());
  form.addEventListener('submit',async e=>{
   e.preventDefault();if(!form.reportValidity())return;
   const data=Object.fromEntries(new FormData(form));data.consent=form.elements.consent.checked;
   const button=form.querySelector('button[type=submit]');button.disabled=true;result.textContent='Enregistrement en cours…';
   try{
    const response=await fetch('/api/aquafix-requests',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
    const json=await response.json();if(!response.ok)throw Error(json.error||'Enregistrement impossible');
    sessionStorage.removeItem('aqua15-draft');result.textContent='Demande enregistrée sur ce serveur. Aucun rendez-vous n’est confirmé à ce stade.';form.reset();fillSlots();
   }catch(err){result.textContent=err.message||'Enregistrement impossible. Réessayez.'}
   finally{button.disabled=false}
  });
 }
})();
