
const slider=document.querySelector('#gc-range');
if(slider){
 const stage=slider.parentElement;
 const descriptions={haie:'Taille de haie · Une silhouette régulière dégage la perspective et redonne une ligne nette à la limite du jardin.',tonte:'Tonte · Une pelouse entretenue laisse apparaître des bandes de passage régulières. La hauteur est à adapter à la saison et à l’état du gazon.',fleurs:'Fleurissement · Un massif peu fourni se transforme en bordure colorée. Les associations sont à choisir selon l’exposition et les saisons.'};
 function split(){stage.style.setProperty('--split',slider.value+'%')}
 function scene(key){document.querySelector('#gc-before').src='/assets/garden-scenes/'+key+'-avant.svg';document.querySelector('#gc-after').src='/assets/garden-scenes/'+key+'-apres.svg';document.querySelector('#gc-caption').textContent=descriptions[key];document.querySelectorAll('[data-scene]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.scene===key)));slider.value=50;split()}
 slider.addEventListener('input',split);document.querySelectorAll('[data-scene]').forEach(b=>b.onclick=()=>scene(b.dataset.scene));scene('haie');
}
