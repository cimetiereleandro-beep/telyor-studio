/* Jardin en perspective. Géométrie locale, rendu WebGL sans service extérieur. */
(() => {
  const dialog=document.querySelector('#panorama'),canvas=document.querySelector('#garden-360');
  const error=document.querySelector('#panorama-error');
  let gl,program,sky,mesh,skyBuffer,count=0,sceneItems=[],eye=[0,1.58,0],yaw=0,pitch=.02,fov=65,frame=0,drag=null,observer;
  const V=(x,y,z)=>[x,y,z],add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,n)=>a.map(v=>v*n);
  const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const norm=a=>mul(a,1/(Math.hypot(...a)||1));
  const color=h=>[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];
  let vertices=[],seed=1;
  function rnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
  const jitter=n=>(rnd()-.5)*n;
  function tri(a,b,c,col,mat=0,ns){
    const n=norm(cross(sub(b,a),sub(c,a)));
    [a,b,c].forEach((p,i)=>vertices.push(...p,...(ns?ns[i]:n),...col,mat));
  }
  function quad(a,b,c,d,col,mat=0){tri(a,b,c,col,mat);tri(a,c,d,col,mat)}
  function box(x,y,z,w,h,d,col,mat=0){
    const a=V(x-w/2,y,z-d/2),b=V(x+w/2,y,z-d/2),c=V(x+w/2,y,z+d/2),e=V(x-w/2,y,z+d/2);
    const up=p=>V(p[0],p[1]+h,p[2]),A=up(a),B=up(b),C=up(c),E=up(e);
    quad(A,E,C,B,col,mat);quad(b,a,A,B,col,mat);quad(c,b,B,C,col,mat);quad(e,c,C,E,col,mat);quad(a,e,E,A,col,mat);
  }
  function ellipse(x,y,z,rx,rz,col,mat=0,n=28){
    for(let i=0;i<n;i++){
      const a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n;
      tri(V(x,y,z),V(x+Math.cos(b)*rx,y,z+Math.sin(b)*rz),V(x+Math.cos(a)*rx,y,z+Math.sin(a)*rz),col,mat);
    }
  }
  function sphere(x,y,z,rx,ry,rz,col,mat=2,segments=8,rings=5,irregular=0){
    const rows=[];
    for(let j=0;j<=rings;j++){
      const lat=-Math.PI/2+j*Math.PI/rings,row=[];
      for(let i=0;i<segments;i++){
        const a=i*2*Math.PI/segments,nn=V(Math.cos(lat)*Math.cos(a),Math.sin(lat),Math.cos(lat)*Math.sin(a)),r=1+jitter(irregular);
        row.push([V(x+nn[0]*rx*r,y+nn[1]*ry*r,z+nn[2]*rz*r),norm(V(nn[0]/rx,nn[1]/ry,nn[2]/rz))]);
      }
      rows.push(row);
    }
    for(let j=0;j<rings;j++)for(let i=0;i<segments;i++){
      const k=(i+1)%segments,[a,na]=rows[j][i],[b,nb]=rows[j][k],[c,nc]=rows[j+1][k],[d,nd]=rows[j+1][i];
      tri(a,d,c,col,mat,[na,nd,nc]);tri(a,c,b,col,mat,[na,nc,nb]);
    }
  }
  function branch(a,b,r1,r2,col){
    const axis=norm(sub(b,a)),u=norm(cross(axis,Math.abs(axis[1])>.9?V(1,0,0):V(0,1,0))),v=cross(axis,u);
    const ring=(p,r,t)=>add(p,add(mul(u,Math.cos(t)*r),mul(v,Math.sin(t)*r)));
    for(let i=0;i<8;i++){
      const t=i*Math.PI/4,s=(i+1)*Math.PI/4;
      quad(ring(a,r1,t),ring(a,r1,s),ring(b,r2,s),ring(b,r2,t),col,0);
    }
  }
  function transform(o,x,z){
    const a=o.angle*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
    return (u,v)=>[x+c*u-s*v,z+s*u+c*v];
  }
  const C={grass:color('#7e955b'),earth:color('#685842'),bark:color('#65513a'),wood:color('#a78e69'),stone:color('#bdb29a'),leaf:color('#617e42'),leaf2:color('#839d58'),deep:color('#48663c'),shadow:color('#586b40'),cream:color('#dfd4b8'),roof:color('#705b4e'),glass:color('#708b86'),trim:color('#645c48'),water:color('#658e89')};
  // Feuilles orientées dans l’espace, avec une nervure centrale.
  function leaf(x,y,z,len,width,col,dir){
    const d=norm(dir||V(jitter(2),jitter(1.3),jitter(2)));
    let side=norm(cross(d,V(jitter(.5),1,jitter(.5))));
    if(Math.hypot(...side)<.1)side=V(1,0,0);
    const mid=V(x,y,z),tip=add(mid,mul(d,len*.52)),base=sub(mid,mul(d,len*.48));
    const l=add(mid,mul(side,width*.5)),r=sub(mid,mul(side,width*.5)),ridge=add(mid,V(0,width*.13,0));
    const n=norm(V(d[0]*.15,.85,d[2]*.15)),ns=[n,n,n];
    tri(base,l,ridge,col,2,ns);tri(l,tip,ridge,col,2,ns);
    tri(tip,r,ridge,mul(col,.91),2,ns);tri(r,base,ridge,mul(col,.91),2,ns);
  }
  function crown(x,y,z,rx,ry,rz,scale){
    const palette=[C.leaf,C.leaf2,C.deep,color('#92a65d'),color('#738e4a')];
    for(let i=0;i<320;i++){
      const a=rnd()*Math.PI*2,t=rnd()*2-1,rad=Math.cbrt(rnd()),h=Math.sqrt(1-t*t);
      const px=x+Math.cos(a)*h*rx*rad,py=y+t*ry*rad,pz=z+Math.sin(a)*h*rz*rad;
      const col=palette[Math.floor(rnd()*palette.length)];
      leaf(px,py,pz,(.17+rnd()*.12)*scale,(.075+rnd()*.055)*scale,col,V(jitter(2),jitter(1.2),jitter(2)));
    }
  }
  function tree(x,z,scale){
    const h=(3.7+rnd()*1.1)*scale,r=1.15*scale;
    ellipse(x+.42*scale,.027,z+.35*scale,r*1.35,r*.95,C.shadow,0);
    branch(V(x,0,z),V(x+.07*scale,h*.64,z),.18*scale,.075*scale,C.bark);
    for(let i=0;i<9;i++){
      const a=i*2.39996,rr=r*(.48+rnd()*.45),bx=x+Math.cos(a)*rr,bz=z+Math.sin(a)*rr,by=h*(.62+rnd()*.21);
      branch(V(x,h*(.35+rnd()*.18),z),V(bx,by,bz),.058*scale,.018*scale,C.bark);
      crown(bx,by,bz,r*.66,r*.70,r*.66,scale);
    }
    crown(x,h*.89,z,r*.72,r*.78,r*.72,scale);
  }
  function flower(x,z,scale){
    ellipse(x,.035,z,.17*scale,.17*scale,C.earth,0,8);
    for(let j=0;j<4;j++){
      const bx=x+jitter(.25)*scale,bz=z+jitter(.25)*scale,h=(.18+rnd()*.31)*scale;
      branch(V(bx,0,bz),V(bx,h,bz),.012*scale,.008*scale,C.deep);
      sphere(bx,h*.5,bz,.055*scale,.08*scale,.045*scale,C.leaf,2,5,3);
      const petal=[color('#b79bc1'),color('#dfc29b'),color('#d38e89'),color('#e7d8a4')][Math.floor(rnd()*4)];
      for(let k=0;k<5;k++){
        const a=k*Math.PI*2/5;
        sphere(bx+Math.cos(a)*.045*scale,h,bz+Math.sin(a)*.045*scale,.041*scale,.032*scale,.041*scale,petal,0,5,3);
      }
      sphere(bx,h+.01*scale,bz,.025*scale,.025*scale,.025*scale,color('#b69b4c'),0,5,3);
    }
  }
  function bed(x,z,o){
    const sc=o.size/100,T=transform(o,x,z);
    for(let i=0;i<42;i++){
      const a=i*2.39996,rad=Math.sqrt((i+.5)/42),u=Math.cos(a)*1.78*sc*rad,v=Math.sin(a)*.86*sc*rad,[px,pz]=T(u,v);
      ellipse(px,.035,pz,.19*sc,.19*sc,C.earth,0,7);
      if(i%4===0)flower(px,pz,sc*.85);
      else for(let j=0;j<12;j++){
        const t=j*2.39996,rr=(.04+rnd()*.13)*sc,hh=(.13+rnd()*.30)*sc;
        leaf(px+Math.cos(t)*rr,hh*.55,pz+Math.sin(t)*rr,hh,.065*sc,j%3?C.leaf:C.leaf2,V(Math.cos(t)*.5,1,Math.sin(t)*.5));
      }
    }
  }
  function patio(x,z,o){
    const sc=o.size/100,T=transform(o,x,z);
    const tile=(u,v,w,d,col,y)=>{
      const pts=[T(u-w/2,v-d/2),T(u+w/2,v-d/2),T(u+w/2,v+d/2),T(u-w/2,v+d/2)].map(([a,b])=>V(a,y,b));
      quad(pts[3],pts[2],pts[1],pts[0],col,4);
    };
    tile(0,0,3.8*sc,2.55*sc,C.trim,.045);
    for(let i=0;i<8;i++)for(let j=0;j<6;j++){
      const v=.9+rnd()*.1,col=mul(C.stone,v);
      tile((i-3.5)*.47*sc,(j-2.5)*.415*sc,.456*sc,.402*sc,col,.055);
    }
  }
  function path(x,z,o){
    const sc=o.size/100,T=transform(o,x,z);
    for(let i=0;i<12;i++){
      const u=(i-5.5)*.33*sc,v=Math.sin(i*.48)*.24*sc,[px,pz]=T(u,v);
      const a=o.angle*Math.PI/180;
      box(px,.035,pz,.27*sc,.035,.28*sc,mul(C.stone,.92+rnd()*.08),4);
    }
  }
  function hedge(x,z,o){
    const sc=o.size/100,T=transform(o,x,z);
    for(let i=0;i<25;i++){
      const [px,pz]=T((i-12)*.15*sc,jitter(.06)*sc);
      for(let j=0;j<32;j++){
        const a=rnd()*Math.PI*2,rr=rnd()*.27*sc;
        leaf(px+Math.cos(a)*rr,(.1+rnd()*1.18)*sc,pz+Math.sin(a)*rr,.19*sc,.095*sc,j%3?C.leaf:C.leaf2,V(jitter(2),jitter(1),jitter(2)));
      }
    }
  }
  function pond(x,z,o){
    const sc=o.size/100;
    ellipse(x,.04,z,1.4*sc,.87*sc,C.stone,4);
    ellipse(x,.055,z,1.26*sc,.75*sc,C.water,3);
    for(let i=0;i<17;i++){
      const a=i*2*Math.PI/17;
      sphere(x+Math.cos(a)*1.34*sc,.08,z+Math.sin(a)*.8*sc,.10*sc,.07*sc,.10*sc,C.stone,4,5,3,.3);
    }
    ellipse(x-.35*sc,.065,z,.16*sc,.12*sc,C.leaf2,0,12);
  }
  function house(){
    box(0,0,-8.15,10,2.8,3.1,C.cream,4);
    box(0,0,-6.57,10.1,.16,.12,C.stone,4);
    const a=V(-5.3,2.8,-6.38),b=V(5.3,2.8,-6.38),c=V(5.3,3.8,-8.2),d=V(-5.3,3.8,-8.2);
    quad(a,b,c,d,C.roof,4);quad(d,c,V(5.3,2.8,-9.9),V(-5.3,2.8,-9.9),C.roof,4);
    tri(a,d,V(-5.3,2.8,-9.9),C.cream,4);tri(b,V(5.3,2.8,-9.9),c,C.cream,4);
    [-3.6,-1.7,1.7,3.6].forEach(x=>{
      box(x,.88,-6.568,1.25,1.38,.09,C.trim);
      box(x,1,-6.51,1.06,1.15,.04,C.glass);
      box(x,1,-6.48,.045,1.15,.04,C.trim);box(x,1.53,-6.48,1.06,.04,.04,C.trim);
      box(x,.85,-6.46,1.35,.07,.22,C.stone);
    });
    // Joints du soubassement et lignes des tuiles.
    for(let row=0;row<2;row++)for(let i=0;i<20;i++){
      const x=-4.75+i*.5+(row?.12:0);
      box(x,.02+row*.085,-6.54,.48,.075,.055,mul(C.stone,.92+rnd()*.08),4);
    }
    for(let row=1;row<8;row++){
      const t=row/8,z=-6.38-1.82*t,y=2.8+t*1.0;
      quad(V(-5.3,y+.012,z),V(5.3,y+.012,z),V(5.3,y+.025,z-.025),V(-5.3,y+.025,z-.025),mul(C.roof,.73),4);
    }
    box(0,2.73,-6.4,10.6,.065,.09,C.trim);
    box(0,.1,-6.54,1.05,2.2,.12,C.trim);box(0,.9,-6.46,.75,1.25,.04,C.glass);
    box(.32,.85,-6.39,.06,.10,.08,C.stone);
  }
  function fence(){
    const segments=[[-12.1,-6.65,-12.1,6.65],[12.1,-6.65,12.1,6.65],[-12.1,6.65,12.1,6.65],[-12.1,-6.65,-5.1,-6.65],[5.1,-6.65,12.1,-6.65]];
    for(const [x,z,X,Z] of segments){
      const len=Math.hypot(X-x,Z-z),n=Math.ceil(len/.21),alongX=Math.abs(X-x)>Math.abs(Z-z);
      for(let i=0;i<=n;i++){
        const t=i/n,px=x+(X-x)*t,pz=z+(Z-z)*t;
        box(px,0,pz,alongX?.16:.06,1.43+jitter(.025),alongX?.06:.16,mul(C.wood,.92+rnd()*.1),5);
      }
      for(const h of [.3,1.12]){
        if(alongX)box((x+X)/2,h,(z+Z)/2,len,.09,.08,C.wood);
        else box((x+X)/2,h,(z+Z)/2,.08,.09,len,C.wood);
      }
    }
  }
  function build(items){
    vertices=[];seed=4271;
    quad(V(-100,-.05,-100),V(-100,-.05,100),V(100,-.05,100),V(100,-.05,-100),C.grass,1);
    quad(V(-12.15,0,-6.7),V(-12.15,0,6.7),V(12.15,0,6.7),V(12.15,0,-6.7),C.grass,1);
    ellipse(1,-.002,-7.2,6,2.6,C.shadow,1);
    house();fence();
    // Pelouse fine, éclairée dans le sens du sol.
    const grassN=[0,1,0];
    for(let i=0;i<42000;i++){
      const x=(rnd()-.5)*24,z=(rnd()-.5)*13.2,h=.015+rnd()*.035,w=.004+rnd()*.005;
      const col=mul(i%3?C.leaf2:C.leaf,.91+rnd()*.13);
      tri(V(x-w,.005,z),V(x+w,.005,z),V(x+jitter(.025),h,z+jitter(.025)),col,1,[grassN,grassN,grassN]);
    }
    const scale=.035;
    for(const o of [...items].sort((a,b)=>['patio','path','water','bed','hedge','tree'].indexOf(a.type)-['patio','path','water','bed','hedge','tree'].indexOf(b.type))){
      const x=(o.x-380)*scale,z=(o.y-335)*scale,sc=o.size/100;
      if(o.type==='tree')tree(x,z,sc);
      if(o.type==='bed')bed(x,z,o);
      if(o.type==='patio')patio(x,z,o);
      if(o.type==='path')path(x,z,o);
      if(o.type==='hedge')hedge(x,z,o);
      if(o.type==='water')pond(x,z,o);
    }
  }
  const noise= `
    float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float noise(vec2 p){
      vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f);
      return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.)),f.x),f.y);
    }`;
  const meshVS=`
    attribute vec3 aPos; attribute vec3 aNormal; attribute vec3 aColor; attribute float aMat;
    uniform mat4 uVP; varying vec3 vPos; varying vec3 vNormal; varying vec3 vColor; varying float vMat;
    void main(){vPos=aPos;vNormal=aNormal;vColor=aColor;vMat=aMat;gl_Position=uVP*vec4(aPos,1.);}
  `;
  const meshFS=`
    precision highp float; varying vec3 vPos; varying vec3 vNormal; varying vec3 vColor; varying float vMat;
    uniform vec3 uEye;
    `+noise+`
    void main(){
      vec3 n=normalize(vNormal),sun=normalize(vec3(-.48,.82,.32));
      float light=max(dot(n,sun),0.);
      vec3 col=vColor;
      if(vMat>.5 && vMat<1.5){
        float broad=noise(vPos.xz*1.3),grain=noise(vPos.xz*55.);
        col*=.81+.20*broad+.19*grain;
      }else if(vMat>1.5 && vMat<2.5){
        float leaf=noise(vPos.xz*14.+vPos.yy*8.)*.55+noise(vPos.xy*29.)*.45;
        col*=.71+.49*leaf;
      }else if(vMat>2.5 && vMat<3.5){
        float ripple=noise(vPos.xz*vec2(3.,21.));
        col=mix(col,vec3(.69,.80,.77),.2+ripple*.22);
        vec3 view=normalize(uEye-vPos);
        light+=pow(max(dot(reflect(-sun,n),view),0.),25.)*.65;
      }else if(vMat>4.5){
        float grain=noise(vec2(vPos.x+vPos.z,vPos.y*.12)*45.);
        col*=.83+.23*grain;
      }else if(vMat>3.5){
        col*=.93+.09*noise(vPos.xz*18.+vPos.yy*12.);
      }
      vec3 lit=col*(vec3(.52,.56,.52)+vec3(.53,.48,.39)*light);
      float fog=1.-exp(-length(vPos-uEye)*.006);
      gl_FragColor=vec4(mix(lit,vec3(.72,.79,.78),fog),1.);
    }`;
  const skyVS=`attribute vec2 aPos; varying vec2 uv; void main(){uv=aPos;gl_Position=vec4(aPos,1.,1.);}`;
  const skyFS=`
    precision highp float; varying vec2 uv; uniform vec3 uForward,uRight,uUp; uniform float uAspect,uTan;
    `+noise+`
    void main(){
      vec3 d=normalize(uForward+uRight*uv.x*uAspect*uTan+uUp*uv.y*uTan);
      float h=max(d.y,0.);
      vec3 col=mix(vec3(.76,.83,.80),vec3(.29,.54,.70),pow(h,.65));
      vec2 p=d.xz/(max(d.y,.04)+.24)*2.1;
      float cloud=noise(p*1.5)*.6+noise(p*3.2)*.27+noise(p*7.1)*.13;
      col=mix(col,vec3(.91,.92,.84),smoothstep(.59,.82,cloud)*smoothstep(.02,.23,h)*.48);
      float sun=max(dot(d,normalize(vec3(-.48,.82,.32))),0.);
      col+=vec3(.32,.23,.12)*pow(sun,60.);
      gl_FragColor=vec4(col,1.);
    }`;
  function shader(type,source){
    const sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh);
    if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
    return sh;
  }
  function link(vs,fs){
    const p=gl.createProgram(),v=shader(gl.VERTEX_SHADER,vs),f=shader(gl.FRAGMENT_SHADER,fs);
    gl.attachShader(p,v);gl.attachShader(p,f);gl.linkProgram(p);gl.deleteShader(v);gl.deleteShader(f);
    if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
    return p;
  }
  function init(){
    if(gl&&!gl.isContextLost())return;
    gl=canvas.getContext('webgl',{antialias:true,alpha:false,powerPreference:'high-performance'});
    if(!gl)throw Error('WebGL indisponible');
    program=link(meshVS,meshFS);sky=link(skyVS,skyFS);
    mesh=gl.createBuffer();skyBuffer=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,skyBuffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);
  }
  function upload(){
    build(sceneItems);count=vertices.length/10;
    gl.bindBuffer(gl.ARRAY_BUFFER,mesh);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);vertices=[];
  }
  const uniform=(p,n)=>gl.getUniformLocation(p,n);
  function basis(){
    const f=V(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch));
    const r=norm(cross(f,V(0,1,0))),u=norm(cross(r,f));return [f,r,u];
  }
  function view(f,r,u){
    return new Float32Array([r[0],u[0],-f[0],0,r[1],u[1],-f[1],0,r[2],u[2],-f[2],0,-dot(r,eye),-dot(u,eye),dot(f,eye),1]);
  }
  function perspective(aspect){
    const t=1/Math.tan(fov*Math.PI/360),near=.08,far=140;
    return new Float32Array([t/aspect,0,0,0,0,t,0,0,0,0,(far+near)/(near-far),-1,0,0,2*far*near/(near-far),0]);
  }
  function multiply(a,b){
    const out=new Float32Array(16);
    for(let c=0;c<4;c++)for(let r=0;r<4;r++)for(let k=0;k<4;k++)out[c*4+r]+=a[k*4+r]*b[c*4+k];
    return out;
  }
  function attr(p,name,size,stride,offset){
    const a=gl.getAttribLocation(p,name);if(a<0)return;
    gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,size,gl.FLOAT,false,stride,offset);
  }
  function clearAttrs(){for(let i=0;i<gl.getParameter(gl.MAX_VERTEX_ATTRIBS);i++)gl.disableVertexAttribArray(i)}
  function render(){
    frame=0;if(!dialog.open||!gl||gl.isContextLost())return;
    const rect=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,2);
    const w=Math.max(1,Math.round(rect.width*dpr)),h=Math.max(1,Math.round(rect.height*dpr));
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
    gl.viewport(0,0,w,h);gl.clearColor(.6,.7,.7,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const [f,r,u]=basis(),aspect=w/h,tan=Math.tan(fov*Math.PI/360);
    gl.disable(gl.DEPTH_TEST);gl.useProgram(sky);clearAttrs();gl.bindBuffer(gl.ARRAY_BUFFER,skyBuffer);attr(sky,'aPos',2,0,0);
    gl.uniform3fv(uniform(sky,'uForward'),f);gl.uniform3fv(uniform(sky,'uRight'),r);gl.uniform3fv(uniform(sky,'uUp'),u);
    gl.uniform1f(uniform(sky,'uAspect'),aspect);gl.uniform1f(uniform(sky,'uTan'),tan);gl.drawArrays(gl.TRIANGLES,0,6);
    gl.enable(gl.DEPTH_TEST);gl.useProgram(program);clearAttrs();gl.bindBuffer(gl.ARRAY_BUFFER,mesh);
    attr(program,'aPos',3,40,0);attr(program,'aNormal',3,40,12);attr(program,'aColor',3,40,24);attr(program,'aMat',1,40,36);
    gl.uniformMatrix4fv(uniform(program,'uVP'),false,multiply(perspective(aspect),view(f,r,u)));
    gl.uniform3fv(uniform(program,'uEye'),eye);gl.drawArrays(gl.TRIANGLES,0,count);
    const deg=((yaw*180/Math.PI)%360+360)%360,dirs=['N','NE','E','SE','S','SO','O','NO'];
    document.querySelector('#compass-text').textContent=dirs[Math.round(deg/45)%8]+' · '+Math.round(deg)%360+'°';
    document.querySelector('#compass-needle').style.transform='rotate('+(-deg)+'deg)';
  }
  function request(){if(!frame)frame=requestAnimationFrame(render)}
  function reset(){yaw=-Math.PI/4;pitch=.01;fov=65;request()}
  function turn(dx,dy){yaw+=dx;pitch=Math.max(-1.25,Math.min(1.25,pitch+dy));request()}
  function zoom(d){fov=Math.max(35,Math.min(90,fov+d));request()}
  function open(items,point){
    sceneItems=items.map(o=>({...o}));eye=[(point.x-380)*.035,1.58,(point.y-335)*.035];
    dialog.showModal();reset();error.hidden=true;canvas.hidden=false;
    try{init();upload();request()}catch(e){error.hidden=false;canvas.hidden=true;console.warn('Vue 360 indisponible',e)}
    if(!observer){observer=new ResizeObserver(request);observer.observe(canvas)}
    canvas.focus({preventScroll:true});
  }
  window.LigneVue360={open};
  document.querySelector('#close-360').onclick=()=>dialog.close();
  document.querySelector('#look-left').onclick=()=>turn(-Math.PI/8,0);
  document.querySelector('#look-right').onclick=()=>turn(Math.PI/8,0);
  document.querySelector('#zoom-in').onclick=()=>zoom(-8);
  document.querySelector('#zoom-out').onclick=()=>zoom(8);
  document.querySelector('#reset-view').onclick=reset;
  canvas.addEventListener('pointerdown',e=>{
    if(e.button!==0||drag)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    turn((drag.x-e.clientX)*.006,(e.clientY-drag.y)*.006);drag.x=e.clientX;drag.y=e.clientY;
  });
  function end(e){if(drag&&drag.id===e.pointerId){drag=null;if(canvas.hasPointerCapture(e.pointerId))canvas.releasePointerCapture(e.pointerId)}}
  canvas.addEventListener('pointerup',end);canvas.addEventListener('pointercancel',end);canvas.addEventListener('lostpointercapture',()=>{drag=null});
  canvas.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY*.035)},{passive:false});
  canvas.addEventListener('keydown',e=>{
    const a={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.09],ArrowDown:[0,-.09]}[e.key];
    if(a){e.preventDefault();turn(...a)}else if(e.key==='+'||e.key==='='){e.preventDefault();zoom(-8)}else if(e.key==='-'){e.preventDefault();zoom(8)}
  });
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();error.hidden=false;canvas.hidden=true});
  canvas.addEventListener('webglcontextrestored',()=>{gl=null;if(dialog.open){try{canvas.hidden=false;error.hidden=true;init();upload();request()}catch{error.hidden=false}}});
  dialog.addEventListener('close',()=>{drag=null;if(frame){cancelAnimationFrame(frame);frame=0}});
})();
