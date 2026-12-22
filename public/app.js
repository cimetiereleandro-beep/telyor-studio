const projects=[
 {slug:'sillage',name:'Sillage',type:'Site internet et réseaux sociaux',image:'restaurant.jpg',demo:'/demos/restaurant.html',context:'Un restaurant fictif qui propose une cuisine de saison.',goal:'Mettre en valeur la salle et rendre la carte accessible.',approach:'Une direction chaleureuse associe des photographies de salle et de cuisine à une présentation claire de la carte.',items:['Site vitrine responsive','Présentation de la carte','Calendrier et publications sociales']},
 {slug:'ligne-verte',name:'Ligne Verte',type:'Site internet et réseaux sociaux',image:'jardin3.jpg',demo:'/demos/paysagiste.html',context:'Un paysagiste fictif qui conçoit et entretient des jardins.',goal:'Présenter les aménagements et faciliter une première prise de contact.',approach:'Les photographies de jardins occupent une place centrale. Les contenus expliquent la conception, les plantations et l’entretien.',items:['Site vitrine responsive','Galerie de jardins','Calendrier et publications sociales']},
 {slug:'aquafix',name:'AquaFix',type:'Site internet et réseaux sociaux',image:'cuivre.jpg',demo:'/demos/plombier.html',context:'Une entreprise fictive de plomberie et d’entretien.',goal:'Expliquer les interventions et simplifier la présentation d’un besoin.',approach:'Une direction sobre met en avant les gestes techniques, les équipements et les étapes d’intervention.',items:['Site vitrine responsive','Présentation des interventions','Calendrier et publications sociales']}
];
const editorial={
 sillage:[
  ['assiette.jpg','La carte de saison','Présenter un plat du moment et les produits qui le composent.','Lundi'],
  ['restaurant.jpg','La salle vous accueille','Faire découvrir l’ambiance du restaurant et inviter à consulter la carte.','Mercredi'],
  ['assiette2.jpg','Un déjeuner à partager','Mettre en avant une suggestion de déjeuner.','Vendredi']],
 'ligne-verte':[
  ['jardin3.jpg','Un jardin vivant','Présenter un aménagement et ses différents massifs.','Lundi'],
  ['plantations.jpg','Les plantations de saison','Partager une sélection de végétaux adaptés au jardin.','Mercredi'],
  ['jardin2.jpg','Un cheminement naturel','Expliquer le choix des matériaux et des lignes du jardin.','Vendredi']],
 aquafix:[
  ['cuivre.jpg','Le geste du plombier','Montrer une étape de préparation du cuivre.','Lundi'],
  ['plomberie.jpg','Installation sanitaire','Présenter le déroulement d’une installation.','Mercredi'],
  ['cuivre.jpg','Conseils d’entretien','Expliquer les signes qui invitent à faire vérifier une installation.','Vendredi']]
};
const captions={
 sillage:[
  'La carte change au fil des saisons. Découvrez les légumes du moment et les assiettes imaginées pour les mettre en valeur.',
  'Une table chaleureuse, de la lumière et le plaisir de se retrouver. Découvrez l’ambiance de Sillage.',
  'Une pause déjeuner à partager ? Retrouvez nos suggestions du jour sur la carte.'],
 'ligne-verte':[
  'Un jardin se découvre au fil des saisons. Voici comment les massifs structurent cet espace de promenade.',
  'Feuillages, floraisons et formes végétales se répondent. Découvrez notre sélection pour les plantations de saison.',
  'Un cheminement bien pensé relie les différents espaces du jardin. Revenons sur les matériaux et les lignes du projet.'],
 aquafix:[
  'La préparation d’un tube de cuivre demande précision. Découvrez une étape de notre travail d’installation.',
  'Un équipement sanitaire bien installé commence par une préparation soignée. Voici les étapes à prévoir.',
  'Une fuite ou une baisse de débit mérite une vérification. Pensez à faire contrôler vos installations.']
};
const routes=[['/','Accueil'],['/services','Services'],['/reseaux-sociaux','Réseaux sociaux'],['/realisations','Réalisations'],['/tarifs','Tarifs']];
const arrow='';
const brand='<a class="brand" href="/" data-route aria-label="Telyor Studio, accueil"><img class="symbol" src="/assets/symbol-white.png" alt=""><img class="wordmark" src="/assets/wordmark-white.png" alt="Telyor Studio"></a>';
const btn=(url,label,light=false)=>'<a data-route class="button '+(light?'light':'')+'" href="'+url+'">'+label+arrow+'</a>';
const link=(url,label)=>'<a data-route class="text-link" href="'+url+'">'+label+arrow+'</a>';
const intro=(index,title,desc)=>'<section class="shell page-intro"><div class="eyebrow">'+index+'</div><h1>'+title+'</h1><p>'+desc+'</p></section>';
function card(p){return '<a data-route class="project-card" href="/realisations/'+p.slug+'"><div class="project-image"><img src="/photos/'+p.image+'" alt="Photographie illustrative de '+p.name+'"></div><div class="project-meta"><h3>'+p.name+'</h3>'+arrow+'</div><div class="project-sub">'+p.type+'</div><span class="tag">Projet conceptuel</span></a>'}
function cards(){return '<div class="project-grid">'+projects.map(card).join('')+'</div>'}
function previousHome(){return `<section class="kinetic-hero" aria-labelledby="hero-title">
<div class="hero-stage shell">
<div class="kinetic-copy"><div class="hero-kicker"><span class="live-dot"></span> Studio de communication digitale</div>
<h1 id="hero-title"><span>Donnez une</span><span>nouvelle dimension</span><span>à votre entreprise<span class="hero-period">.</span></span></h1>
<p>Identité visuelle, réseaux sociaux et sites internet. Une présence digitale construite autour de votre activité.</p>
<div class="actions">`+btn('/services','Découvrir nos services')+btn('/realisations','Voir les réalisations',true)+`</div></div>
<div class="kinetic-art" aria-hidden="true">
<div class="art-depth"><svg class="contours" viewBox="0 0 540 500" preserveAspectRatio="xMidYMid meet">
<g class="contour-lines" fill="none" stroke="#767977" stroke-width="1">
<path d="M22 238L273 32H513L263 238Z M22 252L273 46H513L263 252Z M22 266L273 60H513L263 266Z M22 280L273 74H513L263 280Z M22 294L273 88H513L263 294Z M22 308L273 102H513L263 308Z M22 322L273 116H513L263 322Z M22 336L273 130H513L263 336Z M22 350L273 144H513L263 350Z M22 364L273 158H513L263 364Z M22 378L273 172H513L263 378Z M22 392L273 186H513L263 392Z M22 406L273 200H513L263 406Z M22 420L273 214H513L263 420Z"/>
</g></svg></div>
<div class="art-mark"><img src="/assets/symbol-white.png" alt=""></div>

</div></div>
<div class="hero-bottom shell"><span><i></i> Telyor Studio</span><a href="#domaines" class="scroll-cue">Défiler pour explorer </a><span class="hero-edition">Communication / Création</span></div>
</section>
<div class="service-strip" id="domaines"><div class="shell strip-inner"><a class="strip-item" data-route href="/services#reseaux"><b>01</b> Réseaux sociaux</a><i class="strip-sep"></i><a class="strip-item" data-route href="/services#identite"><b>02</b> Identité visuelle</a><i class="strip-sep"></i><a class="strip-item" data-route href="/services#web"><b>03</b> Sites internet</a></div></div>
<section class="shell section reveal"><div class="section-head"><div><div class="eyebrow">Portfolio / 01—03</div><h2>Projets choisis</h2></div>`+link('/realisations','Explorer les réalisations')+`</div>`+cards()+`</section>
<section class="dark-band reveal"><div class="shell section studio-call"><div><div class="eyebrow">Le studio</div><h2>Une approche précise et créative.</h2></div><div><p>Nous concevons des supports qui partagent une même direction, de l’identité de marque au site vitrine. Chaque projet commence par une écoute attentive de vos besoins.</p>`+link('/services#studio','Découvrir notre approche')+`</div></div></section>`+contactBand()}
function contactBand(){return '<section class="shell section"><div class="section-head"><div><div class="eyebrow">Premier échange</div><h2>Parlons de votre projet.</h2></div>'+btn('/contact','Contacter le studio')+'</div></section>'}
function studio(){return intro('Le studio','Une communication pensée pour vous.','Telyor Studio accompagne les entreprises, indépendants et professionnels dans la construction de leur présence en ligne.')+'<div class="shell page-body"><div class="price-grid">'+[['01 / Créativité','Des supports visuels adaptés à votre activité et à votre univers.'],['02 / Cohérence','Une direction commune pour vos contenus, votre identité et votre site.'],['03 / Accompagnement','Des échanges pour définir les priorités, valider les propositions et ajuster le périmètre.']].map(x=>'<article class="price-card"><h3>'+x[0]+'</h3><p class="fine">'+x[1]+'</p></article>').join('')+'</div></div>'+contactBand()}
const plans=[['Essentiel',119,['4 publications et 4 stories par mois','Visuels et rédaction','Programmation et gestion d’un compte']],['Visibilité',199,['8 publications et 8 stories par mois','Visuels, rédaction et calendrier éditorial','Instagram et Facebook','Bilan statistique mensuel']],['Premium',299,['12 publications et 12 stories par mois','Visuels et rédaction','Calendrier éditorial complet','Instagram et Facebook','Suivi statistique et modération simple']]];
const identity=[['Modernisation de logo',79,'Adaptation d’un logo existant.'],['Création de logo',129,'Proposition de logo et déclinaisons convenues.'],['Harmonisation visuelle',179,'Couleurs, typographies et principaux supports.']];
const web=[['Refonte de site',199,'Présentation et structure d’un site existant.'],['Site vitrine une page',299,'Présentation de l’activité, des services et du contact.'],['Site vitrine multipages',499,'Plusieurs pages définies dans la proposition de prestation.']];
function priceCards(items,monthly=false){return '<div class="price-grid">'+items.map(x=>'<article class="price-card '+(monthly&&x[0]==='Visibilité'?'featured':'')+'"><h3>'+x[0]+'</h3><div class="price">'+(monthly?'':'<small>À partir de </small>')+x[1]+' € '+(monthly?'<small>/ mois</small>':'')+'</div>'+(monthly?'<ul>'+x[2].map(v=>'<li>'+v+'</li>').join('')+'</ul>':'<p>'+x[2]+'</p>')+link('/contact','Parler du projet')+'</article>').join('')+'</div>'}
function studioApproach(){
 return '<section class="studio-approach" id="studio"><div><div class="eyebrow">Le studio</div><h2>Notre approche.</h2><p>Telyor Studio accompagne les professionnels dans la création de leur présence digitale. Chaque mission commence par une compréhension de votre activité et de vos priorités.</p></div><div class="approach-steps">'+[
 ['Écouter','Clarifier votre activité, votre public et les supports dont vous avez besoin.'],
 ['Concevoir','Définir une direction visuelle et éditoriale adaptée à votre projet.'],
 ['Accompagner','Valider les contenus ensemble et organiser leur mise en place.']
 ].map(([t,d],i)=>'<article><div><h3>'+t+'</h3><p>'+d+'</p></div></article>').join('')+'</div></section>';
}
function previousServiceOverview(){return intro('Nos services','Une présence digitale cohérente.','Découvrez les trois domaines du studio, leur méthode et les supports que nous pouvons concevoir ensemble.')+
 '<div class="shell page-body service-overview">'+studioApproach()+[
 ['01','reseaux','Réseaux sociaux','Construire une présence régulière avec des contenus adaptés à votre activité.','Nous préparons un calendrier éditorial, rédigeons les textes et créons des visuels harmonisés. La gestion des comptes et le suivi dépendent du forfait retenu.',['Calendrier éditorial','Publications et stories','Suivi mensuel selon le forfait'],'social'],
 ['02','identite','Identité visuelle','Donner à votre activité une signature graphique reconnaissable.','Nous définissons une direction visuelle à partir de votre positionnement. Logo, couleurs et typographies sont pensés ensemble pour faciliter leur utilisation sur vos supports.',['Logo et déclinaisons convenues','Palette et typographies','Principaux supports graphiques'],'identity'],
 ['03','web','Sites internet','Présenter votre activité dans un site vitrine clair et adapté aux mobiles.','Nous structurons les informations, concevons les pages et préparons les moyens de contact. Le nombre de pages et les fonctionnalités sont précisés dans la proposition de prestation.',['Structure des pages','Mise en page responsive','Parcours de contact'],'web']
 ].map(([n,id,t,lead,d,items,art])=>'<section class="service-feature" id="'+id+'"><div class="service-copy"><div class="index">'+n+' / '+t+'</div><h2>'+t+'</h2><p class="service-lead">'+lead+'</p><p>'+d+'</p><ul>'+items.map(x=>'<li>'+x+'</li>').join('')+'</ul>'+link('/tarifs#'+id,'Voir les tarifs')+'</div><div class="service-visual '+art+'">'+serviceArt(art)+'</div></section>').join('')+management()+'</div>'+contactBand()}
function serviceArt(type){
 const image={social:'reseaux.jpg',identity:'identite.jpg',web:'web.jpg'}[type];
 const alt={social:'Utilisation des réseaux sociaux sur téléphone',identity:'Supports graphiques et papeterie de marque',web:'Interface web sur ordinateur'}[type];
 return '<img src="/photos/'+image+'" alt="'+alt+'" loading="lazy">';
}
function management(){return socialTeaser()}
function editorContent(slug){
 return '<div class="editor-grid">'+editorial[slug].map(([img,title,desc,day])=>'<article class="editor-card"><img src="/photos/'+img+'" alt="'+title+'" loading="lazy"><div><p class="editor-day">'+day+'</p><h3>'+title+'</h3><p>'+desc+'</p><blockquote>'+captions[slug][editorial[slug].findIndex(x=>x[1]===title)]+'</blockquote></div></article>').join('')+'</div>';
}
function tariffPage(){
 const groups=[
  {id:'reseaux',name:'Réseaux sociaux',title:'Une présence régulière.',desc:'Forfaits mensuels pour la création, la planification et la gestion des contenus.',items:plans,monthly:true,n:'01',note:'Les comptes et délais de validation sont convenus avant démarrage. Le budget publicitaire est exclu.'},
  {id:'identite',name:'Identité visuelle',title:'Une image reconnaissable.',desc:'Des prestations ponctuelles pour construire ou harmoniser votre identité.',items:identity,n:'02',note:'Les formats, déclinaisons et corrections sont précisés dans la proposition de prestation.'},
  {id:'web',name:'Sites internet',title:'Votre activité sur le web.',desc:'Des sites vitrines adaptés à votre contenu et à vos objectifs.',items:web,n:'03',note:'Les prix sont indicatifs. Domaine, hébergement et outils payants sont séparés sauf mention contraire.'}
 ];
 return '<section class="tariff-intro"><div class="shell"><div class="eyebrow">Offres du studio</div><h1>Tarifs & prestations.</h1><p>Comparez les offres par domaine. Les montants indiqués sont des repères de lancement, à adapter au périmètre de votre projet.</p></div></section>'+
 '<div class="shell tariff-content"><nav class="tariff-nav" aria-label="Catégories tarifaires">'+groups.map(g=>'<a data-route href="/tarifs#'+g.id+'">'+g.name+'</a>').join('')+'</nav>'+
 groups.map(g=>'<section class="tariff-group tone-'+g.id+' reveal" id="'+g.id+'"><div class="tariff-heading"><div><h2>'+g.title+'</h2></div><p>'+g.desc+'</p></div><div class="tariff-grid">'+g.items.map((x,i)=>'<article class="tariff-card" style="--delay:'+i*65+'ms"><h3>'+x[0]+'</h3><div class="tariff-amount">'+(g.monthly?'':'<small>À partir de </small>')+x[1]+' € '+(g.monthly?'<small>/ mois</small>':'')+'</div>'+(g.monthly?'<ul>'+x[2].map(v=>'<li>'+v+'</li>').join('')+'</ul>':'<p>'+x[2]+'</p>')+'</article>').join('')+'</div><div class="tariff-foot"><p>'+g.note+'</p>'+btn('/contact','Échanger sur '+g.name.toLowerCase(),true)+'</div></section>').join('')+'</div>';
}
function services(prices){return prices?tariffPage().replace('</nav>','<a data-route href="/tarifs#composeur">Composer</a></nav>')+'<div class="shell">'+estimateWidget()+'</div>':serviceOverview()}
function previousPortfolio(){return intro('Portfolio','Réalisations conceptuelles.','Explorez les études de cas, les sites de démonstration et les publications conceptuelles. Toutes les entreprises présentées sont fictives.')+'<div class="shell page-body">'+cards()+'</div>'+contactBand()}
function socialPosts(p){
 return '<section class="social-section"><div class="eyebrow">Gestion des réseaux sociaux</div><h2>Exemples de publications</h2><p>Calendrier éditorial et contenus proposés pour cette entreprise fictive.</p>'+editorContent(p.slug)+'</section>';
}
function detail(p){return showcaseCase(p)}
function brochure(){return intro('Document de présentation','Plaquette commerciale.','Une synthèse des services et des offres de Telyor Studio, à consulter ou à enregistrer en PDF.')+'<div class="shell page-body"><button class="button" id="print">Imprimer / enregistrer en PDF </button><div class="service-block" style="margin-top:25px"><h2>Telyor Studio</h2><p>Donnez une nouvelle dimension à votre entreprise.</p><p class="fine">Le studio accompagne les professionnels en identité visuelle, réseaux sociaux et création de sites vitrines.</p></div>'+[['Réseaux sociaux',plans,true],['Identité visuelle',identity,false],['Sites internet',web,false]].map(x=>'<section class="service-block"><h2>'+x[0]+'</h2>'+priceCards(x[1],x[2])+'</section>').join('')+'<p class="fine">Tarifs de lancement indicatifs. La proposition de prestation précise les livrables et les conditions. Hébergement, domaine et outils payants sont séparés sauf accord.</p></div>'}
const field=(name,label,opts={})=>'<div class="field"><label for="'+name+'">'+label+(opts.required?' *':'')+'</label>'+(opts.area?'<textarea id="'+name+'" name="'+name+'" maxlength="3000" '+(opts.required?'required':'')+'></textarea>':opts.options?'<select id="'+name+'" name="'+name+'" '+(opts.required?'required':'')+'><option value="">Choisir</option>'+opts.options.map(v=>'<option>'+v+'</option>').join('')+'</select>':'<input id="'+name+'" name="'+name+'" type="'+(opts.type||'text')+'" maxlength="250" '+(opts.required?'required':'')+'>')+'</div>';
const consent=()=>'<label class="check"><input type="checkbox" name="consent" required><span>J’accepte que mes réponses soient utilisées pour traiter ma demande. <a data-route href="/confidentialite" style="text-decoration:underline">Confidentialité</a></span></label>';
const honey='<div class="hp" aria-hidden="true"><label>Site personnel<input name="website_url" tabindex="-1" autocomplete="off"></label></div>';
function contact(){return intro('Contact','Parlons de votre projet.','Présentez votre besoin en quelques mots ou utilisez le questionnaire guidé pour préparer votre premier échange.')+'<div class="shell page-body form-layout"><form class="form-panel" id="contact-form"><div class="field-row">'+field('name','Votre nom',{required:true})+field('company','Entreprise')+'</div>'+field('email','E-mail',{type:'email',required:true})+field('service','Service souhaité',{required:true,options:['Réseaux sociaux','Identité visuelle','Création de site','Refonte de site','Autre']})+field('message','Votre projet',{area:true,required:true})+honey+consent()+'<button class="button" type="submit">Envoyer la demande '+arrow+'</button><div class="status" role="status"></div></form><aside><div class="index">Questionnaire guidé</div><h2 style="margin:12px 0">Besoin d’un point de départ ?</h2><p>Le petit assistant vous accompagne étape par étape. Vos réponses servent à préparer un échange et ne constituent pas une commande.</p><button id="open-bot" class="button light" style="margin-top:18px">Ouvrir le questionnaire '+arrow+'</button></aside></div>'}
function legal(privacy){return intro('Informations',privacy?'Confidentialité.':'Mentions légales.','Informations relatives à ce site.')+'<div class="shell page-body legal">'+(privacy?'<h2>Demandes de contact</h2><p>Les informations saisies dans le formulaire et le questionnaire sont utilisées pour répondre à votre demande et préparer un échange. Le questionnaire reste en mémoire dans la page jusqu’à son envoi.</p><h2>Vos données</h2><p>Les coordonnées du responsable du traitement, la durée de conservation et les modalités d’exercice de vos droits doivent être renseignées avant la mise en ligne.</p><h2>Cookies</h2><p>Cette version du site n’installe aucun cookie publicitaire ou outil de mesure d’audience.</p>':'<div class="notice">Version de préparation. Les informations de l’éditeur et de l’hébergeur doivent être complétées avant publication.</div><h2>Éditeur</h2><p>Informations à renseigner par le responsable du site.</p><h2>Hébergement</h2><p>Informations à renseigner après le choix de l’hébergeur.</p>')+'</div>'}
const botIcon='<img class="camille-avatar" src="/assets/camille.svg" alt="" aria-hidden="true">';
function renderHeader(){const path=location.pathname;document.querySelector('#header').innerHTML='<div class="site-header"><div class="shell header-inner">'+brand+'<nav class="nav" id="nav" aria-label="Navigation principale">'+routes.map(([u,t])=>'<a data-route class="navlink" href="'+u+'" '+(path===u||(['/realisations','/services'].includes(u)&&path.startsWith(u+'/'))?'aria-current="page"':'')+'>'+t+'</a>').join('')+'<a data-route class="navlink" href="/contact">Contact</a></nav><a data-route class="button header-action" href="/contact">Parlons du projet '+arrow+'</a><button class="menu-toggle" aria-expanded="false" aria-controls="nav">Menu</button></div></div>'}
function renderFooter(){
 document.querySelector('#footer').innerHTML='<div class="shell footer"><div class="footer-top"><div class="footer-brand">'+brand+'<p>Communication digitale et création.</p></div><div class="footer-links"><a data-route href="/services">Services</a><a data-route href="/realisations">Réalisations</a><a data-route href="/reseaux-sociaux">Réseaux sociaux</a><a data-route href="/tarifs">Tarifs</a><a data-route href="/contact">Contact</a></div><div class="footer-contact"><a href="https://www.instagram.com/teylorstudio/" target="_blank" rel="noopener noreferrer">Instagram · @teylorstudio</a><a href="mailto:contact.teylorstudio@gmail.com">contact.teylorstudio@gmail.com</a><button type="button" class="copy-email" data-copy-email>Copier l’adresse e-mail</button><span id="copy-email-status" role="status" aria-live="polite"></span></div></div><div class="footer-bottom"><span>© '+new Date().getFullYear()+' Telyor Studio</span><div class="footer-legal"><a data-route href="/mentions">Mentions légales</a><a data-route href="/confidentialite">Confidentialité</a></div></div></div>';
}
document.addEventListener('click',async e=>{
 const button=e.target.closest('[data-copy-email]');if(!button)return;
 const email='contact.teylorstudio@gmail.com',status=document.querySelector('#copy-email-status');
 try{
  if(navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(email);
  else{
   const input=document.createElement('textarea');input.value=email;input.setAttribute('readonly','');input.style.cssText='position:fixed;left:-9999px;top:0';document.body.appendChild(input);input.select();
   let copied=false;try{copied=document.execCommand('copy')}finally{input.remove();button.focus()}
   if(!copied)throw Error('Copie indisponible');
  }
  if(status)status.textContent='Adresse copiée.';
 }catch{if(status)status.textContent='Copie indisponible. Vous pouvez sélectionner l’adresse ci-dessus.'}
});

function render(){const path=location.pathname.replace(/\/$/,'')||'/';document.body.dataset.page=path==='/'?'home':path.startsWith('/services')?'services':path.startsWith('/realisations')?'realisations':path==='/tarifs'?'tarifs':'other';let html,title;switch(path){case '/':html=home();title='Communication digitale';break;case '/studio':history.replaceState({},'','/services#studio');html=serviceOverview();title='Services';break;case '/services':html=services(false);title='Services';break;case '/tarifs':html=services(true);title='Tarifs';break;case '/realisations':html=portfolio();title='Réalisations';break;case '/reseaux-sociaux':html=socialPage();title='Gestion des réseaux sociaux';break;case '/plaquette':history.replaceState({},'','/tarifs');html=services(true);title='Tarifs';break;case '/contact':html=contact();title='Contact';break;case '/mentions':html=legal(false);title='Mentions légales';break;case '/confidentialite':html=legal(true);title='Confidentialité';break;default:{if(path.startsWith('/services/')){html=serviceDetail(path.split('/').pop());title='Services';break}const p=projects.find(x=>path==='/realisations/'+x.slug);html=p?detail(p):intro('Page introuvable','Cette page n’existe pas.','Retournez à l’accueil pour poursuivre votre visite.')+'<div class="shell page-body">'+btn('/','Retour à l’accueil')+'</div>';title=p?p.name:'Page introuvable'}}
document.body.classList.toggle('home-page',path==='/');document.title=title+' — Telyor Studio';document.querySelector('#main').innerHTML=html;renderHeader();renderFooter();restoreEstimate();const form=document.querySelector('#contact-form');if(form)form.addEventListener('submit',async e=>{e.preventDefault();await submit(form,'contact')});document.querySelector('#open-bot')?.addEventListener('click',openBot);document.querySelector('#print')?.addEventListener('click',()=>window.print());activateMotion();}
async function submit(form,kind){const status=form.querySelector('.status');const button=form.querySelector('[type=submit]');const data=Object.fromEntries(new FormData(form));if(button)button.disabled=true;if(status){status.className='status';status.textContent='Envoi en cours…'}try{const r=await fetch('/api/requests',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind,data})});if(!r.ok)throw Error();if(status)status.textContent='Votre demande a bien été enregistrée. Merci pour votre message.';form.reset();return true}catch(e){if(status){status.className='status error';status.textContent='Envoi impossible pour le moment. Vérifiez la connexion et réessayez.'}return false}finally{if(button)button.disabled=false}}
document.addEventListener('click',e=>{const tab=e.target.closest('[data-editor]');if(tab){document.querySelectorAll('[data-editor]').forEach(b=>b.setAttribute('aria-pressed',String(b===tab)));document.querySelector('#editor-content').innerHTML=editorContent(tab.dataset.editor)}const a=e.target.closest('a[data-route]');if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&e.button===0){e.preventDefault();const url=new URL(a.href);navigateEditorial(url);}if(e.target.closest('.menu-toggle')){const b=document.querySelector('.menu-toggle'),n=document.querySelector('#nav');b.setAttribute('aria-expanded',String(n.classList.toggle('open')))}});window.addEventListener('popstate',()=>{render();if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()});
render();launch();if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();

function activateMotion(){window.TelyorMotion?.refresh()}
