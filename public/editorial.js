/* Contenus éditoriaux des pages de prestations */
const serviceEditorial={
 reseaux:{
  headline:'Une voix qui vous ressemble.',
  intro:'Nous préparons une présence sociale régulière, adaptée à votre activité et au temps dont vous disposez.',
  photo:'reseaux.jpg',alt:'Une personne prépare des contenus sur son téléphone',
  purpose:'Faire connaître votre activité avec des contenus utiles, reconnaissables et publiés à un rythme défini ensemble.',
  blocks:[
   ['01','Définir les sujets','Nous identifions vos publics, les réseaux pertinents et les thèmes à raconter. Une ligne éditoriale précise le ton et les formats.'],
   ['02','Créer les contenus','Nous préparons les textes, les visuels et les stories à partir de vos informations et des ressources disponibles. Chaque contenu est soumis à validation.'],
   ['03','Planifier et suivre','Le calendrier organise les publications. Selon la formule, nous accompagnons la programmation et présentons les statistiques disponibles.']
  ],
  deliver:['Une ligne éditoriale adaptée','Un calendrier de publications','Des visuels et textes prêts à diffuser','Un bilan selon la formule retenue'],
  faq:[['Faut-il déjà avoir des comptes ?','Nous pouvons partir de vos comptes existants ou définir ensemble ceux à ouvrir. Les accès restent sous votre contrôle.'],['Qui valide les publications ?','Vous validez les contenus avant leur diffusion. Le rythme et le mode de validation sont convenus au départ.'],['Quels indicateurs peut-on suivre ?','La portée, les interactions et les clics peuvent aider à comprendre les contenus. Les données disponibles varient selon le réseau.']],
  example:'sillage'
 },
 identite:{
  headline:'Une identité que l’on reconnaît.',
  intro:'Nous construisons un univers graphique adapté à votre activité, de la première direction visuelle aux supports du quotidien.',
  photo:'atelier-identite.jpg',alt:'Des créatifs travaillent sur des supports graphiques dans un atelier',
  purpose:'Donner à votre marque des repères visuels cohérents et faciles à réutiliser sur ses différents supports.',
  blocks:[
   ['01','Chercher une direction','Nous échangeons sur votre activité, votre public et vos références. Une sélection d’ambiances permet de choisir une direction graphique.'],
   ['02','Construire les éléments','Logo, couleurs et typographies sont conçus ensemble. Nous vérifions leur lisibilité sur différents formats.'],
   ['03','Préparer les usages','Les déclinaisons convenues et les règles essentielles sont regroupées pour faciliter l’utilisation de votre identité.']
  ],
  deliver:['Une direction graphique','Un logo et ses déclinaisons convenues','Une palette et des typographies','Des repères d’utilisation'],
  faq:[['Peut-on conserver notre logo ?','Oui. Une harmonisation peut s’appuyer sur votre logo actuel et clarifier les couleurs, les typographies et les usages.'],['Quels fichiers sont remis ?','Les formats et déclinaisons sont définis avant la création, selon les supports sur lesquels vous souhaitez les utiliser.'],['Comment choisir une direction ?','Nous comparons des références et des pistes à partir de votre activité, puis vous validez la direction retenue.']],
  example:'ligne-verte'
 },
 web:{
  headline:'Un site qui facilite le premier contact.',
  intro:'Nous concevons des sites vitrines qui présentent clairement votre activité sur ordinateur, tablette et téléphone.',
  photo:'web.jpg',alt:'Un ordinateur portable sur un bureau de création',
  purpose:'Aider vos visiteurs à comprendre vos prestations, trouver les informations utiles et vous contacter simplement.',
  blocks:[
   ['01','Organiser les pages','Nous recensons les informations utiles et définissons une structure claire. Les textes et les images sont préparés avec vous.'],
   ['02','Concevoir et intégrer','La mise en page s’adapte aux écrans. Nous travaillons la hiérarchie des contenus, la navigation et les moyens de contact.'],
   ['03','Vérifier et préparer la mise en ligne','Nous vérifions les liens, l’affichage mobile et les formulaires prévus. Les modalités d’hébergement et de suivi sont définies ensemble.']
  ],
  deliver:['Une structure de pages définie','Un design adapté aux écrans','Les pages et contacts convenus','Une vérification avant mise en ligne'],
  faq:[['De quoi avons-nous besoin au départ ?','Vos coordonnées, vos prestations, vos textes et les images que vous êtes autorisé à utiliser constituent une bonne base. Nous pouvons organiser les éléments disponibles.'],['Le domaine et l’hébergement sont-ils inclus ?','Ils sont généralement séparés des prestations de création. Les choix et coûts sont précisés avant la mise en ligne.'],['Le site pourra-t-il évoluer ?','La structure peut être pensée pour accueillir de nouvelles pages. Les modalités de modification et de suivi sont à définir selon le projet.']],
  example:'aquafix'
 }
};
function serviceDetail(id){
 const s=serviceSpecs.find(x=>x.id===id),d=serviceEditorial[id];
 if(!s||!d)return serviceOverview();
 const p=projects.find(x=>x.slug===d.example);
 return '<article class="service-story"><section class="service-story-hero shell"><div class="service-story-intro"><a data-route class="back-link" href="/services">Toutes les expertises</a><div class="eyebrow">'+s.name+'</div><h1>'+d.headline+'</h1><p>'+d.intro+'</p>'+btn('/contact','Parler de ce service')+'</div><figure class="story-visual" style="view-transition-name:service-photo-'+id+'">'+photo(d.photo,d.alt)+'</figure></section>'+
 (id==='identite'?identityServices():'')+
 '<section class="story-section shell reveal"><div class="story-section-title"><div class="eyebrow">Votre objectif</div><h2>À quoi sert cette prestation ?</h2></div><p class="story-lead">'+d.purpose+'</p></section>'+
 '<section class="story-section shell reveal"><div class="eyebrow">Notre intervention</div><h2>Les étapes de création.</h2><div class="story-steps">'+d.blocks.map(([n,t,b])=>'<article><h3>'+t+'</h3><p>'+b+'</p></article>').join('')+'</div></section>'+
 '<section class="story-section shell story-deliver reveal"><div><div class="eyebrow">Les livrables</div><h2>Ce que vous retrouvez.</h2><p>Le périmètre exact est défini avec vous avant le démarrage.</p></div><ul>'+d.deliver.map(x=>'<li>'+x+'</li>').join('')+'</ul></section>'+
 (id==='reseaux'?'<section class="shell social-service-link">'+link('/reseaux-sociaux','Explorer les exemples de gestion')+'</section>':'')+
 '<section class="story-section shell reveal"><div class="story-example"><div>'+sectionTitle('En pratique','Découvrir '+p.name,'Un projet conceptuel pour illustrer cette expertise. '+p.context)+link('/realisations/'+p.slug,'Voir l’étude de cas')+'</div>'+photo(p.image,'Univers du projet fictif '+p.name)+'</div></section>'+
 '<section class="story-section shell reveal">'+sectionTitle('Questions fréquentes','À propos de ce service.')+'<div class="faq-list">'+d.faq.map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')+'</div></section>'+
 '<section class="story-section shell reveal"><div class="eyebrow">Explorer aussi</div><nav class="expertise-nav" aria-label="Autres expertises">'+serviceSpecs.filter(x=>x.id!==id).map(x=>'<a data-route href="/services/'+x.id+'">'+x.name+arrow+'</a>').join('')+'</nav></section></article>'+contactBand();
}
function humanStudio(){
 return '<section class="human-studio shell home-section reveal"><div class="human-studio-grid"><figure>'+photo('atelier-planification.jpg','Deux personnes organisent des références visuelles sur une table')+'</figure><div>'+sectionTitle('Une approche collaborative','La création commence par vous.','Votre métier, vos clients et vos idées donnent le point de départ. Nous échangeons sur vos priorités pour choisir les supports qui ont du sens pour votre activité.')+'<p>Vous gardez la main sur les validations. Nous organisons les étapes et les contenus pour que chacun sache ce qui est prévu.</p>'+link('/services#studio','Découvrir notre méthode')+'</div></div></section>';
}
const homeQuestions=[
 ['Je n’ai pas encore de logo ni de site. Par où commencer ?','Nous pouvons commencer par clarifier votre activité et votre public, puis définir une identité visuelle. Un site vitrine et des contenus sociaux peuvent ensuite reprendre cette direction.'],
 ['Puis-je demander seulement une partie des prestations ?','Oui. Les trois domaines peuvent être abordés séparément. Présentez votre besoin pour définir les supports et les livrables utiles.'],
 ['Comment validez-vous les contenus avant publication ?','Le calendrier et les contenus sont préparés pour votre validation. Le rythme des échanges est convenu ensemble selon la prestation.'],
 ['Que faut-il fournir pour créer un site ?','Préparez vos coordonnées, la description de vos services et les photos ou textes dont vous disposez. Nous préciserons les éléments manquants et les droits d’utilisation.'],
 ['Comment savoir si les réseaux sociaux fonctionnent ?','La portée, les interactions et les clics donnent des indications selon les données disponibles. Le suivi prévu dépend de la formule choisie.'],
 ['Combien de temps faut-il prévoir ?','Le délai dépend du nombre de supports, de la disponibilité des contenus et des validations. Un calendrier est à définir après le premier échange.'],
 ['Les projets de votre portfolio sont-ils des clients réels ?','Sillage, Ligne Verte et AquaFix sont des entreprises fictives. Leurs sites et publications illustrent les possibilités du studio.']
];
function navigateEditorial(url){
 const change=()=>{
  history.pushState({},'',url.pathname+url.search+url.hash);
  render();
  window.scrollTo({top:0,left:0,behavior:'instant'});
  if(url.hash)document.getElementById(url.hash.slice(1))?.scrollIntoView();
  else document.querySelector('#main').focus({preventScroll:true});
 };
 const serviceRoute=location.pathname.startsWith('/services')||url.pathname.startsWith('/services');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(!reduced&&document.startViewTransition){
  document.startViewTransition(change);
 }else{
  change();
  if(!reduced){
   const main=document.querySelector('#main');
   main.classList.remove('story-enter');
   requestAnimationFrame(()=>{main.classList.add('story-enter')});
  }
 }
}

function identityServices(){
 return '<section class="identity-services shell"><div><div class="eyebrow">Création graphique</div><h2>Du logo à votre identité.</h2><p>Choisissez les éléments utiles à votre activité et à vos supports.</p>'+link('/tarifs#identite','Consulter les tarifs identité')+'</div><div class="identity-services-list">'+[
  ['Création de logo','Recherche de pistes graphiques, choix d’une forme et d’une typographie, puis préparation des versions convenues.'],
  ['Modernisation de logo','Évolution de votre logo existant pour améliorer sa lisibilité et l’adapter aux usages numériques.'],
  ['Charte et harmonisation','Palette, typographies et règles d’utilisation pour garder une image cohérente sur vos supports.'],
  ['Déclinaisons','Adaptation de l’identité aux formats convenus, notamment les profils sociaux et les supports de communication.']
 ].map(([t,d],i)=>'<article><div><h3>'+t+'</h3><p>'+d+'</p></div></article>').join('')+'</div></section>';
}
