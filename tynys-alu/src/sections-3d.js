/* ===== 3D sections ===== */
const breathB=ph=>ph<.4?ease(ph/.4):1-ease((ph-.4)/.6);
function stageOf(sec){return sec.querySelector('.stage')}
function fallback(sec,what){const st=stageOf(sec);if(st.querySelector('.fallback'))return;const d=document.createElement('div');d.className='fallback';d.innerHTML=`<div style="width:100%;height:100%;display:grid;grid-template-rows:1fr auto"><div style="position:relative">${FallbackSVG()}</div><p class="note" style="margin:6px">Бұл құрылғыда WebGL (3D графика) қолжетімсіз, сондықтан ${what||'3D модельдің'} орнына схемалық сурет көрсетілді.</p></div>`;st.appendChild(d);st.querySelector('.kind').textContent='Схема (WebGL жоқ)'}
function setInfo(sel,h,txt){const e=$(sel);if(e)e.innerHTML=(h?`<h2>${h}</h2>`:'')+txt}
const BODY_KEYS=['nasal','phar','lar','trach','rings','epi','esoph','bronchi','alv','lungR','lungL','heart','spine','ribs','muscles','diaph','shell','brain','medulla','particles','arrows'];
function bodyReset(w,vis={}){const G=w.G;BODY_KEYS.forEach(k=>{G[k].visible=vis[k]??!['alv','brain','medulla','arrows'].includes(k);if(k!=='particles'&&k!=='arrows')W3.op(G[k],1);W3.glow(G[k],0)});W3.op(G.shell,.55);G.shellMat.uniforms.uG.value=0;W3.paintLobes(G.lungGeo[0],.15);W3.paintLobes(G.lungGeo[1],.15);
 G.bronchi.children.forEach(m=>{m.visible=true});G.trach.material.side=W3.T.FrontSide;G.epi.rotation.x=-.35;G.particles.material.size=.075;Object.assign(w.st,{ribs:0,diaph:0,lung:0,shell:0,muscle:0,air:0,airDir:1});G.mMat.emissive.setRGB(0,0,0);w.apply()}
function breathAll(w,b,db){const s=w.st;s.ribs=s.diaph=s.lung=s.shell=b;s.air=b;s.muscle=db>0?b:0;s.airDir=db>=0?1:-1;w.apply()}

/* ---- 01 home ---- */
App.reg('basty',{init(sec){this.st=stageOf(sec);$('#startTrip').onclick=()=>{if(!W3.ok)return App.go(1);W3.fly(W3.V(.5,3.95,1.9),W3.V(0,3.8,.45),1.5,()=>App.go(1))}},
 enter(sec){if(!W3.ok)return fallback(sec);const w=W3.use('body',this.st,{pos:W3.V(3.6,2.2,11.2),tgt:W3.V(0,1.15,0)});this.w=w;bodyReset(w,{muscles:false});W3.op(w.G.ribs,.35);W3.op(w.G.lungR,.82);W3.op(w.G.lungL,.82);w.G.lungR.renderOrder=w.G.lungL.renderOrder=5;
  W3.setLabels([['Мұрын қуысы',[0,3.86,.5],'r'],['Жұтқыншақ',[0,3.4,-.18],'r'],['Көмей',[0,2.72,.18],'r'],['Кеңірдек',[0,1.9,.11],'r'],['Бронхылар',[.35,.8,.04],'r'],['Өкпе',[-1.15,.3,.45],'l'],['Көкет',[.7,-.95,.45],'r']].map(([t,p,s])=>({text:t,at:W3.V(...p),side:s})));this.t=0;this.b=0},
 update(dt){if(!this.w)return;this.t+=dt;const b=breathB((this.t/5.2)%1);const db=b-this.b;this.b=b;breathAll(this.w,b,db);App.flow=db/dt*.4},leave(){W3.release()}});

/* ---- 02 structure ---- */
const PARTS=[
 ['nasal','Мұрын қуысы','Мұрын қалқасы оны оң және сол жақ бөлікке бөледі. Ішкі беті шырышты қабықпен, кірпікшелі эпителиймен көмкерілген, қан тамырларына бай.','Ауаны қабылдайды, тазартады, жылытады және ылғалдандырады.',['nasal'],[1.5,.3,1.5]],
 ['phar','Жұтқыншақ','Мұрын және ауыз қуыстарын көмеймен және өңешпен жалғайтын бұлшықетті түтік.','Тыныс алу және асқорыту жолдарының ортақ бөлімі: ауа көмейге, тағам өңешке өтеді.',['phar'],[1.7,.2,1.2]],
 ['epi','Көмей қақпашығы','Көмейдің кіреберісінде орналасқан серпімді шеміршекті қақпақ.','Жұтыну кезінде көмейдің кіреберісін жауып, тағамның тыныс алу жолына түсуіне жол бермейді.',['epi'],[1.0,.25,.9]],
 ['lar','Көмей','Бірнеше шеміршектен құралған түтік; ішінде дауыс байламдары орналасқан.','Ауаны кеңірдекке өткізеді, дыбыс түзілуіне қатысады.',['lar'],[1.3,.2,1.3]],
 ['trach','Кеңірдек','Көмейдің жалғасы, өңештің алдында орналасқан түтік. Төменгі жағында екі бронхыға бөлінеді.','Ауаны көмейден бронхыларға өткізеді.',['trach'],[1.8,.2,2.2]],
 ['lungR','Оң жақ өкпе','Үш бөліктен тұрады, сол жақ өкпеден көлемдірек.','Ауадағы оттек қанға өтеді, ал көмірқышқыл газы қаннан бөлініп шығады.',['lungR'],[-2.2,.5,3.4]],
 ['bronchi','Бронхылар','Кеңірдектің екі тармағы; өкпе ішінде ұсақ бронхыларға және бронхиолаларға тармақталады.','Ауаны өкпенің барлық бөліктеріне жеткізеді.',['bronchi'],[.6,.4,3.2]],
 ['lungL','Сол жақ өкпе','Екі бөліктен тұрады; жүрек сол жаққа ығыса орналасқандықтан, кішілеу.','Оң жақ өкпемен бірге газ алмасуды жүзеге асырады.',['lungL'],[2.2,.5,3.4]],
 ['muscles','Қабырғааралық бұлшықеттер','Қабырғалардың арасында орналасқан бұлшықеттер.','Жиырылғанда қабырғаларды көтереді; босаңсығанда қабырғалар төмен түседі.',['muscles'],[-2.4,.3,2.6]],
 ['rings','Кеңірдектің жартылай шеміршекті сақинасы','Артқы жағы ашық, «С» әрпі тәрізді шеміршек. Артқы жұмсақ бөлігі өңешке тиіп тұрады.','Кеңірдектің қабысып қалуына жол бермей, ауаның еркін өтуін қамтамасыз етеді.',['rings'],[1.1,.15,1.3]],
 ['ribs','Қабырға','Омыртқа жотасымен және төс сүйегімен байланысқан доға тәрізді сүйектер; кеуде қуысының қабырғасын түзеді.','Өкпе мен жүректі қорғайды, тыныс алу қозғалысына қатысады.',['ribs','spine'],[2.6,.8,4.2]],
 ['diaph','Көкет','Кеуде қуысын құрсақ қуысынан бөліп тұратын күмбез тәрізді жалпақ бұлшықет.','Жиырылғанда жазылып, төмен түседі – кеуде қуысының көлемі ұлғаяды.',['diaph'],[1.8,1.4,3.4]]];
App.reg('qurylys',{init(sec){this.st=stageOf(sec);this.sel=null;this.breath=true;
  $('#partList').innerHTML=PARTS.map((p,i)=>`<button class="btn" data-k="${p[0]}" style="min-height:38px;padding:0 10px;font-size:14px"><b style="color:var(--blue2)">${i+1}</b> ${p[1]}</button>`).join('');
  $('#partList').onclick=e=>{const b=e.target.closest('button');b&&this.pick(b.dataset.k)};$('#partsReset').onclick=()=>this.pick(null);
  sec.querySelector('[data-act=breath]').onclick=e=>{this.breath=!this.breath;e.currentTarget.classList.toggle('on',this.breath)};sec.querySelector('[data-act=breath]').classList.add('on');
  sec.querySelectorAll('[data-layer]').forEach(b=>b.onclick=()=>{b.classList.toggle('on');const on=b.classList.contains('on'),l=b.dataset.layer;if(!this.w)return;if(l==='labels'){this.st.querySelector('[data-z=lbl]').click();return}if(l==='ribs'){this.w.G.ribs.visible=this.w.G.spine.visible=on}else this.w.G[l].visible=on});
  sec.querySelector('[data-opacity=shell]').oninput=e=>{if(this.w)W3.op(this.w.G.shell,e.target.value/100*1.4)}},
 enter(sec){if(!W3.ok)return fallback(sec);const w=W3.use('body',this.st,{pos:W3.V(3.8,1.8,10.4),tgt:W3.V(0,1.0,0)});this.w=w;bodyReset(w,{particles:false});W3.op(w.G.shell,.49);
  sec.querySelectorAll('[data-layer]').forEach(b=>b.classList.add('on'));sec.querySelector('[data-opacity=shell]').value=35;
  const G=w.G,rib=G.ribArr.find(r=>r.userData.i===5&&r.userData.s===1),ribR=G.ribArr.find(r=>r.userData.i===6&&r.userData.s===-1),ribR2=G.ribArr.find(r=>r.userData.i===5&&r.userData.s===-1);const ring=G.rings.children[6];
  const A={nasal:()=>W3.V(0,3.86,.48),phar:()=>W3.V(0,3.35,-.18),epi:()=>W3.V(0,2.95,.05),lar:()=>W3.V(0,2.68,.25),trach:()=>W3.V(0,2.05,.11),lungR:()=>W3.V(-1.2,.45,.5),bronchi:()=>W3.V(.36,.78,.04),lungL:()=>W3.V(1.18,.45,.45),
   muscles:()=>ribR2.userData.cv.getPointAt(.62).clone().applyMatrix4(ribR2.matrix).lerp(ribR.userData.cv.getPointAt(.62).clone().applyMatrix4(ribR.matrix),.5),rings:()=>ring.position.clone().add(W3.V(0,0,.1)),ribs:()=>rib.userData.cv.getPointAt(.66).clone().applyMatrix4(rib.matrix),diaph:()=>W3.V(.62,-.92,.42)};this.A=A;
  W3.setLabels(PARTS.map((p,i)=>({text:p[1],num:i+1,at:A[p[0]],key:p[0],side:['nasal','phar','epi','lar','trach','lungL','bronchi','rings','diaph'].includes(p[0])?'r':'l',click:L=>this.pick(L.key)})));
  W3.onPick=k=>this.pick(k);this.pick(null,true);this.t=0;this.b=0},
 pick(k,silent){if(k&&!PARTS.some(p=>p[0]===k))return;this.sel=k;const w=this.w;$$('#partList button').forEach(b=>b.classList.toggle('on',b.dataset.k===k));
  if(!k){setInfo('#partInfo','Мүшені таңдаңыз','<p>Модельдегі нөмірлі белгілердің бірін немесе мүшенің өзін басыңыз. Мұнда оның құрылысы мен қызметі көрсетіледі.</p>');if(w){BODY_KEYS.forEach(q=>{if(!['shell','particles','arrows','alv','brain','medulla'].includes(q))W3.op(w.G[q],1);W3.glow(w.G[q],0)});W3.op(w.G.shell,.49);if(!silent)W3.fly(W3.home.pos,W3.home.tgt,1)}this._lab();return}
  const i=PARTS.findIndex(p=>p[0]===k),p=PARTS[i];setInfo('#partInfo','',`<h2><span class="num">${i+1}</span>${p[1]}</h2><div class="k">Құрылысы</div><p>${p[2]}</p><div class="k">Қызметі</div><p>${p[3]}</p>`);
  if(!w)return;BODY_KEYS.forEach(q=>{if(['particles','arrows','alv','brain','medulla'].includes(q))return;const on=p[4].includes(q);W3.op(w.G[q],q==='shell'?.15:on?1:.1);W3.glow(w.G[q],0)});
  if(['nasal','phar','epi','lar','trach','rings'].includes(k)){W3.op(w.G.trach,k==='rings'?.35:k==='trach'?1:.25)}
  const a=this.A[k]();const o=W3.V(...p[5]);W3.fly(a.clone().add(o),a,1.2);this._lab()},
 _lab(){const k=this.sel;(this.w&&W3)&&document.querySelectorAll('#s-qurylys .lbl').forEach((b,i)=>{b.classList.toggle('hot',PARTS[i]&&PARTS[i][0]===k);b.classList.toggle('dim',!!k&&PARTS[i][0]!==k)})},
 update(dt){if(!this.w)return;this.t+=dt;const k=this.sel;const moving=this.breath||['muscles','ribs','diaph','lungR','lungL'].includes(k);if(moving){const b=breathB((this.t/5.5)%1),db=b-this.b;this.b=b;breathAll(this.w,b,db)}
  if(k){const G=this.w.G,p=PARTS.find(p=>p[0]===k);p[4].forEach(q=>W3.glow(G[q],.25+.2*Math.sin(this.t*4)))}
  this.w.G.epi.rotation.x=k==='epi'?lerp(-.35,-1.7,smooth(.2,.8,(Math.sin(this.t*1.6)+1)/2)):-.35},leave(){W3.onPick=null;W3.release()}});

/* ---- 05 larynx ---- */
const LAR_TXT={breath:['Тыныс алу','Тыныс алу кезінде көмей қақпашығы ашық тұрады. Дауыс байламдары екі жаққа ажырап, дауыс саңылауы кең ашылады – ауа кеңірдекке еркін өтеді.'],
 swallow:['Жұтыну','Жұтыну кезінде көмей жоғары көтеріледі, ал көмей қақпашығы тыныс алу жолының кіреберісін жабады. Тағам қақпашықтың үстімен сырғып, артқы жақтағы өңешке өтеді. Осы сәтте тыныс алу бір сәтке тоқтайды.'],
 voice:['Дыбыс шығару','Дыбыс шығарғанда дауыс байламдары жақындасады. Өкпеден шыққан ауа олардың арасынан өтіп, байламдарды тербелтеді – дыбыс пайда болады.']};
App.reg('komei',{init(sec){this.st=stageOf(sec);this.m='breath';group('#larModes',m=>{this.m=m;this.t=0;setInfo('#larInfo',LAR_TXT[m][0],`<p>${LAR_TXT[m][1]}</p>`)});
  sec.querySelector('[data-act=lar-cut]').onclick=e=>{const b=e.currentTarget;b.classList.toggle('on');if(this.w)this.w.G.cartM.opacity=b.classList.contains('on')?.14:.75};this.gl=$('#glottis')},
 enter(sec){setGroup('#larModes',this.m);setInfo('#larInfo',LAR_TXT[this.m][0],`<p>${LAR_TXT[this.m][1]}</p>`);this.t=0;if(!W3.ok)return fallback(sec,'көмейдің 3D моделінің');
  const w=W3.use('larynx',this.st);this.w=w;const G=w.G;W3.setLabels([{text:'Көмей шеміршектері',at:()=>W3.V(.45,.75+G.lar.position.y,.62),side:'r'},{text:'Көмей қақпашығы',at:()=>G.epi.localToWorld(W3.V(0,.85,0)),side:'r'},{text:'Дауыс байламдары',at:()=>W3.V(-.15,.42+G.lar.position.y,.05),side:'l'},{text:'Кеңірдекке өтетін жол',at:()=>W3.V(.35,-1.2+G.lar.position.y,.2),side:'r'},{text:'Өңеш',at:()=>W3.V(-.2,-1.2,-.82),side:'l'}])},
 update(dt){this.t+=dt;const t=this.t,m=this.m;let open=.36,epi=-.18,ly=0,vib=0,bol=null;
  if(m==='swallow'){const c=t%5.4;ly=.24*smooth(.8,1.4,c)*(1-smooth(3.4,4.2,c));epi=lerp(-.18,-2.05,smooth(.9,1.5,c)*(1-smooth(3.3,4.0,c)));open=lerp(.36,.02,smooth(.8,1.3,c)*(1-smooth(3.4,4.1,c)));
   if(c<3.6){const P=[[0,2.6,.8],[0,1.95,.15],[0,1.45,-.35],[0,1.0,-.7],[0,.3,-.8],[0,-1.9,-.82]];const s=smooth(0,3.6,c);const poly=P.length-1,f=s*poly,i=Math.min(poly-1,Math.floor(f)),q=f-i;bol=P[i].map((v,k)=>lerp(v,P[i+1][k],q))}}
  if(m==='voice'){open=.03;vib=Math.sin(t*48)*.035}
  this.vals={open,epi,ly,vib,m,bol};if(!this.w)return this.drawGl();const G=this.w.G;G.lar.position.y=ly;G.epi.rotation.x=epi;G.folds.forEach(f=>{f.rotation.y=f.userData.s*(open+vib)});
  const b=G.bolus;b.visible=!!bol;if(bol){b.position.set(...bol);b.scale.set(1,1.25,1)}
  const E=G.es,pos=E.g.attributes.position,a=E.base;const by=bol?bol[1]:99;for(let i=0;i<pos.count;i++){const y=a[i*3+1];const k=1+1.0*Math.exp(-(((y-by)/.3)**2))*(bol&&bol[2]<-.6?1:0);pos.setX(i,a[i*3]*k);pos.setZ(i,-.8+(a[i*3+2]+.8)*k)}pos.needsUpdate=true;E.g.computeVertexNormals();
  const pp=G.pg.attributes.position,pc=G.pg.attributes.color;const dir=m==='voice'?-1:(Math.sin(t*1.5)>0?1:-1);G.pd.forEach((d,i)=>{if(m==='swallow'){pp.setXYZ(i,0,-99,0);return}const sp=m==='voice'?.5:.3;let u=(d.o+t*sp*(m==='voice'?1:1))%1;if(m!=='voice'&&dir<0)u=1-u;const y=m==='voice'?-1.9+u*4.2:2.2-u*4.1;const rr=y>.3&&y<.55?Math.min(d.r,open*.5+.02):d.r;pp.setXYZ(i,Math.cos(d.a)*rr,y+ly*(y>-1?1:0),Math.sin(d.a)*rr*.9);const c=m==='voice'?[.62,.38,.98]:dir>0?[.2,.62,1]:[.62,.38,.98];pc.setXYZ(i,...c)});pp.needsUpdate=pc.needsUpdate=true;
  G.waves.forEach((w,i)=>{w.visible=m==='voice';const k=((t*.9+i/3)%1);w.position.y=1.8+k*1.2;w.scale.setScalar(.6+k*2.2);w.material.opacity=1-k});App.flow=m==='swallow'?0:m==='voice'?-.5:.3*dir;this.drawGl()},
 drawGl(){const v=this.vals;if(!v)return;const g=this.gl,o=v.open+v.vib;const fx=100,fy=28,L=110;const ax=Math.sin(o)*L,ay=fy+Math.cos(o)*L;
  g.innerHTML=`<defs><radialGradient id="glg"><stop offset="0" stop-color="#5b1f2b"/><stop offset="1" stop-color="#a7404f"/></radialGradient></defs><ellipse cx="100" cy="80" rx="92" ry="74" fill="#f0a7b1"/><path d="M${fx} ${fy} L${fx-ax} ${ay} L${fx+ax} ${ay}Z" fill="url(#glg)"/><path d="M${fx} ${fy} L${fx-ax} ${ay} L${fx-ax-16} ${ay-4} L${fx-14} ${fy+8}Z" fill="#fbf3f1" stroke="#e2c9c6"/><path d="M${fx} ${fy} L${fx+ax} ${ay} L${fx+ax+16} ${ay-4} L${fx+14} ${fy+8}Z" fill="#fbf3f1" stroke="#e2c9c6"/><circle cx="${fx-ax-6}" cy="${ay+4}" r="9" fill="#dce8f3"/><circle cx="${fx+ax+6}" cy="${ay+4}" r="9" fill="#dce8f3"/>${v.m==='swallow'&&v.epi<-1.2?'<path d="M30 40 Q100 -10 170 40 Q170 120 100 150 Q30 120 30 40Z" fill="#f2d89c" opacity=".92"/><text x="100" y="88" text-anchor="middle" font-size="13" font-weight="700" fill="#7a5b10">қақпашық жабық</text>':''}<text x="100" y="154" text-anchor="middle" font-size="12" font-weight="700" fill="#3d5a72">алдыңғы жақ ↑</text>`},
 leave(){W3.release()}});

/* ---- 06 trachea ---- */
const TR_TXT={out:['Сыртқы құрылысы','Кеңірдек – көмейдің жалғасы. Ол өңештің алдында орналасады. Қабырғасындағы жартылай шеміршекті сақиналар түтікті әрдайым ашық ұстайды.'],
 in:['Ішіне кіру','Камера кеңірдектің ішіне кірді. Ауа бөлшектері түтік бойымен төмен қозғалып, кеңірдектің төменгі ұшында екі негізгі бронхыға бөлінеді.'],
 rings:['Шеміршекті сақиналар','Сақиналар «С» әрпі тәрізді: алдыңғы және бүйір жағы шеміршекті, артқы жағы жұмсақ. Шеміршек кеңірдектің қабысып қалуына жол бермейді, ал артқы жұмсақ бөлігі өңеш арқылы тағамның өтуіне кедергі жасамайды.'],
 cilia:['Кірпікшелі эпителий','Кеңірдектің ішкі беті кірпікшелі эпителиймен көмкерілген. Кірпікшелер бір бағытта тербеліп, шаң ұсталған шырышты жоғары – жұтқыншаққа қарай жылжытады. Сары бөлшектер – шырыш пен шаң.']};
App.reg('kenirdek',{init(sec){this.st=stageOf(sec);this.m='out';group('#trModes',m=>this.mode(m))},
 enter(sec){setGroup('#trModes','out');if(!W3.ok){fallback(sec);setInfo('#trInfo',...TR_TXT.out.map((x,i)=>i?`<p>${x}</p>`:x));return}const w=W3.use('body',this.st,{pos:W3.V(1.7,2.1,2.5),tgt:W3.V(0,1.75,0),near:.01});this.w=w;
  bodyReset(w,{shell:false,ribs:false,spine:false,muscles:false,diaph:false,heart:false,lungR:false,lungL:false,phar:true,nasal:false});w.G.bronchi.children.forEach(m=>m.visible=m.userData.depth<=1);
  if(!this.mucus){const T=W3.T,N=180,g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(N*3),3));this.mucus=new T.Points(g,new T.PointsMaterial({color:0xe8b830,size:.035,map:null,transparent:true,opacity:.95,depthWrite:false}));this.mucus.frustumCulled=false;const r=rng(2);this.md=[...Array(N)].map(()=>({u:r(),a:r()*6.28}));w.root.add(this.mucus)}this.mucus.visible=false;
  W3.setLabels([{text:'Көмей',at:W3.V(0,2.66,.25),side:'r'},{text:'Кеңірдек',at:W3.V(0,2.05,.11),side:'r'},{text:'Шеміршекті сақина',at:()=>w.G.rings.children[9].position.clone().add(W3.V(.07,0,.06)),side:'l'},{text:'Өңеш',at:W3.V(0,1.7,-.2),side:'l'},{text:'Негізгі бронхылар',at:W3.V(.3,.8,.03),side:'r'}]);this.mode('out')},
 mode(m){this.m=m;setInfo('#trInfo',TR_TXT[m][0],`<p>${TR_TXT[m][1]}</p>`);if(!this.w)return;const G=this.w.G;W3.release();W3.active=true;this.ft=-1;
  W3.op(G.trach,m==='out'?1:m==='rings'?.22:.45);W3.op(G.lar,m==='out'?1:.45);G.trach.material.side=m==='in'||m==='cilia'?W3.T.DoubleSide:W3.T.FrontSide;W3.glow(G.rings,0);this.mucus.visible=m==='cilia';G.particles.visible=m!=='rings'&&m!=='cilia';W3.op(G.esoph,m==='rings'?1:.8);
  if(m==='in'){this.ft=0;W3.manualCam=true;W3.controls.enabled=false}else{W3.manualCam=false;W3.controls.enabled=true;W3.fly(m==='rings'?W3.V(.9,1.95,1.15):m==='cilia'?W3.V(.55,1.75,.6):W3.V(1.7,2.1,2.5),m==='rings'?W3.V(0,1.75,0):m==='cilia'?W3.V(0,1.7,.08):W3.V(0,1.75,0),1.1)}},
 update(dt){if(!this.w)return;const G=this.w.G;this.t=(this.t||0)+dt;
  const b=(this.t*.32)%1;this.w.st.air=b;this.w.st.airDir=1;this.w.apply();App.flow=.25;
  if(this.ft>=0&&this.m==='in'){this.ft+=dt/9;const u=lerp(.62,.985,ease(clamp(this.ft)));const c=G.awCurve;const p=c.getPointAt(u),q=c.getPointAt(Math.min(1,u+.012));const cam=W3.camera;cam.position.copy(p).add(W3.V(0,.0,.0));cam.lookAt(q.x,q.y-.03,q.z);if(this.ft>=1){this.ft=-1;W3.manualCam=false;W3.controls.enabled=true;W3.controls.target.set(0,.9,.03);W3.camera.position.copy(c.getPointAt(.95));}}
  if(this.m==='rings')G.rings.children.forEach((r,i)=>W3.glow(r,.6*Math.max(0,Math.sin(this.t*3-i*.5))));
  if(this.m==='cilia'){const pp=this.mucus.geometry.attributes.position;this.md.forEach((d,i)=>{d.u-=dt*.035;if(d.u<0)d.u+=1;const u=lerp(.6,.98,d.u);const p=G.awCurve.getPointAt(u);pp.setXYZ(i,p.x+Math.cos(d.a)*.074,p.y,p.z+Math.sin(d.a)*.07)});pp.needsUpdate=true}},
 leave(){if(this.w){this.w.G.trach.material.side=W3.T.FrontSide;this.mucus&&(this.mucus.visible=false)}W3.manualCam=false;W3.controls&&(W3.controls.enabled=true);W3.release()}});

/* ---- 07 bronchi ---- */
App.reg('bronkh',{init(sec){this.st=stageOf(sec);$('#brLevels').innerHTML='<p>0 – негізгі бронхылар · 1–2 – ірі бронхылар · 3–4 – ұсақ бронхылар · 5–6 – бронхиолалар</p><p>Шын мәнінде бронхылар 20 реттен астам тармақталады; модельде түсінікті болу үшін 7 деңгей көрсетілген.</p>';
  $('#brGrow').onclick=()=>{this.grow=0;$('#brGrow').classList.add('on')};$('#brFlow').onclick=()=>{this.flow=!this.flow;$('#brFlow').classList.toggle('on',this.flow);this.w&&(this.w.G.particles.visible=this.flow)};
  $('#brLung').onclick=()=>{this.hide=!this.hide;$('#brLung').classList.toggle('on',this.hide);$('#brLung').textContent=this.hide?'Өкпені көрсету':'Өкпені жасыру';if(this.w)this.w.G.lungR.visible=this.w.G.lungL.visible=!this.hide};
  $('#brExplore').onclick=()=>this.explore();sec.querySelector('#s-bronkh [data-opacity=lungs]')&&0;sec.querySelector('[data-opacity=lungs]').oninput=e=>this.lop(e.target.value)},
 lop(v){if(!this.w)return;const a=1-v/100*0.97;W3.op(this.w.G.lungR,a);W3.op(this.w.G.lungL,a)},
 enter(sec){this.flow=true;this.hide=false;this.grow=-1;this.ex=-1;$('#brFlow').classList.add('on');$('#brGrow').classList.remove('on');$('#brLung').classList.remove('on');$('#brLung').textContent='Өкпені жасыру';if(!W3.ok)return fallback(sec);
  const w=W3.use('body',this.st,{pos:W3.V(.6,.9,5.6),tgt:W3.V(0,.45,0),near:.01});this.w=w;bodyReset(w,{shell:false,ribs:false,spine:false,muscles:false,diaph:false,heart:false,nasal:false,phar:false,esoph:false});sec.querySelector('[data-opacity=lungs]').value=75;this.lop(75);
  W3.setLabels([{text:'Кеңірдек',at:W3.V(0,1.6,.1),side:'r'},{text:'Оң жақ негізгі бронхы',at:W3.V(-.12,.86,.03),side:'l'},{text:'Сол жақ негізгі бронхы',at:W3.V(.2,.86,.03),side:'r'},{text:'Ұсақ бронхылар',at:()=>w.G.segs.find(s=>s.d===3&&s.a.x<0).b,side:'l'},{text:'Бронхиолалар',at:()=>w.G.segs.find(s=>s.d===6&&s.a.x>0).b,side:'r'}]);this.t=0},
 explore(){if(!this.w)return;const P=this.w.G.particles.parent&&this.w.paths;const path=this.w.paths[3];this.expPts=path.pts.slice(52);this.ex=0;W3.manualCam=true;W3.controls.enabled=false;this.w.G.alv.visible=true;$('#brExplore').classList.add('on');setInfo('#brInfo','Бронхы ағашын зерттеу','<p>Камера ауа бөлшектерінің соңынан кеңірдектен бронхыға, одан ұсақ бронхыларға және бронхиолаларға өтіп келеді. Жолдың соңында – альвеолалар шоғыры.</p>')},
 update(dt){if(!this.w)return;const w=this.w,G=w.G;this.t+=dt;const ph=(this.t/6)%1,b=breathB(ph),db=b-(this.b||0);this.b=b;w.st.lung=b*.6;w.st.air=b;w.st.airDir=db>=0?1:-1;w.apply();App.flow=this.flow?db/dt*.4:0;
  G.depthMats.forEach((m,d)=>{const f=db>0?Math.exp(-((b*1.15-(.32+d*.11))**2)/.004):0;m.emissive.setHex(0x1d8bea).multiplyScalar(this.flow?f*.55:0)});
  if(this.grow>=0){this.grow+=dt;G.bronchi.children.forEach(m=>{const d=m.userData.depth;const k=clamp(this.grow*1.4-d);m.visible=k>0;m.material.opacity=k;m.material.transparent=true});if(this.grow>7){this.grow=-1;$('#brGrow').classList.remove('on')}}
  if(this.ex>=0){this.ex=Math.min(1,this.ex+dt/8);const pts=this.expPts,f=ease(this.ex)*(pts.length-1.001),i=Math.floor(f),q=f-i;const p=pts[i].clone().lerp(pts[i+1],q);const nx=pts[Math.min(pts.length-1,i+2)];const back=p.clone().sub(nx).normalize().multiplyScalar(.28);W3.camera.position.copy(p).add(back).add(W3.V(0,.04,.12));W3.camera.lookAt(nx);
   if(this.ex>=1){this.ex=-1;W3.manualCam=false;W3.controls.enabled=true;W3.controls.target.copy(pts[pts.length-1]);$('#brExplore').classList.remove('on');W3.glow(G.alv,.35);W3.setLabels([{text:'Альвеолалар',at:pts[pts.length-1].clone(),side:'r'},{text:'Бронхиола',at:pts[pts.length-2].clone(),side:'l'}])}}},
 leave(){W3.manualCam=false;W3.controls&&(W3.controls.enabled=true);if(this.w){this.w.G.bronchi.children.forEach(m=>{m.visible=true;m.material.opacity=1});this.w.G.depthMats.forEach(m=>m.emissive.setHex(0))}W3.release()}});

/* ---- 08 lungs ---- */
const LG_TXT={none:['Өкпе','Өкпе – кеуде қуысында орналасқан жұп мүше. Ол тыныс алу кезінде кеңейіп, тарылып тұрады. Түрлі түстер – өкпенің бөліктері.'],
 right:['Оң жақ өкпе','Оң жақ өкпе үш бөліктен тұрады: жоғарғы, ортаңғы және төменгі. Бөліктерді терең саңылаулар бөліп тұрады. Оң жақ өкпе сол жақтағыдан көлемдірек.'],
 left:['Сол жақ өкпе','Сол жақ өкпе екі бөліктен тұрады: жоғарғы және төменгі. Оның алдыңғы шетінде жүрек орналасатын ойық бар, сондықтан сол жақ өкпе кішілеу.'],
 inner:['Ішкі құрылыс','Өкпенің сыртқы беті мөлдір болғанда ішіндегі бронхылар, бронхиолалар және олардың ұшындағы альвеолалар көрінеді. Өкпе – осындай құрылымдардан тұратын жұмсақ, кеуекті мүше.'],
 heart:['Жүректің орналасуы','Жүрек кеуде қуысының ортасында, сәл сол жаққа ығыса орналасқан. Сондықтан сол жақ өкпеге орын азырақ қалады.']};
App.reg('okpe',{init(sec){this.st=stageOf(sec);group('#lgModes',m=>this.mode(m));sec.querySelector('[data-opacity=lungs]').oninput=e=>{if(this.w){const a=1-e.target.value/100*.95;W3.op(this.w.G.lungR,a);W3.op(this.w.G.lungL,a)}}},
 enter(sec){$$('#lgModes button').forEach(b=>b.classList.remove('on'));setInfo('#lgInfo',LG_TXT.none[0],`<p>${LG_TXT.none[1]}</p>`);if(!W3.ok)return fallback(sec);const w=W3.use('body',this.st,{pos:W3.V(.4,.6,6.2),tgt:W3.V(0,.25,0),near:.01});this.w=w;
  bodyReset(w,{shell:false,ribs:false,spine:false,muscles:false,nasal:false,phar:false,esoph:false,particles:false});W3.op(w.G.diaph,.5);W3.paintLobes(w.G.lungGeo[0],1);W3.paintLobes(w.G.lungGeo[1],1);sec.querySelector('[data-opacity=lungs]').value=0;
  const R=w.G.lungR,L=w.G.lungL;W3.setLabels([{text:'Жоғарғы бөлік',at:W3.V(-.05,.62,.5),obj:R,side:'l'},{text:'Ортаңғы бөлік',at:W3.V(.05,-.12,.66),obj:R,side:'l'},{text:'Төменгі бөлік',at:W3.V(-.35,-.78,.3),obj:R,side:'l'},{text:'Жоғарғы бөлік',at:W3.V(.08,.55,.5),obj:L,side:'r'},{text:'Төменгі бөлік',at:W3.V(.3,-.78,.3),obj:L,side:'r'},{text:'Жүрек ойығы',at:W3.V(-.02,-.42,.55),obj:L,side:'r'},{text:'Жүрек',at:W3.V(.05,-.3,.6),side:'r',hide:()=>this.m!=='heart'}]);this.m=null;this.t=0},
 mode(m){this.m=m;setInfo('#lgInfo',LG_TXT[m][0],`<p>${LG_TXT[m][1]}</p>`);if(!this.w)return;const G=this.w.G;['lungR','lungL','heart','bronchi','alv'].forEach(k=>{W3.glow(G[k],0);W3.op(G[k],1)});G.alv.visible=false;W3.op(G.diaph,.5);
  if(m==='right'){W3.op(G.lungL,.25);W3.fly(W3.V(-2.6,.7,4.2),W3.V(-.8,.15,0),1.1)}
  if(m==='left'){W3.op(G.lungR,.25);W3.fly(W3.V(2.6,.7,4.2),W3.V(.8,.15,0),1.1)}
  if(m==='inner'){W3.op(G.lungR,.16);W3.op(G.lungL,.16);G.alv.visible=true;W3.fly(W3.V(.4,.6,5.2),W3.V(0,.3,0),1.1)}
  if(m==='heart'){W3.op(G.lungR,.4);W3.op(G.lungL,.4);W3.fly(W3.V(.9,.3,4.4),W3.V(.15,-.1,0),1.1)}},
 update(dt){if(!this.w)return;this.t+=dt;const b=breathB((this.t/5.5)%1);this.w.st.lung=b;this.w.st.diaph=b;this.w.apply();const G=this.w.G,g=.25+.2*Math.sin(this.t*4);if(this.m==='right')W3.glow(G.lungR,g*.6,0xff6b81);if(this.m==='left')W3.glow(G.lungL,g*.6,0xff6b81);if(this.m==='heart')W3.glow(G.heart,g,0xff2244)},
 leave(){if(this.w){W3.paintLobes(this.w.G.lungGeo[0],.15);W3.paintLobes(this.w.G.lungGeo[1],.15)}W3.release()}});

/* ---- 11 & 12 breathing mechanics ---- */
function Mech(id,ex){const K=['muscle','ribs','diaph','shell','lung','air'];const pre=ex?'ex':'in';const S={k:-1,play:true,tm:0,v:{}};
 const CAP_IN=['Қабырғааралық бұлшықеттер <b>жиырылады</b>','Қабырғалар <b>жоғары және сыртқа</b> көтеріледі','Көкет жиырылып, <b>жазылады және төмен түседі</b>','Кеуде қуысының көлемі <b>ұлғаяды</b>','Өкпе кеңейеді, ішіндегі қысым <b>төмендейді</b>','Сыртқы ауа өкпеге <b>енеді</b>'];
 const CAP_EX=['Қабырғааралық бұлшықеттер <b>босаңсиды</b>','Қабырғалар <b>төмен және ішке</b> қозғалады','Көкет босаңсып, <b>күмбез пішініне келеді, жоғары көтеріледі</b>','Кеуде қуысының көлемі <b>кішірейеді</b>','Өкпе кішірейіп, ішкі қысым <b>артады</b>','Ауа өкпеден <b>сыртқа шығады</b>'];
 const caps=ex?CAP_EX:CAP_IN;const col=ex?0x9b5cf2:0x1d8bea;
 function setK(k){S.k=k;S.tm=0;$$('#'+pre+'Steps li').forEach((li,i)=>{li.classList.toggle('on',i===k);li.classList.toggle('done',i<k)});$('#'+pre+'Cap').innerHTML=k>=0?`<b>${k+1}-кезең.</b> ${caps[k]}`:''}
 function reset(){K.forEach(q=>S.v[q]=ex?1:0);setK(-1);S.tm=0}
 const mod={init(sec){this.st=stageOf(sec);$('#'+pre+'Play').onclick=()=>{S.play=!S.play;if(S.play&&S.k>=5)reset();upd()};$('#'+pre+'Next').onclick=()=>{S.play=false;setK(Math.min(5,S.k+1));upd()};$('#'+pre+'Prev').onclick=()=>{S.play=false;setK(Math.max(-1,S.k-1));upd()};$('#'+pre+'Reset').onclick=()=>{reset();S.play=true;upd()};
   $('#'+pre+'Steps').onclick=e=>{const li=e.target.closest('li');if(!li)return;S.play=false;setK([...li.parentNode.children].indexOf(li));upd()};
   function upd(){const b=$('#'+pre+'Play');b.classList.toggle('on',S.play);b.textContent=S.play?'Тоқтату':'Ойнату'}this.upd=upd;
   if(!ex){$('#syrBtn').onclick=()=>{$('#syrModal').classList.add('on');Syringe.start()};$('#syrX').onclick=()=>{$('#syrModal').classList.remove('on');Syringe.stop()}}},
  enter(sec){reset();S.play=true;this.upd();if(!W3.ok){fallback(sec);return}const w=W3.use('body',this.st,{pos:W3.V(3.8,1.2,6.6),tgt:W3.V(0,.35,0)});this.w=w;bodyReset(w,{nasal:false,phar:false,epi:false,esoph:false,arrows:true});
   const G=w.G;W3.op(G.shell,.3);W3.op(G.bronchi,1);W3.op(G.lungR,.92);W3.op(G.lungL,.92);if(!G.arr.dia2){G.arr.dia2=new W3.T.ArrowHelper(W3.V(0,-1,0),W3.V(.6,-.7,.3),.6,col,.22,.14);G.arrows.add(G.arr.dia2)}
   W3.setLabels([{text:'Қабырғааралық бұлшықеттер',at:()=>{const r=G.ribArr.find(r=>r.userData.i===5&&r.userData.s===-1);return r.userData.cv.getPointAt(.7).clone().applyMatrix4(r.matrix).add(W3.V(0,-.1,0))},side:'l'},{text:'Қабырға',at:()=>{const r=G.ribArr.find(r=>r.userData.i===3&&r.userData.s===1);return r.userData.cv.getPointAt(.6).clone().applyMatrix4(r.matrix)},side:'r'},{text:'Өкпе',at:W3.V(-.9,.6,.55),side:'l'},{text:'Көкет',at:()=>W3.V(.62,lerp(-.8,-1.15,w.st.diaph),.42),side:'r'},{text:'Кеңірдек',at:W3.V(0,1.9,.11),side:'r'}])},
  update(dt){const sp=1;S.tm+=dt;if(S.play&&S.tm>2.3){if(S.k<5)setK(S.k+1);else if(S.tm>4.5){if(!App.teacher){reset()}else{S.play=false;this.upd()}}}
   K.forEach((q,i)=>{const tgt=ex?(S.k>=i?0:1):(S.k>=i?1:0);const r=q==='air'?.55:.9;S.v[q]+=(tgt-S.v[q])*Math.min(1,dt*r*2)});
   const V=S.v;const vol=V.shell,pr=ex?.5+.32*(1-V.lung)-.32*(1-V.air):.5-.32*V.lung+.32*V.air;
   $('#'+pre+'Vb').style.width=(30+55*vol)+'%';$('#'+pre+'Pb').style.width=(pr*100)+'%';
   $('#'+pre+'V').textContent=ex?(S.k>=3?'азаяды ↓':'—'):(S.k>=3?'артады ↑':'—');$('#'+pre+'P').textContent=Math.abs(pr-.5)<.03?(S.k>=5?'теңеседі':'қалыпты'):pr<.5?'төмендейді ↓':'артады ↑';
   if(!this.w)return;const w=this.w,G=w.G,st=w.st;Object.assign(st,{muscle:V.muscle,ribs:V.ribs,diaph:V.diaph,shell:V.shell,lung:V.lung,air:V.air,airDir:ex?-1:1});w.apply();
   const t=App.t,hl=k=>S.k===k?.35+.25*Math.sin(t*5):0;G.mMat.emissive.setRGB(.6*hl(0)+.3*V.muscle*(ex?0:1),.05,.05+(ex?.0:0));W3.glow(G.ribs,hl(1),col);W3.glow(G.diaph,hl(2),col);G.shellMat.uniforms.uG.value=hl(3)*2;W3.glow(G.lungR,hl(4)*.6,col);W3.glow(G.lungL,hl(4)*.6,col);W3.glow(G.trach,hl(5),col);
   const A=G.arr;const sh=(a,on)=>{a.visible=on;a.setColor(col)};
   sh(A.ribL,S.k===1);sh(A.ribR,S.k===1);sh(A.stern,S.k===1);sh(A.dia,S.k===2);sh(A.dia2,S.k===2);sh(A.air,S.k===5);
   if(ex){A.ribL.position.set(1.7,1.0,.3);A.ribL.setDirection(W3.V(-.6,-.6,0).normalize());A.ribR.position.set(-1.7,1.0,.3);A.ribR.setDirection(W3.V(.6,-.6,0).normalize());A.stern.position.set(0,1.0,1.5);A.stern.setDirection(W3.V(0,-.4,-1).normalize());A.dia.position.set(-.62,-1.5,.3);A.dia.setDirection(W3.V(0,1,0));A.dia2.position.set(.6,-1.5,.3);A.dia2.setDirection(W3.V(0,1,0));A.air.position.set(0,2.2,.25);A.air.setDirection(W3.V(0,1,0))}
   else{A.ribL.position.set(1.45,.55,.3);A.ribL.setDirection(W3.V(.6,.6,0).normalize());A.ribR.position.set(-1.45,.55,.3);A.ribR.setDirection(W3.V(-.6,.6,0).normalize());A.stern.position.set(0,.5,1.0);A.stern.setDirection(W3.V(0,.4,1).normalize());A.dia.position.set(-.62,-.7,.3);A.dia.setDirection(W3.V(0,-1,0));A.dia2.position.set(.6,-.7,.3);A.dia2.setDirection(W3.V(0,-1,0));A.air.position.set(0,2.85,.25);A.air.setDirection(W3.V(0,-1,0))}
   App.flow=S.k===5?(ex?-.6:.6):0},
  leave(){if(this.w){this.w.G.arrows.visible=false;this.w.G.shellMat.uniforms.uG.value=0}W3.release();Syringe.stop();$('#syrModal')?.classList.remove('on')}};App.reg(id,mod)}
Mech('dem-alu',false);Mech('dem-shygaru',true);

/* syringe comparison (SVG) */
const Syringe=(()=>{let on=false,t=0,raf=0;const svg=()=>$('#syrSvg');
 function draw(){const k=ease((Math.sin(t*1.2-1.57)+1)/2);const px=300+k*180;const r=rng(4);let parts='';const n=Math.round(k*26);for(let i=0;i<n;i++){const x=90+r()*(px-100),y=110+r()*80;parts+=`<circle cx="${x}" cy="${y}" r="5" fill="#2f9bff" opacity=".85"/>`}
  const inflow=k<.98&&Math.cos(t*1.2-1.57)>0;svg().innerHTML=`<defs><linearGradient id="glb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#cfe6f7" stop-opacity=".6"/></linearGradient></defs>
  <rect x="40" y="138" width="44" height="24" rx="6" fill="#dbe9f5" stroke="#9bbbd6" stroke-width="2"/><rect x="80" y="96" width="420" height="108" rx="14" fill="url(#glb)" stroke="#8fb6d6" stroke-width="3"/>${[...Array(9)].map((_,i)=>`<path d="M${120+i*40} 96v18" stroke="#8fb6d6" stroke-width="2"/>`).join('')}${parts}
  <rect x="${px}" y="100" width="18" height="100" rx="5" fill="#3d5a72"/><rect x="${px+18}" y="142" width="${560-px}" height="16" fill="#6b8399"/><rect x="${578}" y="104" width="16" height="92" rx="6" fill="#3d5a72"/>
  ${inflow?`<g fill="#1d8bea"><path d="M10 150h22l-8-8M32 150l-8 8" stroke="#1d8bea" stroke-width="4" fill="none" stroke-linecap="round"/></g>`:''}<text x="300" y="236" font-size="16" font-weight="700" fill="#3d5a72" text-anchor="middle">Ішкі көлем: ${Math.round(20+k*80)}%</text>
  <g transform="translate(640 40)"><rect width="170" height="220" rx="18" fill="#f3f9fe" stroke="#cfe3f3"/><text x="85" y="28" text-anchor="middle" font-size="14" font-weight="800" fill="#11314a">Салыстыру</text><text x="12" y="62" font-size="13" fill="#11314a">Поршень ⇄ көкет</text><text x="12" y="92" font-size="13" fill="#11314a">Шприц іші ⇄ кеуде</text><text x="12" y="110" font-size="13" fill="#11314a">қуысы</text><text x="12" y="140" font-size="13" fill="#11314a">Тесік ⇄ тыныс алу</text><text x="12" y="158" font-size="13" fill="#11314a">жолдары</text><path d="M30 200 Q85 ${170+k*30} 140 200" stroke="#c9555c" stroke-width="6" fill="none"/><text x="85" y="214" text-anchor="middle" font-size="11" fill="#6b8399">көкет ${k>.5?'төмен':'жоғары'}</text></g>`;
  $('#syrTxt').innerHTML=k>.05&&inflow?'Поршень тартылды → көлем <b>артты</b> → қысым <b>төмендеді</b> → ауа <b>ішке кірді</b>. Дем алғанда көкет те поршень сияқты төмен түседі.':'Поршень итерілгенде көлем азаяды, ауа сыртқа шығады – бұл дем шығаруға ұқсас.'}
 function tick(){if(!on)return;if(!App.paused)t+=1/60;draw();raf=requestAnimationFrame(tick)}
 return{start(){if(on)return;on=true;t=0;$('#syrPlay').onclick=()=>{t=0};tick()},stop(){on=false;cancelAnimationFrame(raf)}}})();

/* ---- 13 full cycle ---- */
App.reg('tsikl',{init(sec){this.st=stageOf(sec);this.chart=Chart($('#cyChart'),{span:14,top:'өкпе көлемі'});this.spd=1;this.mode='auto';this.tog={gas:true,ribs:true,muscles:true,air:true};
  group('#cyModes',m=>{if(m==='slow'){this.spd=.25;setGroup('#cySpd','.25','s');this.mode='auto';return}this.mode=m});group('#cySpd',s=>{this.spd=+s;$$('#cyModes [data-m=slow]')[0].classList.toggle('on',this.spd===.25)});
  $('#cyTog').onclick=e=>{const b=e.target.closest('button');if(!b)return;b.classList.toggle('on');this.tog[b.dataset.t]=b.classList.contains('on');this.applyTog()};this.gas=MiniGas($('#cyInset canvas'))},
 applyTog(){$('#cyInset').style.display=this.tog.gas?'block':'none';if(!this.w)return;const G=this.w.G;G.ribs.visible=G.spine.visible=this.tog.ribs;G.muscles.visible=this.tog.muscles;G.particles.visible=this.tog.air},
 enter(sec){this.ph=0;this.b=0;this.tt=0;if(!W3.ok){fallback(sec);this.applyTog();return}const w=W3.use('body',this.st,{pos:W3.V(4.2,2.2,11),tgt:W3.V(0,1.1,0)});this.w=w;bodyReset(w);W3.op(w.G.shell,.4);W3.op(w.G.lungR,.85);W3.op(w.G.lungL,.85);this.applyTog();
  W3.setLabels([{text:'Ауа',at:W3.V(0,3.55,1.45),side:'r'},{text:'Қабырғалар',at:()=>{const r=w.G.ribArr.find(r=>r.userData.i===4&&r.userData.s===1);return r.userData.cv.getPointAt(.6).clone().applyMatrix4(r.matrix)},side:'r'},{text:'Көкет',at:()=>W3.V(-.62,lerp(-.8,-1.15,w.st.diaph),.42),side:'l'},{text:'Өкпе',at:W3.V(-1.1,.5,.5),side:'l'}])},
 update(dt){const d=dt*this.spd;this.tt+=d;const P=5.5;let b=this.b;
  if(this.mode==='auto'){this.ph=(this.ph+d/P)%1;b=breathB(this.ph)}else if(this.mode==='in'){b=Math.min(1,b+d/(P*.4))}else if(this.mode==='ex'){b=Math.max(0,b-d/(P*.6))}
  const db=b-this.b;this.b=b;const phase=db>1e-4?'Дем алу':db<-1e-4?'Дем шығару':'Үзіліс';$('#cyPh').textContent=phase;$('#cyPh').style.color=phase==='Дем шығару'?'#7b3fe0':'';
  $('#cyTx').textContent=phase==='Дем алу'?'Бұлшықеттер жиырылады: қабырғалар көтеріліп, көкет төмен түседі, өкпе кеңейеді, ауа мұрын арқылы енеді.':phase==='Дем шығару'?'Бұлшықеттер босаңсиды: қабырғалар төмендеп, көкет көтеріледі, өкпе кішірейеді, ауа сыртқа шығады.':'Өкпе көлемі өзгермей тұр, бірақ альвеолаларда газ алмасу жалғасуда.';
  this.chart.push(b,this.tt);this.chart.draw();this.gas.step(d,b);App.flow=db/dt*.4;if(this.w)breathAll(this.w,b,db)},leave(){W3.release()}});

/* ---- 16 frequency (3D character) ---- */
const FQ={rest:{r:17,d:.35,o:.25,c:.25,g:0,txt:'16–18',note:'Тыныштық күйі: оқулық бойынша минутына 16–18 рет. Тыныс баяу әрі терең емес.'},walk:{r:25,d:.6,o:.55,c:.5,g:1,txt:'≈ 25*',note:'Жаяу жүру: бұлшықеттер көбірек жұмыс істейді – тыныс біртіндеп жиілеп, тереңдейді. * шартты сан.'},run:{r:40,d:.95,o:.95,c:.9,g:2,txt:'≈ 40*',note:'Жүгіру: оттекке қажеттілік пен CO₂ түзілуі күрт артады – тыныс жиі әрі терең. * шартты сан.'}};
App.reg('zhiilik',{init(sec){this.st=stageOf(sec);this.chart=Chart($('#fqChart'),{span:10,top:'тыныс'});this.m='rest';group('#fqModes',m=>{this.m=m;$('#fqN').textContent=FQ[m].txt;$('#fqNote').textContent=FQ[m].note});this.cur={r:17,d:.35,o:.25,c:.25,g:0}},
 enter(sec){setGroup('#fqModes',this.m);$('#fqN').textContent=FQ[this.m].txt;$('#fqNote').textContent=FQ[this.m].note;this.ph=0;this.gp=0;this.tt=0;if(!W3.ok)return fallback(sec,'3D кейіпкердің');this.w=W3.use('runner',this.st);W3.setLabels([{text:'Өкпе',at:()=>this.w.lungs[0].getWorldPosition(W3.V(0,0,0)),side:'l'}])},
 update(dt){const T=FQ[this.m],c=this.cur;['r','d','o','c','g'].forEach(k=>c[k]+=(T[k]-c[k])*Math.min(1,dt*.8));this.tt+=dt;this.ph+=dt*c.r/60;const b=breathB(this.ph%1)*c.d;this.chart.push(b,this.tt);this.chart.draw();
  $('#fqD').style.width=c.d*100+'%';$('#fqO').style.width=c.o*100+'%';$('#fqC').style.width=c.c*100+'%';App.flow=(b-(this.b||0))/dt*.3;this.b=b;
  if(!this.w)return;const w=this.w,g=c.g;w.lungs.forEach(l=>{l.scale.setScalar(.15*(1+.16*b))});w.chest.scale.set(.36*(1+.05*b),.48*(1+.02*b),.24*(1+.08*b));w.dia.position.y=.24-.06*b;
  const fq=g<1?0:lerp(1.6,2.6,g-1);this.gp+=dt*(g>0?lerp(1.6,2.6,clamp(g-1)):0)*Math.PI*2*Math.min(1,g);const amp=g<=1?.5*g:lerp(.5,.85,g-1);const s=Math.sin(this.gp);
  w.legs[0].up.rotation.x=s*amp;w.legs[1].up.rotation.x=-s*amp;w.legs[0].lo.rotation.x=Math.max(0,-Math.cos(this.gp))*amp*1.3;w.legs[1].lo.rotation.x=Math.max(0,Math.cos(this.gp))*amp*1.3;
  w.arms[0].up.rotation.x=-s*amp*.9;w.arms[1].up.rotation.x=s*amp*.9;w.arms.forEach(a=>a.lo.rotation.x=-.2-amp*.9*(g>1?1:.4));w.body.position.y=Math.abs(Math.cos(this.gp))*.05*Math.min(1,g);w.torso.rotation.x=.12*clamp(g-1);
  w.stripes.children.forEach(st=>{st.position.z+=dt*lerp(0,2.4,g/2)*(g>0?1:0);if(st.position.z>2)st.position.z-=4.2})},leave(){W3.release()}});

/* ---- 17 summary ---- */
App.reg('qorytyndy',{init(sec){this.st=stageOf(sec);$('#smReplay').onclick=()=>App.go(12);$('#smHome').onclick=()=>App.go(0);$('#smSteps').onclick=e=>{const li=e.target.closest('li');if(li){this.k=[...li.parentNode.children].indexOf(li);this.t=this.k*2.6+.01;this.show()}}},
 enter(sec){this.t=0;this.k=-1;$$('#s-qorytyndy .statement').forEach(s=>s.classList.remove('on'));if(!W3.ok)return fallback(sec);const w=W3.use('body',this.st,{pos:W3.V(2.6,1.6,11.6),tgt:W3.V(0,1.2,0)});this.w=w;bodyReset(w,{brain:true,medulla:true,muscles:true});W3.op(w.G.shell,.4);W3.op(w.G.brain,.5);W3.setLabels([])},
 show(){$$('#s-qorytyndy .statement').forEach((s,i)=>s.classList.toggle('on',i<=this.k));$$('#smSteps li').forEach((li,i)=>{li.classList.toggle('on',i===this.k);li.classList.toggle('done',i<this.k)})},
 update(dt){this.t+=dt;const k=Math.min(4,Math.floor(this.t/2.6));if(k!==this.k){this.k=k;this.show()}if(!this.w)return;const w=this.w,G=w.G;const b=breathB((this.t/5.5)%1),db=b-(this.b||0);this.b=b;breathAll(w,b,db);
  const g=.3+.25*Math.sin(this.t*4);const H={0:['nasal','phar','lar','trach','bronchi'],1:['nasal'],2:['lungR','lungL'],3:['diaph','ribs'],4:[]};BODY_KEYS.forEach(q=>q!=='particles'&&q!=='arrows'&&W3.glow(G[q],0));(H[this.k]||[]).forEach(q=>W3.glow(G[q],g));G.mMat.emissive.setRGB(this.k===3?g:0,0,0);G.medulla.material.color.setHSL(.13,1,this.k===4?.5+.25*Math.sin(this.t*6):.6);G.medulla.scale.setScalar(this.k===4?1.4+.3*Math.sin(this.t*6):1);G.alv.visible=this.k===2},leave(){W3.release()}});
