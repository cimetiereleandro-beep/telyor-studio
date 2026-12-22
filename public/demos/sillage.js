const menu={
 entrees:{photo:'/photos/assiette.jpg',alt:'Assiette de légumes et herbes',items:[['Légumes du marché','Légumes croquants, herbes fraîches et vinaigrette maison.','14 €'],['Velouté de saison','Légumes rôtis, crème légère et graines.','13 €'],['Assiette du jardin','Jeunes pousses, légumes marinés et huile aux herbes.','15 €']]},
 plats:{photo:'/photos/assiette2.jpg',alt:'Assiette de pâtes dressée sur une table',items:[['Pâtes fraîches','Sauce aux légumes de saison et parmesan.','24 €'],['Assiette végétale','Légumes rôtis, céréales et jus aux herbes.','22 €'],['Suggestion du marché','Une préparation du moment imaginée par la cuisine.','26 €']]},
 desserts:{photo:'/photos/dessert.jpg',alt:'Dessert aux fruits et crème glacée',items:[['Fruit du moment','Fruits préparés, crème légère et noisettes.','11 €'],['Crème douce','Crème vanillée et croquant aux amandes.','10 €'],['Dessert du chef','Une composition sucrée selon la saison.','12 €']]}
};
const tabs=[...document.querySelectorAll('[data-menu]')],panel=document.querySelector('#menu-panel');
function selectMenu(i,focus=false){
 const t=tabs[i],m=menu[t.dataset.menu];
 tabs.forEach(b=>{b.setAttribute('aria-selected',String(b===t));b.tabIndex=b===t?0:-1});
 panel.setAttribute('aria-labelledby',t.id);
 const img=document.querySelector('#menu-photo');img.src=m.photo;img.alt=m.alt;
 const list=document.querySelector('#menu-items');list.replaceChildren();
 m.items.forEach(([name,desc,price])=>{const row=document.createElement('article'),title=document.createElement('h3'),p=document.createElement('p'),cost=document.createElement('span');title.textContent=name;p.textContent=desc;cost.textContent=price;row.append(title,cost,p);list.append(row)});
 if(focus)t.focus();
}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>selectMenu(i));t.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();selectMenu(e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length,true)}})});
selectMenu(0);
const date=document.querySelector('[name=date]'),now=new Date();date.min=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0')+'-'+String(now.getDate()).padStart(2,'0');
