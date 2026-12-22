const services=[
 {title:'Dépannage',photo:'/photos/plomberie.jpg',alt:'Plombier intervenant sur une installation',desc:'Identifier le problème et définir les travaux nécessaires pour remettre l’installation en service.',items:['Examen de la fuite ou du défaut signalé','Recherche de l’origine du problème','Intervention adaptée à la situation']},
 {title:'Installation',photo:'/photos/demos/aqua-atelier.jpg',alt:'Installation de raccords de plomberie',desc:'Préparer la pose ou le remplacement des équipements sanitaires selon les contraintes du lieu.',items:['Étude de l’emplacement','Pose des équipements convenus','Vérification du fonctionnement']},
 {title:'Entretien',photo:'/photos/demos/aqua-intervention.jpg',alt:'Technicien travaillant sur une installation',desc:'Examiner l’état des équipements et organiser les interventions utiles à leur suivi.',items:['Contrôle visuel des équipements','Repérage des points à surveiller','Conseils de suivi adaptés à l’installation']}
];
const tabs=[...document.querySelectorAll('[data-aqua-service]')];
function selectService(i,focus=false){
 const s=services[i],t=tabs[i];
 tabs.forEach(b=>{b.setAttribute('aria-selected',String(b===t));b.tabIndex=b===t?0:-1});
 const panel=document.querySelector('#aqua-panel');panel.setAttribute('aria-labelledby',t.id);
 const img=document.querySelector('#aqua-service-photo');img.src=s.photo;img.alt=s.alt;
 document.querySelector('#aqua-service-title').textContent=s.title;
 document.querySelector('#aqua-service-desc').textContent=s.desc;
 const ul=document.querySelector('#aqua-service-list');ul.replaceChildren(...s.items.map(x=>{const li=document.createElement('li');li.textContent=x;return li}));
 if(focus)t.focus();
}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>selectService(i));t.addEventListener('keydown',e=>{if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();selectService(e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(['ArrowDown','ArrowRight'].includes(e.key)?1:-1)+tabs.length)%tabs.length,true)}})});
document.querySelectorAll('[data-service-jump]').forEach(a=>a.addEventListener('click',()=>selectService(Number(a.dataset.serviceJump))));
selectService(0);
const need=document.querySelector('#aqua-need'),delay=document.querySelector('#aqua-delay');
function summary(){document.querySelector('#aqua-summary').textContent=[need.value,delay.value].filter(Boolean).join(' · ')||'Choisissez une catégorie et un délai.'}
need.addEventListener('change',summary);delay.addEventListener('change',summary);
document.querySelector('#aqua-panel .text-link').addEventListener('click',()=>{
 const selected=Number(tabs.findIndex(t=>t.getAttribute('aria-selected')==='true'));
 need.value=['Fuite ou écoulement','Installation sanitaire','Entretien'][selected];summary();
});
