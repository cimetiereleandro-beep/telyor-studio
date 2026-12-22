/* Présentations éditoriales et maquettes de contenus sociaux */
const socialUniverses={
 sillage:{
  name:'Sillage',handle:'sillage.restaurant',sector:'Restaurant',theme:'sillage',monogram:'S',
  description:'Une identité chaleureuse pour raconter la carte de saison, l’ambiance de la salle et le travail en cuisine.',
  formats:{
   story:[
    ['sillage11/12622394.jpg','La carte de saison','Une assiette, une saison','Découvrez la carte du moment','Le plat du moment'],
    ['restaurant.jpg','À notre table','Une soirée chez Sillage','La salle vous accueille','La salle'],
    ['dessert.jpg','La touche sucrée','Le dessert du jour','À découvrir à la carte','Le dessert']
   ],
   feed:[
    ['sillage11/29843069.jpg','Dans l’assiette','La carte de saison','Une assiette de saison à découvrir à notre table. Retrouvez la carte du moment au restaurant.','Publication 1'],
    ['sillage11/31269844.jpg','En cuisine','La cuisine du jour','En cuisine, les suggestions évoluent avec les produits disponibles. Découvrez la sélection du jour.','Publication 2'],
    ['dessert.jpg','Desserts','La touche finale','Pour terminer le repas, découvrez la touche sucrée préparée par notre cuisine.','Publication 3']
   ],
   facebook:[['restaurant.jpg','Bienvenue chez Sillage','Votre table nous attend','Retrouvez l’ambiance de notre salle et la carte du moment.','Présentation de la salle']],
   reel:[['sillage11/5490968.jpg','En coulisses','Dans les cuisines','Découvrez les gestes et les assiettes de Sillage.','Couverture de Reel']]
  },
  calendar:[['Lundi','story','La carte de saison'],['Mercredi','feed','La cuisine du jour'],['Vendredi','facebook','Présentation de la salle'],['Dimanche','reel','En coulisses']]
 },
 'ligne-verte':{
  name:'Ligne Verte',handle:'ligneverte.jardins',sector:'Paysage',theme:'verte',monogram:'LV',
  description:'Une palette végétale et des images de jardins pour présenter les réalisations, les plantations et l’entretien.',
  formats:{
   story:[
    ['jardin3.jpg','Au jardin','Un jardin vivant','Découvrez nos aménagements','Le jardin'],
    ['plantations.jpg','Plantations','Les végétaux de saison','Des idées pour votre jardin','Les plantations'],
    ['jardin2.jpg','Conception','Lignes et perspectives','Explorez nos projets','La conception']
   ],
   feed:[
    ['jardin3.jpg','Aménagement','Un jardin vivant','Un jardin se découvre au fil des saisons. Ici, les volumes végétaux structurent les espaces de promenade.','Publication 1'],
    ['plantations.jpg','Végétal','Plantations de saison','Feuillages et floraisons se répondent. Découvrez comment nous choisissons les végétaux selon leur emplacement.','Publication 2'],
    ['jardin2.jpg','Conception','Lignes et perspectives','Chaque cheminement relie les espaces du jardin. Explorez les lignes qui guident cette composition.','Publication 3']
   ],
   facebook:[['jardin4.jpg','Ligne Verte','Votre jardin prend forme','Découvrez nos prestations de conception et d’entretien paysager.','Présentation des prestations']],
   reel:[['plantations.jpg','En pratique','Le jardin en mouvement','Une couverture pour présenter un projet paysager.','Couverture de Reel']]
  },
  calendar:[['Lundi','story','Un jardin vivant'],['Mercredi','feed','Plantations de saison'],['Vendredi','facebook','Présentation des prestations'],['Dimanche','reel','Le jardin en mouvement']]
 },
 aquafix:{
  name:'AquaFix',handle:'aquafix.plomberie',sector:'Plomberie',theme:'aqua',monogram:'AF',
  description:'Une direction technique aux tons cuivre pour rendre les prestations, les gestes et les conseils faciles à comprendre.',
  formats:{
   story:[
    ['aqua15/cuivre.jpg','Atelier','Le travail du cuivre','Découvrez notre savoir-faire','Le cuivre'],
    ['v9/aqua-robinet.jpg','Installation','Changer un robinet','Préparez votre projet de pose','La robinetterie'],
    ['aqua15/controle.jpg','Entretien','Les points à vérifier','Découvrez notre suivi des équipements','Le contrôle']
   ],
   feed:[
    ['aqua15/cuivre.jpg','Savoir-faire','Le travail du cuivre','Le cuivre demande un geste précis. Découvrez les matériaux présentés dans notre atelier.','Publication 1'],
    ['v9/aqua-robinet.jpg','Installation','Changer un robinet','Un nouveau mitigeur en perspective ? Préparons ensemble le choix du modèle et les conditions de pose.','Publication 2'],
    ['aqua15/controle.jpg','Entretien','Un bilan des équipements','Un bilan des équipements permet de préparer le suivi. Découvrez les points que nous examinons avec vous.','Publication 3']
   ],
   facebook:[['plomberie.jpg','AquaFix','Nos prestations de plomberie','Installation, entretien et recherche de fuite dans le secteur de Lyon.','Présentation de l’atelier']],
   reel:[['aqua15/controle.jpg','En atelier','Le geste technique','Une couverture consacrée au contrôle des équipements.','Couverture de Reel']]
  },
  calendar:[['Lundi','story','Le travail du cuivre'],['Mercredi','feed','Changer un robinet'],['Vendredi','facebook','Présentation de l’atelier'],['Dimanche','reel','Le geste technique']]
 }
};
const socialFormats={
 story:{name:'Story Instagram',short:'Stories',ratio:'portrait',description:'Une séquence verticale en trois écrans.'},
 feed:{name:'Carrousel Instagram',short:'Instagram',ratio:'square',description:'Trois visuels à parcourir dans le fil.'},
 facebook:{name:'Publication Facebook',short:'Facebook',ratio:'landscape',description:'Une publication pensée pour le fil Facebook.'},
 reel:{name:'Couverture de Reel',short:'Reels',ratio:'portrait',description:'Une couverture verticale pour identifier le contenu.'}
};
let socialBrand='sillage',socialFilter='all',socialModal=null;
const socialIcon=(name)=>{
 const paths={
  story:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>',
  feed:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="9" r="2"/><path d="m4 18 5-5 3 3 4-5 5 7"/>',
  facebook:'<path d="M14 21v-8h3l.5-4H14V7c0-1 .4-2 2-2h2V2.5c-1-.3-2.2-.5-3.5-.5C11 2 9 4.1 9 7v2H6v4h3v8"/>',
  reel:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M8 4l4 5m3-5 4 5m-8 3 5 3-5 3z"/>'
 };
 return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[name]+'</svg>';
};
function socialMock(brand,format,index=0){
 const u=socialUniverses[brand],frames=u.formats[format],f=frames[index],meta=socialFormats[format];
 const vertical=meta.ratio==='portrait';
 const art='<div class="social-art '+meta.ratio+'"><img src="/photos/'+f[0]+'" alt="" loading="lazy"><div class="art-wash"></div>'+
 (format==='story'?'<div class="story-progress">'+frames.map((_,i)=>'<i class="'+(i===index?'current':i<index?'past':'')+'"></i>').join('')+'</div><div class="story-account"><b>'+u.monogram+'</b><span>'+u.handle+'</span></div>':'')+
 (format==='reel'?'<div class="reel-badge">'+socialIcon('reel')+' Reel</div>':'')+
 '<div class="art-copy"><span class="art-kicker">'+f[1]+'</span><strong>'+f[2]+'</strong>'+(vertical?'<span class="art-brand">'+u.name+'</span>':'')+'</div></div>';
 if(vertical)return '<div class="social-mock vertical-mock theme-'+u.theme+'">'+art+'</div>';
 return '<div class="social-mock feed-mock theme-'+u.theme+'"><div class="mock-account"><b>'+u.monogram+'</b><div><strong>'+u.name+'</strong><small>'+(format==='facebook'?'Page Facebook':u.handle)+'</small></div></div>'+
 art+'<div class="mock-caption"><strong>'+u.name+'</strong> '+f[3]+'</div></div>';
}
function socialTeaser(){
 return '<section class="social-teaser home-section shell reveal" id="gestion-reseaux"><div class="social-teaser-copy"><div class="eyebrow">Gestion des réseaux sociaux</div><h2>Des contenus qui donnent envie de suivre.</h2><p>Stories, carrousels et publications sont conçus ensemble, puis organisés dans un calendrier éditorial adapté à votre activité.</p>'+link('/reseaux-sociaux','Explorer les exemples de gestion')+'</div>'+
 '<div class="teaser-mocks" aria-hidden="true"><div>'+socialMock('sillage','story',0)+'</div><div>'+socialMock('sillage','feed',0)+'</div></div></section>';
}
function socialGallery(brand,filter){
 return Object.keys(socialFormats).filter(f=>filter==='all'||filter===f).map(f=>{
  const m=socialFormats[f];
  return '<article class="social-card"><button type="button" class="social-preview" data-social-preview="'+f+'" data-brand="'+brand+'" aria-label="Agrandir '+m.name+' de '+socialUniverses[brand].name+'">'+
   '<div class="social-stage">'+socialMock(brand,f,0)+'</div><div class="social-card-info"><span class="format-icon">'+socialIcon(f)+'</span><div><strong>'+m.name+'</strong><small>'+m.description+'</small></div></div></button></article>';
 }).join('');
}
function socialCalendar(brand){
 const u=socialUniverses[brand];
 return '<div class="calendar-heading"><div class="eyebrow">Planification</div><h2>Une semaine de contenus.</h2><p>Exemple de calendrier à adapter aux temps forts et aux validations de votre activité.</p></div><div class="calendar-grid">'+
 u.calendar.map(([day,f,title])=>'<button type="button" data-social-preview="'+f+'" data-brand="'+brand+'"><span>'+day+'</span><b>'+socialIcon(f)+'</b><strong>'+title+'</strong><small>'+socialFormats[f].name+'</small></button>').join('')+'</div>';
}
function socialPage(){
 const requested=new URLSearchParams(location.search).get('univers');
 socialBrand=Object.hasOwn(socialUniverses,requested)?requested:'sillage';socialFilter='all';
 return '<section class="social-hero"><div class="shell social-hero-inner"><div><div class="eyebrow">Expertise du studio</div><h1>Gestion des réseaux sociaux.</h1><p>Une présence régulière, des formats adaptés à chaque réseau et une direction visuelle qui reflète votre activité.</p><div class="actions">'+btn('/services/reseaux','Découvrir la prestation',true)+btn('/contact','Parler de vos réseaux')+'</div></div><div class="social-hero-art">'+socialMock('sillage','story',0)+socialMock('sillage','facebook',0)+'</div></div></section>'+
 '<section class="shell social-workspace"><div class="social-section-head"><div class="eyebrow">Exemples de gestion</div><h2>Explorez les contenus.</h2><p>Choisissez un univers, puis ouvrez un format pour parcourir les visuels et lire les textes proposés.</p></div>'+
 '<div class="social-brand-tabs" role="group" aria-label="Choisir un univers">'+Object.entries(socialUniverses).map(([id,u])=>'<button type="button" data-social-brand="'+id+'" aria-pressed="'+(id===socialBrand)+'">'+u.name+'<small>'+u.sector+'</small></button>').join('')+'</div>'+
 '<div id="social-universe">'+socialWorkspace(socialBrand)+'</div></section>'+
 '<section class="social-process"><div class="shell"><div class="social-section-head"><div class="eyebrow">Gestion mensuelle</div><h2>Du contenu au suivi.</h2><p>Le périmètre et le rythme sont définis ensemble selon la formule retenue.</p></div><div class="social-process-grid">'+
 [['01','Préparer','Définir les sujets, les publics et le ton. Recueillir les informations et les visuels utiles.'],['02','Créer et valider','Rédiger les textes, composer les visuels et soumettre les contenus à votre validation.'],['03','Planifier','Organiser les dates et formats dans le calendrier, puis programmer selon les accès convenus.'],['04','Suivre','Examiner la portée, les interactions et les clics disponibles. Ajuster les prochains sujets avec vous.']].map(([n,t,d])=>'<article><h3>'+t+'</h3><p>'+d+'</p></article>').join('')+'</div></div></section>'+contactBand();
}
const socialReports={
 sillage:{daily:[160,220,190,310,270,360,310],interactions:94,clicks:37,note:'Les contenus autour de la carte attirent l’attention. Prévoir une nouvelle série sur les suggestions du moment.'},
 'ligne-verte':{daily:[110,150,180,210,190,260,220],interactions:72,clicks:29,note:'Les images de projets donnent un point de départ pour présenter les choix de plantation.'},
 aquafix:{daily:[95,135,125,175,160,210,180],interactions:48,clicks:21,note:'Les sujets pratiques invitent à expliquer les étapes d’une installation dans les prochains contenus.'}
};
function socialInsights(brand){
 const r=socialReports[brand],total=r.daily.reduce((a,b)=>a+b,0),max=Math.max(...r.daily);
 const days=['Lun.','Mar.','Mer.','Jeu.','Ven.','Sam.','Dim.'];
 const number=n=>new Intl.NumberFormat('fr-FR').format(n);
 return '<section class="social-report"><div class="report-copy"><div class="eyebrow">Suivi des performances</div><h2>Un bilan lisible.</h2><p>Exemple chiffré sur sept jours, avec des données simulées pour illustrer le suivi.</p>'+
 '<div class="report-kpis"><div><strong>'+number(total)+'</strong><span>Portée cumulée</span></div><div><strong>'+number(r.interactions)+'</strong><span>Interactions</span></div><div><strong>'+number(r.clicks)+'</strong><span>Clics</span></div></div></div>'+
 '<div class="report-chart"><strong>Portée par jour</strong><div class="report-bars" role="img" aria-label="Portée quotidienne de '+days.map((d,i)=>d+' '+r.daily[i]).join(', ')+'">'+r.daily.map((n,i)=>'<div><span class="report-bar" style="height:'+Math.round(n/max*100)+'%"></span><small>'+days[i]+'</small></div>').join('')+'</div><p>'+r.note+'</p></div></section>';
}
function socialWorkspace(brand){
 const u=socialUniverses[brand];
 return '<div class="social-universe-intro"><div><span class="eyebrow">Univers sélectionné</span><h3>'+u.name+'</h3></div><p>'+u.description+'</p></div>'+
 '<div class="social-filter" role="group" aria-label="Filtrer les formats">'+[['all','Tous les formats'],...Object.entries(socialFormats).map(([k,v])=>[k,v.short])].map(([k,n])=>'<button type="button" data-social-filter="'+k+'" aria-pressed="'+(k===socialFilter)+'">'+n+'</button>').join('')+'</div>'+
 '<div class="social-gallery" id="social-gallery">'+socialGallery(brand,socialFilter)+'</div><div class="social-calendar" id="social-calendar">'+socialCalendar(brand)+'</div>'+socialInsights(brand);
}
const caseNotes={
 sillage:[
  ['Site vitrine','Une entrée visuelle centrée sur la salle et la cuisine. La navigation donne accès à la carte, aux expériences et aux informations utiles.'],
  ['Carte interactive','Une couverture ouvrable et des pages à tourner distinguent les boissons, les entrées, les plats et les desserts. Les photos accompagnent chaque rubrique.'],
  ['Communication sociale','Les publications reprennent les tons chaleureux du restaurant et mettent en avant la carte, la salle et les temps forts.']
 ],
 'ligne-verte':[
  ['Site vitrine','Une composition aérée met les jardins au premier plan. Les prestations sont présentées avec des projets et des explications.'],
  ['Atelier de conception','Le plan permet de placer et modifier des éléments, puis de découvrir une vue à hauteur de regard du projet imaginé.'],
  ['Communication sociale','Les formats présentent les jardins, les plantations et les étapes de conception avec une palette végétale.']
 ],
 aquafix:[
  ['Site vitrine','Une direction technique aux tons cuivre met en valeur les équipements. Six fiches détaillent les prestations et leur déroulement.'],
  ['Guide de demande','Un assistant en grand distingue les urgences des interventions planifiées et propose des créneaux indicatifs.'],
  ['Communication sociale','Les contenus expliquent les gestes, les installations et l’entretien dans un univers graphique cohérent.']
 ]
};
function showcaseCards(filter='Tous'){
 return projects.filter((p,i)=>filter==='Tous'||sectors[i]===filter).map((p,i)=>
 '<article class="case-row"><a data-route class="case-photo" href="/realisations/'+p.slug+'">'+photo(p.image,'Univers de '+p.name)+'</a>'+
 '<div class="case-copy"><div class="eyebrow">Projet conceptuel · '+sectors[projects.indexOf(p)]+'</div><h2>'+p.name+'</h2><p>'+p.context+'</p>'+
 '<div class="case-highlight"><strong>Ce que nous avons conçu</strong><p>'+caseNotes[p.slug][0][1]+'</p></div>'+
 '<div class="case-actions">'+link('/realisations/'+p.slug,'Voir l’étude de cas')+'<a class="text-link" href="'+p.demo+'">Visiter le site</a></div></div></article>').join('');
}
function showcaseCase(p){
 return '<section class="shell case-story-hero"><div><a data-route class="back-link" href="/realisations">Toutes les réalisations</a><div class="eyebrow">Étude de cas · '+p.name+'</div><h1>'+p.name+'</h1><p>'+p.context+'</p>'+'<a class="button" href="'+p.demo+'">Visiter le site de démonstration</a>'+'</div><figure>'+photo(p.image,'Univers de '+p.name)+'</figure></section>'+
 '<section class="shell case-story-body"><div class="case-story-heading"><div class="eyebrow">Notre intervention</div><h2>Les choix de conception.</h2><p>'+p.goal+'</p></div>'+
 '<div class="case-notes">'+caseNotes[p.slug].map(([t,d],i)=>'<article><div><h3>'+t+'</h3><p>'+d+'</p></div></article>').join('')+'</div>'+
 '<div class="case-social"><div><div class="eyebrow">Gestion des réseaux sociaux</div><h2>Les contenus de '+p.name+'.</h2><p>Découvrez les stories, les publications et le calendrier associés à cet univers.</p>'+link('/reseaux-sociaux?univers='+p.slug,'Explorer les contenus sociaux')+'</div><div class="case-social-preview">'+socialMock(p.slug,'story',0)+'</div></div></section>'+contactBand();
}
function showSocialPreview(brand,format,index=0){
 if(!socialUniverses[brand]||!socialFormats[format])return;
 const frames=socialUniverses[brand].formats[format];
 if(!socialModal){
  socialModal=document.createElement('dialog');socialModal.className='social-dialog';socialModal.setAttribute('aria-label','Aperçu de la publication');document.body.append(socialModal);
  socialModal.addEventListener('close',()=>{socialModal.remove();socialModal=null;document.body.classList.remove('social-dialog-open')});
 }
 const dialog=socialModal;
 const draw=()=>{
  dialog.innerHTML='<div class="social-dialog-inner"><header><div><div class="eyebrow">'+socialUniverses[brand].name+'</div><h2>'+socialFormats[format].name+'</h2></div><button type="button" class="social-close" aria-label="Fermer l’aperçu">×</button></header>'+
   '<div class="dialog-body"><div class="dialog-art">'+socialMock(brand,format,index)+'</div><div class="dialog-notes"><div class="eyebrow">Aperçu du contenu</div><h3>'+frames[index][4]+'</h3><p class="dialog-caption">'+frames[index][3]+'</p><div class="dialog-controls"><button type="button" data-prev '+(index===0?'disabled':'')+'>Précédent</button><span>'+(index+1)+' / '+frames.length+'</span><button type="button" data-next '+(index===frames.length-1?'disabled':'')+'>Suivant</button></div><p class="dialog-format">'+socialFormats[format].description+'</p></div></div></div>';
  dialog.querySelector('.social-close').onclick=()=>dialog.close();
  dialog.querySelector('[data-prev]').onclick=()=>{if(index>0){index--;draw();dialog.querySelector(index>0?'[data-prev]':'[data-next]').focus()}};
  dialog.querySelector('[data-next]').onclick=()=>{if(index<frames.length-1){index++;draw();dialog.querySelector(index<frames.length-1?'[data-next]':'[data-prev]').focus()}};
 };
 draw();
 dialog.onkeydown=e=>{if(e.key==='ArrowRight'&&index<frames.length-1){e.preventDefault();index++;draw();dialog.querySelector('.social-close').focus()}else if(e.key==='ArrowLeft'&&index>0){e.preventDefault();index--;draw();dialog.querySelector('.social-close').focus()}};
 if(!dialog.open){dialog.showModal();document.body.classList.add('social-dialog-open')}
}
document.addEventListener('click',e=>{
 const brand=e.target.closest('[data-social-brand]');
 if(brand){
  socialBrand=brand.dataset.socialBrand;socialFilter='all';
  document.querySelectorAll('[data-social-brand]').forEach(b=>b.setAttribute('aria-pressed',String(b===brand)));
  document.querySelector('#social-universe').innerHTML=socialWorkspace(socialBrand);return;
 }
 const filter=e.target.closest('[data-social-filter]');
 if(filter){
  socialFilter=filter.dataset.socialFilter;
  document.querySelectorAll('[data-social-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===filter)));
  document.querySelector('#social-gallery').innerHTML=socialGallery(socialBrand,socialFilter);return;
 }
 const preview=e.target.closest('[data-social-preview]');
 if(preview)showSocialPreview(preview.dataset.brand,preview.dataset.socialPreview);
});
