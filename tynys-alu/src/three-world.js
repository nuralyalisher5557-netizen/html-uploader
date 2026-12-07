/* ===== W3: one WebGL renderer shared by every 3D section; procedural anatomy ===== */
const W3=(()=>{
const T=window.THREE;const api={active:false,ok:false};
function hasGL(){try{const c=document.createElement('canvas');return !!(window.WebGLRenderingContext&&(c.getContext('webgl2')||c.getContext('webgl')))}catch(e){return false}}
if(!T||!hasGL()){api.ok=false;return api}
api.ok=true;if(T.ColorManagement)T.ColorManagement.legacyMode=false;
let renderer,camera,controls,pmrem,envTex;const worlds={};let world=null,host=null,lblBox=null,lblSvg=null,labels=[],showLabels=true;
const V=(x,y,z)=>new T.Vector3(x,y,z);
/* ---------- textures ---------- */
function canvasTex(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.wrapS=t.wrapT=T.RepeatWrapping;if(rep)t.repeat.set(rep[0],rep[1]);t.anisotropy=4;return t}
const R=rng(7);
const texLung=canvasTex(512,256,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);for(let i=0;i<2600;i++){const r=1+R()*5;x.fillStyle=`rgba(${150+R()*60|0},${60+R()*40|0},${80+R()*40|0},${.05+R()*.09})`;x.beginPath();x.arc(R()*w,R()*h,r,0,7);x.fill()}x.strokeStyle='rgba(140,60,80,.10)';for(let i=0;i<260;i++){x.lineWidth=.6+R();x.beginPath();let px=R()*w,py=R()*h;x.moveTo(px,py);for(let k=0;k<4;k++){px+=R()*30-15;py+=R()*30-15;x.lineTo(px,py)}x.stroke()}});
const texMuscle=canvasTex(256,64,(x,w,h)=>{x.fillStyle='#d4565a';x.fillRect(0,0,w,h);for(let i=-h;i<w;i+=5){x.strokeStyle=i%10?'rgba(255,200,200,.35)':'rgba(120,20,30,.35)';x.lineWidth=2;x.beginPath();x.moveTo(i,0);x.lineTo(i+h*.8,h);x.stroke()}});
const texRing=canvasTex(128,32,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#fff');g.addColorStop(.5,'#e8f0f7');g.addColorStop(1,'#cddbe8');x.fillStyle=g;x.fillRect(0,0,w,h)});
function spriteTex(col){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.25,'#fff');g.addColorStop(.45,'rgba(255,255,255,.75)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new T.CanvasTexture(c)}
const sprite=spriteTex();
/* ---------- materials ---------- */
function organ(color,o={}){return new T.MeshPhysicalMaterial(Object.assign({color,roughness:.5,metalness:0,clearcoat:.25,clearcoatRoughness:.4,envMapIntensity:.55,transparent:true,opacity:1,emissive:new T.Color(0),emissiveIntensity:1},o))}
function glassMat(color='#9fd2ff',op=.35){return new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uC:{value:new T.Color(color)},uO:{value:op},uG:{value:0}},
 vertexShader:'varying vec3 vN;varying vec3 vV;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
 fragmentShader:'uniform vec3 uC;uniform float uO;uniform float uG;varying vec3 vN;varying vec3 vV;void main(){float f=pow(1.-abs(dot(normalize(vN),normalize(vV))),2.3);vec3 c=mix(uC,vec3(1.),f*.55)+uG*vec3(.1,.35,.6);gl_FragColor=vec4(c,(0.05+f*.85+uG*.2)*uO);}'})}
/* ---------- geometry helpers ---------- */
function mergeGeos(list){let nv=0,ni=0;list.forEach(g=>{nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count});const P=new Float32Array(nv*3),N=new Float32Array(nv*3),I=new Uint32Array(ni);let ov=0,oi=0;
 list.forEach(g=>{const p=g.attributes.position.array,n=g.attributes.normal.array;P.set(p,ov*3);N.set(n,ov*3);if(g.index){const id=g.index.array;for(let k=0;k<id.length;k++)I[oi+k]=id[k]+ov;oi+=id.length}else{for(let k=0;k<g.attributes.position.count;k++)I[oi+k]=ov+k;oi+=g.attributes.position.count}ov+=g.attributes.position.count});
 const G=new T.BufferGeometry();G.setAttribute('position',new T.BufferAttribute(P,3));G.setAttribute('normal',new T.BufferAttribute(N,3));G.setIndex(new T.BufferAttribute(I,1));return G}
function segGeo(a,b,ra,rb,rad=10){const d=b.clone().sub(a),L=d.length();const g=new T.CylinderGeometry(rb,ra,L,rad,1,true);g.translate(0,L/2,0);const q=new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize());g.applyQuaternion(q);g.translate(a.x,a.y,a.z);return g}
/* tube along a planar (YZ) centre line with elliptical, varying section; side axis = X */
function varTube(pts,segs,rad,rfn,u0=0,u1=1){const cur=new T.CatmullRomCurve3(pts);const pos=[],nor=[],uv=[],idx=[];const side=V(1,0,0);
 for(let i=0;i<=segs;i++){const u=lerp(u0,u1,i/segs);const p=cur.getPointAt(u),t=cur.getTangentAt(u);const n=new T.Vector3().crossVectors(t,side).normalize();const[ra,rb]=rfn(u);
  for(let j=0;j<=rad;j++){const a=j/rad*Math.PI*2,c=Math.cos(a),s=Math.sin(a);pos.push(p.x+side.x*s*rb+n.x*c*ra,p.y+side.y*s*rb+n.y*c*ra,p.z+side.z*s*rb+n.z*c*ra);const nn=n.clone().multiplyScalar(c/ra).add(side.clone().multiplyScalar(s/rb)).normalize();nor.push(nn.x,nn.y,nn.z);uv.push(j/rad,i/segs)}}
 for(let i=0;i<segs;i++)for(let j=0;j<rad;j++){const a=i*(rad+1)+j,b=a+rad+1;idx.push(a,b,a+1,b,b+1,a+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.userData.curve=cur;return g}
/* ---------- lung ---------- */
const LC={'-1':V(-.74,.1,0),'1':V(.74,.1,0)};
function lungGeo(side){const g=new T.SphereGeometry(1,96,72);const p=g.attributes.position,col=[];const lobe=new Float32Array(p.count);const fis=new Float32Array(p.count);
 for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);let X=x*.54,Y=y*1.12,Z=z*.7;
  if(y>0){const k=1-.55*Math.pow(y,2.1);X*=k;Z*=k}
  const med=-side;let xm=X*med;if(xm>.2)xm=.2+(xm-.2)*.32;X=xm*med;
  if(Z<-.32){X*=1-(-Z-.32)*.15}
  const h2=(X/.54)**2+(Z/.7)**2,lim=-.98+.34*Math.max(0,1-h2);if(Y<lim)Y=lim+(Y-lim)*.12;
  if(side===1){X*=.9;const f=smooth(-.05,.45,Z)*smooth(.45,-.35,Y)*smooth(-.3,.2,xm);X+=side*.32*f;Z-=.12*f}
  const w=1+.012*Math.sin(x*9+y*5)+.01*Math.sin(z*11-y*7);X*=w;Y*=w;Z*=w;p.setXYZ(i,X,Y,Z);
  const yob=.02-1.1*Z;let L=0;if(Y<yob)L=2;else if(side===-1&&Y<.16)L=1;lobe[i]=L;
  const d1=Math.abs(Y-yob)/Math.hypot(1,.9),d2=side===-1&&Y>yob?Math.abs(Y-.16):9;fis[i]=Math.min(d1,d2)}
 g.computeVertexNormals();g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(p.count*3),3));g.userData={lobe,fis};return g}
const LOBE=[new T.Color('#f7a6b2'),new T.Color('#f9c39c'),new T.Color('#e2a2e6')],BASE=new T.Color('#f2a4ae');
function paintLobes(g,k){const c=g.attributes.color,{lobe,fis}=g.userData;const tmp=new T.Color();for(let i=0;i<c.count;i++){tmp.copy(BASE).lerp(LOBE[lobe[i]],k);const f=smooth(.045,.012,fis[i]);tmp.multiplyScalar(1-f*(.28+.25*k));c.setXYZ(i,tmp.r,tmp.g,tmp.b)}c.needsUpdate=true}
/* ---------- build the body world ---------- */
function buildBody(){const S=new T.Scene();const root=new T.Group();S.add(root);const G={},P={};
 const add=(k,o,part)=>{G[k]=o;root.add(o);o.traverse(m=>{if(m.isMesh||m.isPoints){m.userData.part=part||k}});return o};
 /* airway centre line (sagittal, Y up, Z forward) */
 const AW=[V(0,3.72,.86),V(0,3.82,.6),V(0,3.88,.32),V(0,3.82,.02),V(0,3.62,-.16),V(0,3.3,-.18),V(0,3.02,-.08),V(0,2.84,.08),V(0,2.62,.13),V(0,2.3,.12),V(0,1.8,.1),V(0,1.3,.06),V(0,.98,.03)];
 const rA=u=>{if(u<.22)return[lerp(.13,.17,smooth(0,.12,u)),lerp(.05,.075,smooth(0,.15,u))];if(u<.55)return[.12,.12];if(u<.66)return[.1,.11];return[.085,.085]};
 const mA=organ('#eb9aa5',{opacity:.95});
 const mk=(a,b,mat)=>new T.Mesh(varTube(AW,40,22,rA,a,b),mat);
 add('nasal',mk(0,.25,mA.clone()));add('phar',mk(.24,.56,mA.clone()));
 const lar=new T.Group();lar.add(mk(.55,.69,mA.clone()));const shield=new T.Mesh(new T.CylinderGeometry(.16,.13,.26,24,1,true,-1.2,2.4),organ('#dfeaf3',{side:T.DoubleSide,roughness:.35}));shield.position.set(0,2.66,.12);lar.add(shield);add('lar',lar);
 const trMesh=mk(.68,1,mA.clone());add('trach',trMesh);G.awCurve=trMesh.geometry.userData.curve;
 /* C-shaped rings */
 const rings=new T.Group();const rMat=organ('#f3f7fb',{map:texRing,roughness:.3,clearcoat:.8});for(let i=0;i<16;i++){const u=.71+i*.0175;const p=G.awCurve.getPointAt(u);const tor=new T.Mesh(new T.TorusGeometry(.094,.017,8,28,Math.PI*1.5),rMat);tor.rotation.x=-Math.PI/2;const g=new T.Group();g.add(tor);g.rotation.y=Math.PI*.75;g.position.copy(p);rings.add(g)}add('rings',rings);
 /* epiglottis */
 const epi=new T.Group();const eg=new T.SphereGeometry(1,24,16,0,Math.PI*2,0,Math.PI/2);eg.scale(.075,.13,.022);const em=new T.Mesh(eg,organ('#f1d79c',{side:T.DoubleSide}));epi.add(em);epi.position.set(0,2.9,.05);epi.rotation.x=-.35;add('epi',epi);
 /* oesophagus */
 const esPts=[V(0,3.02,-.2),V(0,2.6,-.17),V(0,1.6,-.16),V(.04,.5,-.18),V(.1,-.6,-.2),V(.18,-1.5,-.08)];add('esoph',new T.Mesh(varTube(esPts,40,14,()=>[.045,.07]),organ('#e7b2a0',{opacity:.9})));
 /* bronchial tree */
 const r2=rng(11),segs=[],leaves=[];const MAXD=6;
 const inside=(p,s)=>{const c=LC[s];const a=(p.x-c.x)/(s===1?.43:.48),b=(p.y-c.y)/.95,d=(p.z-c.z)/.6;return a*a+b*b+d*d<1};
 function br(a,dir,len,r,d,s,par,plane){let b=a.clone().addScaledVector(dir,len);let k=0;while(!inside(b,s)&&k<8){dir.lerp(LC[s].clone().sub(a).normalize(),.4).normalize();b=a.clone().addScaledVector(dir,len);k++}
  const id=segs.push({a,b,r,d,s,par})-1;if(d>=MAXD){leaves.push({p:b,id,s});return}
  const ang=.42+r2()*.28;const pl=plane.clone().applyAxisAngle(dir,Math.PI/2+(r2()-.5)*.6);
  for(const sg of[1,-1]){const nd=dir.clone().applyAxisAngle(pl,sg*ang*(.75+r2()*.5)).normalize();br(b,nd,len*(.7+r2()*.12),r*.72,d+1,s,id,pl)}}
 const car=V(0,.98,.03);br(car,V(-.6,-.8,.02).normalize(),.38,.082,0,-1,-1,V(0,0,1));br(car,V(.82,-.57,0).normalize(),.5,.072,0,1,-1,V(0,0,1));
 const bron=new T.Group();const depthMats=[];const byD=[];
 for(let d=0;d<=MAXD;d++){byD[d]=[];depthMats[d]=organ(d<2?'#f0b2b8':'#f4c0c4',{roughness:.4})}
 segs.forEach(s=>{byD[s.d].push(segGeo(s.a,s.b,Math.max(.013,s.r),Math.max(.012,s.r*.92),s.d<3?14:8));if(s.d<4){const j=new T.SphereGeometry(s.r*.95,10,8);j.translate(s.b.x,s.b.y,s.b.z);byD[s.d].push(j)}});
 byD.forEach((L,d)=>{if(!L.length)return;const m=new T.Mesh(mergeGeos(L.map(g=>{g.deleteAttribute('uv');return g})),depthMats[d]);m.userData.depth=d;bron.add(m)});add('bronchi',bron);G.depthMats=depthMats;G.segs=segs;G.leaves=leaves;
 /* alveolar clusters at leaves */
 const ag=new T.SphereGeometry(.026,10,8);const am=organ('#f6b3bf',{roughness:.55});const alv=new T.InstancedMesh(ag,am,leaves.length*7);const mt=new T.Matrix4();let ai=0;const r3=rng(5);
 leaves.forEach(l=>{for(let k=0;k<7;k++){const o=V(r3()-.5,r3()-.5,r3()-.5).multiplyScalar(.07);mt.makeTranslation(l.p.x+o.x,l.p.y+o.y,l.p.z+o.z);alv.setMatrixAt(ai++,mt)}});alv.visible=false;add('alv',alv);
 /* lungs */
 const lungs={};for(const s of[-1,1]){const g=lungGeo(s);paintLobes(g,.15);const m=new T.Mesh(g,organ('#ffffff',{vertexColors:true,map:texLung,roughness:.62,clearcoat:.35}));m.position.copy(LC[s]);m.renderOrder=5;lungs[s]=m;add(s<0?'lungR':'lungL',m)}G.lungGeo=[lungs[-1].geometry,lungs[1].geometry];
 /* heart */
 const hg=new T.SphereGeometry(.3,40,30);const hp=hg.attributes.position;for(let i=0;i<hp.count;i++){let x=hp.getX(i),y=hp.getY(i),z=hp.getZ(i);const k=1-.45*smooth(.0,-.36,y);hp.setXYZ(i,x*k*1.05,y*1.15,z*k*.85)}hg.computeVertexNormals();const heart=new T.Mesh(hg,organ('#c43d4f',{roughness:.4}));heart.position.set(.18,-.32,.16);heart.rotation.set(.2,0,.55);add('heart',heart);
 /* spine */
 const sp=new T.Group();const bone=organ('#e6d6b8',{clearcoat:.15,roughness:.6});for(let i=0;i<24;i++){const y=3.05-i*.21;const v=new T.Mesh(new T.CylinderGeometry(.11,.11,.15,16),bone);v.position.set(0,y,-.62-(y<1.6&&y>-1?.06:0));sp.add(v);const pr=new T.Mesh(new T.BoxGeometry(.05,.1,.22),bone);pr.position.set(0,y-.03,-.8);pr.rotation.x=.5;sp.add(pr)}add('spine',sp,'ribs');
 /* ribs */
 const ribsRoot=new T.Group();const ribs=[],W=[.56,.83,1.03,1.18,1.29,1.37,1.42,1.44,1.43,1.37,1.21,1.0];const cart=organ('#dbe8f2',{roughness:.35});
 for(let i=0;i<12;i++)for(const s of[-1,1]){const y0=1.62-i*.215,a=W[i],dy=.22+.035*i;const P0=V(.1*s,y0,-.6);
  const raw=[V(.1,y0,-.6),V(a*.55,y0+.04,-.74),V(a*.95,y0-.04,-.4),V(a*1.02,y0-.13,.12)];const floating=i>=10;if(!floating)raw.push(V(a*.74,y0-dy*.8,.6));
  const pts=raw.map(p=>V(p.x*s,p.y,p.z).sub(P0));const grp=new T.Group();grp.position.copy(P0);
  const cv=new T.CatmullRomCurve3(pts);const rib=new T.Mesh(new T.TubeGeometry(cv,40,.032,8,false),bone);grp.add(rib);
  if(i<10){const end=pts[pts.length-1].clone();const st=V(.06*s,1.5-Math.min(i,6)*.2-(i>6?(i-6)*.12:0),.84).sub(P0);if(i>6)st.set((.25+.08*(i-6))*s,1.5-6*.2-(i-6)*.18,.76).sub(P0);const c2=new T.CatmullRomCurve3([end,end.clone().lerp(st,.5).add(V(0,.03,.08)),st]);grp.add(new T.Mesh(new T.TubeGeometry(c2,16,.028,8,false),cart))}
  grp.userData={i,s,cv};ribsRoot.add(grp);ribs.push(grp)}
 const stern=new T.Mesh(new T.BoxGeometry(.2,1.45,.07),bone);stern.position.set(0,.85,.86);stern.rotation.x=-.12;ribsRoot.add(stern);add("ribs",ribsRoot);G.ribArr=ribs;G.stern=stern;
 /* intercostal muscles: strips rebuilt from rib positions every frame */
 const mus=new T.Group();const mMat=new T.MeshStandardMaterial({map:texMuscle,color:'#c4565c',roughness:.55,envMapIntensity:.4,transparent:true,opacity:.9,side:T.DoubleSide,emissive:new T.Color(0)});const strips=[];const NS=18;
 for(let i=0;i<10;i++)for(const s of[-1,1]){const A=ribs.find(r=>r.userData.i===i&&r.userData.s===s),B=ribs.find(r=>r.userData.i===i+1&&r.userData.s===s);const g=new T.BufferGeometry();const pos=new Float32Array(NS*2*3),uv=[],idx=[];for(let k=0;k<NS;k++){uv.push(k/(NS-1)*4,0,k/(NS-1)*4,1);if(k<NS-1){const a=k*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}}
  g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);const m=new T.Mesh(g,mMat);m.renderOrder=6;mus.add(m);strips.push({g,A,B})}
 add('muscles',mus);G.strips=strips;G.mMat=mMat;
 /* diaphragm: deformable dome */
 const dg=new T.BufferGeometry();const RN=26,SN=72;const dpos=new Float32Array((RN+1)*(SN+1)*3),dcol=[],didx=[],rest=[];
 for(let r=0;r<=RN;r++)for(let s=0;s<=SN;s++){const rr=r/RN,a=s/SN*Math.PI*2;const x=Math.cos(a)*1.38*rr,z=Math.sin(a)*.92*rr-.02;rest.push([x,z,rr]);const c=new T.Color(rr<.38?'#efe3dc':'#c9555c');if(rr>=.38&&rr<.48)c.lerp(new T.Color('#efe3dc'),.5);dcol.push(c.r,c.g,c.b);if(r<RN&&s<SN){const a0=r*(SN+1)+s,b0=a0+SN+1;didx.push(a0,b0,a0+1,b0,b0+1,a0+1)}}
 dg.setAttribute('position',new T.BufferAttribute(dpos,3));dg.setAttribute('color',new T.Float32BufferAttribute(dcol,3));dg.setIndex(didx);
 const diaph=new T.Mesh(dg,new T.MeshPhysicalMaterial({vertexColors:true,roughness:.5,clearcoat:.4,side:T.DoubleSide,transparent:true,opacity:.96,emissive:new T.Color(0)}));add('diaph',diaph);G.drest=rest;
 /* shell (glass body) */
 const shell=new T.Group();const sm=glassMat('#a8d8ff',.55);const lp=[[0,-2.15],[1.02,-2.15],[1.18,-1.7],[1.2,-1.0],[1.28,-.3],[1.4,.5],[1.48,1.2],[1.52,1.62],[1.42,1.98],[1.0,2.22],[.52,2.38],[.37,2.5]].map(a=>new T.Vector2(a[0],a[1]));
 const torso=new T.Mesh(new T.LatheGeometry(lp,64),sm);torso.scale.z=.64;shell.add(torso);const neck=new T.Mesh(new T.CylinderGeometry(.34,.38,1.0,40,1,true),sm);neck.position.set(0,2.9,-.02);neck.scale.z=.9;shell.add(neck);
 const head=new T.Mesh(new T.SphereGeometry(1,64,48),sm);head.scale.set(.68,.84,.82);head.position.set(0,3.98,0);shell.add(head);const jaw=new T.Mesh(new T.SphereGeometry(1,48,32),sm);jaw.scale.set(.5,.38,.55);jaw.position.set(0,3.38,.25);shell.add(jaw);
 const nose=new T.Mesh(new T.ConeGeometry(.12,.32,24),sm);nose.position.set(0,3.78,.86);nose.rotation.x=Math.PI/2+.5;shell.add(nose);for(const s of[-1,1]){const sh=new T.Mesh(new T.SphereGeometry(.42,40,30),sm);sh.position.set(1.42*s,1.72,0);sh.scale.set(1,.85,.75);shell.add(sh)}
 shell.renderOrder=10;shell.children.forEach(c=>c.renderOrder=10);add('shell',shell);G.shellMat=sm;
 /* brain + respiratory centre */
 const brain=new T.Mesh(new T.SphereGeometry(1,40,30),glassMat('#f3b7c8',.9));brain.scale.set(.55,.42,.62);brain.position.set(0,4.22,-.05);brain.visible=false;add('brain',brain);
 const med=new T.Mesh(new T.SphereGeometry(.09,24,16),new T.MeshBasicMaterial({color:'#ffd34d',transparent:true}));med.position.set(0,3.6,-.2);med.visible=false;add('medulla',med);
 /* air particles */
 const ext=[V(0,3.45,1.9),V(0,3.62,1.3),V(0,3.7,1.0)]; const awc=new T.CatmullRomCurve3(AW);const base=[...ext];for(let i=0;i<=50;i++)base.push(awc.getPointAt(i/50));
 const paths=[];const lv=leaves.filter((_,i)=>i%2===0);lv.forEach(l=>{const chain=[];let id=l.id;while(id>=0){chain.unshift(segs[id].b);id=segs[id].par}const pts=[...base,...chain];const L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+pts[i].distanceTo(pts[i-1]));paths.push({pts,L,tot:L[L.length-1],s:l.s})});
 const NP=340,pg=new T.BufferGeometry(),pp=new Float32Array(NP*3),pc=new Float32Array(NP*3);pg.setAttribute('position',new T.BufferAttribute(pp,3));pg.setAttribute('color',new T.BufferAttribute(pc,3));
 const pts=new T.Points(pg,new T.PointsMaterial({size:.075,map:sprite,vertexColors:true,transparent:true,depthWrite:false,sizeAttenuation:true}));pts.renderOrder=20;pts.frustumCulled=false;add('particles',pts);
 const r4=rng(3);const PD=[];for(let i=0;i<NP;i++)PD.push({p:i%paths.length,off:-.75+r4()*.95,k:.85+r4()*.4,j:V(r4()-.5,r4()-.5,r4()-.5).multiplyScalar(.09)});
 P.paths=paths;P.data=PD;P.geo=pg;
 /* arrows (blue = inhale, violet = exhale) */
 const arrows=new T.Group();const mkA=(o,d,l)=>{const a=new T.ArrowHelper(d.normalize(),o,l,0x1d8bea,.22,.14);a.line.material.linewidth=3;arrows.add(a);return a};
 G.arr={ribL:mkA(V(1.5,.6,.3),V(.6,.6,0),.55),ribR:mkA(V(-1.5,.6,.3),V(-.6,.6,0),.55),stern:mkA(V(0,.5,1.1),V(0,.4,1),.5),dia:mkA(V(0,-.85,.2),V(0,-1,0),.6),air:mkA(V(0,4.0,1.55),V(0,-.3,-1),.6)};
 Object.values(G.arr).forEach(a=>{a.cone.material=new T.MeshBasicMaterial({color:0x1d8bea});a.line.material=new T.LineBasicMaterial({color:0x1d8bea})});arrows.visible=false;add('arrows',arrows);
 /* lights */
 S.add(new T.HemisphereLight(0xeaf6ff,0xf2d9d4,.75));const k=new T.DirectionalLight(0xffffff,1.25);k.position.set(3,6,5);S.add(k);const f=new T.DirectionalLight(0xbfe3ff,.6);f.position.set(-5,2,-3);S.add(f);const rim=new T.PointLight(0xffffff,.5,20);rim.position.set(0,2,6);S.add(rim);
 S.environment=envTex;
 /* state */
 const st={ribs:0,diaph:0,lung:0,shell:0,muscle:0,air:0,airDir:1,lobes:.15};
 function apply(){ // lungs
  for(const s of[-1,1]){const m=lungs[s];m.scale.set(1+.07*st.lung,1+.085*st.lung,1+.06*st.lung);m.position.set(LC[s].x+s*.035*st.lung,LC[s].y-.1*st.lung,LC[s].z+.02*st.lung)}
  bron.scale.setScalar(1);bron.position.y=-.03*st.lung;alv.position.y=-.06*st.lung;
  // ribs: pump + bucket handle
  ribs.forEach(g=>{const{i,s}=g.userData;const k=.5+.5*Math.min(1,i/6);g.rotation.set(-.1*st.ribs*k,0,s*.075*st.ribs*k)});stern.position.set(0,.85+.07*st.ribs,.86+.07*st.ribs);
  // muscles
  const a=new T.Vector3(),b=new T.Vector3();strips.forEach(S=>{S.A.updateMatrix();S.B.updateMatrix();const p=S.g.attributes.position;for(let k=0;k<NS;k++){const u=.12+.76*k/(NS-1);a.copy(S.A.userData.cv.getPointAt(u)).applyMatrix4(S.A.matrix);b.copy(S.B.userData.cv.getPointAt(u)).applyMatrix4(S.B.matrix);const sh=st.muscle*.012;p.setXYZ(k*2,a.x,a.y-.03-sh,a.z);p.setXYZ(k*2+1,b.x,b.y+.03+sh,b.z)}p.needsUpdate=true;S.g.computeVertexNormals()});
  mMat.emissive.setRGB(.55*st.muscle,.05*st.muscle,.05*st.muscle);
  // diaphragm
  const H=lerp(1,.42,st.diaph),base=lerp(-1.3,-1.45,st.diaph),dp=dg.attributes.position;
  rest.forEach(([x,z,rr],i)=>{const d=.56*Math.exp(-((x+.62)**2/.32+z*z/.45))+.47*Math.exp(-((x-.6)**2/.32+z*z/.45))+.3*Math.exp(-(x*x/.3+z*z/.35));const e=Math.pow(Math.max(0,1-rr*rr),.55);const back=z<0?-z*.22:0;dp.setXYZ(i,x,base-back+H*d*e*1.05,z)});dp.needsUpdate=true;dg.computeVertexNormals();
  shell.scale.set(1+.035*st.shell,1+.012*st.shell,1+.05*st.shell);
  // particles
  const pp=P.geo.attributes.position,pc=P.geo.attributes.color;const blue=[.2,.62,1],vio=[.62,.38,.98];
  PD.forEach((d,i)=>{const path=paths[d.p];let s=d.off+st.air*d.k;if(s<-.05||s>1){pp.setXYZ(i,0,-99,0);return}s=clamp(s);const tgt=s*path.tot;let j=1;while(j<path.L.length-1&&path.L[j]<tgt)j++;const t=(tgt-path.L[j-1])/((path.L[j]-path.L[j-1])||1);const q=path.pts[j-1].clone().lerp(path.pts[j],t);const sc=s<.06?1:Math.max(.2,1-s*.9);q.addScaledVector(d.j,sc*.7);
   pp.setXYZ(i,q.x,q.y,q.z);const deep=d.off+d.k>.82;const c=st.airDir<0&&deep?vio:blue;pc.setXYZ(i,c[0],c[1],c[2])});pp.needsUpdate=true;pc.needsUpdate=true}
 apply();
 return{scene:S,root,G,st,apply,lungs,AW,paths,cam:{pos:V(3.2,2.4,9.2),tgt:V(0,1.1,0)}}}
/* ---------- larynx world ---------- */
function buildLarynx(){const S=new T.Scene();const root=new T.Group();S.add(root);const G={};
 const cartM=organ('#a9c9e4',{side:T.DoubleSide,roughness:.35,clearcoat:.5,opacity:.82});
 const lar=new T.Group();root.add(lar);
 // thyroid cartilage (two plates meeting in front)
 for(const s of[-1,1]){const g=new T.PlaneGeometry(.95,1.05,10,10);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,-.06*Math.cos(x*2.5));if(y>.35&&Math.abs(x+.47*s)<.12)p.setY(i,y-(.12-Math.abs(x+.47*s))*.9)}g.computeVertexNormals();const m=new T.Mesh(g,cartM);m.position.set(s*.33,.75,.25);m.rotation.y=s*1.0;lar.add(m)}
 const cric=new T.Mesh(new T.TorusGeometry(.5,.08,14,48),cartM);cric.rotation.x=Math.PI/2;cric.position.y=-.02;lar.add(cric);const lam=new T.Mesh(new T.CylinderGeometry(.52,.52,.5,32,1,true,Math.PI*.75,Math.PI*.5),cartM);lam.position.y=.2;lar.add(lam);
 // lumen
 const lum=[V(0,1.7,.05),V(0,1.2,.05),V(0,.6,0),V(0,0,0),V(0,-.8,0),V(0,-1.9,0)];
 const lumG=varTube(lum,50,28,u=>{const r=u<.25?lerp(.6,.44,u/.25):u<.4?.44-.08*Math.sin((u-.25)/.15*Math.PI):.42;return[r,r*.92]});const lumM=organ('#e98896',{side:T.DoubleSide,opacity:.5,depthWrite:false});lar.add(new T.Mesh(lumG,lumM));
 // trachea rings
 const rMat=organ('#f2f6fa',{roughness:.3,clearcoat:.9,map:texRing});for(let i=0;i<5;i++){const t=new T.Mesh(new T.TorusGeometry(.45,.06,10,40,Math.PI*1.5),rMat);t.rotation.x=-Math.PI/2;const g=new T.Group();g.add(t);g.rotation.y=Math.PI*.75;g.position.y=-.5-i*.28;lar.add(g)}
 // vocal folds
 const fM=organ('#f6e9ea',{roughness:.3,clearcoat:.9});const folds=[];for(const s of[-1,1]){const g=new T.Group();g.position.set(0,.42,.36);const c=new T.Mesh(new T.CapsuleGeometry(.055,.62,8,16),fM);c.rotation.x=Math.PI/2;c.position.z=-.36;c.scale.x=1.5;g.add(c);const ar=new T.Mesh(new T.ConeGeometry(.08,.2,12),cartM);ar.position.set(0,.06,-.72);g.add(ar);g.userData.s=s;lar.add(g);folds.push(g)}G.folds=folds;
 // epiglottis
 const sh=new T.Shape();sh.moveTo(0,0);sh.bezierCurveTo(.28,.05,.36,.6,.2,.9);sh.bezierCurveTo(.12,1.02,-.12,1.02,-.2,.9);sh.bezierCurveTo(-.36,.6,-.28,.05,0,0);const eg=new T.ShapeGeometry(sh,24);const ep=eg.attributes.position;for(let i=0;i<ep.count;i++){const x=ep.getX(i),y=ep.getY(i);ep.setZ(i,-.25*x*x*4*.3+.05*y)}eg.computeVertexNormals();
 const epi=new T.Group();epi.position.set(0,1.05,.42);const em=new T.Mesh(eg,organ('#f2d89c',{side:T.DoubleSide,roughness:.4}));epi.add(em);lar.add(epi);G.epi=epi;
 // oesophagus (deformable) and food bolus
 const esL=[V(0,1.9,-.65),V(0,1.2,-.72),V(0,.4,-.8),V(0,-.6,-.82),V(0,-1.9,-.82)];const esG=varTube(esL,50,18,()=>[.14,.26]);const esM=new T.Mesh(esG,organ('#e8b8a2',{opacity:.8,depthWrite:false}));root.add(esM);G.es={g:esG,base:esG.attributes.position.array.slice(),curve:esG.userData.curve};
 const bolus=new T.Mesh(new T.SphereGeometry(.2,24,18),organ('#d9853f',{roughness:.6}));bolus.visible=false;root.add(bolus);G.bolus=bolus;
 // particles
 const N=160,pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(new Float32Array(N*3),3));pg.setAttribute('color',new T.BufferAttribute(new Float32Array(N*3),3));const pts=new T.Points(pg,new T.PointsMaterial({size:.09,map:sprite,vertexColors:true,transparent:true,depthWrite:false}));pts.frustumCulled=false;root.add(pts);const r5=rng(9);G.pd=[...Array(N)].map(()=>({o:r5(),a:r5()*6.28,r:r5()*.28}));G.pg=pg;
 // sound waves
 const waves=[];for(let i=0;i<3;i++){const w=new T.Mesh(new T.TorusGeometry(.4,.015,6,48),new T.MeshBasicMaterial({color:0x9b5cf2,transparent:true}));w.rotation.x=Math.PI/2;w.visible=false;root.add(w);waves.push(w)}G.waves=waves;G.lar=lar;G.cartM=cartM;
 S.add(new T.HemisphereLight(0xeaf6ff,0xf2d9d4,.8));const k=new T.DirectionalLight(0xffffff,1.2);k.position.set(3,5,4);S.add(k);const f=new T.DirectionalLight(0xbfe3ff,.5);f.position.set(-4,1,-3);S.add(f);S.environment=envTex;
 return{scene:S,root,G,cam:{pos:V(4.4,1.5,5.2),tgt:V(0,.1,0)}}}
/* ---------- runner world ---------- */
function buildRunner(){const S=new T.Scene();const root=new T.Group();S.add(root);const M=organ('#7fb6e2',{roughness:.35,clearcoat:.6,opacity:.42,depthWrite:false});const J=organ('#5d9fd6',{roughness:.3,clearcoat:.6,opacity:.75});
 const cap=(r,l)=>new T.Mesh(new T.CapsuleGeometry(r,l,8,20),M);const body=new T.Group();root.add(body);
 const torso=new T.Group();torso.position.y=1.15;body.add(torso);const chest=new T.Mesh(new T.SphereGeometry(1,40,30),M);chest.scale.set(.36,.48,.24);chest.position.y=.42;torso.add(chest);const belly=new T.Mesh(new T.SphereGeometry(1,32,24),M);belly.scale.set(.3,.3,.21);belly.position.y=.02;torso.add(belly);
 const head=new T.Mesh(new T.SphereGeometry(.2,32,24),M);head.position.y=1.12;head.scale.set(.9,1.1,1);torso.add(head);const neck=cap(.07,.12);neck.position.y=.92;torso.add(neck);
 const lungs=[];for(const s of[-1,1]){const g=lungGeo(s);paintLobes(g,0);const m=new T.Mesh(g,organ('#ffffff',{vertexColors:true,map:texLung,roughness:.6}));m.scale.setScalar(.15);m.position.set(s*.12,.48,0);torso.add(m);lungs.push(m)}
 const trq=new T.Mesh(new T.CylinderGeometry(.022,.022,.32,12),organ('#eb9aa5'));trq.position.y=.78;torso.add(trq);
 const dia=new T.Mesh(new T.SphereGeometry(.26,32,16,0,Math.PI*2,0,Math.PI/2),organ('#c9555c',{side:T.DoubleSide,opacity:.9}));dia.scale.set(1,.35,.7);dia.position.y=.24;torso.add(dia);
 const limb=(parent,x,y,r,l1,l2)=>{const up=new T.Group();up.position.set(x,y,0);parent.add(up);const a=cap(r,l1);a.position.y=-l1/2-r;up.add(a);const lo=new T.Group();lo.position.y=-l1-r*2;up.add(lo);const kj=new T.Mesh(new T.SphereGeometry(r*1.1,16,12),J);lo.add(kj);const b=cap(r*.9,l2);b.position.y=-l2/2-r;lo.add(b);return{up,lo}};
 const arms=[limb(torso,-.42,.78,.06,.32,.3),limb(torso,.42,.78,.06,.32,.3)],legs=[limb(body,-.15,1.08,.085,.42,.42),limb(body,.15,1.08,.085,.42,.42)];
 const floor=new T.Mesh(new T.CircleGeometry(2.2,64),new T.MeshStandardMaterial({color:'#e6f2fb',roughness:.9}));floor.rotation.x=-Math.PI/2;root.add(floor);
 const stripes=new T.Group();for(let i=0;i<14;i++){const s=new T.Mesh(new T.PlaneGeometry(1.1,.08),new T.MeshBasicMaterial({color:'#b9d7ee'}));s.rotation.x=-Math.PI/2;s.position.set(0,.005,-2+i*.3);stripes.add(s)}root.add(stripes);
 S.add(new T.HemisphereLight(0xeaf6ff,0xf2d9d4,.85));const k=new T.DirectionalLight(0xffffff,1.1);k.position.set(3,5,4);S.add(k);S.environment=envTex;
 return{scene:S,root,body,torso,chest,lungs,dia,arms,legs,stripes,cam:{pos:V(3.1,1.45,3.1),tgt:V(0,1.05,0)}}}
/* ---------- renderer / host management ---------- */
function init(){renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.outputEncoding=T.sRGBEncoding;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.0;renderer.domElement.className='webgl';
 camera=new T.PerspectiveCamera(32,1,.01,100);controls=new T.OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.08;controls.minDistance=.25;controls.maxDistance=24;controls.rotateSpeed=.7;
 pmrem=new T.PMREMGenerator(renderer);const es=new T.Scene();const sky=new T.Mesh(new T.SphereGeometry(10,32,16),new T.ShaderMaterial({side:T.BackSide,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;void main(){float h=normalize(p).y;gl_FragColor=vec4(mix(vec3(.85,.9,.95),vec3(1.,1.,1.),smoothstep(-.2,.8,h))*1.2,1.);}'}));es.add(sky);
 [[3,4,2],[-4,3,1],[0,6,-3]].forEach(p=>{const b=new T.Mesh(new T.PlaneGeometry(3,3),new T.MeshBasicMaterial({color:0xffffff,side:T.DoubleSide}));b.position.set(...p);b.lookAt(0,0,0);b.material.color.setScalar(1.6);es.add(b)});envTex=pmrem.fromScene(es,.04).texture;
 renderer.domElement.addEventListener('pointerdown',e=>{api._down=[e.clientX,e.clientY]});renderer.domElement.addEventListener('pointerup',e=>{if(!api._down||!api.onPick)return;if(Math.hypot(e.clientX-api._down[0],e.clientY-api._down[1])>6)return;const r=renderer.domElement.getBoundingClientRect();const m=new T.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);const rc=new T.Raycaster();rc.setFromCamera(m,camera);const hits=rc.intersectObjects(world.root.children,true).filter(h=>h.object.visible&&h.object.material&&(h.object.material.opacity??1)>.3&&h.object.userData.part&&!['shell','particles','arrows'].includes(h.object.userData.part));if(hits.length)api.onPick(hits[0].object.userData.part)});
 addEventListener('resize',resize);new ResizeObserver(resize).observe(document.body)}
function world_(name){if(!worlds[name])worlds[name]=name==='body'?buildBody():name==='larynx'?buildLarynx():buildRunner();return worlds[name]}
const ICON={zin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M21 21l-5.5-5.5M10.5 7.5v6M7.5 10.5h6"/></svg>',zout:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M21 21l-5.5-5.5M7.5 10.5h6"/></svg>',reset:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/></svg>',rot:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><ellipse cx="12" cy="12" rx="9" ry="4"/><path d="M17 6l3 2-3 2"/></svg>',lbl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 5h11l5 7-5 7H4z"/></svg>'};
function use(name,stage,opts={}){if(!renderer)init();world=world_(name);api.world=world;api.active=true;host=stage;
 stage.querySelectorAll('canvas.webgl').forEach(c=>c!==renderer.domElement&&c.remove());stage.insertBefore(renderer.domElement,stage.firstChild);
 if(!stage.querySelector('.labels')){const lb=document.createElement('div');lb.className='labels';lb.innerHTML='<svg></svg>';stage.appendChild(lb);const t=document.createElement('div');t.className='tools3d';t.innerHTML=`<button title="Жақындату" data-z="in">${ICON.zin}</button><button title="Алыстату" data-z="out">${ICON.zout}</button><button title="Бастапқы қалып" data-z="reset">${ICON.reset}</button><button title="360° айналдыру" data-z="rot">${ICON.rot}</button><button title="Атауларды көрсету/жасыру" data-z="lbl" class="on">${ICON.lbl}</button>`;stage.appendChild(t);
  t.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const z=b.dataset.z;if(z==='in')dolly(.75);if(z==='out')dolly(1.33);if(z==='reset')fly(api.home.pos,api.home.tgt,.9);if(z==='rot'){controls.autoRotate=!controls.autoRotate;b.classList.toggle('on',controls.autoRotate)}if(z==='lbl'){showLabels=!showLabels;b.classList.toggle('on',showLabels)}})}
 lblBox=stage.querySelector('.labels');lblSvg=lblBox.querySelector('svg');setLabels([]);api.onPick=null;controls.autoRotate=false;stage.querySelector('[data-z=rot]')?.classList.remove('on');showLabels=true;stage.querySelector('[data-z=lbl]')?.classList.add('on');
 api.home={pos:(opts.pos||world.cam.pos).clone(),tgt:(opts.tgt||world.cam.tgt).clone()};camera.position.copy(api.home.pos);controls.target.copy(api.home.tgt);controls.enabled=true;camera.near=opts.near||.05;camera.updateProjectionMatrix();resize();return world}
function resize(){if(!renderer||!host)return;const r=host.getBoundingClientRect();if(!r.width||!r.height)return;renderer.setSize(r.width,r.height,false);renderer.domElement.style.width='100%';renderer.domElement.style.height='100%';camera.aspect=r.width/r.height;camera.updateProjectionMatrix()}
function dolly(k){const d=camera.position.clone().sub(controls.target).multiplyScalar(k);fly(controls.target.clone().add(d),controls.target.clone(),.45)}
let tw=null;function fly(pos,tgt,dur=1.2,done){tw={p0:camera.position.clone(),t0:controls.target.clone(),p1:pos.clone(),t1:tgt.clone(),k:0,dur,done}}
function setLabels(list){labels=list;lblBox&&(lblBox.querySelectorAll('.lbl,.dot').forEach(e=>e.remove()));labels.forEach(L=>{const d=document.createElement('div');d.className='dot'+(L.num?' n':'');if(L.num)d.textContent=L.num;const b=document.createElement('div');b.className='lbl'+(L.click?'':' passive');b.textContent=L.text;if(L.click){b.onclick=d.onclick=()=>L.click(L)}lblBox.appendChild(d);lblBox.appendChild(b);L.d=d;L.b=b})}
const pv=new T.Vector3();
function drawLabels(){if(!lblBox)return;const r=host.getBoundingClientRect(),W=r.width,H=r.height;let svg='';const side={l:[],r:[]};
 labels.forEach(L=>{const p=typeof L.at==='function'?L.at():L.at;pv.copy(p);if(L.obj)pv.applyMatrix4(L.obj.matrixWorld);pv.project(camera);const vis=showLabels&&pv.z<1&&!(L.hide&&L.hide());const x=(pv.x+1)/2*W,y=(1-pv.y)/2*H;L.x=x;L.y=y;L.vis=vis;if(vis)(L.side||(x<W/2?'l':'r'))==='l'?side.l.push(L):side.r.push(L)});
 for(const k of['l','r']){const arr=side[k].sort((a,b)=>a.y-b.y);let last=-99;arr.forEach(L=>{const bw=L.b.offsetWidth||100,bh=L.b.offsetHeight||28;let ly=Math.max(L.y,last+bh+6);ly=Math.min(ly,H-bh/2-4);last=ly;const off=L.off??70;let lx=k==='l'?L.x-off-bw:L.x+off;lx=clamp(lx,6,W-bw-6);L.b.style.transform=`translate(${lx}px,${ly-bh/2}px)`;const ex=k==='l'?lx+bw:lx;svg+=`<path d="M${L.x} ${L.y} L${ex} ${ly}" stroke="${L.b.classList.contains('hot')?'#1d8bea':'rgba(29,139,234,.65)'}" stroke-width="1.6" fill="none"/>`})}
 labels.forEach(L=>{L.d.style.display=L.b.style.display=L.vis?'':'none';L.d.style.transform=`translate(${L.x}px,${L.y}px)`});lblSvg.innerHTML=svg}
function render(dt){if(!host||!host.offsetParent){return}if(tw){tw.k=Math.min(1,tw.k+dt/tw.dur);const e=ease(tw.k);camera.position.lerpVectors(tw.p0,tw.p1,e);controls.target.lerpVectors(tw.t0,tw.t1,e);if(tw.k>=1){const d=tw.done;tw=null;d&&d()}}
 if(!api.manualCam)controls.update();renderer.render(world.scene,camera);drawLabels()}
function release(){api.active=false;tw=null;api.manualCam=false;controls&&(controls.enabled=true,controls.autoRotate=false)}
/* opacity / glow helpers */
function op(obj,a){obj.traverse(m=>{if(!m.material)return;const ms=Array.isArray(m.material)?m.material:[m.material];ms.forEach(mt=>{if(mt.uniforms&&mt.uniforms.uO){mt.uniforms.uO.value=a;return}if(mt.userData.op0===undefined)mt.userData.op0=mt.opacity;mt.opacity=mt.userData.op0*a;mt.transparent=true;mt.depthWrite=mt.opacity>.96})})}
function glow(obj,v,col=0x1d8bea){obj.traverse(m=>{if(!m.material||!m.material.emissive)return;m.material.emissive.setHex(col).multiplyScalar(v)})}
Object.assign(api,{use,fly,dolly,setLabels,render,release,op,glow,paintLobes,V,T,world_});Object.defineProperty(api,'camera',{get:()=>camera});Object.defineProperty(api,'controls',{get:()=>controls});
return api})();
