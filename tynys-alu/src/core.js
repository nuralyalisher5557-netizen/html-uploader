/* ===== core: navigation, global controls, sound, helpers ===== */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const SVGNS='http://www.w3.org/2000/svg';
function el(tag,attrs={},parent){const e=document.createElementNS(SVGNS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e}
/* polyline helper: arc-length parametrised path */
function Poly(pts){const L=[0];for(let i=1;i<pts.length;i++){const dx=pts[i][0]-pts[i-1][0],dy=pts[i][1]-pts[i-1][1];L.push(L[i-1]+Math.hypot(dx,dy))}const tot=L[L.length-1];
 return{pts,len:tot,at(s){s=clamp(s)*tot;let i=1;while(i<L.length-1&&L[i]<s)i++;const t=(s-L[i-1])/((L[i]-L[i-1])||1);return[lerp(pts[i-1][0],pts[i][0],t),lerp(pts[i-1][1],pts[i][1],t)]},
 dir(s){const a=this.at(s-.004),b=this.at(s+.004);const l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[(b[0]-a[0])/l,(b[1]-a[1])/l]},
 sOf(i){return L[i]/tot}}}

const SECTIONS=[
 ['basty','Басты бет'],['qurylys','Тыныс алу жүйесінің құрылысы'],['muryn','Мұрын қуысы'],['zhutqynshaq','Мұрын-жұтқыншақ және жұтқыншақ'],['komei','Көмей'],['kenirdek','Кеңірдек'],['bronkh','Бронхылар мен бронхиолалар'],['okpe','Өкпенің құрылысы'],['alveola','Альвеолалар және газ алмасу'],['sayakhat','Оттегінің саяхаты'],['dem-alu','Дем алу механизмі'],['dem-shygaru','Дем шығару механизмі'],['tsikl','Тыныс алудың толық циклі'],['rettelu','Тыныс алудың реттелуі'],['reflex','Қорғаныш рефлекстері'],['zhiilik','Тыныс алу жиілігі'],['qorytyndy','Қорытынды']];

const App={cur:-1,paused:false,teacher:true,sound:false,flow:0,mods:{},t:0,
 reg(id,mod){this.mods[id]=mod},
 go(i,opts={}){i=clamp(i,0,SECTIONS.length-1);if(i===this.cur)return;const prev=this.cur;const old=prev>=0?$('#s-'+SECTIONS[prev][0]):null;
  if(old){old.classList.remove('on');old.classList.toggle('back',i>prev);const m=this.mods[SECTIONS[prev][0]];m&&m.leave&&m.leave()}
  this.cur=i;const id=SECTIONS[i][0],sec=$('#s-'+id);sec.classList.remove('back');sec.classList.add('on');
  $$('#navlist button').forEach((b,k)=>b.classList.toggle('on',k===i));
  $('#navlist button.on')?.scrollIntoView({block:'nearest'});
  $('#secNo').textContent=String(i+1).padStart(2,'0')+' / '+SECTIONS.length;$('#secName').textContent=SECTIONS[i][1];
  document.title=SECTIONS[i][1]+' · Тыныс алу мүшелері';
  if(location.hash!=='#'+id){try{history.replaceState(null,'','#'+id)}catch(e){location.hash=id}}
  const m=this.mods[id];if(m){if(!m._init&&m.init){m.init(sec);m._init=true}m.enter&&m.enter(sec,opts)}
  document.body.classList.remove('navopen');this.flow=0;
 }};

/* nav list */
$('#navlist').innerHTML=SECTIONS.map((s,i)=>`<li><button data-i="${i}" title="${s[1]}"><i>${String(i+1).padStart(2,'0')}</i><span>${s[1]}</span></button></li>`).join('');
$('#navlist').addEventListener('click',e=>{const b=e.target.closest('button');if(b)App.go(+b.dataset.i)});
$('#navToggle').onclick=()=>{document.body.classList.toggle('navmin');$('#navToggle').textContent=document.body.classList.contains('navmin')?'⟩':'⟨ Мәзірді жию';setTimeout(()=>window.dispatchEvent(new Event('resize')),380)};
$('#menuBtn').onclick=()=>document.body.classList.toggle('navopen');
$('#bHome').onclick=()=>App.go(0);
$('#bPrev').onclick=()=>App.go(App.cur-1);
$('#bNext').onclick=()=>App.go(App.cur+1);
function setPaused(p){App.paused=p;const b=$('#bPause');b.classList.toggle('on',p);b.querySelector('.t').textContent=p?'Жалғастыру':'Тоқтату';b.querySelector('svg').innerHTML=p?'<path d="M7 5l12 7-12 7z"/>':'<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>'}
$('#bPause').onclick=()=>setPaused(!App.paused);
$('#bTeacher').onclick=()=>{App.teacher=!App.teacher;$('#bTeacher').classList.toggle('on',App.teacher);const m=App.mods[SECTIONS[App.cur][0]];m&&m.teacher&&m.teacher(App.teacher)};
$('#bPanels').onclick=()=>{document.body.classList.toggle('pres');$('#bPanels').classList.toggle('on');setTimeout(()=>window.dispatchEvent(new Event('resize')),60)};
$('#bFull').onclick=async()=>{try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen()}catch(e){document.body.classList.toggle('pres');$('#bPanels').classList.toggle('on')}};
document.addEventListener('fullscreenchange',()=>{$('#bFull').classList.toggle('on',!!document.fullscreenElement);setTimeout(()=>window.dispatchEvent(new Event('resize')),100)});
document.addEventListener('keydown',e=>{if(e.target.closest('input'))return;if(e.key==='ArrowRight'||e.key==='PageDown')App.go(App.cur+1);else if(e.key==='ArrowLeft'||e.key==='PageUp')App.go(App.cur-1);else if(e.key===' '){e.preventDefault();setPaused(!App.paused)}else if(e.key==='f'||e.key==='F')$('#bFull').click();else if(e.key==='Escape')document.body.classList.remove('navopen')});
addEventListener('hashchange',()=>{const i=SECTIONS.findIndex(s=>'#'+s[0]===location.hash);if(i>=0)App.go(i)});

/* ===== sound: synthesised breathing + soft clicks (Web Audio) ===== */
const Snd={ctx:null,g:null,f:null,
 start(){try{const C=window.AudioContext||window.webkitAudioContext;this.ctx=new C();const ctx=this.ctx,n=ctx.sampleRate*2,buf=ctx.createBuffer(1,n,ctx.sampleRate),d=buf.getChannelData(0);let p=0;for(let i=0;i<n;i++){p=p*.97+(Math.random()*2-1)*.03;d[i]=p*6}
  const src=ctx.createBufferSource();src.buffer=buf;src.loop=true;this.f=ctx.createBiquadFilter();this.f.type='bandpass';this.f.frequency.value=700;this.f.Q.value=.6;this.g=ctx.createGain();this.g.gain.value=0;src.connect(this.f).connect(this.g).connect(ctx.destination);src.start();return true}catch(e){return false}},
 tick(){if(!this.ctx||!App.sound)return;const v=App.paused?0:Math.min(.5,Math.abs(App.flow)*.9);this.g.gain.setTargetAtTime(v,this.ctx.currentTime,.08);this.f.frequency.setTargetAtTime(App.flow>0?650:950,this.ctx.currentTime,.1)},
 click(){if(!this.ctx||!App.sound)return;const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.frequency.value=880;g.gain.value=.05;g.gain.exponentialRampToValueAtTime(.0001,this.ctx.currentTime+.12);o.connect(g).connect(this.ctx.destination);o.start();o.stop(this.ctx.currentTime+.13)}};
$('#bSound').onclick=()=>{if(!Snd.ctx&&!Snd.start()){$('#bSound').title='Бұл браузерде дыбыс қолжетімсіз';return}App.sound=!App.sound;if(Snd.ctx.state==='suspended')Snd.ctx.resume();$('#bSound').classList.toggle('on',App.sound);$('#sndWave').setAttribute('opacity',App.sound?1:.25);if(!App.sound)Snd.g.gain.value=0};
document.addEventListener('click',e=>{if(e.target.closest('.btn,.tb,#navlist button'))Snd.click()});

/* button-group helper: one active in a group */
function group(sel,fn){const box=$(sel);if(!box)return;box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!box.contains(b))return;$$('button',box).forEach(x=>x.classList.toggle('on',x===b));fn(b.dataset.m??b.dataset.s,b)})}
function setGroup(sel,val,key='m'){$$(sel+' button').forEach(b=>b.classList.toggle('on',b.dataset[key]==val))}

/* canvas helper sized to CSS box at DPR */
function fitCanvas(c){const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);const w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));if(c.width!==w||c.height!==h){c.width=w;c.height=h}const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);return{x,w:r.width,h:r.height}}

/* rolling chart of a 0..1 signal */
function Chart(canvas,opts={}){const hist=[];return{push(v,t){hist.push([t,v]);while(hist.length&&t-hist[0][0]>(opts.span||12))hist.shift()},
 draw(){if(!canvas.offsetParent)return;const{x,w,h}=fitCanvas(canvas);x.clearRect(0,0,w,h);const span=opts.span||12,pad=6;
  x.strokeStyle='rgba(17,49,74,.1)';x.lineWidth=1;for(let i=0;i<=4;i++){const y=pad+(h-2*pad)*i/4;x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke()}
  if(hist.length<2)return;const t1=hist[hist.length-1][0];const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(29,139,234,.35)');g.addColorStop(1,'rgba(29,139,234,0)');
  x.beginPath();hist.forEach(([t,v],i)=>{const px=w-(t1-t)/span*w,py=h-pad-v*(h-2*pad);i?x.lineTo(px,py):x.moveTo(px,py)});const lastX=w;x.lineTo(lastX,h);x.lineTo(w-(t1-hist[0][0])/span*w,h);x.closePath();x.fillStyle=g;x.fill();
  x.beginPath();hist.forEach(([t,v],i)=>{const px=w-(t1-t)/span*w,py=h-pad-v*(h-2*pad);i?x.lineTo(px,py):x.moveTo(px,py)});x.strokeStyle='#1d8bea';x.lineWidth=2.5;x.stroke();
  const v=hist[hist.length-1][1];x.fillStyle='#fff';x.strokeStyle='#1d8bea';x.lineWidth=3;x.beginPath();x.arc(w-4,h-pad-v*(h-2*pad),5,0,7);x.fill();x.stroke();
  x.fillStyle='#6b8399';x.font='600 11px Nunito,sans-serif';x.fillText(opts.top||'көлем ↑',6,14)}}}

/* main loop */
let _last=performance.now();
function loop(now){const dt=Math.min(.05,(now-_last)/1000);_last=now;
 const id=App.cur>=0?SECTIONS[App.cur][0]:null,m=id&&App.mods[id];
 if(!App.paused){App.t+=dt;m&&m.update&&m.update(dt)}
 m&&m.frame&&m.frame(dt);
 if(typeof W3!=='undefined'&&W3.active)W3.render(dt);
 Snd.tick();requestAnimationFrame(loop)}
