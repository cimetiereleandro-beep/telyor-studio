document.querySelectorAll('[data-reviews]').forEach(root=>{
 const cards=[...root.querySelectorAll('[data-review]')],count=root.querySelector('[data-count]');let n=0;
 function draw(){cards.forEach((c,i)=>c.hidden=i!==n);count.textContent=(n+1)+' / '+cards.length}
 root.querySelectorAll('[data-review-step]').forEach(b=>b.addEventListener('click',()=>{n=(n+Number(b.dataset.reviewStep)+cards.length)%cards.length;draw()}));draw();
});
document.querySelectorAll('[data-simulate]').forEach(form=>{
 form.addEventListener('submit',e=>{e.preventDefault();const out=form.querySelector('.form-result');out.textContent='Simulation terminée. Aucune donnée n’a été envoyée.';out.hidden=false});
});
document.querySelectorAll('.nav-menu a').forEach(a=>a.addEventListener('click',()=>a.closest('details').open=false));
const photos=[...document.querySelectorAll('[data-lightbox]')];
if(photos.length){
 const d=document.createElement('dialog');d.className='lightbox';
 d.innerHTML='<img alt=""><div class="review-controls"><h2></h2><button class="round" data-close aria-label="Fermer">×</button></div><div class="review-controls"><button class="round" data-prev aria-label="Image précédente">←</button><button class="round" data-next aria-label="Image suivante">→</button></div>';
 document.body.append(d);let n=0,trigger;
 function show(i){n=(i+photos.length)%photos.length;const b=photos[n],img=d.querySelector('img');img.src=b.dataset.lightbox;img.alt=b.dataset.caption;d.querySelector('h2').textContent=b.dataset.caption}
 photos.forEach((b,i)=>b.addEventListener('click',()=>{trigger=b;show(i);d.showModal()}));
 d.querySelector('[data-close]').onclick=()=>d.close();d.querySelector('[data-prev]').onclick=()=>show(n-1);d.querySelector('[data-next]').onclick=()=>show(n+1);
 d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(n-1);if(e.key==='ArrowRight')show(n+1)});
 d.addEventListener('click',e=>{if(e.target===d)d.close()});d.addEventListener('close',()=>trigger?.focus());
}
