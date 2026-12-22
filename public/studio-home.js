/* Accueil du studio */
const homeExpertises=[
 {id:'identite',name:'Identité visuelle',title:'Une marque que l’on reconnaît.',text:'Un logo, une palette et des typographies donnent à votre entreprise une signature cohérente. Nous préparons leurs déclinaisons pour que vos supports restent reconnaissables partout.',benefit:'Une identité claire aide vos prospects à vous retrouver et à vous distinguer.',items:'Création et modernisation de logo · Charte graphique · Déclinaisons',art:'identity'},
 {id:'reseaux',name:'Réseaux sociaux',title:'Une présence qui crée le lien.',text:'Nous concevons vos publications, stories et carrousels, puis organisons leur diffusion dans un calendrier éditorial. La validation et le suivi sont définis avec vous selon la formule retenue.',benefit:'Des contenus réguliers donnent à votre public des raisons de suivre votre activité et de découvrir vos offres.',items:'Instagram · Facebook · Stories · Calendrier et suivi',art:'social'},
 {id:'web',name:'Sites internet',title:'Un parcours qui mène au contact.',text:'Nous structurons vos pages autour de vos prestations, de vos réalisations et des informations utiles. Le site s’adapte aux mobiles et propose un parcours de contact adapté à votre activité.',benefit:'Une offre facile à comprendre et un contact accessible peuvent favoriser les demandes qualifiées.',items:'Site vitrine · Refonte · Navigation mobile · Formulaire de contact',art:'web'}
];
function identityArtwork(){
 return '<div class="identity-art" aria-hidden="true"><div class="identity-grid"></div><div class="identity-sheet"><svg viewBox="0 0 100 100" class="leaf-mark" fill="none"><path d="M50 86C18 69 14 42 17 17c27 5 42 24 33 69Z" fill="#c6d9a8"/><path d="M50 86C45 42 65 21 91 12c2 35-12 59-41 74Z" fill="#91aa74"/><path d="m50 86 23-45M50 86 32 41" stroke="#304836" stroke-width="2.5"/></svg><strong>Ligne Verte</strong><small>Jardins & paysages</small></div><div class="identity-palette"><i></i><i></i><i></i><i></i></div></div>';
}
function webArtwork(){
 return '<div class="web-art" aria-hidden="true"><div class="web-art-window"><div class="window-top"><i></i><i></i><i></i><span>sillage</span></div><div class="window-image"><img src="/photos/restaurant.jpg" alt="" loading="lazy"><div><small>Restaurant Sillage</small><strong>La cuisine<br>de saison.</strong></div></div><div class="window-bottom"><b>La carte</b><b>La salle</b><b>Réserver</b></div></div></div>';
}
function expertiseArtwork(type){
 if(type==='identity')return identityArtwork();
 if(type==='web')return webArtwork();
 return '<div class="social-artwork" aria-hidden="true"><div class="artwork-story">'+socialMock('sillage','story',0)+'</div><div class="artwork-feed">'+socialMock('sillage','feed',0)+'</div></div>';
}
function homeExpertisePanel(i){
 const e=homeExpertises[i];
 return '<div class="expertise-art-frame">'+expertiseArtwork(e.art)+'</div><div class="expertise-art-caption"><span>'+e.name+'</span><span>Exemple de création</span></div>';
}
function homeExpertiseList(i){
 return homeExpertises.map((e,j)=>'<div class="studio-expertise-item '+(i===j?'selected':'')+'"><button type="button" data-studio-expertise="'+j+'" aria-expanded="'+(i===j)+'" aria-controls="home-expertise-text-'+j+'"><strong>'+e.name+'</strong><b aria-hidden="true">'+(i===j?'−':'+')+'</b></button>'+
 '<div class="studio-expertise-text" id="home-expertise-text-'+j+'" '+(i===j?'':'hidden')+'><h3>'+e.title+'</h3><p>'+e.text+'</p><p class="expertise-benefit">'+e.benefit+'</p><small>'+e.items+'</small>'+link('/services/'+e.id,'Découvrir cette expertise')+'</div></div>').join('');
}
function homeProjectView(i){
 const p=projects[i];
 return '<a class="studio-project-photo" data-route href="/realisations/'+p.slug+'">'+photo(p.image,'Univers de '+p.name)+'</a>'+
 '<div class="studio-project-copy"><h3>'+p.name+'</h3><p>'+p.context+'</p><p>'+p.approach+'</p>'+link('/realisations/'+p.slug,'Voir l’étude de cas')+
 '<div class="studio-project-controls"><button type="button" data-studio-project="-1">Précédent</button><button type="button" data-studio-project="1">Suivant</button></div></div>';
}
let selectedHomeExpertise=0,selectedHomeProject=0;
function studioHome(){
 return '<section class="studio-hero"><div class="studio-hero-photo"><img src="/photos/atelier-creation.jpg" alt="Deux créatifs échangent autour de références visuelles" fetchpriority="high"></div>'+
 '<div class="shell studio-hero-content"><div class="studio-hero-copy"><div class="hero-kicker"><span class="live-dot"></span> Studio de communication digitale</div><h1>Faites grandir<br>votre <em>activité.</em></h1><p>Une identité reconnaissable, des réseaux vivants et un site qui facilite le contact. Telyor Studio crée des supports pensés pour attirer de nouveaux clients et soutenir vos ventes.</p>'+
 '<div class="actions">'+btn('/services','Découvrir nos expertises')+btn('/contact','Parler de votre projet',true)+'</div></div></div>'+
 '<div class="studio-hero-foot shell"><a href="#expertises-accueil">Explorer nos expertises</a></div></section>'+
 '<section class="studio-expertises shell" id="expertises-accueil"><div class="studio-section-heading"><div class="eyebrow">Nos expertises</div><h2>Trois leviers pour<br>votre développement.</h2><p>Chaque support joue un rôle dans le parcours de vos futurs clients, de la découverte de votre marque à la prise de contact.</p></div>'+
 '<div class="studio-expertise-layout"><div id="home-expertise-list">'+homeExpertiseList(selectedHomeExpertise)+'</div><figure class="home-art-panel" id="home-art-panel" aria-live="polite">'+homeExpertisePanel(selectedHomeExpertise)+'</figure></div></section>'+
 '<section class="studio-sales"><div class="shell studio-sales-inner"><div><div class="eyebrow">Votre objectif</div><h2>De la visibilité<br>aux ventes.</h2></div><div><p>Une communication cohérente peut aider vos prospects à comprendre votre offre, à s’en souvenir et à prendre contact. Ces demandes peuvent ensuite devenir des opportunités commerciales.</p>'+
 '<div class="sales-lines">'+[
 ['Être remarqué','Des visuels et des publications adaptés à votre public rendent votre activité plus identifiable.'],
 ['Inspirer confiance','Une identité et des pages claires présentent votre savoir-faire et vos réalisations.'],
 ['Faciliter le contact','Des appels à l’action et un formulaire simple orientent les visiteurs vers un premier échange.']
 ].map(([t,d],i)=>'<article><div><h3>'+t+'</h3><p>'+d+'</p></div></article>').join('')+'</div></div></div></section>'+
 '<section class="studio-social shell"><div class="studio-social-copy"><div class="eyebrow">Gestion des réseaux sociaux</div><h2>Des contenus prêts à raconter votre activité.</h2><p>Découvrez comment une story, un carrousel et une publication Facebook peuvent s’inscrire dans un même calendrier de communication.</p>'+link('/reseaux-sociaux','Explorer les exemples de gestion')+'</div>'+
 '<div class="studio-social-art" aria-hidden="true">'+socialMock('sillage','story',0)+socialMock('sillage','feed',0)+'</div></section>'+
 '<section class="studio-projects shell"><div class="studio-section-heading"><div class="eyebrow">Réalisations</div><h2>Des projets à explorer.</h2><p>Trois univers conceptuels illustrent les choix de conception du studio.</p></div>'+
 '<div class="studio-project-view" id="studio-project-view" aria-live="polite">'+homeProjectView(selectedHomeProject)+'</div><div class="section-end">'+link('/realisations','Toutes les réalisations')+'</div></section>'+
 '<section class="studio-method shell"><div class="studio-section-heading"><div class="eyebrow">Notre méthode</div><h2>Un accompagnement clair.</h2></div><div class="studio-method-lines">'+
 [['Écouter','Nous faisons le point sur votre activité, votre public et vos priorités.'],['Concevoir','Nous préparons une direction et des supports à valider ensemble.'],['Accompagner','Nous organisons la mise en place et le suivi convenu.']].map(([t,d],i)=>'<article><h3>'+t+'</h3><p>'+d+'</p></article>').join('')+'</div></section>'+
 '<section class="studio-faq shell" id="questions-frequentes"><div class="studio-section-heading"><div class="eyebrow">Questions fréquentes</div><h2>Avant de commencer.</h2></div><div class="faq-list">'+homeQuestions.map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')+'</div></section>'+
 '<section class="studio-contact"><div class="shell"><div class="eyebrow">Premier échange</div><h2>Parlons de votre activité.</h2><p>Présentez-nous vos objectifs pour choisir les supports les plus utiles à votre entreprise.</p>'+btn('/contact','Contacter Telyor Studio')+'</div></section>';
}
document.addEventListener('click',e=>{
 const expertise=e.target.closest('[data-studio-expertise]');
 if(expertise){
  selectedHomeExpertise=Number(expertise.dataset.studioExpertise);
  document.querySelectorAll('.studio-expertise-item').forEach((el,i)=>{
   const active=i===selectedHomeExpertise;el.classList.toggle('selected',active);
   el.querySelector('button').setAttribute('aria-expanded',String(active));el.querySelector('.studio-expertise-text').hidden=!active;
   el.querySelector('button b').textContent=active?'−':'+';
  });
  document.querySelector('#home-art-panel').innerHTML=homeExpertisePanel(selectedHomeExpertise);
 }
 const project=e.target.closest('[data-studio-project]');
 if(project){
  selectedHomeProject=(selectedHomeProject+Number(project.dataset.studioProject)+projects.length)%projects.length;
  const view=document.querySelector('#studio-project-view');view.innerHTML=homeProjectView(selectedHomeProject);
  view.querySelector('[data-studio-project="'+project.dataset.studioProject+'"]')?.focus({preventScroll:true});
 }
});
