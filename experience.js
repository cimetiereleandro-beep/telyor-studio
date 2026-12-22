/* Sections éditoriales et interactions de présentation */
const serviceSpecs=[
 {id:'reseaux',name:'Réseaux sociaux',image:'reseaux.jpg',lead:'Une présence éditoriale régulière.',desc:'Nous préparons vos contenus à partir de votre activité, de votre public et des sujets qui comptent pour votre marque.',items:['Calendrier éditorial','Création de visuels et rédaction','Programmation et suivi selon le forfait'],example:'sillage'},
 {id:'identite',name:'Identité visuelle',image:'atelier-identite.jpg',lead:'Une image qui se reconnaît.',desc:'Nous construisons un univers graphique cohérent pour donner une direction claire à vos supports numériques.',items:['Création ou modernisation du logo','Palette de couleurs et typographies','Déclinaisons graphiques convenues'],example:'ligne-verte'},
 {id:'web',name:'Sites internet',image:'web.jpg',lead:'Un site clair et adapté aux mobiles.',desc:'Nous organisons vos contenus et concevons des pages qui présentent votre activité et facilitent la prise de contact.',items:['Structure des pages','Design responsive','Formulaires et parcours de contact'],example:'aquafix'}
];
let featureIndex=0,homeService=0,portfolioFilter='Tous';
const photo=(file,alt,cls='')=>'<img class="'+cls+'" src="/photos/'+file+'" alt="'+alt+'" loading="lazy">';
const sectionTitle=(k,t,d='')=>'<div class="editorial-heading"><div class="eyebrow">'+k+'</div><h2>'+t+'</h2>'+(d?'<p>'+d+'</p>':'')+'</div>';
function featureView(){
 const p=projects[featureIndex];
 return '<div class="feature-photo">'+photo(p.image,'Univers photographique de '+p.name)+'</div><div class="feature-caption"><div><h3>'+p.name+'</h3><p>'+p.context+'</p></div><div class="feature-controls"><button data-feature="-1" aria-label="Projet précédent">Précédent</button><button data-feature="1" aria-label="Projet suivant">Suivant</button></div>'+link('/realisations/'+p.slug,'Découvrir le projet')+'</div>';
}
function homeServiceView(){
 const s=serviceSpecs[homeService];
 return '<div class="home-service-copy"><div class="eyebrow">'+s.name+'</div><h3>'+s.lead+'</h3><p>'+s.desc+'</p><ul>'+s.items.map(x=>'<li>'+x+'</li>').join('')+'</ul>'+link('/services/'+s.id,'Explorer cette expertise')+'</div><div class="home-service-image">'+photo(s.image,'Illustration de '+s.name)+'</div>';
}
function home(){return studioHome()}
function expertiseCard(s,i){
 return '<article class="expertise-card" id="'+s.id+'"><div class="expertise-photo" style="view-transition-name:service-photo-'+s.id+'">'+photo(s.image,'Illustration de '+s.name)+'</div><div class="expertise-copy"><h2>'+s.name+'</h2><p class="service-lead">'+s.lead+'</p><p>'+s.desc+'</p><ul>'+s.items.map(x=>'<li>'+x+'</li>').join('')+'</ul>'+link('/services/'+s.id,'Découvrir cette expertise')+'</div></article>';
}
function serviceOverview(){
 return '<section class="agency-intro"><div class="shell agency-heading"><div class="eyebrow">Nos services</div><h1>Les expertises du studio.</h1><p>Trois domaines pour construire une présence digitale cohérente, de l’identité aux contenus et au site vitrine.</p></div></section><div class="shell page-body service-overview">'+
 '<nav class="expertise-nav" aria-label="Expertises">'+serviceSpecs.map(s=>'<a data-route href="/services/'+s.id+'">'+s.name+arrow+'</a>').join('')+'</nav>'+
 serviceSpecs.map(expertiseCard).join('')+studioApproach()+management()+'</div>'+contactBand();
}
function previousServiceDetail(id){
 const s=serviceSpecs.find(x=>x.id===id);
 if(!s)return serviceOverview();
 const p=projects.find(x=>x.slug===s.example);
 return '<section class="shell page-intro"><div class="eyebrow">Expertises / '+s.name+'</div><h1>'+s.name+'.</h1><p>'+s.desc+'</p></section><div class="shell page-body"><div class="expertise-detail"><div>'+photo(s.image,'Illustration de '+s.name)+'</div><article><h2>'+s.lead+'</h2><ul>'+s.items.map(x=>'<li>'+x+'</li>').join('')+'</ul>'+link('/tarifs#'+s.id,'Consulter les tarifs')+'</article></div><section class="related-project"><div>'+sectionTitle('En pratique','Un projet conceptuel.',p.context)+link('/realisations/'+p.slug,'Découvrir '+p.name)+'</div>'+photo(p.image,'Univers de '+p.name)+'</section><nav class="expertise-nav" aria-label="Autres expertises">'+serviceSpecs.filter(x=>x.id!==id).map(x=>'<a data-route href="/services/'+x.id+'">'+x.name+arrow+'</a>').join('')+'</nav></div>'+contactBand();
}
const sectors=['Restaurant','Paysagiste','Plomberie'];
function portfolioCards(filter='Tous'){return showcaseCards(filter)}
function portfolio(){
 return '<section class="agency-intro"><div class="shell agency-heading"><div class="eyebrow">Réalisations</div><h1>Des projets à explorer.</h1><p>Découvrez les choix de conception de chaque projet, du site vitrine aux contenus sociaux. Les univers présentés sont conceptuels.</p></div></section><div class="shell page-body"><div class="portfolio-filters" role="group" aria-label="Filtrer par activité">'+['Tous',...sectors].map(v=>'<button data-portfolio-filter="'+v+'" aria-pressed="'+(v===portfolioFilter)+'">'+v+'</button>').join('')+'</div><div class="showcase-rows" id="portfolio-tiles">'+portfolioCards(portfolioFilter)+'</div></div>'+contactBand();
}
let estimateSelection={};
function estimateWidget(){
 return '<section class="estimator" id="composeur"><div class="eyebrow">Préparer votre projet</div><h2>Composez votre sélection.</h2><p>Choisissez une offre par domaine pour visualiser un montant indicatif. Vous pouvez modifier votre sélection à tout moment.</p><div class="estimate-options">'+[
  ['reseaux','Réseaux sociaux',plans,true],['identite','Identité visuelle',identity,false],['web','Sites internet',web,false]
 ].map(([id,name,items,monthly])=>'<label class="estimate-field"><span>'+name+'</span><select data-estimate="'+id+'"><option value="">Aucune sélection</option>'+items.map((x,i)=>'<option value="'+i+'">'+x[0]+' · '+x[1]+' €'+(monthly?' / mois':'')+'</option>').join('')+'</select></label>').join('')+'</div><div class="estimate-summary" aria-live="polite"><div><small>Prestations ponctuelles</small><strong id="estimate-once">0 €</strong></div><div><small>Forfait mensuel</small><strong id="estimate-month">0 €</strong></div></div><p class="estimate-note">Estimation indicative, hors options et hébergement.</p><div class="estimate-actions"><button type="button" class="button light" id="estimate-reset">Réinitialiser</button><a data-route class="button" id="estimate-contact" href="/contact">Échanger sur mon projet'+arrow+'</a></div></section>';
}
function updateEstimate(){
 const a=estimateSelection;
 const once=(a.identite===undefined?0:identity[a.identite][1])+(a.web===undefined?0:web[a.web][1]);
 const month=a.reseaux===undefined?0:plans[a.reseaux][1];
 document.querySelector('#estimate-once').textContent=once+' €';
 document.querySelector('#estimate-month').textContent=month+' €';
}
document.addEventListener('click',e=>{
 const f=e.target.closest('[data-feature]');
 if(f){featureIndex=(featureIndex+Number(f.dataset.feature)+projects.length)%projects.length;document.querySelector('#feature-view').innerHTML=featureView();document.querySelector('[data-feature="'+f.dataset.feature+'"]')?.focus({preventScroll:true})}
 const s=e.target.closest('[data-home-service]');
 if(s){homeService=Number(s.dataset.homeService);document.querySelectorAll('[data-home-service]').forEach(b=>b.setAttribute('aria-pressed',String(b===s)));document.querySelector('#home-service-view').innerHTML=homeServiceView()}
 const p=e.target.closest('[data-portfolio-filter]');
 if(p){portfolioFilter=p.dataset.portfolioFilter;document.querySelectorAll('[data-portfolio-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===p)));document.querySelector('#portfolio-tiles').innerHTML=portfolioCards(portfolioFilter)}
 if(e.target.closest('#estimate-reset')){estimateSelection={};document.querySelectorAll('[data-estimate]').forEach(s=>s.value='');updateEstimate()}
});
document.addEventListener('change',e=>{
 const s=e.target.closest('[data-estimate]');if(!s)return;
 if(s.value==='')delete estimateSelection[s.dataset.estimate];else estimateSelection[s.dataset.estimate]=Number(s.value);
 updateEstimate();
});
function restoreEstimate(){
 document.querySelectorAll('[data-estimate]').forEach(s=>{if(estimateSelection[s.dataset.estimate]!==undefined)s.value=String(estimateSelection[s.dataset.estimate])});
 if(document.querySelector('#estimate-once')){updateEstimate();trackTariff()}
 applyEstimateContact();
}
let tariffFrame=0;
function trackTariff(){
 tariffFrame=0;
 const groups=[...document.querySelectorAll('.tariff-group')];
 if(!groups.length)return;
 const marker=window.innerWidth<=680?110:130;
 let current=groups[0].id;
 for(const g of groups)if(g.getBoundingClientRect().top<=marker)current=g.id;
 if(document.querySelector('#composeur')?.getBoundingClientRect().top<=marker)current='composeur';
 document.querySelectorAll('.tariff-nav a').forEach(a=>a.setAttribute('aria-current',String(a.hash==='#'+current)));
}
window.addEventListener('scroll',()=>{if(!tariffFrame&&document.querySelector('.tariff-group'))tariffFrame=requestAnimationFrame(trackTariff)},{passive:true});
window.addEventListener('resize',trackTariff);

let pendingEstimate=false;
document.addEventListener('click',e=>{if(e.target.closest('#estimate-contact')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey)pendingEstimate=true});
function applyEstimateContact(){
 const form=document.querySelector('#contact-form');
 if(!form||!pendingEstimate)return;
 pendingEstimate=false;
 const a=estimateSelection, lines=[];
 if(a.reseaux!==undefined)lines.push('Réseaux sociaux : '+plans[a.reseaux][0]+' ('+plans[a.reseaux][1]+' € / mois)');
 if(a.identite!==undefined)lines.push('Identité visuelle : '+identity[a.identite][0]+' ('+identity[a.identite][1]+' €)');
 if(a.web!==undefined)lines.push('Sites internet : '+web[a.web][0]+' ('+web[a.web][1]+' €)');
 if(lines.length&&form.elements.service){const chosen=Object.keys(a);form.elements.service.value=chosen.length===1?({reseaux:'Réseaux sociaux',identite:'Identité visuelle',web:a.web===0?'Refonte de site':'Création de site'})[chosen[0]]:'Autre'}
 if(lines.length&&form.elements.message)form.elements.message.value='Ma sélection indicative :\n'+lines.join('\n')+'\n\nMon projet : ';
}
