const cat=new URLSearchParams(location.search).get('categorie');
const categories={entrees:['Les entrées','Une ouverture de saison autour de saveurs fraîches et de textures variées.'],plats:['Les plats chauds','Six compositions principales, du poisson aux pâtes.'],desserts:['Les desserts','Cinq propositions pour terminer le repas.'],boissons:['Boissons & apéritifs','Une sélection de boissons sans alcool.']};
const key=Object.hasOwn(categories,cat)?cat:'entrees';
document.querySelector('#selection-title').textContent=categories[key][0];
document.querySelector('#selection-intro').textContent=categories[key][1];
document.querySelector('#selection-grid').innerHTML=s11Menu[key].map(([name,desc,price,id,alt])=>'<article class="s11-selection-card"><figure><img src="/photos/sillage11/'+id+'.jpg" alt="'+alt+'"></figure><div><h2>'+name+'</h2><p>'+desc+'</p><strong>'+price+'</strong></div></article>').join('');
document.querySelector('#selection-book').href='/demos/sillage-carte.html?categorie='+key;
