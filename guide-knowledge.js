/* Réponses éditoriales et recherche locale. Aucun message n'est envoyé à un service externe. */
(() => {
 const item=(title,answer,href,label,keywords)=>({title,answer,href,label,keywords});
 const main=[
  item('Identité visuelle','Le studio crée ou modernise votre logo, définit vos couleurs et typographies et prépare les déclinaisons convenues. Une charte peut préciser les usages.','/services/identite','Découvrir l’identité visuelle','logo logos identité visuelle graphique charte palette typographie branding marque rebranding'),
  item('Réseaux sociaux','Nous préparons les sujets, les textes et les visuels pour vos publications et stories. Le calendrier, la programmation et le suivi dépendent de la formule choisie. Vous validez les contenus avant diffusion.','/services/reseaux','Découvrir la gestion des réseaux','réseaux sociaux instagram facebook social media publication publications story stories reel reels carrousel community management compte contenu'),
  item('Sites internet','Nous concevons des sites vitrines ou des refontes adaptés aux mobiles. Les pages présentent votre activité et facilitent le contact. Le nombre de pages et les fonctionnalités sont définis ensemble.','/services/web','Découvrir la création de sites','site sites web internet vitrine refonte création page pages mobile formulaire seo référencement'),
  item('Tarifs','Les tarifs sont des repères indicatifs. Les prestations sont regroupées par domaine et un composeur permet de comparer une sélection. Le domaine, l’hébergement et les outils payants sont généralement séparés.','/tarifs','Voir les tarifs','tarif tarifs prix coût coûte budget combien coûte cher paiement formule forfait devis estimation montant'),
  item('Tarifs des sites','Les repères sont de 199 € pour une refonte, 299 € pour un site vitrine une page et 499 € pour un site multipages. Les montants sont indicatifs et le périmètre est à préciser. Domaine et hébergement sont généralement séparés.','/tarifs#web','Voir les tarifs des sites','prix tarif coût budget site web internet vitrine refonte combien page'),
  item('Tarifs de l’identité','Les repères sont de 79 € pour moderniser un logo, 129 € pour créer un logo et 179 € pour une harmonisation visuelle. Les livrables et déclinaisons sont à préciser ensemble.','/tarifs#identite','Voir les tarifs identité','prix tarif coût budget logo identité visuelle graphique charte combien'),
  item('Tarifs des réseaux','Les forfaits indicatifs sont Essentiel à 119 €/mois, Visibilité à 199 €/mois et Premium à 299 €/mois. Les contenus et le suivi varient selon le forfait. Le budget publicitaire est séparé.','/tarifs#reseaux','Comparer les forfaits','prix tarif coût budget réseaux sociaux instagram facebook forfait mensuel combien'),
  item('Exemples de publications','Explorez les stories, carrousels et publications Facebook des univers Sillage, Ligne Verte et AquaFix. Vous pouvez aussi consulter leur calendrier et un exemple de bilan.','/reseaux-sociaux','Explorer les contenus sociaux','exemple exemples publication story stories carrousel facebook instagram calendrier bilan statistiques réseaux sociaux'),
  item('Réalisations','Trois études de cas présentent les choix de conception pour Sillage, Ligne Verte et AquaFix, avec leurs sites de démonstration et contenus sociaux.','/realisations','Voir les réalisations','portfolio réalisation réalisations projet projets exemple exemples démonstration demo références'),
  item('Sillage','Sillage illustre un site de restaurant avec une carte interactive, des expériences à table et une réservation simulée.','/realisations/sillage','Voir le projet Sillage','sillage restaurant restaurateur restaurant carte menu restauration'),
  item('Ligne Verte','Ligne Verte présente un site de paysagiste avec des jardins, des comparaisons avant/après et un atelier de conception interactif.','/realisations/ligne-verte','Voir le projet Ligne Verte','ligne verte paysagiste jardin paysage jardinage plantation haie tonte'),
  item('AquaFix','AquaFix présente un site de plomberie avec des fiches de prestations et un guide pour préparer une demande d’intervention.','/realisations/aquafix','Voir le projet AquaFix','aquafix plomberie plombier fuite robinet sanitaire intervention'),
  item('Contact','Vous pouvez présenter votre projet dans le formulaire de contact ou écrire à contact.teylorstudio@gmail.com. Le questionnaire guidé est également accessible depuis le bouton de l’assistante.','/contact','Accéder au contact','contact contacter email mail e mail joindre écrire message formulaire projet rendez vous'),
  item('Questions fréquentes','Retrouvez les réponses sur les prestations séparées, la préparation d’un site, la validation des contenus et le suivi des réseaux.','/#questions-frequentes','Lire les questions fréquentes','faq questions fréquentes réponses aide fonctionnement'),
  item('Méthode et délais','Nous clarifions vos objectifs, préparons une direction à valider puis organisons la mise en place. Le délai dépend des supports et des validations. Un calendrier est défini lors du premier échange.','/services#studio','Découvrir l’approche','méthode approche étapes processus délai délais durée combien temps accompagnement validation'),
  item('Préparer un site','Préparez vos coordonnées, la description de vos prestations et les photos ou textes dont vous disposez. Vérifiez les droits d’utilisation des images. Le studio peut vous aider à organiser les éléments disponibles.','/services/web','Préparer votre site','fournir préparer documents photos textes contenu éléments début commencer site'),
  item('Hébergement et domaine','Le nom de domaine et l’hébergement sont généralement séparés de la création du site. Les choix et coûts sont précisés avant la mise en ligne.','/services/web','Voir la prestation site','hébergement héberger domaine nom serveur mise ligne inclus'),
  item('Validation des contenus','Les textes et visuels sont préparés pour votre validation avant publication. Le rythme des échanges est convenu selon la prestation.','/services/reseaux','Voir la gestion des réseaux','validation valider publication publier contenu avant accord réseaux'),
  item('Mesurer les réseaux','La portée, les interactions et les clics donnent des indications selon les données disponibles. Le suivi prévu varie selon la formule.','/reseaux-sociaux','Voir un exemple de bilan','statistiques mesure mesurer performance résultats vues portée clics engagement réseaux sociaux bilan')
 ];
 const demos={
  restaurant:[
   item('La carte','La carte interactive se déplie avec les boissons, les entrées, les plats et les desserts. Les pages se tournent depuis leurs côtés.','/demos/sillage-carte.html','Ouvrir la carte','carte menu boissons entrée entrées plat plats dessert desserts manger prix'),
   item('Réserver','Choisissez une date, le nombre de convives et une formule pour préparer une réservation simulée. Aucun créneau réel n’est réservé.','/demos/sillage-reservation.html','Préparer une réservation','réserver réservation table place date horaire convives groupe'),
   item('Les expériences','Déjeuner, dîner et table privée proposent trois façons de découvrir Sillage. Le panneau des expériences présente chaque moment.','/demos/restaurant.html#experiences','Explorer les expériences','déjeuner diner dîner privé soirée expérience midi soir groupe'),
   item('La maison','Sillage présente sa cuisine de marché et la façon dont la salle et la cuisine travaillent ensemble.','/demos/restaurant.html#maison','Découvrir la maison','histoire maison équipe cuisine restaurant chef'),
   item('Les avis','Les retours des convives sont présentés dans la section dédiée.','/demos/restaurant.html#avis','Lire les avis','avis notes étoiles convives commentaires')
  ],
  garden:[
   item('Conception du jardin','Dans l’atelier, choisissez des éléments, placez-les sur le plan, modifiez leur taille et leur orientation. La vue 360° permet de parcourir votre composition à hauteur de regard.','/demos/paysagiste.html#atelier','Ouvrir l’atelier de conception','plan concevoir conception 360 panorama vue dessiner composer atelier jardin'),
   item('Avant et après','Le comparateur permet de faire glisser la séparation entre les photographies avant et après. Choisissez une transformation pour changer de scène.','/demos/paysagiste.html#transformations','Comparer les transformations','avant après transformation tonte haie fleurissement plantation photo'),
   item('Savoir-faire','L’atelier présente la conception paysagère, les plantations, les terrasses et allées ainsi que l’entretien au fil des saisons. Ouvrez une fiche pour lire les étapes.','/demos/paysagiste.html#metiers','Voir les savoir-faire','service services entretien tonte taille haie fleurissement plantation terrasse allée'),
   item('Jardins','L’atlas présente les jardins et leurs aménagements. Ouvrez les dossiers pour découvrir les choix de conception.','/demos/paysagiste.html#atlas','Explorer les jardins','atlas jardins projets réalisations galerie'),
   item('L’équipe','Découvrez la présentation du studio paysager.','/demos/paysagiste.html#studio','Découvrir le studio','équipe studio histoire paysagiste'),
   item('Contact jardin','Le formulaire permet de préparer une demande liée à votre jardin.','/demos/ligne-contact.html','Parler de mon jardin','contact demande rendez vous projet formulaire')
  ],
  water:[
   item('Prestations de plomberie','Les fiches présentent les fuites, évacuations, sanitaires, chauffe-eau, robinetterie et entretien. Chacune explique les signes à observer et les étapes prévues.','/demos/plombier.html#services','Voir les prestations','service services plomberie fuite évacuation sanitaire chauffe eau robinet entretien'),
   item('Méthode d’intervention','La méthode présente les étapes de préparation et de vérification d’une intervention.','/demos/plombier.html#methode','Découvrir la méthode','méthode étapes intervention diagnostic réparation'),
   item('Secteur et atelier','L’atelier présente son secteur autour de Lyon. Les créneaux proposés sont indicatifs et doivent être confirmés.','/demos/plombier.html#atelier','Voir l’atelier et le secteur','zone secteur lyon code postal atelier disponibilité horaires'),
   item('Avis AquaFix','La section Avis présente les retours des clients de démonstration.','/demos/plombier.html#avis','Lire les avis','avis étoiles notes commentaires')
  ]
 };
 const stop=new Set('a au aux avec ce ces cet cette comment dans de des du elle en est et eux il je la le les leur ma me mes moi mon ne nos notre ou par pas pour qu que quel quelle quels quelles qui sa se ses son sur te tes toi ton tu un une vos votre vous y the svp bonjour salut merci stp'.split(' '));
 const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').replace(/[^a-z0-9]+/g,' ').trim();
 const tokens=s=>norm(s).split(' ').filter(x=>x.length>1&&!stop.has(x)).map(x=>x.length>4&&x.endsWith('s')?x.slice(0,-1):x);
 function near(a,b){
  if(a===b)return true;
  if(Math.abs(a.length-b.length)>1||Math.min(a.length,b.length)<5)return false;
  let row=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){
   const next=[i];for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,row[j]+1,row[j-1]+(a[i-1]===b[j-1]?0:1));row=next;
  }
  return row[b.length]<=1;
 }
 function catalog(context){
  if(context!=='studio'){
   const result=[...(demos[context]||[])];
   if(context==='water'&&typeof AquaServices!=='undefined'){
    for(const service of AquaServices){
     result.push(item(service.name,service.intro,'/demos/aqua-prestation.html?service='+service.id,'Voir '+service.name,service.name+' '+service.id+' '+service.short));
     for(const [q,a] of service.faq)result.push(item(q,a,'/demos/aqua-prestation.html?service='+service.id,'Voir '+service.name,q+' '+service.name));
    }
   }
   return result;
  }
  const result=main.map(e=>({...e}));
  if(typeof plans!=='undefined'&&typeof identity!=='undefined'&&typeof web!=='undefined'){
   const answers={
    '/tarifs#web':'Les repères indicatifs sont '+web.map(x=>x[0]+' à '+x[1]+' €').join(', ')+'. Le périmètre est à préciser ensemble. Domaine et hébergement sont généralement séparés.',
    '/tarifs#identite':'Les repères indicatifs sont '+identity.map(x=>x[0]+' à '+x[1]+' €').join(', ')+'. Les livrables et déclinaisons sont à préciser ensemble.',
    '/tarifs#reseaux':'Les forfaits indicatifs sont '+plans.map(x=>x[0]+' à '+x[1]+' €/mois').join(', ')+'. Les contenus et le suivi varient selon le forfait. Le budget publicitaire est séparé.'
   };
   for(const e of result)if(answers[e.href])e.answer=answers[e.href];
  }
  if(typeof homeQuestions!=='undefined'){
   for(const [q,a] of homeQuestions)result.push(item(q,a,'/#questions-frequentes','Lire les questions fréquentes',q));
  }
  if(typeof serviceEditorial!=='undefined'){
   for(const [id,entry] of Object.entries(serviceEditorial)){
    for(const [q,a] of entry.faq)result.push(item(q,a,'/services/'+id,'Voir la prestation',q+' '+(id==='web'?'site internet':id==='identite'?'logo identité':'réseaux sociaux')));
   }
  }
  return result;
 }
 function search(query,context='studio',previous=''){
  const n=norm(query),words=tokens(query);
  if(!words.length)return [];
  const price=/\b(prix|tarifs?|cout|coute|couter|budget|forfaits?|montant|cher)\b/.test(n)||(/\bcombien\b/.test(n)&&!/temps|duree|delai|jours|semaines/.test(n));
  const topic=previous&&/^(et |pour |les |le |la |combien|prix|tarifs?|coute)/.test(n)?previous:'';
  let entries=catalog(context);
  const has=(re)=>re.test(n);
  if(context==='studio'&&price){
   const key=has(/site|web|internet|refonte/) ? 'web':has(/logo|identit|charte|graph|marque/) ? 'identite':has(/reseau|instagram|facebook|social|story|stories|publication|forfait/) ? 'reseaux':topic;
   if(key){const exact=entries.find(x=>x.href==='/tarifs#'+key);if(exact)return [exact]}
   return [entries.find(x=>x.href==='/tarifs')];
  }
  const scores=entries.map(e=>{
   const title=tokens(e.title),keys=tokens(e.keywords),all=[...keys,...title];
   let score=0,matched=0;
   for(const w of words){
    if(all.includes(w)){score+=keys.includes(w)?3:2;matched++}
    else if(all.some(k=>near(w,k))){score+=1.3;matched++}
   }
   if(matched>1)score+=matched*1.5;
   if(topic&&e.href.endsWith('#'+topic))score+=1;
   if(norm(e.title)===n)score+=8;
   return {e,score,matched};
  }).filter(x=>x.matched&&x.score>=2.8).sort((a,b)=>b.score-a.score);
  const out=[];for(const x of scores){if(!out.some(e=>e.href===x.e.href))out.push(x.e);if(out.length===3)break}
  return out;
 }
 window.TelyorKnowledge={search,catalog,norm};
})();
