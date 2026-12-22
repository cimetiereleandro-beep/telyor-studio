/* Menu à feuillets. Chaque tournage utilise une feuille de la taille d’une page. */
(() => {
 const book=document.querySelector('#s11-book');
 if(!book)return;
 const spread=book.querySelector('#s11-spread'),prev=book.querySelector('#s11-prev'),next=book.querySelector('#s11-next');
 const cover=book.querySelector('#s12-cover'),open=book.querySelector('#s12-open'),count=document.querySelector('#s11-count');
 const mobile=matchMedia('(max-width: 700px)'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const titles=['Boissons & apéritifs','Les entrées','Les plats chauds','Les desserts','L’équipe','Notre histoire'];
 const keys=['boissons','entrees','plats','desserts'];
 const initial=({boissons:0,entrees:1,plats:2,desserts:3}[new URLSearchParams(location.search).get('categorie')]??0);
 let position=mobile.matches?initial:Math.floor(initial/2)*2,isOpen=false,busy=false,animation=null,temporary=null,queue=[],generation=0;
 function page(i){
  let body='';
  if(i<4)body=s11Menu[keys[i]].map(([name,desc,price,id,alt])=>'<article class="s11-dish"><img src="/photos/sillage11/'+id+'.jpg" alt="'+alt+'" draggable="false"><div><h3>'+name+'</h3><p>'+desc+'</p><span>'+price+'</span></div></article>').join('');
  if(i===4)body='<figure class="s11-team"><img src="/photos/sillage11/23830927.jpg" alt="Groupe de chefs, photographie illustrative" draggable="false"><figcaption>Photographie d’illustration de l’équipe fictive</figcaption></figure><p>Camille, cheffe de cuisine, imagine la carte avec Alex en cuisine. Lou accompagne les convives en salle et veille au rythme du service.</p>';
  if(i===5)body='<div class="s11-story-mark" aria-hidden="true">S.</div><p>Sillage est née de l’envie de réunir cuisine de marché et hospitalité autour d’une même table. La carte évolue au fil des saisons et des arrivages.</p><p>Merci de partager ce moment avec nous.</p>';
  return '<section class="s11-page"><div class="s11-page-top"><span>Sillage</span><span>TABLE & CUISINE</span></div><h2>'+titles[i]+'</h2><div class="s11-page-body">'+body+'</div><div class="s11-page-number">— '+String(i+1).padStart(2,'0')+' —</div></section>';
 }
 const measure=document.createElement('div');measure.className='s11-measure';measure.setAttribute('aria-hidden','true');measure.inert=true;
 measure.innerHTML=titles.map((_,i)=>page(i)).join('');book.append(measure);
 function size(){
  const height=Math.max(...[...measure.children].map(p=>p.getBoundingClientRect().height));
  if(height>0)book.style.setProperty('--sheet-height',Math.ceil(height)+'px');
 }
 function showPages(indices){spread.innerHTML=indices.map(page).join('')}
 function render(){
  book.classList.toggle('s12-closed',!isOpen);book.setAttribute('aria-busy',String(busy));
  showPages(mobile.matches?[position]:[position,position+1]);
  cover.hidden=isOpen;spread.inert=!isOpen;spread.setAttribute('aria-hidden',String(!isOpen));
  prev.hidden=!isOpen;next.hidden=!isOpen||position>=(mobile.matches?5:4);
  prev.querySelector('span').textContent=position===0?'Couverture':'Précédente';
  prev.setAttribute('aria-label',position===0?'Revenir à la couverture':'Page précédente');
  count.textContent=!isOpen?'Couverture':mobile.matches?'Page '+(position+1)+' / 6':'Pages '+(position+1)+'–'+(position+2)+' / 6';
 }
 function cleanup(){
  if(animation){animation.cancel();animation=null}
  if(temporary){temporary.remove();temporary=null}
  animation=null;
 }
 function settle(token,fn){
  if(token!==generation)return;
  cleanup();busy=false;fn();render();
  if(queue.length&&isOpen){const dir=queue.shift();requestAnimationFrame(()=>turn(dir))}
 }
 function play(node,frames,options,done){
  const token=++generation;busy=true;book.setAttribute('aria-busy','true');
  if(reduced.matches||!node.animate){settle(token,done);return}
  try{
   animation=node.animate(frames,{...options,fill:'both'});
   animation.finished.then(()=>settle(token,done),()=>{});
  }catch{settle(token,done)}
 }
 function openMenu(){
  if(busy||isOpen)return;
  isOpen=true;render();cover.hidden=false;cover.style.pointerEvents='none';
  play(cover,[{transform:'translateX(-50%) rotateY(0deg)',opacity:1},{transform:'translateX(-100%) rotateY(-105deg)',opacity:0}],{duration:540,easing:'cubic-bezier(.45,.02,.2,1)'},()=>{
   cover.style.pointerEvents='';if(!queue.length)(next.hidden?prev:next).focus({preventScroll:true});
  });
 }
 function closeMenu(){
  if(busy||!isOpen)return;
  cover.hidden=false;cover.style.pointerEvents='none';
  play(cover,[{transform:'translateX(-100%) rotateY(-105deg)',opacity:0},{transform:'translateX(-50%) rotateY(0deg)',opacity:1}],{duration:480,easing:'cubic-bezier(.2,.7,.2,1)'},()=>{
   isOpen=false;position=mobile.matches?initial:Math.floor(initial/2)*2;queue=[];cover.style.pointerEvents='';requestAnimationFrame(()=>open.focus({preventScroll:true}));
  });
 }
 function turn(dir){
  if(busy){if(isOpen&&queue.length<3)queue.push(dir);return}
  if(!isOpen)return;
  if(dir<0&&position===0){closeMenu();return}
  const target=position+dir*(mobile.matches?1:2),max=mobile.matches?5:4;
  if(target<0||target>max)return;
  const from=position;position=target;
  if(reduced.matches||!book.animate){render();return}
  const leaf=document.createElement('div');leaf.className='s11-turn '+(dir>0?'forward':'backward');leaf.setAttribute('aria-hidden','true');leaf.inert=true;
  const front=mobile.matches?from:dir>0?from+1:from;
  const back=mobile.matches?target:dir>0?target:target+1;
  leaf.innerHTML='<div class="s11-face front">'+page(front)+'</div><div class="s11-face back">'+page(back)+'</div>';
  if(mobile.matches)showPages([target]);
  else showPages([Math.min(from,target),Math.max(from,target)+1]);
  temporary=leaf;book.append(leaf);
  play(leaf,[{transform:'rotateY(0deg)'},{transform:'rotateY('+(dir>0?-180:180)+'deg)'}],{duration:620,easing:'cubic-bezier(.36,.02,.22,1)'},()=>{});
 }
 open.addEventListener('click',openMenu);
 cover.addEventListener('click',e=>{if(e.target!==open&&!busy&&!isOpen)openMenu()});
 prev.addEventListener('click',()=>turn(-1));next.addEventListener('click',()=>turn(1));
 document.addEventListener('keydown',e=>{
  if(!isOpen||e.altKey||e.ctrlKey||e.metaKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();turn(e.key==='ArrowRight'?1:-1)}
 });
 let touch=null;
 book.addEventListener('pointerdown',e=>{
  if(!isOpen||e.pointerType!=='touch'||e.target.closest('button,a'))return;
  touch={id:e.pointerId,x:e.clientX,y:e.clientY};book.setPointerCapture(e.pointerId);
 });
 book.addEventListener('pointerup',e=>{
  if(!touch||touch.id!==e.pointerId)return;
  const dx=e.clientX-touch.x,dy=e.clientY-touch.y;touch=null;
  if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)turn(dx<0?1:-1);
 });
 book.addEventListener('pointercancel',()=>{touch=null});
 book.addEventListener('lostpointercapture',()=>{touch=null});
 let width=0,resizeFrame=0;
 function resize(){
  const w=book.clientWidth;if(w===width)return;width=w;
  ++generation;if(animation)animation.cancel();cleanup();busy=false;queue=[];cover.style.pointerEvents='';
  if(!mobile.matches)position=Math.floor(position/2)*2;
  size();render();
 }
 const schedule=()=>{if(!resizeFrame)resizeFrame=requestAnimationFrame(()=>{resizeFrame=0;resize()})};
 if('ResizeObserver' in window)new ResizeObserver(schedule).observe(book);
 else window.addEventListener('resize',schedule);
 mobile.addEventListener('change',()=>{width=0;schedule()});
 document.fonts?.ready.then(()=>{size()});
 size();render();
})();
