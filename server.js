const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'public'),dataDir=process.env.DATA_DIR||path.join(__dirname,'private-data');
const types={'.ttf':'font/ttf','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.pdf':'application/pdf'};
const hits=new Map();
// Envoie chaque demande par e-mail via un script Google (adresse dans la variable MAIL_WEBHOOK_URL).
async function notify(subject,data){
 const hook=process.env.MAIL_WEBHOOK_URL;if(!hook)return;
 const text=Object.entries(data).map(([k,v])=>k+' : '+(Array.isArray(v)?v.join(', '):v)).join('\n');
 const r=await fetch(hook,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({subject,text,replyTo:data.email||''}),signal:AbortSignal.timeout(15000)});
 if(!r.ok||(await r.text()).trim()!=='ok')throw new Error('E-mail non envoyé');
}
function respond(res,code,body,type='application/json'){res.writeHead(code,{'Content-Type':type,'X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','Content-Security-Policy':"default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; script-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'"});res.end(type==='application/json'?JSON.stringify(body):body)}
const server=http.createServer((req,res)=>{
 let url;try{url=new URL(req.url,'http://localhost')}catch{return respond(res,400,{error:'URL invalide'})}
 if(url.pathname==='/healthz'){return respond(res,200,{ok:true},'application/json')}
 if(url.pathname==='/api/aquafix-requests'){
  if(req.method!=='POST')return respond(res,405,{error:'Méthode invalide'});
  if(!String(req.headers['content-type']||'').startsWith('application/json'))return respond(res,415,{error:'Format invalide'});
  if(req.headers.origin){try{if(new URL(req.headers.origin).host!==req.headers.host)return respond(res,403,{error:'Origine invalide'})}catch{return respond(res,403,{error:'Origine invalide'})}}
  const ip='aqua:'+req.socket.remoteAddress,now=Date.now(),entry=hits.get(ip)||{time:now,count:0};
  if(now-entry.time>600000){entry.time=now;entry.count=0}entry.count++;hits.set(ip,entry);
  if(entry.count>15)return respond(res,429,{error:'Trop de demandes. Réessayez plus tard.'});
  let body='',large=false;
  req.on('data',chunk=>{if(large)return;body+=chunk;if(Buffer.byteLength(body)>8000){large=true;body='';respond(res,413,{error:'Demande trop volumineuse'})}});
  req.on('end',async()=>{if(large)return;let data;try{data=JSON.parse(body)}catch{return respond(res,400,{error:'Format invalide'})}
   if(!data||typeof data!=='object')return respond(res,400,{error:'Données invalides'});
   const fields=['name','phone','postal','service','priority','slot','description'],clean={};
   for(const key of fields){if(typeof data[key]!=='string')return respond(res,400,{error:'Champs requis'});clean[key]=data[key].trim()}
   const digits=clean.phone.replace(/\D/g,'');
   const services=['fuites','evacuation','sanitaires','chauffage','robinetterie','entretien','autre'];
   const validSlot=clean.slot==='À convenir'||(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(clean.slot)&&Number.isFinite(Date.parse(clean.slot))&&Date.parse(clean.slot)>Date.now());
   if(data.consent!==true||!clean.name||clean.name.length>100||digits.length<8||digits.length>15||clean.phone.length>25||!/^\d{5}$/.test(clean.postal)||!services.includes(clean.service)||!['normal','urgent'].includes(clean.priority)||!validSlot||!clean.description||clean.description.length>1500)return respond(res,400,{error:'Vérifiez les informations de la demande.'});
   try{fs.mkdirSync(dataDir,{recursive:true,mode:0o700});fs.appendFileSync(path.join(dataDir,'aquafix-requests.jsonl'),JSON.stringify({id:require('node:crypto').randomUUID(),date:new Date().toISOString(),consent:true,data:clean})+'\n',{mode:0o600});await notify('Nouvelle demande AquaFix (démonstration)',clean);return respond(res,201,{ok:true})}
   catch{return respond(res,500,{error:'Enregistrement impossible. Réessayez.'})}
  });return
 }
 if(url.pathname==='/api/requests'){
  if(req.method!=='POST')return respond(res,405,{error:'Méthode invalide'});
  if(!String(req.headers['content-type']||'').startsWith('application/json'))return respond(res,415,{error:'Format invalide'});
  if(req.headers.origin){try{if(new URL(req.headers.origin).host!==req.headers.host)return respond(res,403,{error:'Origine invalide'})}catch{return respond(res,403,{error:'Origine invalide'})}}
  const ip=req.socket.remoteAddress,now=Date.now(),entry=hits.get(ip)||{time:now,count:0};if(now-entry.time>600000){entry.time=now;entry.count=0}entry.count++;hits.set(ip,entry);if(entry.count>15)return respond(res,429,{error:'Trop de demandes'});
  let body='';req.on('data',chunk=>{body+=chunk;if(Buffer.byteLength(body)>40000)req.destroy()});req.on('end',async()=>{try{
   const {kind,data}=JSON.parse(body);if(!['contact','questionnaire'].includes(kind)||!data||typeof data!=='object'||data.website_url||!(data.consent===true||data.consent==='on')||typeof data.email!=='string'||!/^\S+@\S+\.\S+$/.test(data.email)||data.email.length>250)return respond(res,400,{error:'Données invalides'});
   if(kind==='contact'&&(!data.name||!data.message||!data.service))return respond(res,400,{error:'Champs requis'});
   const allowed=['name','company','email','service','message','business','person','city','links','description','interests','presence','priority','difficulty','objective','audience','zone','date','style','inspiration','avoid','materials','delay','budget','validator','extra'];
   const clean={};for(const key of allowed){const v=data[key];if(typeof v==='string')clean[key]=v.slice(0,3000);else if(Array.isArray(v))clean[key]=v.filter(x=>typeof x==='string').slice(0,10).map(x=>x.slice(0,250))}
   fs.mkdirSync(dataDir,{recursive:true,mode:0o700});fs.appendFileSync(path.join(dataDir,'requests.jsonl'),JSON.stringify({id:require('node:crypto').randomUUID(),date:new Date().toISOString(),kind,consent:true,data:clean})+'\n',{mode:0o600});await notify('Nouvelle demande du site ('+kind+')',clean);return respond(res,201,{ok:true})
  }catch{return respond(res,500,{error:'Enregistrement impossible'})}});return
 }
 if(!['GET','HEAD'].includes(req.method))return respond(res,405,{error:'Méthode invalide'});
 let pathname;try{pathname=decodeURIComponent(url.pathname)}catch{return respond(res,400,{error:'URL invalide'})}
 let file=path.resolve(root,'.'+pathname);if(!file.startsWith(root+path.sep)&&file!==root)return respond(res,403,{error:'Accès refusé'});
 if(!path.extname(pathname))file=path.join(root,'index.html');
 fs.readFile(file,(err,buf)=>{if(err)return respond(res,404,{error:'Introuvable'});respond(res,200,req.method==='HEAD'?'':buf,types[path.extname(file)]||'application/octet-stream')});
});
server.listen(Number(process.env.PORT)||3000,process.env.HOST||'0.0.0.0',()=>console.log('Telyor Studio disponible sur http://localhost:'+(process.env.PORT||3000)));
