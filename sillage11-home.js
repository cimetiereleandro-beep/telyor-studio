const experiences11={
 midi:{time:'Le midi',title:'Le déjeuner',img:12519444,alt:'Table de restaurant au soleil',desc:'Une pause à la lumière du jour, avec une sélection de saison pensée pour un repas en trois temps.',list:['Accueil en salle lumineuse','Entrées et plats du marché','Dessert ou café en fin de repas'],link:'Découvrir les entrées'},
 soir:{time:'Le soir',title:'Le dîner',img:36747301,alt:'Table dressée dans une salle chaleureuse',desc:'Une soirée au rythme plus posé, où la carte laisse le temps de choisir et de partager.',list:['Ambiance feutrée en salle','Plats chauds et créations sucrées','Réservation simulée en ligne'],link:'Découvrir les plats'},
 privee:{time:'Sur réservation',title:'La table privée',img:30726876,alt:'Table de réception avec décoration florale',desc:'Une table imaginée pour les occasions de groupe. Le parcours permet de préparer une demande pour le nombre de convives souhaité.',list:['Repas de groupe fictif','Choix d’une date et du nombre de convives','Récapitulatif de simulation'],link:'Préparer une demande'}
};
const expButtons=document.querySelectorAll('[data-exp]');
function selectExp(key){
 const e=experiences11[key],img=document.querySelector('#exp-image'),panel=document.querySelector('.s11-exp-panel');
 img.src='/photos/sillage11/'+e.img+'.jpg';img.alt=e.alt;
 document.querySelector('#exp-time').textContent=e.time;document.querySelector('#exp-title').textContent=e.title;document.querySelector('#exp-desc').textContent=e.desc;
 document.querySelector('#exp-list').innerHTML=e.list.map(x=>'<li>'+x+'</li>').join('');
 const a=document.querySelector('#exp-link');a.textContent=e.link;a.href=key==='privee'?'/demos/sillage-reservation.html?formule=privee':'/demos/sillage-selection.html?categorie='+(key==='midi'?'entrees':'plats');
 expButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.exp===key)));
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)panel.animate([{opacity:.55,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:380,easing:'ease-out'});
}
expButtons.forEach(b=>b.onclick=()=>selectExp(b.dataset.exp));selectExp('midi');
