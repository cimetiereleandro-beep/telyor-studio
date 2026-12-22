const tiles=document.querySelector('#a9-tiles');
if(tiles){
 tiles.innerHTML=aquaServices.map((s,i)=>'<a class="a9-tile" href="/demos/aqua-prestation.html?service='+s.id+'"><span class="a9-icon">'+aquaIcon(s.icon)+'</span><h3>'+s.name+'</h3><p>'+s.desc+'</p><span class="tile-link">Voir la fiche ↗</span></a>').join('');
}
const paramsA=new URLSearchParams(location.search),detail=document.querySelector('#a9-detail');
if(detail){
 const s=aquaServices.find(x=>x.id===paramsA.get('service'))||aquaServices[0];
 const method=aquaMethods[s.id];
 detail.innerHTML='<section class="a9-section a9-wrap"><a class="link" href="/demos/plombier.html#services">← Catalogue des prestations</a><div class="a9-detail-grid" style="margin-top:24px"><div><span class="kicker">Fiche prestation</span><h1>'+s.name+'.</h1><p>'+s.desc+'</p><a class="button a9-primary" style="margin-top:18px" href="/demos/aqua-demande.html?service='+s.id+'">Préparer cette demande ↗</a></div><figure><img src="/photos/'+s.img+'" alt="Photographie d’illustration de la prestation"></figure></div></section>'+
 '<section class="a9-section a9-method"><div class="a9-wrap"><span class="kicker">Périmètre</span><h2>Ce que la fiche couvre.</h2><div class="a9-scope"><article><h3>Situations courantes</h3><ul>'+s.signs.map(v=>'<li>'+v+'</li>').join('')+'</ul></article><article><h3>Étapes envisagées</h3><ul>'+s.scope.map(v=>'<li>'+v+'</li>').join('')+'</ul></article></div></div></section>'+
 '<section class="a9-section a9-wrap"><span class="kicker">Déroulement détaillé</span><h2>Comment nous procédons.</h2><p class="a10-intro">'+method.intro+'</p><div class="a10-timeline">'+method.steps.map(([title,text],i)=>'<article><span>0'+(i+1)+'</span><div><h3>'+title+'</h3><p>'+text+'</p></div></article>').join('')+'</div></section>'+
 '<section class="a9-section a9-wrap a9-faq"><div><span class="kicker">Questions</span><h2>À propos de cette prestation.</h2></div><div class="faq-list">'+method.faq.map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')+'<details><summary>Comment préparer le premier échange ?</summary><p>Décrivez le lieu, l’équipement et les signes observés. Le guide permet de préparer un résumé de démonstration.</p></details></div></section>'+
 '<section class="a9-section a9-wrap"><span class="kicker">Catalogue</span><h2>Autres prestations.</h2><div class="a9-tiles">'+aquaServices.filter(x=>x!==s).map(x=>'<a class="a9-tile" href="/demos/aqua-prestation.html?service='+x.id+'"><span class="a9-icon">'+aquaIcon(x.icon)+'</span><h3>'+x.name+'</h3><span class="tile-link">Ouvrir ↗</span></a>').join('')+'</div></section>';
}
const wizard=document.querySelector('#a9-wizard');
if(wizard){
 let step=0,selected=[paramsA.get('service')||'','',''];
 if(!aquaServices.some(s=>s.id===selected[0]))selected[0]='';
 const back=document.querySelector('#a9-back'),next=document.querySelector('#a9-next'),choices=document.querySelector('#a9-choices'),question=document.querySelector('#a9-question'),final=document.querySelector('#a9-final');
 const delays=['À préciser rapidement','Dans les prochains jours','Projet à planifier'];
 function draw(){
  const s=aquaServices.find(x=>x.id===selected[0]);
  const titles=['Quel est votre besoin ?','Quelle situation décrit le mieux votre besoin ?','Quel délai envisagez-vous ?','Votre résumé.'];
  document.querySelector('#a9-step').textContent=step<3?'Étape '+(step+1)+' / 3':'Simulation prête';
  document.querySelectorAll('.a9-progress span').forEach((el,i)=>el.classList.toggle('on',i<=step));
  question.textContent=titles[step];choices.replaceChildren();final.textContent='';
  const items=step===0?aquaServices.map(x=>[x.id,x.name]):step===1?(s?.choices||[]).map(x=>[x,x]):step===2?delays.map(x=>[x,x]):[];
  items.forEach(([value,label])=>{
   const b=document.createElement('button');b.type='button';b.textContent=label;b.setAttribute('aria-pressed',String(selected[step]===value));
   b.onclick=()=>{selected[step]=value;if(step<2)for(let i=step+1;i<3;i++)selected[i]='';choices.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));next.disabled=false};choices.append(b);
  });
  back.hidden=step===0;next.textContent=step===3?'Recommencer':'Continuer →';next.disabled=step<3&&!selected[step];
  if(step===3)final.textContent=[s?.name,selected[1],selected[2]].filter(Boolean).join(' · ')+' — Aucune demande n’a été envoyée.';
 }
 back.onclick=()=>{if(step>0)step--;draw();question.focus()};
 next.onclick=()=>{if(step===3){step=0;selected=['','','']}else if(selected[step])step++;draw();question.focus()};
 draw();
}
