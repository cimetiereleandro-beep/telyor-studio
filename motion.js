/* Animations progressives partagées par le studio et les démonstrations. */
(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const selector='main h2, main figure, main .expertise-art-frame, main .studio-project-photo, main .tariff-card, main .expertise-photo, main .service, main .story-visual, main .s9-section article, main .review-card, main .workshop-photo, main .service-card, main .atlas-card, main .care-items details';
 const effects=['rise','curtain','focus','side','float'];
 let observer,mutation,frame=0;
 function observe(root=document){
  if(reduced.matches||!('IntersectionObserver' in window))return;
  if(!observer)observer=new IntersectionObserver(entries=>{
   for(const entry of entries)if(entry.isIntersecting){
    entry.target.dataset.motionState='shown';observer.unobserve(entry.target);
   }
  },{rootMargin:'0px 0px -5% 0px',threshold:.08});
  root.querySelectorAll(selector).forEach((el,i)=>{
   if(el.dataset.motion||el.closest('.studio-hero, .s9-hero, .aq-hero, .hero, .bot-panel, .s11-book, .s11-measure, dialog, [hidden]'))return;
   if(el.closest('[data-motion]'))return;
   const photo=el.matches('figure, .expertise-art-frame, .studio-project-photo, .expertise-photo, .story-visual, .workshop-photo');
   const theme=document.body.dataset.motionTheme;
   let effect=photo?['curtain','focus','side'][i%3]:effects[(i+2)%effects.length];
   if(theme==='restaurant'&&photo)effect=i%2?'focus':'curtain';
   if(theme==='garden'&&photo)effect=i%2?'side':'curtain';
   if(theme==='water'&&photo)effect=i%2?'side':'focus';
   const rect=el.getBoundingClientRect();
   if(rect.bottom<=0||rect.top<innerHeight*1.04||!rect.height)return;
   el.dataset.motion=effect;el.dataset.motionState='pending';
   el.dataset.motionSide=i%2?'left':'right';
   observer.observe(el);
  });
 }
 function refresh(){observe(document)}
 function schedule(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;refresh()})}
 function start(){
  const path=location.pathname;
  if(path.includes('/demos/')){
   document.body.dataset.motionTheme=/sillage|restaurant/.test(path)?'restaurant':/ligne|paysagiste/.test(path)?'garden':'water';
  }
  refresh();
  const main=document.querySelector('main');
  if(main){
   const panels='#home-art-panel, #studio-project-view, #portfolio-tiles, #social-universe, .s11-exp-panel, #method-panel, #home-expertise-text-0, #home-expertise-text-1, #home-expertise-text-2';
   const updated=new Set();let panelFrame=0;
   mutation=new MutationObserver(records=>{
    schedule();
    if(reduced.matches||!Element.prototype.animate)return;
    for(const record of records){
     const target=record.target.nodeType===1?record.target:record.target.parentElement;
     const panel=target?.closest(panels);
     if(panel&&panel.isConnected&&panel.getBoundingClientRect().height)updated.add(panel);
    }
    if(updated.size&&!panelFrame)panelFrame=requestAnimationFrame(()=>{
     panelFrame=0;
     for(const panel of updated){
      panel.getAnimations().filter(a=>a.id==='panel-change').forEach(a=>a.cancel());
      const a=panel.animate([{opacity:.55,translate:'0 8px'},{opacity:1,translate:'0 0'}],{duration:380,easing:'cubic-bezier(.19,1,.22,1)'});
      a.id='panel-change';
     }
     updated.clear();
    });
   });
   mutation.observe(main,{childList:true,subtree:true});
  }
 }
 reduced.addEventListener('change',()=>{
  if(reduced.matches){observer?.disconnect();document.querySelectorAll('[data-motion-state="pending"]').forEach(el=>{el.dataset.motionState='shown'})}
  else refresh();
 });
 document.addEventListener('click',e=>{
  if(reduced.matches||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  const target=e.target.closest('button:not([disabled]), a');
  if(!target||!Element.prototype.animate)return;
  const r=target.getBoundingClientRect();
  if(!r.width||!r.height)return;
  const dot=document.createElement('span');dot.className='motion-pulse';dot.setAttribute('aria-hidden','true');
  const x=e.detail?e.clientX:r.left+r.width/2,y=e.detail?e.clientY:r.top+r.height/2;
  dot.style.left=x+'px';dot.style.top=y+'px';document.body.append(dot);
  const a=dot.animate([{opacity:.42,transform:'translate(-50%,-50%) scale(.3)'},{opacity:0,transform:'translate(-50%,-50%) scale(2.4)'}],{duration:420,easing:'ease-out'});
  a.onfinish=()=>dot.remove();a.oncancel=()=>dot.remove();
 },true);
 window.TelyorMotion={refresh:schedule};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
