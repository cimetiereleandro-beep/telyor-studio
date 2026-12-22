(() => {
  const scenes = {
    plantation: {before:'Jardin avant aménagement des massifs',after:'Même jardin après plantation',desc:'Plantations · Des massifs prennent place le long de la clôture.'},
    elagage: {before:'Arbre avant élagage',after:'Arbre après élagage',desc:'Élagage · La silhouette de l’arbre est modifiée après la coupe.'},
    massif: {before:'Jardin partagé avant nettoyage',after:'Jardin partagé après nettoyage',desc:'Remise en état · Le jardin partagé est nettoyé par des bénévoles.'}
  };
  const compare=document.querySelector('#compare'), handle=document.querySelector('#handle');
  const before=document.querySelector('#before'), after=document.querySelector('#after');
  const tabs=[...document.querySelectorAll('[data-scene]')];
  let split=50, pointer=null, sceneRequest=0;
  function setSplit(n){
    split=Math.max(0,Math.min(100,n));
    compare.style.setProperty('--split',split+'%');
    handle.setAttribute('aria-valuenow',String(Math.round(split)));
    handle.setAttribute('aria-valuetext',Math.round(split)+' pour cent avant');
  }
  function position(e){const r=compare.getBoundingClientRect();if(r.width)setSplit((e.clientX-r.left)*100/r.width)}
  compare.addEventListener('pointerdown',e=>{
    if(e.button!==0||pointer!==null)return;
    e.preventDefault();
    pointer=e.pointerId;
    compare.classList.add('is-dragging');
    try{compare.setPointerCapture(pointer)}catch{}
    handle.focus({preventScroll:true});
    position(e);
  },{passive:false});
  compare.addEventListener('pointermove',e=>{
    if(e.pointerId!==pointer)return;
    e.preventDefault();position(e);
  },{passive:false});
  function release(e){
    if(e.pointerId!==pointer)return;
    const id=pointer;pointer=null;compare.classList.remove('is-dragging');
    if(compare.hasPointerCapture(id))compare.releasePointerCapture(id);
  }
  compare.addEventListener('pointerup',release);
  compare.addEventListener('pointercancel',release);
  compare.addEventListener('lostpointercapture',()=>{pointer=null;compare.classList.remove('is-dragging')});
  compare.addEventListener('dragstart',e=>e.preventDefault());
  compare.addEventListener('selectstart',e=>e.preventDefault());
  handle.addEventListener('keydown',e=>{
    const values={ArrowLeft:split-2,ArrowDown:split-2,ArrowRight:split+2,ArrowUp:split+2,Home:0,End:100,PageUp:split+10,PageDown:split-10};
    if(e.key in values){e.preventDefault();setSplit(values[e.key])}
  });
  async function chooseScene(key){
    const id=++sceneRequest, scene=scenes[key];
    const urls=['avant','apres'].map(side=>'/photos/ligne13/'+key+'-'+side+'.webp');
    try{
      await Promise.all(urls.map(url=>new Promise((resolve,reject)=>{const image=new Image();image.onload=resolve;image.onerror=reject;image.src=url})));
      if(id!==sceneRequest)return;
      compare.dataset.scene=key;before.src=urls[0];after.src=urls[1];before.alt=scene.before;after.alt=scene.after;
      document.querySelector('#scene-desc').textContent=scene.desc;setSplit(50);
      tabs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.scene===key)));
    }catch{if(id===sceneRequest)document.querySelector('#scene-desc').textContent='Cette paire de photos est indisponible. Réessayez.'}
  }
  tabs.forEach(b=>b.addEventListener('click',()=>chooseScene(b.dataset.scene)));
  document.querySelector('#scene-desc').textContent=scenes.plantation.desc;setSplit(50);
  document.querySelectorAll('.mobile-menu nav a').forEach(a=>a.addEventListener('click',()=>{document.querySelector('.mobile-menu').open=false}));

  const board=document.querySelector('#board'), objects=document.querySelector('#objects');
  const labels={tree:'Arbre',bed:'Massif',patio:'Terrasse',water:'Bassin',path:'Allée',hedge:'Haie'};
  const bounds={tree:[32,32],bed:[53,27],patio:[52,35],water:[40,25],path:[58,19],hedge:[53,13]};
  const art={
    tree:'<circle r="30" fill="#849d68" stroke="#526d44" stroke-width="2"/><circle cx="-10" cy="-7" r="15" fill="#a5bb81"/><circle cx="10" cy="5" r="16" fill="#94ac71"/><path d="M-21 7Q0-14 20-6M-7 22Q-3 0 7-22" fill="none" stroke="#6c8653" stroke-width="1.5"/>',
    bed:'<path d="M-52 2Q-49-25-16-26Q15-36 45-17Q62 5 35 23Q7 34-27 21Q-51 18-52 2Z" fill="#849f68" stroke="#5d744d" stroke-width="2"/><g fill="#c6a9c5"><circle cx="-28" cy="-4" r="5"/><circle cx="-7" cy="9" r="5"/><circle cx="12" cy="-13" r="5"/><circle cx="31" cy="4" r="5"/></g><g fill="#e1d6a5"><circle cx="-15" cy="-13" r="4"/><circle cx="6" cy="10" r="4"/><circle cx="35" cy="-10" r="4"/></g>',
    patio:'<rect x="-52" y="-35" width="104" height="70" rx="2" fill="url(#pavers)" stroke="#9e8d70" stroke-width="2"/><circle cx="15" cy="0" r="12" fill="#b9a887" stroke="#9b8968"/><path d="M0-15h-9v9m33 21h9v-9" fill="none" stroke="#8f7e61" stroke-width="3"/>',
    water:'<path d="M-38 0Q-43-22-12-24Q13-30 34-12Q49 8 22 22Q-6 34-30 17Z" fill="#91b9b1" stroke="#577f77" stroke-width="2"/><path d="M-25 0Q-5-13 18-10M-13 12Q8 3 26 6" fill="none" stroke="#c6dcd0" stroke-width="2"/>',
    path:'<path d="M-58 4Q-24-20 1-3T58-2" stroke="#a79575" stroke-width="32" fill="none" stroke-linecap="round"/><path d="M-58 4Q-24-20 1-3T58-2" stroke="#d6c6a7" stroke-width="27" fill="none" stroke-linecap="round" stroke-dasharray="14 2"/>',
    hedge:'<rect x="-53" y="-13" width="106" height="26" rx="9" fill="#71895a" stroke="#506b42" stroke-width="2"/><path d="M-43-5l8 9m5-9 8 9m5-9 8 9m5-9 8 9m5-9 8 9m5-9 8 9m5-9 8 9" stroke="#a3b87c" stroke-width="2"/>'
  };
  const order={patio:0,path:1,water:2,bed:3,hedge:4,tree:5};
  const bases={
    naturel:[['patio',380,184,0,85],['path',379,316,85,135],['bed',154,264,-15,125],['bed',573,301,65,125],['tree',105,198,0,100],['tree',633,215,0,120],['tree',125,433,0,120],['water',553,442,-10,100],['bed',303,450,0,90]],
    geometrique:[['patio',380,194,0,100],['path',380,338,90,120],['bed',165,283,90,115],['bed',592,283,90,115],['hedge',190,463,0,120],['hedge',570,463,0,120],['tree',105,190,0,90],['tree',653,190,0,90]],
    cour:[['patio',380,318,0,150],['water',518,369,0,80],['tree',380,312,0,120],['bed',125,300,90,125],['bed',635,300,90,125],['hedge',380,488,0,120]]
  };
  const names={naturel:'Naturel',geometrique:'Géométrique',cour:'Cour'};
  let items=[],selected=null,layout='naturel',base='naturel',nextId=1,history=[],drag=null,sizeBefore=null;
  const snapshot=()=>JSON.stringify({items,selected,layout,base});
  function remember(state=snapshot()){history.push(state);if(history.length>60)history.shift();updateTools()}
  function restore(state){const s=JSON.parse(state);items=s.items;selected=s.selected;layout=s.layout;base=s.base;render()}
  function loadBase(name,record=true){
    if(record)remember();
    layout=name;base=name;items=bases[name].map(([type,x,y,angle,size])=>({id:nextId++,type,x,y,angle,size}));
    selected=null;render();
  }
  function item(){return items.find(o=>o.id===selected)}
  function updateTools(){
    const o=item();document.querySelector('#selection').textContent=o?labels[o.type]+' · '+o.size+' %':'Aucun élément sélectionné.';
    const size=document.querySelector('#size');size.disabled=!o;size.value=o?o.size:100;
    ['rotate','duplicate','remove'].forEach(id=>document.getElementById(id).disabled=!o);
    document.querySelector('#undo').disabled=!history.length;
    document.querySelector('#layout-name').textContent=names[layout]||'Composition libre';
    document.querySelectorAll('[data-preset]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.preset===layout)));
  }
  function render(){
    objects.innerHTML=[...items].sort((a,b)=>order[a.type]-order[b.type]).map(o=>{
      const [w,h]=bounds[o.type], active=o.id===selected;
      return '<g class="object" data-id="'+o.id+'" tabindex="0" role="button" aria-label="'+labels[o.type]+', élément '+o.id+'" aria-pressed="'+active+'" transform="translate('+o.x+' '+o.y+') rotate('+o.angle+') scale('+o.size/100+')">'+
        '<rect x="'+(-w-4)+'" y="'+(-h-4)+'" width="'+(w*2+8)+'" height="'+(h*2+8)+'" fill="transparent" pointer-events="all"/>'+
        art[o.type]+(active?'<rect class="selection-outline" x="'+(-w-6)+'" y="'+(-h-6)+'" width="'+(w*2+12)+'" height="'+(h*2+12)+'" rx="5" fill="none" stroke="#344c2c" stroke-width="2.5" stroke-dasharray="5 3" pointer-events="none"/>':'')+'</g>';
    }).join('');updateTools();
  }
  function point(e){
    const p=board.createSVGPoint();p.x=e.clientX;p.y=e.clientY;
    return p.matrixTransform(board.getScreenCTM().inverse());
  }
  function clamp(o){o.x=Math.max(48,Math.min(712,o.x));o.y=Math.max(158,Math.min(514,o.y))}
  function focusObject(id){objects.querySelector('[data-id="'+id+'"]')?.focus({preventScroll:true})}
  board.addEventListener('pointerdown',e=>{
    const target=e.target.closest('[data-id]');if(!target||e.button!==0||drag)return;
    const id=Number(target.dataset.id),o=items.find(v=>v.id===id);if(!o)return;
    selected=id;const p=point(e);drag={id,pointer:e.pointerId,dx:o.x-p.x,dy:o.y-p.y,start:snapshot(),moved:false};
    board.setPointerCapture(e.pointerId);e.preventDefault();render();
  });
  board.addEventListener('pointermove',e=>{
    if(!drag||e.pointerId!==drag.pointer)return;
    const o=items.find(v=>v.id===drag.id);if(!o)return;
    const p=point(e);let x=p.x+drag.dx,y=p.y+drag.dy;
    if(Math.abs(x-o.x)+Math.abs(y-o.y)<.2)return;
    o.x=x;o.y=y;clamp(o);drag.moved=true;layout='';render();
  });
  function endDrag(e){
    if(!drag||e.pointerId!==drag.pointer)return;
    const d=drag;drag=null;if(d.moved)remember(d.start);
    if(board.hasPointerCapture(e.pointerId))board.releasePointerCapture(e.pointerId);
    focusObject(d.id);
  }
  board.addEventListener('pointerup',endDrag);board.addEventListener('pointercancel',endDrag);
  board.addEventListener('lostpointercapture',e=>{if(drag&&e.pointerId===drag.pointer)endDrag(e)});
  board.addEventListener('keydown',e=>{
    const target=e.target.closest('[data-id]');if(!target)return;
    const id=Number(target.dataset.id),o=items.find(v=>v.id===id);if(!o)return;
    if(e.key==='Enter'||e.key===' '){e.preventDefault();selected=id;render();focusObject(id);return}
    const delta={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
    if(delta){e.preventDefault();selected=id;remember();const step=e.shiftKey?15:5;o.x+=delta[0]*step;o.y+=delta[1]*step;clamp(o);layout='';render();focusObject(id)}
  });
  board.addEventListener('focusin',e=>{const t=e.target.closest('[data-id]');if(t&&selected!==Number(t.dataset.id)){selected=Number(t.dataset.id);render();focusObject(selected)}});
  const palette=document.querySelector('#palette');
  palette.innerHTML=Object.keys(labels).map(type=>'<button type="button" data-add="'+type+'" aria-label="Ajouter '+labels[type].toLowerCase()+'"><svg viewBox="-70 -42 140 84" aria-hidden="true">'+art[type]+'</svg>'+labels[type]+'</button>').join('');
  palette.addEventListener('click',e=>{
    const b=e.target.closest('[data-add]');if(!b)return;
    remember();const type=b.dataset.add;const o={id:nextId++,type,x:380+(items.length%3-1)*35,y:340,angle:0,size:100};items.push(o);selected=o.id;layout='';render();
  });
  document.querySelectorAll('[data-preset]').forEach(b=>b.addEventListener('click',()=>loadBase(b.dataset.preset)));
  document.querySelector('#rotate').onclick=()=>{const o=item();if(!o)return;remember();o.angle=(o.angle+15)%360;layout='';render()};
  document.querySelector('#duplicate').onclick=()=>{const o=item();if(!o)return;remember();const copy={...o,id:nextId++,x:o.x+24,y:o.y+24};clamp(copy);items.push(copy);selected=copy.id;layout='';render()};
  document.querySelector('#remove').onclick=()=>{if(!item())return;remember();items=items.filter(o=>o.id!==selected);selected=null;layout='';render()};
  const size=document.querySelector('#size');
  size.addEventListener('pointerdown',()=>{sizeBefore=snapshot()});
  size.addEventListener('keydown',()=>{if(sizeBefore===null)sizeBefore=snapshot()});
  size.addEventListener('input',()=>{const o=item();if(o){if(sizeBefore===null)sizeBefore=snapshot();o.size=Number(size.value);layout='';render()}});
  size.addEventListener('change',()=>{if(sizeBefore!==null){remember(sizeBefore);sizeBefore=null}});
  document.querySelector('#undo').onclick=()=>{if(history.length)restore(history.pop())};
  document.querySelector('#reset').onclick=()=>loadBase(base);
  document.querySelector('#export').onclick=()=>{
    const copy=board.cloneNode(true);copy.setAttribute('xmlns','http://www.w3.org/2000/svg');copy.setAttribute('width','760');copy.setAttribute('height','560');
    copy.querySelectorAll('.selection-outline').forEach(x=>x.remove());
    const svg=new XMLSerializer().serializeToString(copy);
    const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='plan-ligne-verte.svg';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  const initial=new URLSearchParams(location.search).get('plan');
  loadBase(Object.hasOwn(bases,initial)?initial:'naturel',false);
  const reviews=[
    ['Claire B.',5,'Le plan nous a aidés à choisir la place de la terrasse. Les circulations sont devenues évidentes dès la première esquisse.'],
    ['Marc L.',5,'Les plantations ont été pensées pour notre jardin ombragé. Nous apprécions la succession des floraisons.'],
    ['Sarah D.',4,'Le suivi des massifs et le calendrier des soins nous ont permis de mieux organiser les saisons.'],
    ['Paul R.',5,'Les perspectives ont rendu le projet très concret. La coordination des étapes nous a rassurés.']
  ];
  document.querySelector('#rating-average').textContent=(reviews.reduce((sum,r)=>sum+r[1],0)/reviews.length).toFixed(1).replace('.',',')+' / 5';
  document.querySelector('#rating-count').textContent=reviews.length+' avis';
  document.querySelector('#review-grid').innerHTML=reviews.map(([name,score,quote],i)=>
    '<article class="rating-card"><div class="rating-person"><span class="avatar avatar-'+i+'">'+name[0]+'</span><div><strong>'+name+'</strong></div></div><div class="rating-stars" aria-label="'+score+' sur 5">'+'★'.repeat(score)+'</div><p>'+quote+'</p></article>'
  ).join('');
  let placing=false, viewpoint={x:380,y:350};
  const place=document.querySelector('#place-view'),status=document.querySelector('#view-status'),marker=document.querySelector('#view-marker');
  function mark(){marker.setAttribute('transform','translate('+viewpoint.x+' '+viewpoint.y+')');marker.setAttribute('visibility','visible')}
  function stopPlace(){placing=false;place.setAttribute('aria-pressed','false');place.textContent='Placer le regard';board.classList.remove('placing');board.removeAttribute('tabindex');marker.setAttribute('visibility','hidden');status.textContent=''}
  place.onclick=()=>{if(placing){stopPlace();return}placing=true;place.setAttribute('aria-pressed','true');place.textContent='Annuler';board.classList.add('placing');status.textContent='Cliquez sur le plan ou utilisez les flèches puis Entrée.';board.setAttribute('tabindex','0');mark();board.focus({preventScroll:true})};
  board.addEventListener('pointerdown',e=>{
    if(!placing)return;
    e.stopImmediatePropagation();e.preventDefault();const p=point(e);
    viewpoint={x:Math.max(45,Math.min(715,p.x)),y:Math.max(155,Math.min(518,p.y))};stopPlace();
    window.LigneVue360.open(items,viewpoint);
  },true);
  board.addEventListener('keydown',e=>{
    if(!placing)return;
    const d={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key];
    if(d){e.preventDefault();e.stopImmediatePropagation();viewpoint.x=Math.max(45,Math.min(715,viewpoint.x+d[0]));viewpoint.y=Math.max(155,Math.min(518,viewpoint.y+d[1]));mark()}
    else if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopImmediatePropagation();stopPlace();window.LigneVue360.open(items,viewpoint)}
    else if(e.key==='Escape'){e.preventDefault();stopPlace();place.focus()}
  },true);
  board.addEventListener('pointermove',e=>{
    if(!placing)return;const p=point(e);viewpoint={x:Math.max(45,Math.min(715,p.x)),y:Math.max(155,Math.min(518,p.y))};mark();
  });
  document.querySelector('#open-360').onclick=()=>{stopPlace();window.LigneVue360.open(items,viewpoint)};
})();
