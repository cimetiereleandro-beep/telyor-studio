const atlas=[
 {id:'ombres',name:'Le jardin des Ombres',type:'Jardin arboré',img:'v9/ligne-allee.jpg',alt:'Allée entre des haies et des arbres',area:'Jardin privé',plan:'naturel',desc:'Un jardin de promenade imaginé autour d’arbres existants. Une allée souple relie des espaces de repos et des massifs de sous-bois.',materials:'Pierre naturelle, couvre-sols et haies',focus:'Préserver les arbres et accompagner les zones d’ombre.',steps:['Repérer les arbres et les passages existants.','Tracer une promenade avec des pauses à l’ombre.','Composer les plantations par strates et prévoir leur suivi.']},
 {id:'cour',name:'La Cour Minérale',type:'Cour contemporaine',img:'jardin2.jpg',alt:'Cour minérale avec arbre et mur contemporain',area:'Cour de ville',plan:'cour',desc:'Une cour graphique où un arbre devient le point central. Les surfaces minérales prolongent l’architecture et dégagent un espace de séjour.',materials:'Dalles minérales, gravier et arbre isolé',focus:'Créer une perspective depuis la maison.',steps:['Étudier les vues et les accès de la cour.','Organiser les dalles autour de l’arbre.','Préciser les limites des plantations et les raccords.']},
 {id:'prairie',name:'La Prairie des Saisons',type:'Plantations naturalistes',img:'v9/ligne-prairie.jpg',alt:'Prairie fleurie sous des arbres',area:'Grand jardin',plan:'naturel',desc:'Une prairie de fleurs et de graminées pensée comme un paysage changeant. Des cheminements simples permettent de traverser les plantations.',materials:'Graminées, vivaces et chemin enherbé',focus:'Faire évoluer les floraisons au fil des saisons.',steps:['Observer l’exposition et les espaces disponibles.','Définir les zones de prairie et de passage.','Préparer un calendrier de suivi des plantations.']},
 {id:'terrasse',name:'La Terrasse des Lignes',type:'Terrasse urbaine',img:'v9/ligne-terrasse.jpg',alt:'Terrasse urbaine aménagée de plantations',area:'Terrasse urbaine',plan:'geometrique',desc:'Une terrasse urbaine organisée en bandes de plantation et espaces de circulation. Les bacs végétalisés dessinent des limites tout en conservant les vues.',materials:'Bacs, bois et plantations adaptées',focus:'Définir des zones de séjour et de passage.',steps:['Relever les accès et les contraintes de la terrasse.','Dessiner les bandes de plantation et les assises.','Valider les matériaux et les besoins d’entretien.']}
];
const params9=new URLSearchParams(location.search);
const atlasImage=document.querySelector('#atlas-image');
if(atlasImage){
 document.querySelectorAll('[data-atlas]').forEach(b=>b.addEventListener('click',()=>{
  const i=Number(b.dataset.atlas),p=atlas[i];atlasImage.src='/photos/'+p.img;atlasImage.alt=p.alt;
  document.querySelector('#atlas-caption').textContent=String(i+1).padStart(2,'0')+' / '+p.name;
  document.querySelector('#atlas-link').href='/demos/ligne-projet.html?projet='+p.id;
  document.querySelectorAll('[data-atlas]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
 }));
}
const planSvg=document.querySelector('#garden-plan');
if(planSvg){
 let layout='naturel';
 const descriptions={naturel:'Des courbes souples relient les espaces de repos aux massifs.',geometrique:'Des axes réguliers structurent les zones de plantation.',cour:'Une cour minérale s’organise autour d’un arbre central.'};
 const initial=params9.get('plan');if(Object.hasOwn(descriptions,initial))layout=initial;
 const tree=(x,y,r)=>'<g><circle cx="'+(x+3)+'" cy="'+(y+4)+'" r="'+r+'" fill="#829471" opacity=".3"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#b4c39a" stroke="#68805c" stroke-width="1.2"/><circle cx="'+x+'" cy="'+y+'" r="'+r*.63+'" fill="none" stroke="#879b70" stroke-width="1"/><path d="M'+(x-r*.7)+' '+y+'h'+r*1.4+' M'+x+' '+(y-r*.7)+'v'+r*1.4+'" stroke="#8ba078" stroke-width=".8"/></g>';
 const trees=[[82,117,27],[130,96,23],[521,105,30],[555,154,20],[76,332,26],[122,367,24],[478,354,25],[534,324,20]];
 function draw(){
  const show={};document.querySelectorAll('[data-layer]').forEach(b=>show[b.dataset.layer]=b.checked);
  const path=layout==='naturel'?'<path d="M295 122 C280 178 395 177 356 247 S221 316 271 401" fill="none" stroke="#a9977d" stroke-width="36"/><path d="M295 122 C280 178 395 177 356 247 S221 316 271 401" fill="none" stroke="#d9cdb5" stroke-width="30"/>':layout==='geometrique'?'<path d="M295 120V238H202V400 M295 238H450V315" fill="none" stroke="#cdbb9e" stroke-width="32" stroke-linejoin="round"/>':'<path d="M160 163H458V352H160Z" fill="url(#pave)" stroke="#ab9c81" stroke-width="2"/>';
  const beds=layout==='naturel'?'<path d="M45 85Q150 48 195 130T174 245Q93 267 45 226Z M409 174Q530 151 566 222L564 291Q458 318 403 272Z M147 314Q202 290 234 339L211 395H145Z" fill="url(#plant)" stroke="#829477"/>':layout==='geometrique'?'<g fill="url(#plant)" stroke="#829477"><rect x="48" y="160" width="116" height="128"/><rect x="400" y="157" width="160" height="55"/><rect x="400" y="332" width="160" height="62"/></g>':'<g fill="url(#plant)" stroke="#829477"><rect x="45" y="150" width="100" height="200"/><rect x="474" y="170" width="90" height="180"/></g>';
  planSvg.innerHTML='<defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#b9c3aa" stroke-width=".7"/></pattern><pattern id="plant" width="18" height="18" patternUnits="userSpaceOnUse"><rect width="18" height="18" fill="#d0d9b7"/><path d="M4 13l4-7m0 7l4-5m1 8l3-4" stroke="#839869" stroke-width="1.4"/></pattern><pattern id="pave" width="28" height="18" patternUnits="userSpaceOnUse"><rect width="28" height="18" fill="#d9cdb7"/><path d="M0 0H28V18H0ZM14 0V18" fill="none" stroke="#b3a38a" stroke-width="1"/></pattern></defs><rect width="600" height="440" fill="#e9ebd9"/><rect width="600" height="440" fill="url(#grid)"/><rect x="28" y="55" width="544" height="350" fill="none" stroke="#536c4d" stroke-width="2" stroke-dasharray="6 4"/>'+
   (show.plants?beds:'')+(show.paths?path:'')+(show.structure?'<g><rect x="190" y="58" width="215" height="67" fill="#c6c7b7" stroke="#6b7061" stroke-width="2"/><path d="M202 68H392V112H202Z M254 68V112 M325 68V112" fill="none" stroke="#888c7a"/><rect x="235" y="126" width="115" height="28" fill="url(#pave)" stroke="#a79a83"/></g>':'')+
   (show.plants?(layout==='cour'?tree(310,250,42)+trees.filter((_,i)=>i<4).map(t=>tree(...t)).join(''):trees.map(t=>tree(...t)).join('')):'')+
   '<g fill="#4a6047" font-family="monospace" font-size="12"><text x="28" y="32">PLAN D’INTENTION</text><text x="550" y="25">N</text><path d="M555 47l-7-16h14z"/><text x="28" y="426">LIGNE VERTE / '+layout.toUpperCase()+'</text></g>';
  document.querySelector('#plan-description').textContent=descriptions[layout];
  document.querySelectorAll('[data-plan]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.plan===layout)));
 }
 document.querySelectorAll('[data-plan]').forEach(b=>b.addEventListener('click',()=>{layout=b.dataset.plan;draw()}));
 document.querySelectorAll('[data-layer]').forEach(b=>b.addEventListener('change',draw));draw();
}
const dossier=document.querySelector('#project-dossier');
if(dossier){
 const p=atlas.find(x=>x.id===params9.get('projet'))||atlas[0];
 dossier.innerHTML='<section class="l9-wrap l9-section"><a class="link" href="/demos/paysagiste.html#atlas">← Retour à l’atlas</a><div class="l9-intro"><div><span class="kicker">Dossier / '+p.type+'</span><h1>'+p.name+'.</h1></div></div><div class="l9-dossier"><figure><img src="/photos/'+p.img+'" alt="'+p.alt+'"><figcaption></figcaption></figure><div><h2>Le projet.</h2><p>'+p.desc+'</p><dl class="l9-facts"><div><dt>Lieu</dt><dd>'+p.area+'</dd></div><div><dt>Palette</dt><dd>'+p.materials+'</dd></div><div><dt>Intention</dt><dd>'+p.focus+'</dd></div></dl><a class="button filled" href="/demos/paysagiste.html?plan='+p.plan+'#atelier">Explorer le plan ↗</a></div></div></section><section class="l9-section l9-services"><div class="l9-wrap"><span class="kicker">Conception</span><h2>Les étapes du dossier.</h2><div class="l9-service-grid">'+p.steps.map((s,i)=>'<article><span class="kicker">0'+(i+1)+'</span><h3>'+s+'</h3></article>').join('')+'</div></div></section><section class="l9-section l9-wrap"><span class="kicker">Atlas</span><h2>Autres jardins.</h2><div class="l9-other">'+atlas.filter(x=>x!==p).map(x=>'<a href="/demos/ligne-projet.html?projet='+x.id+'"><img src="/photos/'+x.img+'" alt="'+x.alt+'"><h3>'+x.name+' ↗</h3></a>').join('')+'</div></section>';
}
const reviews=[
 [5,'Le plan nous a aidés à mieux imaginer les espaces du jardin.','Claire B.'],
 [5,'Les plantations ont été choisies avec soin pour notre exposition.','Marc L.'],
 [4,'Nous avons apprécié les explications sur l’entretien des massifs.','Sarah D.'],
 [5,'Le dossier rendait les circulations très faciles à comprendre.','Paul R.'],
 [5,'La palette de matériaux répondait bien à nos envies.','Ana V.']
];
if(document.querySelector('#l9-quote')){
 let n=0;function draw(){const [score,quote,name]=reviews[n];document.querySelector('#l9-review-stars').textContent='★'.repeat(score)+'☆'.repeat(5-score);document.querySelector('#l9-review-stars').setAttribute('aria-label',score+' sur 5');document.querySelector('#l9-quote').textContent='« '+quote+' »';document.querySelector('#l9-cite').textContent=name+' · '+score+'/5';document.querySelector('#l9-count').textContent=(n+1)+' / '+reviews.length}
 document.querySelectorAll('[data-review]').forEach(b=>b.onclick=()=>{n=(n+Number(b.dataset.review)+reviews.length)%reviews.length;draw()});draw();
}
const contact9=document.querySelector('#l9-contact');if(contact9)contact9.onsubmit=e=>{e.preventDefault();document.querySelector('#l9-result').textContent='Aperçu préparé. Aucune demande n’a été envoyée.'};
