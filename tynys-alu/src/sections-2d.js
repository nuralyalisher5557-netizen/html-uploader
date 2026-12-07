/* ===== 2D animated cross-sections (SVG / canvas) ===== */
/* sagittal head & neck section, face to the right; viewBox 0 0 600 720 */
function headArt(p){return`<defs>
<linearGradient id="${p}sk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8dccd"/><stop offset="1" stop-color="#eebda8"/></linearGradient>
<radialGradient id="${p}br" cx=".45" cy=".35" r=".8"><stop offset="0" stop-color="#f6dfe6"/><stop offset="1" stop-color="#e7bfcb"/></radialGradient>
<linearGradient id="${p}air" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6f6"/><stop offset="1" stop-color="#fde7ea"/></linearGradient>
<radialGradient id="${p}gl"><stop offset="0" stop-color="#ffe066"/><stop offset="1" stop-color="#ffe066" stop-opacity="0"/></radialGradient>
<filter id="${p}sh" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#1e5a8c" flood-opacity=".18"/></filter></defs>
<g filter="url(#${p}sh)"><path d="M300 40C380 35 445 80 455 160C458 190 452 205 462 222L515 300C522 312 512 322 498 322L478 322C482 332 490 340 492 350C494 362 486 368 478 370C486 376 490 386 488 396C486 410 470 418 470 430C472 452 462 466 440 470C420 474 400 476 388 484C378 500 376 520 376 545L372 720L205 720C205 640 198 560 190 500C180 440 150 380 135 320C115 240 135 120 200 70C230 50 265 42 300 40Z" fill="url(#${p}sk)" stroke="#dca38e" stroke-width="2"/></g>
<path d="M165 232C150 150 210 70 300 66C382 62 432 110 438 172C440 200 420 214 398 216L330 224C300 228 270 250 258 272C246 292 214 300 192 287C172 274 168 252 165 232Z" fill="url(#${p}br)" stroke="#efe5d3" stroke-width="9"/>
<g fill="none" stroke="#d9a7b6" stroke-width="2.2" opacity=".8"><path d="M210 120c20 10 30-10 50 0s30-10 50 0 30-8 50 4"/><path d="M190 170c22 8 34-12 56-2s34-10 56 0 34-8 60 6"/><path d="M200 220c20 6 30-10 50-2s30-6 44 4"/></g>
<ellipse cx="200" cy="300" rx="44" ry="28" fill="#eac2cf" stroke="#d9a7b6" stroke-width="2"/>
<path id="${p}stem" d="M262 250C272 282 262 320 232 360L216 382L204 374C222 342 238 300 238 262Z" fill="#efc9d4" stroke="#d9a7b6" stroke-width="2"/>
<circle id="${p}med" cx="232" cy="336" r="10" fill="#ffd34d" opacity="0"/>
<g fill="#efe5d3" stroke="#d6c7ad" stroke-width="1.5">${[...Array(9)].map((_,i)=>`<rect x="228" y="${300+i*46}" width="44" height="38" rx="7"/><path d="M200 ${312+i*46}l-12 8 3 10 14-4z"/>`).join('')}</g>
<path d="M206 380L224 380L224 720L206 720Z" fill="#f4e4a6" stroke="#e0cd86"/>
<path d="M478 316C470 300 465 270 455 245C440 228 400 226 360 232C335 236 318 252 312 272L312 318L345 322L470 324Z" fill="url(#${p}air)"/>
<g id="${p}cap" opacity="0" fill="none" stroke="#e2384d" stroke-width="2.2" stroke-linecap="round"><path d="M350 262c8-5 16 5 24 0s16 5 24 0 16 4 22 2"/><path d="M342 284c9-5 18 5 27 0s18 5 27 0 18 5 27 0 14 3 18 2"/><path d="M336 306c10-5 20 5 30 0s20 5 30 0 20 5 30 0 18 3 24 4"/><path d="M360 238c8-4 14 4 22 0s14 4 22 0 14 4 20 2"/><path d="M330 320c12-4 24 4 36 0s24 4 36 0 24 4 36 0 20 2 28 2"/></g>
<path d="M345 258C380 248 410 252 420 262C400 267 372 269 345 266Z" fill="#ec98a4" stroke="#d9707f" stroke-width="1.5"/>
<path d="M335 280C380 268 430 274 445 286C420 293 375 295 335 290Z" fill="#ec98a4" stroke="#d9707f" stroke-width="1.5"/>
<path d="M330 302C380 292 440 296 462 308C430 317 375 317 330 312Z" fill="#ec98a4" stroke="#d9707f" stroke-width="1.5"/>
<path id="${p}muc" d="M478 316C470 300 465 270 455 245C440 228 400 226 360 232C335 236 318 252 312 272L312 318L345 322L470 324Z" fill="none" stroke="#e8909c" stroke-width="5" stroke-linejoin="round"/>
<path id="${p}olf" d="M362 233C390 229 420 229 440 236" stroke="#f4c430" stroke-width="6" fill="none" stroke-linecap="round" opacity=".35"/>
<ellipse id="${p}bulb" cx="400" cy="222" rx="18" ry="6" fill="#f4c430" opacity=".4"/>
<path d="M470 326L345 326L345 336L468 338Z" fill="#efe5d3" stroke="#d6c7ad"/>
<path d="M480 338L345 338C325 345 316 362 316 385L326 395C330 365 352 348 390 346C430 344 470 352 478 372Z" fill="url(#${p}air)"/>
<rect x="462" y="338" width="12" height="9" rx="3" fill="#fff"/><rect x="460" y="366" width="12" height="9" rx="3" fill="#fff"/>
<path d="M478 372C470 352 430 344 390 346C352 348 330 365 326 395C322 425 330 450 345 462L400 468C430 450 455 420 478 400Z" fill="#d8616d" stroke="#bf4a57" stroke-width="2"/>
<path d="M312 262C300 258 288 268 285 285L280 350C279 400 281 440 290 478L322 478L340 466C330 450 324 425 326 400L322 384C312 382 304 378 306 368C310 345 318 330 322 318L312 318Z" fill="url(#${p}air)"/>
<path d="M312 262C300 258 288 268 285 285L280 350C279 400 281 440 290 478" fill="none" stroke="#e8909c" stroke-width="5"/>
<g id="${p}soft"><path d="M345 326C330 330 318 342 312 360C308 372 312 380 318 376C324 362 334 346 350 336Z" fill="#e07f8b" stroke="#c9606d" stroke-width="1.5"/></g>
<path d="M290 478L318 478L320 720L292 720Z" fill="#eab3a8" stroke="#d99485"/><path id="${p}esl" d="M305 482L306 720" stroke="#c97d70" stroke-width="2"/>
<ellipse id="${p}esb" cx="305" cy="600" rx="0" ry="0" fill="#eab3a8" stroke="#d99485"/>
<path d="M318 478L345 478L352 540L322 540Z" fill="url(#${p}air)" stroke="#e8909c" stroke-width="3"/>
<path d="M346 474L372 486L368 532L350 538Z" fill="#dfeaf3" stroke="#a9c3da" stroke-width="1.5"/>
<path d="M320 540L356 540L358 556L318 562Z" fill="#dfeaf3" stroke="#a9c3da" stroke-width="1.5"/>
<path d="M322 556L356 556L358 720L324 720Z" fill="url(#${p}air)" stroke="#e8909c" stroke-width="3"/>
<g fill="#eef4fa" stroke="#a9c3da">${[...Array(10)].map((_,i)=>`<rect x="351" y="${562+i*16}" width="12" height="9" rx="3"/>`).join('')}</g>
<g id="${p}folds"><path d="M320 500Q334 512 349 500L349 508Q334 518 320 508Z" fill="#fbf3f1" stroke="#d9b6b2"/></g>
<g id="${p}epi"><path d="M338 470C328 455 326 435 332 420C338 418 344 428 344 440C345 452 344 462 342 470Z" fill="#f2db9f" stroke="#d1ac5b" stroke-width="1.5"/></g>
<g id="${p}fx"></g><g id="${p}pt"></g><g id="${p}lb" font-family="Montserrat,sans-serif" font-weight="700"></g>`}
function labelsSVG(gEl,list,fs=15){gEl.innerHTML=list.map(([t,x,y,lx,ly,anchor='start'])=>`<path d="M${x} ${y}L${lx} ${ly}" stroke="#1d8bea" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="4.5" fill="#1d8bea" stroke="#fff" stroke-width="2"/><g transform="translate(${lx} ${ly})"><rect x="${anchor==='end'?-t.length*fs*.58-14:-2}" y="${-fs*.95}" width="${t.length*fs*.58+16}" height="${fs*1.75}" rx="${fs*.55}" fill="#fff" opacity=".93"/><text x="${anchor==='end'?-6:6}" y="${fs*.32}" font-size="${fs}" fill="#11314a" text-anchor="${anchor}">${t}</text></g>`).join('')}
function svgStage(sec,vb){const st=sec.querySelector('.stage');const s=document.createElementNS(SVGNS,'svg');s.setAttribute('class','full');s.setAttribute('viewBox',vb);s.setAttribute('preserveAspectRatio','xMidYMid meet');st.insertBefore(s,st.firstChild);return s}
const dots=(arr)=>arr.map(d=>`<circle cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="${d.r}" fill="${d.c}" ${d.st?`stroke="${d.st}" stroke-width="${d.sw||2}"`:''} opacity="${d.o??1}"/>`).join('');
const mixC=(a,b,t)=>{const h=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));const A=h(a),B=h(b);return`rgb(${A.map((v,i)=>Math.round(lerp(v,B[i],clamp(t)))).join(',')})`};

/* cilia micro view (canvas) */
function drawCilia(x,w,h,t,dir=1){x.clearRect(0,0,w,h);const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#fff8e6');g.addColorStop(1,'#f9e2e6');x.fillStyle=g;x.fillRect(0,0,w,h);
 const base=h*.68,n=Math.round(w/14);x.fillStyle='rgba(240,206,110,.55)';x.beginPath();x.moveTo(0,h*.18);for(let i=0;i<=w;i+=8)x.lineTo(i,h*.2+Math.sin(i*.05+t*2*dir)*3);x.lineTo(w,h*.36);x.lineTo(0,h*.36);x.fill();
 for(let i=0;i<7;i++){const px=((i*w/6+t*26*dir)%(w+20)+w+20)%(w+20)-10;x.fillStyle='#a5793f';x.beginPath();x.arc(px,h*.25+(i%3)*4,3+(i%2)*2,0,7);x.fill()}
 x.strokeStyle='#d98f9c';x.lineWidth=2;for(let i=0;i<n;i++){const cx=i*14+7;const ph=t*7*dir-i*.55;const a=Math.sin(ph)*.7*dir;const L=h*.3;x.beginPath();x.moveTo(cx,base);x.quadraticCurveTo(cx+Math.sin(a)*L*.4,base-L*.6,cx+Math.sin(a)*L,base-Math.cos(a)*L);x.stroke()}
 for(let i=0;i<w/28;i++){x.fillStyle=i%2?'#f2b6c1':'#eeaab7';x.strokeStyle='#d98f9c';x.beginPath();x.roundRect?x.roundRect(i*28+1,base,26,h-base+4,6):x.rect(i*28+1,base,26,h-base);x.fill();x.stroke();x.fillStyle='#b8607a';x.beginPath();x.ellipse(i*28+14,base+(h-base)*.55,5,7,0,0,7);x.fill()}
 x.fillStyle='#3d5a72';x.font='700 12px Montserrat,sans-serif';x.textAlign='center';x.fillText(dir>0?'шырыш → жұтқыншаққа':'шырыш → жұтқыншаққа',w/2,h*.12)}

/* ---- 03 nasal cavity ---- */
const NOSE_TXT={all:['Жалпы көрініс','Ауа мұрын тесіктері арқылы еніп, мұрын қуысының қатпарлары арасындағы тар жолдармен өтеді. Осы кезде ол тазарады, жылынады және ылғалданады.'],
 clean:['Ауаның тазартылуы','Мұрын тесігіндегі түктер ірі бөлшектерді ұстайды. Ұсақ шаң-тозаң мен микроағзалар жабысқақ шырышқа жабысып қалады. Кірпікшелер шырышты жұтқыншаққа қарай жылжытады.'],
 warm:['Ауаның жылынуы','Шырышты қабықта қан капиллярлары көп. Олардағы жылы қан суық ауаны жылытады: көгілдір бөлшектер біртіндеп жылы реңкке ауысады.'],
 wet:['Ауаның ылғалдануы','Шырышты қабат үнемі сұйықтық бөледі. Оның булануы құрғақ ауаны ылғалдандырады – өкпеге ылғалды ауа жетеді.'],
 smell:['Иіс сезу','Мұрын қуысының жоғарғы бөлігінде иіс сезу рецепторлары орналасқан. Иісті заттардың молекулалары оларды тітіркендіреді, жүйке импульсі миға жетіп, біз иісті сеземіз.'],
 mouth:['Ауызбен тыныс алу','Ауа ауыз қуысы арқылы тікелей жұтқыншаққа өтеді: ол шаңнан тазармайды, жылынбайды, ылғалданбайды. Сондықтан мұрынмен тыныс алған дұрыс.']};
App.reg('muryn',{init(sec){this.svg=svgStage(sec,'170 130 430 420');this.svg.innerHTML=headArt('n');this.pt=$('#npt');this.fx=$('#nfx');this.m='all';this.mouth=false;
  labelsSVG($('#nlb'),[['Мұрын қуысы',400,300,520,214],['Шырышты қабық',452,248,520,180],['Иіс сезу аймағы',405,232,330,180,'end'],['Ауыз қуысы',420,356,520,420],['Жұтқыншақ',292,360,240,450,'end']],12);
  const st=sec.querySelector('.stage');const ins=document.createElement('div');ins.className='inset';ins.style.cssText='right:14px;top:44px;width:min(190px,30%);aspect-ratio:1';ins.innerHTML='<canvas></canvas>';st.appendChild(ins);const tt=document.createElement('div');tt.className='inset-t';tt.style.cssText='right:14px;top:14px';tt.textContent='Кірпікшелі эпителий ×1000';st.appendChild(tt);this.cv=ins.querySelector('canvas');this.ins=[ins,tt];
  group('#noseModes',m=>{this.m=m;this.info()});$('#noseMouth').onclick=()=>{this.mouth=!this.mouth;$('#noseMouth').classList.toggle('on',this.mouth);this.info()};
  const nl=[[560,300],[515,312],[488,316],[460,300],[420,290],[370,285],[330,292],[302,305],[290,350],[292,410],[300,445],[326,472],[336,510],[340,560],[340,720]];this.lanes=[-18,0,16].map(o=>Poly(nl.map(([x,y],i)=>[x,y+(i>=3&&i<=6?o:0)])));this.mp=Poly([[560,372],[492,362],[440,356],[380,354],[340,370],[312,410],[304,445],[326,472],[336,510],[340,560],[340,720]]);this.P=[];this.D=[];this.acc=0;this.t=0},
 info(){const k=this.mouth?'mouth':this.m;setInfo('#noseInfo',NOSE_TXT[k][0],`<p>${NOSE_TXT[k][1]}</p>`);this.ins.forEach(e=>e.style.display=(this.m==='all'||this.m==='clean')&&!this.mouth?'':'none');this.P=[];this.D=[]},
 enter(){this.info()},
 update(dt){this.t+=dt;const m=this.m,mouth=this.mouth;this.acc+=dt;const r=Math.random;
  while(this.acc>.07){this.acc-=.07;const lane=mouth?this.mp:this.lanes[r()*3|0];this.P.push({p:lane,s:0,v:.11+r()*.04,j:(r()-.5)*6,wet:0});if((m==='clean'||m==='all')&&r()<.35)this.D.push({p:lane,s:0,v:.1+r()*.03,stick:mouth?2:(r()<.85?.16+r()*.18:2),st:0,x:0,y:0,c:'#9a6b2f'});if(m==='smell'&&r()<.3)this.D.push({p:lane,s:0,v:.1,stick:r()<.6?.2+r()*.1:2,st:0,smell:1,c:'#2fbf7a'})}
  const out=[];this.P=this.P.filter(d=>{d.s+=d.v*dt;if(d.s>1)return false;const[x,y]=d.p.at(d.s);const warmK=mouth?0:smooth(470,320,x);let c='#3c9cff';if(m==='warm'||m==='all')c=mixC('#3c9cff','#ff9d4d',warmK);if(m==='wet'&&!mouth)d.wet=Math.max(d.wet,warmK);out.push({x,y:y+d.j*smooth(480,440,x),r:3.6,c,o:.9,st:d.wet>.2?'rgba(120,200,255,.7)':null,sw:d.wet*5});return true});
  this.D=this.D.filter(d=>{if(d.st===0){d.s+=d.v*dt;if(d.s>=d.stick){d.st=1;const[x,y]=d.p.at(d.s);d.x=x;d.y=y;const walls=[258,268,282,292,300,314,322];d.ty=walls.reduce((a,b)=>Math.abs(b-y)<Math.abs(a-y)?b:a);d.life=0}else if(d.s>1)return false;else{const[x,y]=d.p.at(d.s);out.push({x,y,r:d.smell?3:3.4,c:d.c})}}
   else{d.life+=dt;if(d.smell){d.y=lerp(d.y,236,Math.min(1,dt*2));d.x=lerp(d.x,400,dt*.3);if(d.life>1.2&&!d.sig){d.sig=1;this.sigs.push({t:0})}if(d.life>2.2)return false;out.push({x:d.x,y:d.y,r:3,c:'#2fbf7a'})}
    else{d.y=lerp(d.y,d.ty,Math.min(1,dt*3));if(d.life>.8)d.x-=dt*22;if(d.x<312){d.x=Math.max(290,d.x);d.y+=dt*30}if(d.y>470)return false;out.push({x:d.x,y:d.y,r:3.4,c:d.c,st:'rgba(240,200,90,.8)',sw:2})}}return true});
  this.sigs=(this.sigs||[]).filter(s=>{s.t+=dt;const P=[[400,236],[400,222],[350,190],[300,150]];const q=Poly(P).at(s.t/1.2);out.push({x:q[0],y:q[1],r:5,c:'#ffd23f',st:'#fff',sw:2});return s.t<1.2});
  if(m==='wet'&&!mouth&&r()<.5){const x=330+r()*140;out.push({x,y:[262,286,308][r()*3|0]+(r()-.5)*8,r:2.2,c:'#8fd0ff',o:.8})}
  this.pt.innerHTML=dots(out);$('#ncap').setAttribute('opacity',(m==='warm'||m==='all')&&!mouth?.55+.35*Math.sin(this.t*3):0);$('#nmuc').setAttribute('stroke',m==='clean'||m==='wet'?(m==='wet'?'#7cc4ff':'#f0c040'):'#e8909c');$('#nolf').setAttribute('opacity',m==='smell'?.6+.4*Math.sin(this.t*5):.35);$('#nbulb').setAttribute('opacity',m==='smell'&&this.sigs.length?1:.4);
  if(this.ins[0].style.display!=='none'){const{x,w,h}=fitCanvas(this.cv);drawCilia(x,w,h,this.t)}App.flow=.35}});

/* ---- 04 pharynx ---- */
const PH_TXT={air:['Ауаның жолы','Ауа мұрын қуысынан мұрын-жұтқыншаққа, одан ауыз-жұтқыншақ пен көмей-жұтқыншақ арқылы көмейге өтеді. Көмей қақпашығы бұл кезде ашық тұрады.'],
 food:['Тағамның жолы','Жұтыну кезінде жұмсақ таңдай көтеріліп, мұрын-жұтқыншақты жабады, ал көмей қақпашығы көмейдің кіреберісін жабады. Тағам жұтқыншақ арқылы өңешке өтеді.'],
 both:['Жолдардың қиылысы','Ауа мен тағам жұтқыншақта қиылысады. Жұтыну сәтінде тыныс алу бір сәтке тоқтайды. Сондықтан тамақ ішіп отырып сөйлеуге, күлуге болмайды: тағам тыныс алу жолына түсіп кетуі мүмкін.']};
App.reg('zhutqynshaq',{init(sec){this.svg=svgStage(sec,'60 150 540 570');this.svg.innerHTML=headArt('p');this.m='air';group('#pharModes',m=>{this.m=m;this.t=0;this.P=[];setInfo('#pharInfo',PH_TXT[m][0],`<p>${PH_TXT[m][1]}</p>`)});
  labelsSVG($('#plb'),[['Мұрын қуысы',420,290,500,190],['Мұрын-жұтқыншақ',296,290,190,215,'end'],['Ауыз қуысы',430,352,520,420],['Ауыз-жұтқыншақ',290,395,190,400,'end'],['Көмей-жұтқыншақ',300,465,190,470,'end'],['Көмей қақпашығы',336,428,440,520],['Көмей',348,515,440,565],['Кеңірдек',350,640,440,640],['Өңеш',304,650,200,650,'end']],13);
  this.air=Poly([[570,300],[515,312],[488,316],[440,292],[380,286],[330,292],[302,305],[290,350],[292,410],[300,445],[326,472],[336,510],[340,560],[340,720]]);this.food=Poly([[505,382],[470,360],[420,352],[372,354],[336,372],[312,410],[300,450],[300,490],[304,560],[305,720]]);this.P=[];this.acc=0;this.t=0},
 enter(){setGroup('#pharModes',this.m);setInfo('#pharInfo',PH_TXT[this.m][0],`<p>${PH_TXT[this.m][1]}</p>`)},
 update(dt){this.t+=dt;const m=this.m,t=this.t,out=[];let sw=-1;const per=m==='food'?4.5:7;if(m!=='air'){sw=(t%per)/3.2}
  const swallowing=sw>=0&&sw<=1;const close=swallowing?smooth(.25,.45,sw)*(1-smooth(.82,.98,sw)):0;
  $('#pepi').setAttribute('transform',`rotate(${-100*close} 340 470)`);$('#psoft').setAttribute('transform',`rotate(${35*close} 345 330)`);
  if(swallowing){const[x,y]=this.food.at(sw);out.push({x,y,r:11,c:'#e08a3c',st:'#b35a12',sw:2});$('#pesb').setAttribute('cy',y);$('#pesb').setAttribute('rx',y>480?17:0);$('#pesb').setAttribute('ry',y>480?14:0)}else{$('#pesb').setAttribute('rx',0)}
  if(m!=='food'){const breathe=!swallowing;const ph=(t/4.6)%1,inh=ph<.45;this.acc+=dt;if(breathe)while(this.acc>.09){this.acc-=.09;this.P.push({s:inh?0:1,v:inh?.2:-.2,j:(Math.random()-.5)*8})}else this.acc=0;
   this.P=this.P.filter(d=>{if(breathe)d.s+=d.v*dt;if(d.s<0||d.s>1)return false;const[x,y]=this.air.at(d.s);out.push({x:x+d.j*.3,y:y+d.j*smooth(470,420,x)*.4,r:4,c:d.v>0?'#3c9cff':'#9b5cf2',o:.9});return true});App.flow=breathe?(inh?.3:-.3):0}else{this.P=[];App.flow=0}
  $('#ppt').innerHTML=dots(out)}});

/* ---- 09 alveoli & gas exchange (canvas) ---- */
function GasSim(canvas,o={}){const S={o2:[],co2:[],rbc:[],t:0,mode:'full'};const R=Math.random;for(let i=0;i<9;i++)S.rbc.push({x:i/9,ox:0});
 S.step=function(dt,b=1){S.t+=dt;const{x,w,h}=fitCanvas(canvas);if(w<20)return;const Y0=h*.06,Y1=h*.56,W1=h*.6,C0=h*.64,C1=h*.86;
  const showO=S.mode!=='co2',showC=S.mode!=='o2';
  if(showO&&R()<dt*14)S.o2.push({x:w*(.12+R()*.76),y:Y0+20+R()*(Y1-Y0-40),st:0,tx:w*(.15+R()*.65),r:null});
  if(showC&&R()<dt*11)S.co2.push({x:w*(.05+R()*.45),y:C0+8+R()*(C1-C0-16),st:0});
  S.rbc.forEach(c=>{c.x+=dt*.045;if(c.x>1.08){c.x-=1.16;c.ox=0}});
  S.o2=S.o2.filter(p=>{if(p.st===0){p.y+=dt*h*.09;p.x+=(p.tx-p.x)*dt*.8+(R()-.5)*dt*30;if(p.y>C0+6){p.st=1;let best=null,bd=1e9;S.rbc.forEach(c=>{const d=Math.abs(c.x*w-p.x);if(d<bd&&c.x*w>p.x-40){bd=d;best=c}});p.r=best;if(best)best.ox=Math.min(1,best.ox+.12)}}else if(p.r){p.x=p.r.x*w+(p.r.k??(p.r.k=0))+((p.ofs??(p.ofs=(R()-.5)*20)));p.y=(C0+C1)/2+(p.oy??(p.oy=(R()-.5)*12));if(p.r.x>1.05)return false}else{p.x+=dt*w*.05;if(p.x>w)return false}return true});
  S.co2=S.co2.filter(p=>{if(p.st===0){p.y-=dt*h*.085;p.x+=(R()-.5)*dt*30+dt*w*.01;if(p.y<Y1-10)p.st=1}else{p.y-=dt*h*.05;p.x+=(R()-.5)*dt*20;if(p.y<Y0+6)return false}return true});
  // draw
  x.clearRect(0,0,w,h);const bg=x.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#f7fbff');bg.addColorStop(1,'#f1e6ea');x.fillStyle=bg;x.fillRect(0,0,w,h);
  const ag=x.createRadialGradient(w*.45,Y0+(Y1-Y0)*.3,10,w*.5,(Y0+Y1)/2,w*.6);ag.addColorStop(0,'#fff');ag.addColorStop(1,'#fde3e8');x.fillStyle=ag;x.strokeStyle='#e88a9a';x.lineWidth=Math.max(4,h*.012);x.beginPath();x.moveTo(w*.03,Y1);x.bezierCurveTo(w*.02,Y0-10,w*.98,Y0-10,w*.97,Y1);x.closePath();x.fill();x.stroke();
  const bl=x.createLinearGradient(0,0,w,0);if(showO){bl.addColorStop(0,'#7a1626');bl.addColorStop(.3,'#8e1b2c');bl.addColorStop(.75,'#d92a3a');bl.addColorStop(1,'#ec3e4c')}else{bl.addColorStop(0,'#8e1b2c');bl.addColorStop(1,'#a8283a')}
  x.fillStyle='rgba(255,226,230,.9)';x.fillRect(0,C0-6,w,C1-C0+12);x.fillStyle=bl;x.globalAlpha=.32;x.fillRect(0,C0,w,C1-C0);x.globalAlpha=1;x.strokeStyle='#d4707f';x.lineWidth=3;x.beginPath();x.moveTo(0,C0);x.lineTo(w,C0);x.moveTo(0,C1);x.lineTo(w,C1);x.stroke();
  S.rbc.forEach(c=>{const cx=c.x*w,cy=(C0+C1)/2,rx=Math.min(30,(C1-C0)*.6),ry=(C1-C0)*.32;const k=showO?Math.max(smooth(.15,.8,c.x),c.ox*.6):0;const col=mixC('#7a1626','#ef3b4b',k);const g=x.createRadialGradient(cx,cy,2,cx,cy,rx);g.addColorStop(0,mixC('#5a0d19','#c42030',k));g.addColorStop(.6,col);g.addColorStop(1,col);x.fillStyle=g;x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);x.fill()});
  const mol=(p,c,t)=>{x.fillStyle=c;x.beginPath();x.arc(p.x,p.y,o.small?5:8,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=2;x.stroke();if(!o.small){x.fillStyle='#fff';x.font='800 8px Montserrat,sans-serif';x.textAlign='center';x.fillText(t,p.x,p.y+3)}};
  S.o2.forEach(p=>mol(p,'#2f9bff','O₂'));S.co2.forEach(p=>mol(p,'#9b5cf2','CO₂'));
  if(!o.small){x.font='700 13px Montserrat,sans-serif';x.textAlign='left';const tag=(t,px,py,c='#11314a')=>{const tw=x.measureText(t).width;x.fillStyle='rgba(255,255,255,.9)';x.fillRect(px-4,py-14,tw+8,20);x.fillStyle=c;x.fillText(t,px,py)};
   tag('Альвеола (ауа)',w*.06,Y0+26);tag('Жұқа қабырға',w*.72,W1-6,'#b0475a');tag('Қылтамыр',w*.02,C1+20,'#8e1b2c');if(showO){tag('Оттегі аз қан',w*.02,C0-10,'#5a0d19');tag('Оттекке қаныққан қан',w*.7,C1+20,'#c42030')}tag('қан ағысы →',w*.42,C1+20,'#8e1b2c');tag('Эритроцит',w*.42,C0-10,'#8e1b2c')}
  else{x.font='700 10px Montserrat,sans-serif';x.fillStyle='#3d5a72';x.textAlign='center';x.fillText('газ алмасу үздіксіз',w/2,h*.97)}};return S}
function MiniGas(c){return GasSim(c,{small:true})}
const ALV_TXT={o2:['Оттектің қанға өтуі','Альвеоладағы ауада оттек көп, ал қылтамырға келген қанда аз. Сондықтан оттек жұқа қабырғалар арқылы қанға өтіп, эритроциттерге қосылады. Қан ашық қызыл түске ауысады.'],
 co2:['Көмірқышқыл газының бөлінуі','Мүшелерден келген қанда көмірқышқыл газы көп, ал альвеола ауасында аз. Сондықтан CO₂ қаннан альвеолаға өтіп, дем шығарғанда сыртқа шығарылады.'],
 full:['Толық газ алмасу','Екі газ бір мезгілде қарама-қарсы бағытта өтеді: O₂ – альвеоладан қанға, CO₂ – қаннан альвеолаға. Газдар мөлшері көп жерден аз жерге қарай жылжиды – бұл диффузия деп аталады.']};
App.reg('alveola',{init(sec){const st=sec.querySelector('.stage');this.cv=document.createElement('canvas');st.insertBefore(this.cv,st.firstChild);this.sim=GasSim(this.cv);this.spd=.7;
  group('#alvModes',m=>{this.sim.mode=m;this.sim.o2=[];this.sim.co2=[];setInfo('#alvInfo',ALV_TXT[m][0],`<p>${ALV_TXT[m][1]}</p>`)});$('#alvSpeed').oninput=e=>{this.spd=e.target.value/100;$('#alvSpV').textContent=this.spd.toFixed(1)+'x'};
  $('#alvZoom').innerHTML=['Бронхиола','Альвеолалар шоғыры','Альвеола қимасы'].map((t,i)=>`<button data-z="${i}">${t}</button>`).join('<span class="ar">→</span>');$('#alvZoom').onclick=e=>{const b=e.target.closest('button');if(b){this.z=+b.dataset.z;this.zt=this.z===2?4.5:this.z===1?2.6:0}}},
 enter(){this.zt=0;this.z=0;setGroup('#alvModes',this.sim.mode);setInfo('#alvInfo',ALV_TXT[this.sim.mode][0],`<p>${ALV_TXT[this.sim.mode][1]}</p>`)},
 update(dt){this.zt+=dt;const zt=this.zt;const stage=zt<2.6?0:zt<4.5?1:2;$$('#alvZoom button').forEach((b,i)=>{b.classList.toggle('on',i===stage);b.classList.toggle('done',i<stage)});
  if(zt<4.5){this.drawCluster(zt)}else{const a=clamp((zt-4.5)/.8);this.sim.step(dt*this.spd);if(a<1){const{x,w,h}=fitCanvas(this.cv);x.fillStyle=`rgba(255,240,244,${1-a})`;x.fillRect(0,0,w,h)}}},
 drawCluster(t){const{x,w,h}=fitCanvas(this.cv);x.clearRect(0,0,w,h);const g=x.createRadialGradient(w/2,h/2,10,w/2,h/2,w*.7);g.addColorStop(0,'#fff9fa');g.addColorStop(1,'#eaf3fb');x.fillStyle=g;x.fillRect(0,0,w,h);
  const z=1+ease(clamp(t/2.6))*2.2+ease(clamp((t-2.6)/1.9))*4;const cx=w*.62,cy=h*.6;x.save();x.translate(w/2,h/2);x.scale(z,z);x.translate(-cx,-cy);
  const s=Math.min(w,h)/500;x.lineCap='round';const tube=(a,b,r)=>{x.strokeStyle='#e89aa6';x.lineWidth=r*2*s;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke();x.strokeStyle='#f6c3cb';x.lineWidth=r*1.2*s;x.stroke()};
  const A=[w*.15,h*.12],B=[w*.42,h*.42];tube(A,B,16);const cl=[[w*.62,h*.6],[w*.3,h*.72],[w*.7,h*.28]];cl.forEach(c=>tube(B,c,9));
  cl.forEach((c,k)=>{const r=rng(k+3);for(let i=0;i<16;i++){const a=r()*6.28,d=r()*38*s,px=c[0]+Math.cos(a)*d,py=c[1]+Math.sin(a)*d,rr=(13+r()*6)*s;const gg=x.createRadialGradient(px-rr*.35,py-rr*.4,rr*.1,px,py,rr);gg.addColorStop(0,'#ffe9ee');gg.addColorStop(.7,'#f3a8b6');gg.addColorStop(1,'#d97a8c');x.fillStyle=gg;x.beginPath();x.arc(px,py,rr,0,7);x.fill()}
   const ca=clamp((t-1)/1.4);if(ca>0){x.globalAlpha=ca;for(let i=0;i<22;i++){const a=r()*6.28,d=r()*44*s;x.strokeStyle=i%2?'rgba(214,40,60,.8)':'rgba(70,90,200,.6)';x.lineWidth=1.6*s;x.beginPath();x.arc(c[0]+Math.cos(a)*d*.5,c[1]+Math.sin(a)*d*.5,(10+r()*14)*s,r()*6,r()*6+2);x.stroke()}x.globalAlpha=1}});
  x.restore();x.font='700 14px Montserrat,sans-serif';x.fillStyle='#11314a';x.textAlign='left';x.fillText(t<1.6?'Бронхиола альвеолалар шоғырымен аяқталады':'Альвеолаларды қылтамырлар торы қоршайды',14,h-16)}});

/* ---- 10 oxygen journey (SVG camera) ---- */
function journeyScene(){const r=rng(21);let tree='',leaves='';const route=[];const BR=[];
 const lungsIn=(x,y,side)=>{const c=side<0?[380,1120]:[700,1120];const a=(x-c[0])/150,b=(y-c[1])/230;return a*a+b*b<1};
 function br(x,y,ang,len,w,d,side,onR){let ex=x+Math.cos(ang)*len,ey=y+Math.sin(ang)*len;let k=0;while(!lungsIn(ex,ey,side)&&k<10&&d>0){const c=side<0?[380,1120]:[700,1120];const ta=Math.atan2(c[1]-y,c[0]-x);ang=ang+(ta-ang)*.35;ex=x+Math.cos(ang)*len;ey=y+Math.sin(ang)*len;k++}
  BR.push(`<path d="M${x.toFixed(1)} ${y.toFixed(1)}L${ex.toFixed(1)} ${ey.toFixed(1)}" stroke-width="${w.toFixed(1)}"/>`);if(onR)route.push([ex,ey,d]);
  if(d>=6){leaves+=[...Array(5)].map(()=>`<circle cx="${(ex+(r()-.5)*7).toFixed(1)}" cy="${(ey+(r()-.5)*7).toFixed(1)}" r="${(2.2+r()*1.4).toFixed(1)}"/>`).join('');return}
  const sp=.42+r()*.15;br(ex,ey,ang-sp,len*.76,w*.7,d+1,side,onR&&d%2===0);br(ex,ey,ang+sp,len*.76,w*.7,d+1,side,onR&&d%2===1)}
 br(540,905,Math.PI*.68,110,20,0,-1,true);br(540,905,Math.PI*.24,130,18,0,1,false);
 const L=route[route.length-1];const al=[L[0]-6,L[1]+9];
 const alvCl=[[0,0],[9,-5],[-8,-6],[5,9],[-9,6],[12,4],[-2,-12]].map(([dx,dy],i)=>`<circle cx="${al[0]+dx}" cy="${al[1]+dy}" r="${i?5.2:7}" fill="url(#jalv)" stroke="#d97a8c" stroke-width=".5"/>`).join('');
 const capP=[[al[0]-22,al[1]+2],[al[0]-12,al[1]+8],[al[0],al[1]+10.5],[al[0]+12,al[1]+8],[al[0]+24,al[1]+12],[al[0]+40,al[1]+24]];
 const markup=`<defs><radialGradient id="jalv" cx=".35" cy=".35"><stop offset="0" stop-color="#ffeef2"/><stop offset=".7" stop-color="#f2a8b6"/><stop offset="1" stop-color="#d97a8c"/></radialGradient><radialGradient id="jlung" cx=".4" cy=".35"><stop offset="0" stop-color="#fbd3da"/><stop offset="1" stop-color="#eda1af"/></radialGradient><linearGradient id="jcapg" x1="0" x2="1"><stop offset="0" stop-color="#7a1626"/><stop offset="1" stop-color="#ef3b4b"/></linearGradient></defs>
 <g transform="translate(200 0)">${headArt('j')}</g>
 <path d="M524 720L556 720L556 900L524 900Z" fill="#fde7ea" stroke="#e8909c" stroke-width="3"/><g fill="#eef4fa" stroke="#a9c3da">${[...Array(11)].map((_,i)=>`<rect x="551" y="${726+i*16}" width="12" height="9" rx="3"/>`).join('')}</g>
 <path d="M380 880C300 900 240 1000 232 1150C226 1270 270 1345 380 1345C470 1345 512 1300 515 1200L520 930C505 895 440 870 380 880Z" fill="url(#jlung)" opacity=".55" stroke="#e88a9a" stroke-width="3"/>
 <path d="M700 880C780 900 840 1000 848 1150C854 1270 810 1345 700 1345C640 1345 600 1310 598 1260C640 1230 640 1150 590 1120L562 930C575 895 640 870 700 880Z" fill="url(#jlung)" opacity=".55" stroke="#e88a9a" stroke-width="3"/>
 <g stroke="#e58f9e" stroke-linecap="round" fill="none">${BR.join('')}</g><g fill="#f3a8b6">${leaves}</g>
 <g>${alvCl}<path id="jcp" d="M${capP.map(p=>p.join(' ')).join('L')}" stroke="url(#jcapg)" stroke-width="3.4" fill="none" stroke-linecap="round" opacity=".9"/></g>
 <g font-family="Montserrat,sans-serif" font-weight="700" fill="#11314a"><text x="250" y="1380" font-size="30">Оң жақ өкпе</text><text x="640" y="1380" font-size="30">Сол жақ өкпе</text><text x="570" y="820" font-size="22">Кеңірдек</text><text x="${al[0]+14}" y="${al[1]-12}" font-size="3.2">Альвеолалар</text><text x="${al[0]+16}" y="${al[1]+22}" font-size="2.8" fill="#8e1b2c">Қылтамыр</text></g><g id="jrbc"></g><g id="jmol"></g>`;
 return{markup,route,al,capP}}
function FallbackSVG(){return`<svg class="full" viewBox="150 0 800 1420" preserveAspectRatio="xMidYMid meet">${journeyScene().markup.replace(/(id="|#)j/g,'$1fb')}</svg>`}
const J_ST=[['Мұрын қуысы','Ауа тазарады, жылынады және ылғалданады.'],['Мұрын-жұтқыншақ','Мұрын қуысының артқы бөлігі жұтқыншаққа ашылады.'],['Жұтқыншақ','Ауа мен тағамның ортақ жолы; ауа көмейге бұрылады.'],['Көмей','Көмей қақпашығы ашық; ауа дауыс байламдарының арасынан өтеді.'],['Кеңірдек','Шеміршекті сақиналар түтікті ашық ұстайды.'],['Бронхылар','Кеңірдек екі бронхыға бөлінеді; біз оң жақ өкпеге бұрыламыз.'],['Бронхиолалар','Ең жіңішке тармақтар ауаны альвеолаларға жеткізеді.'],['Альвеолалар','Жұқа қабырғалы көпіршіктер қылтамырлар торымен қоршалған.'],['Қан','Оттек альвеола қабырғасы арқылы қанға өтіп, эритроцитпен бірге мүшелерге тасымалданады.']];
App.reg('sayakhat',{init(sec){this.svg=svgStage(sec,'0 0 600 700');const S=journeyScene();this.svg.innerHTML=S.markup;this.S=S;
  const head=[[790,300],[740,312],[700,316],[660,300],[620,290],[570,286],[528,292],[506,300],[492,350],[492,405],[510,450],[528,474],[536,505],[540,560],[540,720],[540,905]];const tree=S.route.map(p=>[p[0],p[1]]);const a=S.al;const cap=S.capP;
  const pts=[...head,...tree,[a[0],a[1]],[a[0]+1,a[1]+6],cap[2],cap[3],cap[4],cap[5]];this.poly=Poly(pts);const iTree=head.length;
  const idx=[4,7,9,12,14,iTree,iTree+4,iTree+tree.length,iTree+tree.length+2];this.stS=idx.map(i=>this.poly.sOf(i));this.zw=[260,240,280,190,300,560,220,70,46];this.capPoly=Poly(cap);
  $('#jRoute').innerHTML=J_ST.map((s,i)=>`<button data-i="${i}">${s[0]}</button>`).join('<span class="ar">→</span>');$('#jRoute').onclick=e=>{const b=e.target.closest('button');if(b)this.jump(+b.dataset.i)};
  $('#jStart').onclick=()=>{this.s=0;this.play=true;this.wait=false;this.hold=0;this.btns()};$('#jStop').onclick=()=>{this.play=false;this.btns()};$('#jCont').onclick=()=>{this.play=true;this.wait=false;this.btns()};$('#jRe').onclick=()=>{this.s=0;this.last=-1;this.play=true;this.wait=false;this.btns()};
  $('#jNext').onclick=()=>this.jump(Math.min(8,this.stage+1));$('#jPrev').onclick=()=>this.jump(Math.max(0,this.stage-1));$('#jAuto').onclick=()=>this.setManual(false);$('#jManual').onclick=()=>this.setManual(true);group('#jSpd',s=>this.spd=+s);this.spd=1;this.cam=null;this.molRbc=0},
 setManual(m){this.manual=m;$('#jAuto').classList.toggle('on',!m);$('#jManual').classList.toggle('on',m)},teacher(t){this.setManual(t)},
 btns(){$('#jStart').classList.toggle('on',false);$('#jStop').classList.toggle('on',!this.play);$('#jCont').classList.toggle('on',this.play)},
 jump(i){this.stage=i;this.s=this.stS[i];this.last=i;this.wait=this.manual;this.play=!this.manual;this.hold=this.manual?0:1.8;this.btns();this.showStage(i)},
 showStage(i){setInfo('#jInfo',`<span class="num">${i+1}</span>${J_ST[i][0]}`,`<p>${J_ST[i][1]}</p>${this.manual?'<p class="note">«Келесі кезең» батырмасын басыңыз.</p>':''}`);$('#jCap').innerHTML=`<b>${J_ST[i][0]}</b> – ${J_ST[i][1]}`;$$('#jRoute button').forEach((b,k)=>{b.classList.toggle('on',k===i);b.classList.toggle('done',k<i)})},
 enter(){this.setManual(App.teacher);this.s=0;this.last=-1;this.stage=0;this.play=true;this.wait=false;this.hold=0;this.cam=null;this.btns();setInfo('#jInfo','Саяхат басталды','<p>Оттек молекуласы ауамен бірге мұрын тесігіне жақындап келеді.</p>');$('#jCap').innerHTML='';$$('#jRoute button').forEach(b=>b.classList.remove('on','done'))},
 update(dt){const st=this.stS;if(this.hold>0){this.hold-=dt;if(this.hold<=0&&!this.manual)this.play=true}
  if(this.play&&!this.wait&&this.hold<=0){const near=Math.min(...st.map(v=>Math.abs(v-this.s)));const v=.016*this.spd*(.25+.75*smooth(0,.03,near))*(this.s>st[6]?.45:1);const ns=Math.min(1,this.s+v*dt);
   const nx=st.findIndex((v,i)=>i>this.last&&v<=ns&&v>this.s-1e-6);if(nx>=0){this.s=st[nx];this.last=nx;this.stage=nx;this.showStage(nx);if(this.manual){this.play=false;this.wait=true;this.btns()}else this.hold=1.8}else this.s=ns;
   if(this.s>=1){this.play=false;this.btns();$('#jCap').innerHTML='<b>Саяхат аяқталды!</b> Оттек қанмен бірге ағзаның барлық жасушаларына жеткізіледі.'}}
  $('#jProg').style.width=(this.s*100)+'%';
  // camera
  let w=this.zw[0];for(let i=0;i<st.length-1;i++){if(this.s>=st[i]&&this.s<=st[i+1]){w=lerp(this.zw[i],this.zw[i+1],smooth(st[i],st[i+1],this.s));break}}if(this.s>st[8])w=this.zw[8];if(this.s<st[0])w=lerp(340,this.zw[0],this.s/st[0]);
  const[mx,my]=this.poly.at(this.s);const box=this.svg.getBoundingClientRect();const asp=box.height/box.width||.8;const tgt={x:mx,y:my,w};if(!this.cam)this.cam={...tgt};const k=Math.min(1,dt*3);this.cam.x=lerp(this.cam.x,tgt.x,k);this.cam.y=lerp(this.cam.y,tgt.y,k);this.cam.w=Math.exp(lerp(Math.log(this.cam.w),Math.log(tgt.w),k));const h=this.cam.w*asp;this.svg.setAttribute('viewBox',`${this.cam.x-this.cam.w/2} ${this.cam.y-h/2} ${this.cam.w} ${h}`);
  // rbc on capillary
  const t=App.t,rs=[];for(let i=0;i<5;i++){const s=((t*.08+i/5)%1);const[x,y]=this.capPoly.at(s);rs.push(`<ellipse cx="${x}" cy="${y}" rx="1.9" ry="1.2" fill="${mixC('#7a1626','#ef3b4b',s)}"/>`)}$('#jrbc').innerHTML=rs.join('');
  const sc=this.cam.w/300;const comp=[];if(this.s<st[7])for(let i=1;i<6;i++){const q=this.poly.at(clamp(this.s-i*.004*(1+i%2)));comp.push(`<circle cx="${q[0]+Math.sin(t*2+i)*3*sc}" cy="${q[1]+Math.cos(t*2+i)*3*sc}" r="${3.2*sc}" fill="#8fd0ff" opacity=".8"/>`)}
  const R=5.5*sc;$('#jmol').innerHTML=comp.join('')+`<circle cx="${mx}" cy="${my}" r="${R*2.2}" fill="#2f9bff" opacity=".18"/><circle cx="${mx}" cy="${my}" r="${R}" fill="#2f9bff" stroke="#fff" stroke-width="${R*.25}"/><text x="${mx}" y="${my+R*.35}" font-size="${R}" font-weight="800" fill="#fff" text-anchor="middle" font-family="Montserrat,sans-serif">O₂</text>`;App.flow=this.play?.25:0}});

/* ---- 14 regulation ---- */
App.reg('rettelu',{init(sec){this.svg=svgStage(sec,'0 0 600 700');const ribs=[...Array(6)].map((_,i)=>{const y=270+i*34;return`<path d="M300 ${y}C250 ${y-10} 170 ${y+5} 150 ${y+40}" /><path d="M300 ${y}C350 ${y-10} 430 ${y+5} 450 ${y+40}"/>`}).join('');
  this.svg.innerHTML=`<defs><radialGradient id="rgl"><stop offset="0" stop-color="#ffe066"/><stop offset="1" stop-color="#ffe066" stop-opacity="0"/></radialGradient><radialGradient id="rlu" cx=".4" cy=".35"><stop offset="0" stop-color="#fbd3da"/><stop offset="1" stop-color="#eda1af"/></radialGradient></defs>
  <path d="M300 22C352 22 382 60 382 105C382 150 350 175 330 190L330 225C380 232 450 240 470 290L475 520C470 580 420 610 300 615C180 610 130 580 125 520L130 290C150 240 220 232 270 225L270 190C250 175 218 150 218 105C218 60 248 22 300 22Z" fill="#eaf5fe" stroke="#b9d7ee" stroke-width="3"/>
  <ellipse cx="300" cy="92" rx="66" ry="52" fill="#f3d6df" stroke="#d9a7b6" stroke-width="2"/><path d="M285 140L315 140L310 185L290 185Z" fill="#efc9d4" stroke="#d9a7b6"/><circle cx="300" cy="166" r="34" fill="url(#rgl)" id="rmedg"/><circle cx="300" cy="166" r="9" fill="#ffd34d" stroke="#fff" stroke-width="2" id="rmed"/>
  <path d="M300 185L300 560" stroke="#f0d47a" stroke-width="9" stroke-linecap="round"/>
  <g id="rlung"><path d="M285 250C230 250 185 300 180 380C176 440 200 470 250 470C280 470 290 450 290 420Z" fill="url(#rlu)" stroke="#e88a9a" stroke-width="3"/><path d="M315 250C370 250 415 300 420 380C424 440 400 470 350 470C330 470 312 455 312 430L325 400C340 380 330 360 312 350Z" fill="url(#rlu)" stroke="#e88a9a" stroke-width="3"/></g>
  <path d="M300 200L300 250M300 250L262 290M300 250L338 290" stroke="#e58f9e" stroke-width="7" stroke-linecap="round"/>
  <g id="rribs" fill="none" stroke="#d6c7ad" stroke-width="7" stroke-linecap="round" opacity=".8">${ribs}</g>
  <path id="rdia" d="M150 470Q225 400 300 440Q375 400 450 470" fill="none" stroke="#c9555c" stroke-width="10" stroke-linecap="round"/>
  <path d="M330 420C360 380 350 260 345 205" fill="none" stroke="#e2384d" stroke-width="8" stroke-linecap="round" opacity=".75"/><circle cx="345" cy="210" r="7" fill="#9b5cf2" stroke="#fff" stroke-width="2"/><g id="rco2"></g>
  <path id="rn1" d="M300 215C255 260 230 330 225 445" fill="none" stroke="#14ad8d" stroke-width="3" stroke-dasharray="6 5"/><path id="rn2" d="M300 215C345 260 370 330 375 445" fill="none" stroke="#14ad8d" stroke-width="3" stroke-dasharray="6 5"/>
  <path id="rn3" d="M300 300C260 296 210 305 170 330" fill="none" stroke="#14ad8d" stroke-width="3" stroke-dasharray="6 5"/><path id="rn4" d="M300 340C340 336 390 345 430 370" fill="none" stroke="#14ad8d" stroke-width="3" stroke-dasharray="6 5"/>
  <path id="rn0" d="M345 210C335 195 320 178 305 170" fill="none" stroke="#9b5cf2" stroke-width="3" stroke-dasharray="4 4"/><g id="rimp"></g>
  <g font-family="Montserrat,sans-serif" font-weight="700" font-size="15" fill="#11314a"><text x="395" y="60">Ми</text><path d="M366 70L390 62" stroke="#1d8bea"/><text x="360" y="172">Тыныс алу орталығы</text><text x="360" y="190" font-size="12" fill="#3d5a72">(сопақша ми)</text><path d="M310 166L356 168" stroke="#1d8bea"/><text x="455" y="215" font-size="13">Қан тамыры</text><path d="M353 212L452 212" stroke="#1d8bea"/><text x="20" y="335" font-size="13">Қабырғааралық</text><text x="20" y="351" font-size="13">бұлшықеттерге</text><text x="460" y="500" font-size="14">Көкет</text><path d="M430 465L458 494" stroke="#1d8bea"/><text x="20" y="420" font-size="13" fill="#0b7d66">Жүйке жолдары</text></g>`;
  this.n=[1,2,3,4].map(i=>$('#rn'+i)).map(p=>({p,L:p.getTotalLength()}));this.n0=$('#rn0');this.c=.15;this.a=.3;this.tt=-1;this.ph=0;this.imp=[];
  $('#regGo').onclick=()=>{this.tt=0};$('#regReset').onclick=()=>{this.tt=-1;this.c=.15;this.a=.3}},
 enter(){this.tt=-1;this.c=.15;this.a=.3;$('#regCap').innerHTML='«CO₂ мөлшерін арттыру» батырмасын басыңыз.'},
 update(dt){const T=this.tt;let cap=null;if(T>=0){this.tt+=dt;if(T<3){this.c=lerp(.15,1,T/3);cap='1. Қандағы CO₂ мөлшері артты (мысалы, дене жұмысы кезінде).'}else if(T<4.5)cap='2. Қан құрамының өзгерісі сопақша мидағы тыныс алу орталығына әсер етеді.';else if(T<7)cap='3. Тыныс алу орталығы белсенді жұмыс істеп, жүйке импульстерін жиі жібереді.';else if(T<16){this.c=Math.max(.15,this.c-dt*.09);cap=this.c>.4?'4. Көкет пен қабырғааралық бұлшықеттер жиі жиырылады – тыныс жиілейді, артық CO₂ шығарылады.':'5. CO₂ қалыпқа жақындаған сайын тыныс алу жиілігі де қалыпқа келеді.'}else{this.tt=-1;cap='Тыныс алу қалыпты деңгейге оралды.'}}
  if(cap)$('#regCap').innerHTML=cap;const ta=.3+.7*smooth(.15,.9,this.c)*(T>=0&&T<3.5?smooth(1.5,3.5,T):1);this.a+=(ta-this.a)*Math.min(1,dt*1.2);const rate=17+18*smooth(.3,1,this.a);
  $('#regC').textContent=this.c>.5?'жоғары':this.c>.25?'артқан':'қалыпты';$('#regCb').style.width=(15+80*this.c)+'%';$('#regAb').style.width=(this.a*100)+'%';$('#regR').textContent=Math.round(rate);
  const prev=this.ph%1;this.ph+=dt*rate/60;const ph=this.ph%1;if(ph<prev)this.n.forEach(n=>this.imp.push({n,t:0}));const b=breathB(ph)*(.6+.4*this.a);
  $('#rlung').setAttribute('transform',`translate(300 360) scale(${1+.06*b} ${1+.05*b}) translate(-300 -360)`);$('#rdia').setAttribute('d',`M150 ${470+8*b}Q225 ${400+40*b} 300 ${440+25*b}Q375 ${400+40*b} 450 ${470+8*b}`);$('#rribs').setAttribute('transform',`translate(0 ${-6*b})`);
  $('#rmed').setAttribute('r',8+6*this.a);$('#rmedg').setAttribute('r',20+40*this.a);$('#rmedg').setAttribute('opacity',.4+.6*this.a);
  let s='';this.imp=this.imp.filter(i=>{i.t+=dt*1.4;if(i.t>1)return false;const p=i.n.p.getPointAtLength(i.t*i.n.L);s+=`<circle cx="${p.x}" cy="${p.y}" r="6" fill="#14ad8d" stroke="#fff" stroke-width="2"/>`;return true});
  if(T>=1.5&&T<4.5){const k=((T-1.5)/1.2)%1;const p=this.n0.getPointAtLength(k*this.n0.getTotalLength());s+=`<circle cx="${p.x}" cy="${p.y}" r="6" fill="#9b5cf2" stroke="#fff" stroke-width="2"/>`}$('#rimp').innerHTML=s;
  const n=Math.round(this.c*14);let co='';for(let i=0;i<n;i++){const k=((App.t*.25+i/14)%1);const y=lerp(420,215,k),x=lerp(330,345,k)+Math.sin(i*3+App.t*2)*3;co+=`<circle cx="${x}" cy="${y}" r="4.5" fill="#9b5cf2" stroke="#fff"/>`}$('#rco2').innerHTML=co;App.flow=(b-(this.b||0))/dt*.3;this.b=b}});

/* ---- 15 protective reflexes ---- */
const RF={sneeze:{name:'Түшкіру',info:'Түшкіру – мұрын қуысының қорғаныш рефлексі. Шаң, тозаң немесе өткір иіс мұрынның шырышты қабатын тітіркендіргенде пайда болады. Ауа мұрын арқылы жылдам шығып, бөлшектерді сыртқа алып кетеді.',steps:['Шаң бөлшектері мұрын қуысына енеді','Бөлшектер шырышты қабатты тітіркендіреді','Тітіркену туралы сигнал миға жетеді','Терең дем алынады','Ауа мен бөлшектер мұрын арқылы жылдам шығарылады']},
 cough:{name:'Жөтелу',info:'Жөтелу – көмей, кеңірдек және бронхылардың қорғаныш рефлексі. Бөгде бөлшек немесе шырыш тыныс алу жолдарын тітіркендіргенде, ауа ауыз арқылы күшпен шығарылып, жолдарды тазартады.',steps:['Бөгде бөлшек көмей мен кеңірдекке түседі','Тыныс алу жолдарының шырышты қабаты тітіркенеді','Терең дем алынады','Дауыс саңылауы жабылып, өкпеде қысым артады','Саңылау кенет ашылып, ауа ауыздан күшпен шығарылады']}};
App.reg('reflex',{init(sec){this.svg=svgStage(sec,'200 150 420 520');this.svg.innerHTML=headArt('x');this.m='sneeze';this.slow=false;group('#rfModes',m=>{this.m=m;this.restart()});$('#rfRun').onclick=()=>this.restart();$('#rfSlow').onclick=()=>{this.slow=!this.slow;$('#rfSlow').classList.toggle('on',this.slow)};
  $('#rfSteps').onclick=e=>{const li=e.target.closest('li');if(li){this.t=[...li.parentNode.children].indexOf(li)*1.6+.01}};
  this.nose=Poly([[600,300],[515,312],[488,316],[440,292],[380,286],[330,292],[302,305],[290,350],[292,410],[300,445],[326,472],[336,510],[340,560],[340,720]]);this.mouth=Poly([[600,372],[492,362],[440,356],[380,354],[340,370],[312,410],[304,445],[326,472],[336,510],[340,560],[340,720]])},
 restart(){this.t=0;this.P=[];this.burst=[];const R=RF[this.m];$('#rfSteps').innerHTML=R.steps.map(s=>`<li>${s}</li>`).join('');setInfo('#rfInfo',R.name,`<p>${R.info}</p><p class="note">Рефлекс – ағзаның тітіркендіргішке жүйке жүйесі арқылы жауап беруі.</p>`)},
 enter(){setGroup('#rfModes',this.m);this.restart()},
 update(dt){this.t+=dt*(this.slow?.35:1);const t=this.t,sn=this.m==='sneeze',k=Math.min(4,Math.floor(t/1.6)),u=(t%1.6)/1.6;if(t>10){this.restart();return}
  $$('#rfSteps li').forEach((li,i)=>{li.classList.toggle('on',i===k&&t<8);li.classList.toggle('done',i<k||t>=8)});$('#rfCap').innerHTML=t<8?`<b>${k+1}.</b> ${RF[this.m].steps[k]}`:'<b>Тыныс алу жолдары тазартылды.</b>';
  const out=[],fx=[];const spot=sn?[430,300]:[340,580];const dust=sn?.2:.62;const path=sn?this.nose:this.mouth;
  if(k===0){for(let i=0;i<6;i++){const s=Math.min(dust,u*dust*1.1-i*.012);if(s>0){const[x,y]=path.at(s);out.push({x:x+(i%3-1)*4,y:y+(i%2)*4,r:4,c:'#9a6b2f'})}}}
  else if(k<4||(k===4&&u<.05)){for(let i=0;i<6;i++){out.push({x:spot[0]+(i%3-1)*5,y:spot[1]+(i%2)*5,r:4,c:'#9a6b2f'})}}
  if(k>=1&&k<=3)fx.push(`<circle cx="${spot[0]}" cy="${spot[1]}" r="${22+8*Math.sin(t*10)}" fill="url(#xgl)" opacity=".9"/>`);
  if(k===2){const P=Poly([spot,[300,300],[250,340],[232,336]]);const q=P.at(u);out.push({x:q[0],y:q[1],r:6,c:'#ffd23f',st:'#fff',sw:2})}
  $('#xmed').setAttribute('opacity',k===2?1:0);
  if(k===3){for(let i=0;i<14;i++){const s=((u*.9+i/14)%1)*.9;const[x,y]=(sn?this.nose:this.mouth).at(s);out.push({x,y,r:3.5,c:'#3c9cff',o:.85})}}
  const closed=!sn&&k===3&&u>.55||(!sn&&k===4&&u<.15);$('#xfolds').setAttribute('transform',closed?'translate(0 0) scale(1)':'');$('#xfolds path').setAttribute('fill',closed?'#e2384d':'#fbf3f1');
  if(!sn&&k===3&&u>.55){fx.push(`<g transform="translate(470 610)"><rect x="0" y="0" width="90" height="16" rx="8" fill="#fff" stroke="#c9d9e8"/><rect x="2" y="2" width="${86*smooth(.55,1,u)}" height="12" rx="6" fill="#9b5cf2"/><text x="45" y="34" font-size="12" font-weight="700" text-anchor="middle" fill="#11314a" font-family="Montserrat,sans-serif">қысым артады</text></g>`)}
  if(k===4){if(!this.burst.length){for(let i=0;i<40;i++)this.burst.push({s:Math.random()*.3,a:(Math.random()-.5)*.9,v:1.4+Math.random(),d:i<6})}
   this.burst.forEach(b=>{const pp=sn?this.nose:this.mouth;const s=1-Math.min(1,(u*b.v*1.2)+b.s*(1-u));let x,y;if(s>0){[x,y]=pp.at(s*.5)}else{const ex=sn?[515,312]:[495,368];const d=(-s)*600;x=ex[0]+d*Math.cos(b.a);y=ex[1]+d*Math.sin(b.a)}out.push({x,y,r:b.d?4.5:3.2,c:b.d?'#9a6b2f':'#b07cff',o:.9})})}
  $('#xfx').innerHTML=fx.join('');$('#xpt').innerHTML=dots(out);App.flow=k===3?.5:k===4?-1:0}});
