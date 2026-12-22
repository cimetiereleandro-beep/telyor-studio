const dishes={
 entrees:[
 ['Légumes du marché','Jeunes pousses, légumes croquants, vinaigrette aux herbes.',14,'v','t'],
 ['Velouté de courge','Courge rôtie, crème légère et graines toastées.',13,'v','t'],
 ['Truite marinée','Truite, concombre et crème citronnée.',17,'','t'],
 ['Betterave au chèvre','Betterave, chèvre frais et noisettes.',15,'v','t'],
 ['Œuf de la maison','Œuf, champignons et jus végétal.',16,'v','soir'],
 ['Assiette de saison','Légumes marinés, huile verte et croquant de céréales.',15,'v','soir']
 ],
 plats:[
 ['Poisson du marché','Filet de poisson, purée de légumes et sauce aux herbes.',26,'','t'],
 ['Pâtes fraîches','Pâtes maison, légumes de saison et parmesan.',22,'v','t'],
 ['Volaille rôtie','Volaille, jus réduit et légumes racines.',25,'','t'],
 ['Risotto du jardin','Riz crémeux, champignons et herbes fraîches.',23,'v','t'],
 ['Bœuf de la maison','Bœuf rôti, pommes fondantes et jus de cuisson.',32,'','soir'],
 ['Assiette végétale','Céréales, légumes rôtis et condiment aux graines.',24,'v','soir']
 ],
 desserts:[
 ['Chocolat intense','Crémeux chocolat, biscuit croustillant et éclats de cacao.',12,'v','t'],
 ['Poire de saison','Poire pochée, crème vanillée et crumble.',11,'v','t'],
 ['Agrumes frais','Agrumes, sorbet et herbes fraîches.',10,'v','t'],
 ['Dessert du chef','Composition sucrée au fil des arrivages.',13,'v','soir'],
 ['Crème légère','Crème parfumée, fruits et croquant.',11,'v','soir']
 ],
 boissons:[
 ['Infusion de la maison','Infusion de plantes servie chaude ou fraîche.',5,'v','t'],
 ['Jus de pomme','Jus de pomme pressée, servi au verre.',6,'v','t'],
 ['Citronnade','Citron, eau pétillante et menthe.',6,'v','t'],
 ['Accord sans alcool','Sélection de boissons autour de la carte.',18,'v','soir']
 ]
};
const tastingNotes={
 'Légumes du marché':'Les légumes sont préparés pour conserver leur croquant, avec une vinaigrette fraîche ajoutée au dernier moment.',
 'Velouté de courge':'La courge rôtie apporte une note douce et légèrement caramélisée. Les graines contrastent avec la texture lisse.',
 'Truite marinée':'La crème citronnée apporte de la fraîcheur, tandis que le concombre garde une texture croquante.',
 'Betterave au chèvre':'Le chèvre est servi frais et les noisettes apportent une touche toastée.',
 'Œuf de la maison':'Les champignons et le jus végétal accompagnent l’œuf dans une assiette aux notes de sous-bois.',
 'Assiette de saison':'Une entrée qui met en avant les légumes disponibles et une huile aux herbes.',
 'Poisson du marché':'La sauce aux herbes accompagne le poisson et la purée apporte une texture fondante.',
 'Pâtes fraîches':'Les légumes varient avec la saison. Le parmesan apporte une note savoureuse à la finition.',
 'Volaille rôtie':'Le jus de cuisson accompagne une volaille servie avec des légumes racines.',
 'Risotto du jardin':'Les champignons et les herbes sont associés à un riz travaillé pour une texture crémeuse.',
 'Bœuf de la maison':'Le jus accompagne les pommes fondantes et les tranches de bœuf rôti.',
 'Assiette végétale':'Les légumes rôtis donnent de la douceur aux céréales, relevées par un condiment de graines.',
 'Chocolat intense':'Le crémeux et le biscuit jouent sur le contraste entre fondant et croustillant.',
 'Poire de saison':'La poire pochée est accompagnée d’une crème à la vanille et d’un crumble.',
 'Agrumes frais':'Le sorbet accompagne des agrumes frais pour une fin de repas légère.',
 'Dessert du chef':'La composition change selon les arrivages du jour dans cet exemple de carte.',
 'Crème légère':'Les fruits sont associés à une crème parfumée et à un élément croquant.',
 'Infusion de la maison':'À découvrir chaude ou fraîche selon la préférence du convive.',
 'Jus de pomme':'Une boisson fruitée proposée au verre.',
 'Citronnade':'La menthe accompagne le citron dans une boisson pétillante.',
 'Accord sans alcool':'Une sélection pensée pour accompagner les différents temps du repas.'
};
const names={entrees:'Entrées',plats:'Plats',desserts:'Desserts',boissons:'Boissons'};
const images={entrees:'assiette.jpg',plats:'v9/sillage-assiette.jpg',desserts:'v9/sillage-chocolat.jpg',boissons:'v9/sillage-salle.jpg'};
const params=new URLSearchParams(location.search);
if(document.querySelector('#s9-menu-content')){
 let moment=['midi','soir'].includes(params.get('moment'))?params.get('moment'):'tous';
 let category=Object.hasOwn(dishes,params.get('categorie'))?params.get('categorie'):'';
 const root=document.querySelector('#s9-menu-content');
 const filters=document.createElement('label');filters.className='s9-filter';filters.innerHTML='<input type="checkbox" id="vegetal"> Afficher les propositions végétariennes';
 root.before(filters);
 const veg=filters.querySelector('input');
 function draw(){
  root.replaceChildren();
  document.querySelectorAll('[data-moment]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.moment===moment)));
  const groups=category?[category]:Object.keys(dishes);
  groups.forEach(k=>{
   const rows=dishes[k].filter(d=>(moment==='tous'||d[4]==='t'||d[4]===moment)&&(!veg.checked||d[3]==='v'));
   if(!rows.length)return;
   const section=document.createElement('section');section.className='s9-menu-group';
   const h=document.createElement('h2');h.textContent=names[k];section.append(h);
   rows.forEach(([name,desc,price])=>{const a=document.createElement('article');a.className='s9-dish';const h=document.createElement('h3'),p=document.createElement('p'),v=document.createElement('span');h.textContent=name;p.textContent=desc;v.textContent=price+' €';a.append(h,v,p);section.append(a)});
   root.append(section);
  });
  if(!root.children.length)root.textContent='Aucune proposition pour cette sélection.';
  const k=category||'entrees',img=document.querySelector('#s9-menu-image');img.src='/photos/'+images[k];img.alt='Photographie d’illustration de la carte';
 }
 document.querySelectorAll('[data-moment]').forEach(b=>b.addEventListener('click',()=>{moment=b.dataset.moment;category='';all.hidden=true;draw()}));
 const all=document.createElement('button');all.type='button';all.className='link s9-all';all.textContent='Afficher toutes les catégories';all.hidden=!category;filters.after(all);all.onclick=()=>{category='';all.hidden=true;draw()};
 veg.addEventListener('change',draw);draw();
}
const form=document.querySelector('#booking');
if(form){
 const date=form.elements.date,formula=form.elements.formule,slot=form.elements.slot;
 const now=new Date();date.min=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0');
 const slots={midi:['12 h 00','12 h 30','13 h 00'],soir:['19 h 00','19 h 30','20 h 30'],privee:['Midi','Soir']};
 const labels={midi:'Déjeuner',soir:'Dîner',privee:'Table privée'};
 function updateSlots(){slot.replaceChildren(new Option('Choisir un créneau',''));(slots[formula.value]||[]).forEach(v=>slot.add(new Option(v,v)));summary()}
 function summary(){document.querySelector('#booking-summary').textContent=[date.value,form.elements.guests.value?form.elements.guests.value+' convives':'',labels[formula.value],slot.value].filter(Boolean).join(' · ')||'Votre sélection apparaîtra ici.'}
 const initial=new URLSearchParams(location.search).get('formule');if(initial&&Object.hasOwn(slots,initial))formula.value=initial;
 formula.addEventListener('change',updateSlots);form.addEventListener('input',summary);updateSlots();
 form.addEventListener('submit',e=>{e.preventDefault();document.querySelector('#booking-result').textContent='Simulation terminée. Aucune réservation n’a été créée.'});
}
