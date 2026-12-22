
const bookRoot=document.querySelector('#book-sections');
if(bookRoot){
 const photos={entrees:'v9/sillage-assiette.jpg',plats:'v9/sillage-poisson.jpg',desserts:'v9/sillage-chocolat.jpg',boissons:'v9/sillage-salle.jpg'};
 const notes={entrees:'Des assiettes pour commencer, entre fraîcheur et produits de saison.',plats:'Les compositions principales, préparées autour des arrivages.',desserts:'Une fin de repas tout en textures et en fruits.',boissons:'Une sélection de boissons sans alcool pour accompagner la table.'};
 const query=new URLSearchParams(location.search);
 let moment=['midi','soir'].includes(query.get('moment'))?query.get('moment'):'tous',opened=Object.hasOwn(dishes,query.get('categorie'))?query.get('categorie'):'entrees';
 document.querySelectorAll('[data-moment]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.moment===moment)));
 function drawBook(){
  bookRoot.replaceChildren();
  Object.keys(dishes).forEach((key,i)=>{
   const rows=dishes[key].filter(x=>moment==='tous'||x[4]==='t'||x[4]===moment);
   if(!rows.length)return;
   const leaf=document.createElement('section');leaf.className='book-leaf'+(key===opened?' open':'');
   const btn=document.createElement('button');btn.className='book-toggle';btn.setAttribute('aria-expanded',String(key===opened));btn.setAttribute('aria-controls','fold-'+key);
   btn.innerHTML='<span class="book-number">0'+(i+1)+'</span><strong>'+names[key]+'</strong><i aria-hidden="true">+</i>';
   const fold=document.createElement('div');fold.className='book-fold';fold.id='fold-'+key;fold.inert=key!==opened;fold.setAttribute('aria-hidden',String(key!==opened));
   fold.innerHTML='<div class="book-clip"><div class="book-spread"><div><p>'+notes[key]+'</p>'+rows.map(([n,desc,price])=>'<article class="book-dish"><h3>'+n+'</h3><span>'+price+' €</span><p>'+desc+' '+(tastingNotes[n]||'')+'</p></article>').join('')+'</div><aside><figure><div class="book-photo"><img src="/photos/'+photos[key]+'" alt="Photographie d’ambiance de la carte" loading="lazy"></div><figcaption>Illustration de la carte</figcaption></figure></aside></div></div>';
   btn.onclick=()=>{const was=leaf.classList.contains('open');opened=was?'':key;bookRoot.querySelectorAll('.book-leaf').forEach(el=>{const on=el===leaf&&!was;el.classList.toggle('open',on);el.querySelector('button').setAttribute('aria-expanded',String(on));el.querySelector('.book-fold').inert=!on;el.querySelector('.book-fold').setAttribute('aria-hidden',String(!on))})};
   leaf.append(btn,fold);bookRoot.append(leaf);
  });
 }
 document.querySelectorAll('[data-moment]').forEach(b=>b.onclick=()=>{moment=b.dataset.moment;document.querySelectorAll('[data-moment]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));drawBook()});
 drawBook();
}
