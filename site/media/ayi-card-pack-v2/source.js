/* ayi studio • Winter study | Cards for the existing .hb AI widget. */
(() => {
'use strict';
const source = document.currentScript;
const cfg = /*__CONFIG__*/null;
const styles = /*__CSS__*/'';
const embeddedFiles = /*__FILES__*/null;
const demo = source.hasAttribute('data-demo');
const base = embeddedFiles ? null : new URL('assets/',source.src || location.href);
const file = key => embeddedFiles ? embeddedFiles[key] : new URL(key,base).href;
const cards = cfg.cards;
const STORE = demo ? 'ayi.card.demo.2' : 'ayi.card.collection.2';
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const RUN=STORE+'.packs.v2';
const pick = a => a[Math.floor(Math.random()*a.length)];
const clamp = (n,l=0,h=1) => Math.min(h,Math.max(l,n));
const svg = s => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+s+'</svg>';
const magic = svg('<path d="M15 4V2m0 8V8m-4-2H9m12 0h-2m-1.5-3.5L16 4m-1.5 4.5L16 10M3 21l12-12"/>');
const spark = svg('<path stroke="none" fill="currentColor" d="M15 0Q16 8 24 9Q16 10 15 18Q14 10 6 9Q14 8 15 0ZM5 11Q6 16.5 11 17Q6 18 5 23Q4 18 0 17Q4 16.5 5 11Z"/>');
const book = svg('<path d="M12 5Q7 2 2 4v15q5-2 10 1 5-3 10-1V4Q17 2 12 5v15"/>');
const closeIcon=svg('<path d="M5 5l14 14M19 5 5 19"/>');
const soundIcon=on=>svg('<path d="M11 4L5 9H2v6h3l6 5z"/>'+(on?'<path d="M15 8q4 4 0 8M18 4q8 8 0 16"/>':'<path d="M16 9l6 6m0-6-6 6"/>'));
const stars=arr=>arr.map(([x,y,w],i)=>'<span class="glimmer" style="--x:'+x+'%;--y:'+y+'%;--w:'+w+'%;--delay:-'+(i*.83)+'s"><svg viewBox="0 0 48 48"><path d="M24 0Q26 22 48 24Q26 26 24 48Q22 26 0 24Q22 22 24 0" fill="#e8ab34"/><path d="M24 6Q24 24 42 24Q24 24 24 42Q24 24 6 24Q24 24 24 6" fill="#fffce5"/></svg></span>').join('');
const saved=()=>{try{return new Set(JSON.parse(localStorage.getItem(STORE)||'[]').filter(id=>cards.some(c=>c.id===id)))}catch{return new Set()}};
const seen=saved();
function collect(c){
 for(const id of saved())seen.add(id);
 seen.add(c.id);
 try{localStorage.setItem(STORE,JSON.stringify([...seen]))}catch{}
}
const catalog=new Map(cards.map(c=>[c.id,c]));
const secrets=cards.filter(c=>c.rank==='UR');
function newRun(){
 const order=secrets.map(c=>c.id);
 for(let i=order.length-1;i>0;--i){
  const j=Math.floor(Math.random()*(i+1));
  [order[i],order[j]]=[order[j],order[i]];
 }
 return {order,completed:0,pending:null};
}
function loadRun(fallback){
 try{
  const r=JSON.parse(localStorage.getItem(RUN));
  if(!Number.isSafeInteger(r?.completed)||r.completed<0||r.order.length!==secrets.length||
     !secrets.every(c=>r.order.includes(c.id)))return fallback;
  const p=r.pending;
  if(p&&(!Array.isArray(p.ids)||p.ids.length!==3||new Set(p.ids).size!==3||
    !p.ids.every(id=>catalog.has(id))||!Array.isArray(p.up)||p.up.length>2||!p.up.every(id=>p.ids.includes(id))))return fallback;
  return r;
 }catch{return fallback}
}
let run=loadRun(newRun());
let memoryOnly=false;
function remember(){
 if(memoryOnly)return;
 try{localStorage.setItem(RUN,JSON.stringify(run))}catch{memoryOnly=true}
}
function deal(){
 if(!memoryOnly)run=loadRun(run);
 if(run.pending)return run.pending.ids.map(id=>catalog.get(id));
 // The first four packs use one shuffled, non-repeating set of photo cards.
 const i=run.completed, schedule=cfg.firstPacks;
 let secret=null;
 if(i<schedule.length){
   if(schedule[i]==='UR'){
     const index=schedule.slice(0,i).filter(x=>x==='UR').length;
     secret=catalog.get(run.order[index]);
   }
 }else if(Math.random()<cfg.secretChance)secret=pick(secrets);
 const pool=cards.filter(c=>c.rarity!=='secret'), out=[];
 const weights={rare:5,holo:3,ultra:1};
 while(out.length<(secret?2:3)){
   let ticket=Math.random()*pool.reduce((n,c)=>n+weights[c.rarity],0);
   let i=pool.findIndex(c=>(ticket-=weights[c.rarity])<0);
   out.push(...pool.splice(i,1));
 }
 if(secret)out.splice(1,0,secret);
 run.pending={ids:out.map(c=>c.id),up:[]};
 remember();
 return out;
}
function reveal(c){
 collect(c);
 if(!run.pending||run.pending.up.includes(c.id))return;
 run.pending.up.push(c.id);
 if(run.pending.up.length===run.pending.ids.length){
  run.completed++;run.pending=null;
 }
 remember();
}
let ctx=null, audible=false;
function sound(notes){
 if(!audible)return;
 try{
  const AC=window.AudioContext||window.webkitAudioContext;
  if(!ctx||ctx.state==='closed')ctx=new AC();
  if(ctx.state==='suspended')ctx.resume().catch(()=>{});
  notes.forEach((freq,i)=>{
   const v=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*.065;
   v.frequency.value=freq;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.044,t+.012);
   g.gain.exponentialRampToValueAtTime(.0001,t+.29);
   v.connect(g).connect(ctx.destination);v.start(t);v.stop(t+.3);
  });
 }catch{audible=false}
}
// Independent, card-sized interpretation of PRISM's opening and reveal events.
// https://github.com/Lone3m-tech/prism-holo-pack  src/main.js
// Units relative to the pack keep the motion inside the AI tile.
function createBursts(stage,canvas){
 const g=canvas.getContext('2d'),coarse=matchMedia('(pointer:coarse)');
 const palette=['#ff737f','#ffb248','#ffdf54','#55cda4','#56cfff','#947bf2','#ff7cc1','#ffffff'];
 const profiles={
   pack:{rings:['#56ddff','#ff77cb'],sparks:[42,24],time:.5,reach:1.48},
   UR:{rings:['#ff58c9','#ffc52a','#55deff'],sparks:[58,34],time:.58,reach:1.27},
   SSR:{rings:['#ffbe39','#fffffd'],sparks:[40,24],time:.5,reach:1.08},
   SR:{rings:['#75c7ff'],sparks:[24,15],time:.42,reach:.85},
   R:{rings:['#ffd68a'],sparks:[15,10],time:.4,reach:.72}
 };
 const rand=(a,b)=>a+(b-a)*Math.random(),tau=Math.PI*2;
 let frame=0,groups=[],impact=null,w=0,h=0;
 function stop(){
   if(frame)cancelAnimationFrame(frame);
   frame=0;groups=[];impact?.cancel();impact=null;
   if(g)g.clearRect(0,0,w,h);
 }
 function size(){
   const scale=Math.min(2,devicePixelRatio||1);
   w=canvas.clientWidth;h=canvas.clientHeight;
   if(canvas.width!==Math.round(w*scale)||canvas.height!==Math.round(h*scale)){
     canvas.width=Math.round(w*scale);canvas.height=Math.round(h*scale);
   }
   g.setTransform(scale,0,0,scale,0,0);
 }
 function play(target,rank){
   if(!g||motion.matches||!target.isConnected||!target.offsetWidth)return;
   size();
   const view=canvas.getBoundingClientRect(),rect=target.getBoundingClientRect();
   if(!view.width||!view.height)return;
   const opening=rank==='pack', profile=profiles[rank];
   const unit=(rect.width/view.width)*w, m=coarse.matches?1:0;
   const x=w*(rect.left+rect.width*.5-view.left)/view.width;
   const y=h*(rect.top+rect.height*(opening ? .135 : .48)-view.top)/view.height;
   const parts=[],jets=[];
   const colors=opening?palette:profile.rings.concat('#fff','#fff3bd');
   for(let i=0;i<profile.sparks[m];i++){
     const theta=rand(0,tau),speed=unit*rand(1.1,4.5);
     parts.push({x,y,dx:speed*Math.cos(theta),dy:speed*Math.sin(theta)-.24*unit,
       life:rand(.34,rank==='UR' ? .88 : .7),delay:rand(0,.045),radius:unit*rand(.012,.038),
       start:theta,spin:rand(-7,7),color:pick(colors),shape:i%3});
   }
   if(opening){
     // Immediate foil splash followed by a lighter delayed spray.
     const count=m?120:210;
     for(let i=0;i<count;i++){
       const side=rand(-1,1);
       parts.push({x:x+side*unit*.37,y:y+rand(0,.1)*unit,
         dx:unit*(side*rand(1.1,4.1)+rand(-.65,.65)),dy:unit*rand(-2.6,.45),
         radius:unit*rand(.012,.033),start:rand(0,tau),spin:rand(-10,10),
         delay:i<48?0:rand(.01,.22),life:rand(.85,1.46),shape:3+i%3,color:palette[i%palette.length]});
     }
     for(let i=0;i<32;i++){
       jets.push({angle:(i+rand(.1,.9))*tau/32,len:rand(.76,1.93),width:rand(.008,.047),color:palette[i%palette.length]});
     }
   }
   groups.push({time:performance.now(),unit,x,y,profile,parts,jets,end:opening?1.72:.96});
   if(opening||rank==='UR'||rank==='SSR'){
     impact?.cancel();
     const force=rank==='UR'?1:.58;
     impact=stage.animate([[0,0],[-2,1],[2.5,-2],[-1.6,1],[.8,.5],[-.3,-.2],[0,0]].map(([a,b])=>({
        transform:'translate3d('+a*force+'px,'+b*force+'px,0)'
     })),{duration:245,easing:'ease-out'});
   }
   if(!frame)frame=requestAnimationFrame(tick);
 }
 function tick(now){
   frame=0;
   if(motion.matches||!stage.isConnected||stage.getRootNode().host?.hasAttribute('data-paused')){stop();return}
   g.clearRect(0,0,w,h);
   groups=groups.filter(effect=>{
     const age=Math.max(0,(now-effect.time)/1000);
     if(age>effect.end)return false;
     draw(effect,age);return true;
   });
   if(groups.length)frame=requestAnimationFrame(tick);
 }
 function draw({unit,x,y,parts,jets,profile},age){
   g.save();g.translate(x,y);
   if(jets.length&&age<.43){
     const p=age/.43, outer=1-Math.pow(1-p,4);
     g.globalAlpha=.83*(1-p);
     for(const j of jets){
       g.save();g.rotate(j.angle);
       const far=unit*j.len*outer,near=unit*j.len*p*p;
       const beam=g.createLinearGradient(near,0,far+.1,0);
       beam.addColorStop(0,'#fffff3');beam.addColorStop(.52,j.color);beam.addColorStop(1,j.color+'00');
       g.fillStyle=beam;g.beginPath();g.moveTo(near,0);g.lineTo(far,-far*j.width);g.lineTo(far,far*j.width);g.fill();g.restore();
     }
   }
   if(age<.27){
     const p=age/.27,r=unit*(.21+.76*p);
     const flash=g.createRadialGradient(0,0,0,0,0,r);
     flash.addColorStop(0,'#fff');flash.addColorStop(.48,'#fff1accc');flash.addColorStop(1,'#fffbc000');
     g.fillStyle=flash;g.globalAlpha=.88*(1-p);g.fillRect(-r,-r,r*2,r*2);
   }
   profile.rings.forEach((color,i)=>{
     const p=(age-.055*i)/profile.time;
     if(p<0||p>=1)return;
     const r=unit*(.13+(profile.reach+.18*i-.13)*(1-(1-p)**3));
     g.globalAlpha=.97*(1-p)**1.3;g.strokeStyle=color;g.shadowColor=color;g.shadowBlur=5;
     g.lineWidth=Math.max(.65,unit*(.029-i*.005)*(1-p));
     g.beginPath();g.arc(0,0,r,0,tau);g.stroke();
   });
   g.restore();
   for(const part of parts){
     const t=age-part.delay,p=t/part.life;
     if(p<0||p>=1)continue;
     const foil=part.shape>=3,sp=part.start;
     // Closed-form drag plus drift. No simulation or rendering between bursts.
     const travel=foil?(1-Math.exp(-2.25*t))/2.25:t*(1-.29*p);
     const u=part.x+part.dx*travel+(foil?unit*.083*Math.sin(t*12+sp)*p:0);
     const v=part.y+part.dy*travel+unit*t*t*(foil?2.22:1.58);
     if(u<-16||u>w+16||v<-16||v>h+16)continue;
     const r=part.radius*(foil?1:1-p*.72);
     g.save();g.translate(u,v);g.rotate(sp+t*part.spin);
     g.globalAlpha=(foil ? .92 : 1)*clamp((1-p)*2.5);g.fillStyle=part.color;
     if(foil){
       g.scale(1,.12+.88*Math.abs(Math.cos(15*t+sp)));
       if(part.shape===3){g.beginPath();g.arc(0,0,r,0,tau);g.fill()}
       else g.fillRect(-r,-r*.65,r*(part.shape===4?2:3.2),r*1.3);
     }else if(part.shape===0){
       g.beginPath();g.moveTo(-r*2.7,0);g.lineTo(0,-r*.55);g.lineTo(r*1.7,0);g.lineTo(0,r*.55);g.fill();
     }else{
       g.beginPath();g.moveTo(0,-r*1.9);
       for(let k=0;k<4;k++){g.quadraticCurveTo(r*.18,-r*.18,r*1.9,0);g.rotate(Math.PI*.5)}
       g.fill();
     }
     g.restore();
   }
 }
 return {play,stop};
}

function tilt(ev,element,limit=12){
 if(ev.pointerType==='touch')return;
 const b=element.getBoundingClientRect(),x=clamp((ev.clientX-b.left)/b.width),y=clamp((ev.clientY-b.top)/b.height);
 const style=element.style;
 if(!motion.matches){
  style.setProperty('--rx',((.5-y)*limit)+'deg');
  style.setProperty('--ry',((x-.5)*limit*1.4)+'deg');
 }
 style.setProperty('--mx',(x*100)+'%');
 style.setProperty('--my',(y*100)+'%');
 style.setProperty('--band',(50-(x-.5)*61-(y-.5)*32)+'%');
 style.setProperty('--px',((1-x)*100)+'%');
 style.setProperty('--py',((1-y)*100)+'%');
 style.setProperty('--glare','.53');
}
function untilt(node){
 node.style.removeProperty('--rx');node.style.removeProperty('--ry');
 node.style.removeProperty('--glare');
}
if(demo&&window.FontFace){
 const font=new FontFace('Ayi Hand','url("'+file('ink.ttf')+'")',{weight:'700'});
 font.load().then(f=>document.fonts.add(f)).catch(()=>{});
}
const tag='ayi-card-pack';
if(customElements.get(tag))return;
class Pack extends HTMLElement{
 connectedCallback(){
   if(this.stop)return;
   this.stop=new AbortController();
   const signal=this.stop.signal;
   const shadow=this.shadowRoot||this.attachShadow({mode:'open'});
   const $=s=>shadow.querySelector(s),self=this;
   const events=(target,event,fn,opts={})=>target.addEventListener(event,fn,{signal,...opts});
   const delays=new Set();
   function later(fn,ms){
    const t=setTimeout(()=>{delays.delete(t);if(self.isConnected&&!signal.aborted)fn()},motion.matches?0:ms);
    delays.add(t);
   }
   shadow.innerHTML=`<style>${styles}</style>
    <main>
     <header><span class="label">${magic}</span><h2>AI 创作</h2><em>make with AI</em><button class="sound" type="button"></button></header>
     <p class="sub" aria-live="polite"></p>
     <div class="stage">
      <div class="packstage">
       <div class="shadow"></div>
       <button class="pack" type="button" aria-label="撕开卡包，抽三张卡">
        <span class="tilt"><img class="pouch" alt=""><img class="seal" alt=""><span class="shine"></span><span class="grip"></span></span>
       </button>
       <div class="hint">撕这里<svg viewBox="0 0 70 41" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"><path d="M5 4Q11 33 61 30M51 20L63 30L52 38"/></svg></div>
       ${stars([[79,22,9],[76,34,4.8],[16,48,6],[10,67,8.4],[81,68,3.3]])}
      </div>
      <div class="fan" hidden></div>
      <canvas class="burst-layer" aria-hidden="true"></canvas>
     </div>
     <footer><button type="button" class="primary"></button><button type="button" class="sound-small"></button><button type="button" class="book">${book}图鉴 <span></span></button></footer>
    </main>
    <dialog aria-label="卡片图鉴"></dialog>`;
   const main=$('main'),pack=$('.pack'),seal=$('.seal'),grip=$('.grip'),stage=$('.stage'),fan=$('.fan'),wrap=$('.packstage'),btn=$('.primary'),modal=$('dialog');
   const intro=this.closest('section')?.querySelector(':scope > p')||$('.sub');
   const previous=intro.textContent;
   const previousAria=intro.getAttribute('aria-live');
   intro.setAttribute('aria-live','polite');
   if(intro!==$('.sub'))$('.sub').hidden=true;
   $('.pouch').src=file(cfg.pack.body);seal.src=file(cfg.pack.top);
   pack.style.setProperty('--pack','url("'+file(cfg.pack.sealed)+'")');
   let phase='sealed',drag=null,hand=[],uncovered=new Set(),blockClick=false,batch=false;
   const say=s=>intro.textContent=s;
   const count=()=>$('.book span').textContent=seen.size+'/'+cards.length;
   const action=text=>btn.innerHTML=spark+'<span>'+text+'</span>';
   const showSound=()=>shadow.querySelectorAll('.sound,.sound-small').forEach(b=>{
     b.innerHTML=soundIcon(audible);b.setAttribute('aria-label',audible?'关闭音效':'开启音效');b.setAttribute('aria-pressed',String(audible));
   });
   showSound();count();say('拆一包，看看我的 AI 作品。');action('拆一包');
   shadow.querySelectorAll('.sound,.sound-small').forEach(b=>events(b,'click',()=>{audible=!audible;sound([622,932]);showSound()}));
   const fx=createBursts(stage,$('.burst-layer'));
   function photoGlare(node,c,isPhoto){
    node.classList.toggle('photo',isPhoto);
    if(isPhoto)node.style.setProperty('--window','url("'+file(c.backFoilMask)+'")');
    else node.style.removeProperty('--window');
   }
   function highlight(node,limit){
    node.onpointerenter=node.onpointermove=e=>tilt(e,node,limit);
    node.onpointercancel=node.onpointerleave=()=>untilt(node);
   }
   function makeStarFoil(node,key){
    if(key)node.style.setProperty('--mask','url("'+file(key)+'")');
   }
   function flip(el,c){
    if(phase!=='spread'||modal.open)return;
    if(uncovered.has(c.id)){if(!el.classList.contains('turning'))zoom(c,false);return}
    uncovered.add(c.id);el.classList.add('up','turning');reveal(c);count();
    el.setAttribute('aria-label',c.en+'，查看大图');
    sound(c.rank==='UR'?[587,740,880,1175]:[523,784]);
    if(c.rank==='UR')say('隐藏款 · '+c.en);
    later(()=>{
      if(!el.isConnected||modal.open)return;
      fx.play(el,c.rank);
    },145);
    if(uncovered.size===3){
      batch=false;btn.disabled=true;
      action('再拆一包');$('.note').textContent='点击卡片放大查看';
      if(!hand.some(d=>d.rank==='UR'))say('三张都翻开了，喜欢哪一张？');
      later(()=>{btn.disabled=false},655);
    }else{action('全部翻开');$('.note').textContent='已翻开 '+uncovered.size+' / 3'}
    later(()=>el.classList.remove('turning'),640);
   }
   function place(c,i){
    const slot=document.createElement('div');slot.className='cardslot';
    const el=document.createElement('button');el.type='button';el.className='card';el.setAttribute('aria-label',c.rank==='UR'?'翻开西高地隐藏卡':'翻开第 '+(i+1)+' 张卡');
    const aura={R:'#edae5020',SR:'#7eaffb6e',SSR:'#ffc731a8',UR:'#ffbd3fdf'};
    el.style.setProperty('--aura',aura[c.rank]);el.dataset.rank=c.rank;
    el.innerHTML='<span class="spin"><span class="rotor"><span class="side back"><img alt=""></span><span class="side front"><img alt=""></span></span></span>';
    for(const [cls,path,mask] of [['back',c.backImage,c.backFoilMask],['front',c.fullArtImage,c.foilMask]]){
      const side=el.querySelector('.'+cls);side.querySelector('img').src=file(path);makeStarFoil(side,mask);
    }
    if(c.rank==='UR')photoGlare(el.querySelector('.front'),c,true);
    if(uncovered.has(c.id)){
      el.classList.add('up');
      el.setAttribute('aria-label',c.en+'，查看大图');
    }
    el.onclick=()=>{if(!batch)flip(el,c)};
    highlight(el,17);
    slot.append(el);fan.append(slot);
   }
   function tear(){
    if(phase!=='sealed'||modal.open)return;
    const viaKeyboard=!!shadow.activeElement?.matches(':focus-visible');
    phase='opening';hand=deal();uncovered=new Set(run.pending.up);main.classList.add('opening');btn.disabled=true;pack.disabled=true;$('.book').disabled=true;
    sound([330,440,659]);say(uncovered.size?'接着翻完上一包吧。':'拆开啦，选一张翻翻看。');
    const left=pack.style.getPropertyValue('--edge')==='5%';
    if(!motion.matches)seal.animate([{transform:getComputedStyle(seal).transform,opacity:1},{transform:'translate('+ (left?-80:80)+'%,-17%) rotate('+(left?-32:32)+'deg)',opacity:0}],{duration:440,easing:'ease-out',fill:'forwards'});
    fx.play(pack,'pack');fan.replaceChildren();hand.forEach(place);
    fan.insertAdjacentHTML('beforeend',stars([[12,15,4],[84,14,4.5],[47,2,6],[20,81,3],[80,80,3]])+'<p class="note" aria-live="polite">点击卡背，翻开看看</p>');
    if(uncovered.size)$('.note').textContent='已翻开 '+uncovered.size+' / 3';
    later(()=>{fan.hidden=false},170);
    later(()=>{
      wrap.hidden=true;main.classList.remove('opening');phase='spread';btn.disabled=false;$('.book').disabled=false;action('全部翻开');
      if(viaKeyboard&&!modal.open&&document.activeElement===document.body)fan.querySelector('.card')?.focus({preventScroll:true});
    },930);
   }
   function reset(){
    fx.stop();phase='sealed';wrap.hidden=false;fan.hidden=true;fan.replaceChildren();hand=[];uncovered.clear();
    seal.getAnimations().forEach(a=>a.cancel());pack.style.removeProperty('--edge');
    pack.disabled=false;release();untilt(pack);action('拆一包');say('拆一包，看看我的 AI 作品。');
   }
   function release(){
    drag=null;main.classList.remove('drag');pack.style.removeProperty('--dragY');pack.style.removeProperty('--curl');
   }
   events(grip,'pointerdown',e=>{
    if(!e.isPrimary||e.button!==0||phase!=='sealed')return;
    drag={x:e.clientX,w:pack.getBoundingClientRect().width,p:0,id:e.pointerId};grip.setPointerCapture(e.pointerId);main.classList.add('drag');
   });
   events(grip,'pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const delta=e.clientX-drag.x;drag.p=clamp(Math.abs(delta)/(drag.w*.68));
    pack.style.setProperty('--edge',delta<0?'5%':'95%');
    pack.style.setProperty('--curl',(delta<0?-1:1)*drag.p*19+'deg');
    pack.style.setProperty('--dragY',-drag.p*2+'%');
   });
   events(grip,'pointerup',e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const p=drag.p;
    if(p>.055){blockClick=true;later(()=>blockClick=false,280)}
    if(p>=.83){tear();drag=null;main.classList.remove('drag')}else release();
   });
   events(grip,'pointercancel',release);
   events(grip,'lostpointercapture',()=>{if(drag)release()});
   events(pack,'pointermove',e=>{if(!drag)tilt(e,pack,13)});
   events(pack,'pointerleave',()=>untilt(pack));
   events(pack,'click',e=>{if(!blockClick||e.detail===0)tear()});
   events(btn,'click',()=>{
     if(phase==='sealed'){tear();return}
     if(phase!=='spread')return;
     if(uncovered.size===3){reset();return}
     if(batch)return;
     const buttons=fan.querySelectorAll('.card'),order=['R','SR','SSR','UR'];
     const rest=hand.map((c,i)=>({c,button:buttons[i]})).filter(({c})=>!uncovered.has(c.id));
     rest.sort((a,b)=>order.indexOf(a.c.rank)-order.indexOf(b.c.rank));
     batch=true;btn.disabled=true;$('.book').disabled=true;
     rest.forEach(({c,button},i)=>later(()=>{
       flip(button,c);
       if(i===rest.length-1)$('.book').disabled=false;
     },i*155));
   });
   function openModal(title,caption){
     modal.innerHTML='<div class="bar"><h2>'+title+'</h2><span class="badge">'+caption+'</span><button type="button" class="icon" aria-label="关闭">'+closeIcon+'</button></div>';
     modal.setAttribute('aria-label',title);
     $('.icon').onclick=()=>modal.close();
     if(!modal.open)modal.showModal();
     $('.icon').focus({preventScroll:true});
   }
   function album(){
    openModal('灵感图鉴',seen.size+' / '+cards.length);
    const grid=document.createElement('div');grid.className='albums';
    for(let c of cards){
      const own=seen.has(c.id),b=document.createElement('button');b.type='button';b.disabled=!own;b.className='mini';
      b.setAttribute('aria-label',own?c.en:'尚未收集 '+c.no);b.innerHTML='<img alt="">'+(own?'':'<span>'+c.no+'</span>');
      b.querySelector('img').src=file(own?c.fullArtImage:cfg.cardBack);
      if(own){
        b.onclick=()=>zoom(c,true);
        if(c.rank==='UR'){photoGlare(b,c,true);highlight(b,0)}
      }
      grid.append(b);
    }
    modal.append(grid);
   }
   function zoom(c,fromAlbum){
     openModal(c.en,c.rank+' · '+c.no);
     modal.insertAdjacentHTML('beforeend','<div class="zoom"><div class="zoomFace"><img alt=""></div></div><div class="zoombar"></div>');
     const z=$('.zoom'),face=$('.zoomFace'),pic=face.firstChild,tools=$('.zoombar');
     function display(showPhoto){
      pic.src=file(showPhoto?c.fullArtImage:c.backImage);pic.alt=c.en+(c.rank==='UR'?(showPhoto?'合照':'西高地插画'):'');
      photoGlare(face,c,c.rank==='UR'&&showPhoto);
      makeStarFoil(face,showPhoto?c.foilMask:c.backFoilMask);
     }
     display(true);highlight(z,14);
     if(c.rank==='UR'){
      let photo=true;const change=document.createElement('button');change.type='button';change.textContent='看西高地插画';
      change.onclick=()=>{photo=!photo;display(photo);change.textContent=photo?'看西高地插画':'看合照'};
      tools.append(change);
     }
     const done=document.createElement('button');done.type='button';done.textContent=fromAlbum?'返回图鉴':'返回卡包';done.onclick=fromAlbum?album:()=>modal.close();tools.append(done);
   }
   events($('.book'),'click',album);
   events(modal,'click',e=>{if(e.target===modal){const b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()}});
   events(window,'keydown',e=>{
    if(modal.open&&e.key==='Escape'){e.stopImmediatePropagation();e.preventDefault();modal.close()}
   },{capture:true});
   for(const event of ['click','pointerdown','pointerup','dblclick','keydown','keyup'])events(shadow,event,e=>{
    if(e.key!=='Escape'||modal.open)e.stopPropagation();
   });
   const visible=new IntersectionObserver(entries=>{for(const e of entries){
    self.toggleAttribute('data-paused',!e.isIntersecting);
    if(!e.isIntersecting){fx.stop();if(modal.open)modal.close()}
   }});
   visible.observe(this);
   signal.addEventListener('abort',()=>{
    visible.disconnect();fx.stop();delays.forEach(clearTimeout);if(modal.open)modal.close();
    intro.textContent=previous;
    if(previousAria===null)intro.removeAttribute('aria-live');else intro.setAttribute('aria-live',previousAria);
    this.restoreOriginal?.();
   });
   this.hideOriginal?.();
 }
 disconnectedCallback(){this.stop?.abort();this.stop=null}
}
customElements.define(tag,Pack);
if(demo)return;
// The original markup and its listeners stay in the page. Mount only in this one widget.
function attach(){
 const trigger=document.querySelector('.hb > section > .wg > .gacha #gbtn');
 if(!trigger)return;
 const host=trigger.closest('.wg'),section=host.parentElement;
 if(host.querySelector(tag)||!section.querySelector(':scope > .hbh h4')?.textContent.includes('AI')||!host.querySelector('#art2')||!host.querySelector('#gw'))return;
 const old=trigger.closest('.gacha'),panel=document.createElement(tag);
 panel.setAttribute('inline','');
 const display=old.style.getPropertyValue('display'),priority=old.style.getPropertyPriority('display');
 panel.restoreOriginal=()=>old.style.setProperty('display',display,priority);
 panel.hideOriginal=()=>old.style.setProperty('display','none','important');
 host.append(panel);
 if(!panel.shadowRoot?.querySelector('.primary span'))panel.remove();
}
let pending=false;
const observer=new MutationObserver(list=>{
 if(pending||!list.some(m=>Array.from(m.addedNodes).some(n=>n.nodeType===1&&(n.id==='gbtn'||n.querySelector?.('#gbtn')))))return;
 pending=true;queueMicrotask(()=>{pending=false;attach()});
});
observer.observe(document.body,{subtree:true,childList:true});attach();
})();
