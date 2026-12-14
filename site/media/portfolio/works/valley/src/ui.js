'use strict';
(() => {
  const V=Valley;
  const $=id=>document.getElementById(id);
  const tabButtons=[...document.querySelectorAll('[data-tab]')];
  const route=V.names.map(name=>{
    const li=document.createElement('li');li.textContent=name;$('route').append(li);return li;
  });
  const ui={
    page:'game',playing:false,started:false,noAudio:true,scene:null,layerScene:null,layerEnabled:{},
    motion:'walk',motionTime:0,slow:false,motionRunning:true,showBones:false,lastNode:-1,toastUntil:0,acc:0,
    gameCamera:{x:800,y:341,h:625}
  };
  let audio=null, images=null, rig=null;
  const notes={
    jump:[480,696,.13,'sine'],land:[145,70,.11,'triangle'],chime:[790,1280,.17,'sine'],
    confirm:[410,610,.24,'sine'],hit:[140,55,.17,'triangle'],splash:[218,45,.30,'sine'],
    swing:[136,376,.09,'triangle'],gate:[92,47,.52,'triangle'],win:[488,983,.62,'sine']
  };
  function sound(key){
    if(ui.noAudio||!audio||!notes[key])return;
    const [from,to,length,type]=notes[key];
    const osc=audio.createOscillator(), amp=audio.createGain(), start=audio.currentTime;
    osc.type=type;osc.frequency.setValueAtTime(from,start);osc.frequency.exponentialRampToValueAtTime(to,start+length*.86);
    amp.gain.setValueAtTime(.001,start);amp.gain.exponentialRampToValueAtTime(.065,start+.025);
    amp.gain.exponentialRampToValueAtTime(.001,start+length);osc.connect(amp);amp.connect(audio.destination);
    osc.start(start);osc.stop(start+length);
  }
  const level=new V.Level({emit(event,data){
    if(event==='note'){
      $('toast').textContent=data.text;ui.toastUntil=performance.now()+2200;sound(data.sound);
    }else if(event==='sound')sound(data);
    else if(event==='win'){
      ui.playing=false;level.release();$('stage').classList.remove('playing');
      const mins=Math.floor(data.time/60),secs=Math.floor(data.time%60);
      setOverlay('旗台已抵达','溪谷通关','水晶 '+data.gems+' / 7 · 金币 '+data.coins+' · '+mins+' 分 '+String(secs).padStart(2,'0')+' 秒','再玩一次',false);
      sound('win');
    }
  }});
  const keys=new Set(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyA','KeyD','KeyW','KeyS','Space','ShiftLeft','ShiftRight','KeyE','KeyX','KeyR']);
  const simple=(id,value)=>{const e=$(id);const str=String(value);if(e.textContent!==str)e.textContent=str;};
  function setOverlay(kicker,title,copy,button,showRestart){
    simple('overlay-kicker',kicker);simple('overlay-title',title);simple('overlay-copy',copy);
    simple('play',button+'  →');$('restart').hidden=!showRestart;
    $('overlay').hidden=false;
  }
  function updateHUD(){
    simple('gems',level.collected.size);simple('coins',level.coins);
    simple('health','♥ '.repeat(level.hearts)+'♡ '.repeat(3-level.hearts));
    simple('hint',ui.playing?level.hint:'');
    if(ui.lastNode!==level.node){
      ui.lastNode=level.node;
      simple('location',V.names[level.node]);simple('route-status',V.task[level.node]);
      route.forEach((p,i)=>{
        p.classList.toggle('active',i===level.node);p.classList.toggle('done',i<level.node);
        if(i===level.node)p.setAttribute('aria-current','step');else p.removeAttribute('aria-current');
      });
    }
  }
  function start(reset=false){
    if(!ui.scene)return;
    if(reset||level.done){
      level.reset();
      ui.gameCamera={x:600,y:374,h:550};
      ui.lastNode=-1;
    }
    ui.started=true;ui.playing=true;level.release();ui.acc=0;
    $('overlay').hidden=true;$('stage').classList.add('playing');
    $('stage').focus({preventScroll:true});
  }
  function pause(){
    if(!ui.playing)return;
    ui.playing=false;level.release();$('stage').classList.remove('playing');
    setOverlay('冒险暂停','歇一歇','进度留在这一局里。','继续冒险',true);
  }
  $('play').disabled=true;
  $('play').addEventListener('click',()=>start());
  $('restart').addEventListener('click',()=>start(true));
  $('pause').addEventListener('click',()=>{if(ui.playing)pause();else if(ui.started&&!level.done)start();});
  $('mute').addEventListener('click',()=>{
    ui.noAudio=!ui.noAudio;
    if(!ui.noAudio){
      const AudioContext=window.AudioContext||window.webkitAudioContext;
      if(AudioContext){audio ||= new AudioContext();audio.resume();sound('confirm');}
    }
    $('mute').setAttribute('aria-pressed',String(ui.noAudio));simple('mute',ui.noAudio?'音效关':'音效开');
  });
  const switchPage=target=>{
    if(ui.page===target)return;
    pause();ui.page=target;
    tabButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tab===target)));
    for(const id of ['game','motion','layers'])$(id).hidden=id!==target;
    if(target==='layers'&&!ui.layerScene&&images)ui.layerScene=new V.SceneView($('layer-stage'),images,{preview:true});
  };
  tabButtons.forEach(b=>b.addEventListener('click',()=>switchPage(b.dataset.tab)));
  document.querySelector('.brand').addEventListener('click',ev=>{ev.preventDefault();switchPage('game');});
  window.addEventListener('keydown',ev=>{
    if(ui.page!=='game')return;
    if(ev.code==='Escape'){
      if(ui.playing)pause();else if(ui.started&&!level.done)start();
    }
    if(!ui.playing||!keys.has(ev.code)||ev.altKey||ev.metaKey||ev.ctrlKey)return;
    ev.preventDefault();level.input(ev.code,true);
  });
  window.addEventListener('keyup',ev=>level.input(ev.code,false));
  window.addEventListener('blur',()=>level.release());
  document.addEventListener('visibilitychange',()=>{if(document.hidden){level.release();pause();}});
  document.querySelectorAll('[data-key]').forEach(button=>{
    button.addEventListener('pointerdown',ev=>{
      ev.preventDefault();button.setPointerCapture(ev.pointerId);level.input(button.dataset.key,true);
    });
    for(const event of ['pointerup','pointercancel','lostpointercapture']){
      button.addEventListener(event,()=>level.input(button.dataset.key,false));
    }
  });
  for(const {id,name,speed} of V.layerInfo){
    const label=document.createElement('label'), check=document.createElement('input'), speedLabel=document.createElement('small');
    check.type='checkbox';check.checked=true;check.dataset.layer=id;speedLabel.textContent=speed.toFixed(2)+'×';
    label.append(check,document.createTextNode(name),speedLabel);$('layer-controls').append(label);
    check.addEventListener('change',()=>{ui.layerEnabled[id]=check.checked;});
  }
  $('layers-reset').addEventListener('click',()=>{
    $('layer-camera').value='500';ui.layerEnabled={};
    document.querySelectorAll('[data-layer]').forEach(check=>{check.checked=true;});
  });
  const poseSamples={launch:.11,apex:.39,fall:.65,land:.84};
  const actionDuration={walk:.84,run:.55,jump:1.28,slash:.64};
  const flightShare=.78;
  const actionButtons=[...document.querySelectorAll('[data-action]')];
  const setAction=action=>{
    ui.motion=action;ui.motionTime=0;
    for(const b of actionButtons)b.setAttribute('aria-pressed',String(b.dataset.action===action));
  };
  function setMotionRunning(value){
    ui.motionRunning=value;simple('motion-play',value?'暂停预览':'播放预览');
  }
  actionButtons.forEach(b=>b.addEventListener('click',()=>{setAction(b.dataset.action);setMotionRunning(true);}));
  $('slow').addEventListener('click',()=>{
    ui.slow=!ui.slow;$('slow').setAttribute('aria-pressed',String(ui.slow));simple('slow',ui.slow?'慢放中':'慢放');
  });
  $('motion-play').addEventListener('click',()=>setMotionRunning(!ui.motionRunning));
  $('bones').addEventListener('click',()=>{
    ui.showBones=!ui.showBones;
    $('bones').setAttribute('aria-pressed',String(ui.showBones));
    simple('bones',ui.showBones?'隐藏骨骼':'显示骨骼');
  });
  $('motion-time').addEventListener('input',ev=>{
    setMotionRunning(false);ui.motionTime=Number(ev.target.value)/1000;
  });
  const cards=[...document.querySelectorAll('[data-pose]')];
  cards.forEach(button=>{
    button.addEventListener('click',()=>{
      setAction('jump');ui.motionTime=poseSamples[button.dataset.pose];setMotionRunning(false);
    });
  });
  function motionDraw(canvas,mode,f,showBones=false){
    const w=canvas.id==='motion-live'?720:260, h=canvas.id==='motion-live'?360:185;
    const ratio=Math.min(3,Math.max(1,canvas.clientWidth*(window.devicePixelRatio||1)/w));
    const width=Math.round(w*ratio),heightPx=Math.round(h*ratio);
    if(canvas.width!==width || canvas.height!==heightPx){
      canvas.width=width;
      canvas.height=heightPx;
    }
    const c=canvas.getContext('2d');
    c.setTransform(width/w,0,0,heightPx/h,0,0);
    const scale=w>500?1.86:1.05;
    const ground=h*(w>500?.85:.88),cx=w*.52;
    c.clearRect(0,0,w,h);
    c.strokeStyle='#b59f7b59';c.setLineDash([8,7]);c.beginPath();c.moveTo(w*.12,ground+5);c.lineTo(w*.88,ground+5);c.stroke();c.setLineDash([]);
    const walking=mode==='walk'||mode==='run';
    const duration=actionDuration[mode], now=f*duration;
    const span=mode==='jump'&&w>500?104:0;
    const actorX=cx+span*(Math.min(f/flightShare,1)-.50);
    let dust=[];
    const state={time:now,gait:f,pace:walking?1:0,run:mode==='run',jump:null,land:1,
      slash:mode==='slash'?Math.min(1,f/.83):1,showBones};
    let height=0,phase=({walk:'走路',run:'小跑',slash:'挥剑'})[mode];
    if(mode==='jump'){
      if(f<flightShare){
        state.jump=f/flightShare;
        height=4*state.jump*(1-state.jump)*(w>500?81:41);
        phase=state.jump<.28?'起跳':state.jump<.69?'到顶':'下落';
      }else{
        state.land=(f-flightShare)/(1-flightShare);phase='落地';
      }
      dust.push(...V.makeDust('launch',(-span*.5)/scale-5,0,1,0,19),
        ...V.makeDust('land',(span*.5)/scale,0,1,flightShare*duration,27));
    }else if(walking){
      const distance=mode==='run'?101:70;
      const stepContact=mode==='run'?-17:21;
      dust=[-.5,0,.5].flatMap((contact,index)=>V.makeDust(mode,
        stepContact-(f-contact)*distance,0,1,contact*duration,index+12));
    }
    c.beginPath();c.ellipse(actorX,ground+3,scale*(24-height*.075),scale*4.3,0,0,V.TAU);
    c.fillStyle='rgba(86,69,55,'+(.22-height*.0016)+')';c.fill();
    V.paintDust(c,dust,now,cx,ground,scale);
    V.paintRig(c,rig,V.pose(state),actorX,ground-height,scale,1,state);
    return phase;
  }
  function drawMotion(dt){
    if(!rig)return;
    const duration=actionDuration[ui.motion];
    if(ui.motionRunning)ui.motionTime=(ui.motionTime+dt*(ui.slow?.33:1)/duration)%1;
    const phase=motionDraw($('motion-live'),ui.motion,ui.motionTime,ui.showBones);
    simple('motion-phase',phase);
    $('motion-time').value=String(Math.round(ui.motionTime*1000));
    cards.forEach(b=>b.setAttribute('aria-current',String(ui.motion==='jump'&&b.querySelector('b').textContent===phase)));
  }
  function camera(dt){
    const p=level.hero;
    const aim=!ui.started?{x:760,y:345,h:645}:
      level.done?{x:1024,y:342,h:720}:
      level.room==='cave'?{x:p.x+150,y:V.clamp(p.y-114,262,395),h:530}:
      {x:p.x+(p.ground==='cart'?205:p.facing*40+102),y:V.clamp(p.y-145,303,379),h:p.x>1710&&p.y<430?625:537};
    const rate=1-Math.exp(-dt*(level.done?1.65:4.2));
    for(const k of ['x','y','h'])ui.gameCamera[k]=V.lerp(ui.gameCamera[k],aim[k],rate);
  }
  const display={liftY:389,cartX:1531};
  let previous=performance.now();
  function frame(now){
    const dt=Math.min(.05,(now-previous)/1000);previous=now;
    const t=now/1000;
    if(ui.scene&&ui.page==='game'){
      if(ui.playing){
        ui.acc+=dt;
        while(ui.acc>=1/120){level.update(1/120);ui.acc-=1/120;}
      }
      if(now>ui.toastUntil)simple('toast','');
      const f=level.transition?.age;
      $('fade').style.opacity=f===undefined?'0':String(f<.26?f/.26:V.clamp(1-(f-.27)/.32,0,1));
      camera(dt);
      ui.scene.scenic(t,ui.started?level:display);
      ui.scene.hero.visible=ui.started;
      ui.scene.shadow.visible=ui.started;
      if(ui.started)ui.scene.actor(level.hero,rig,level.motion(t));
      const q=ui.gameCamera;
      ui.scene.render(q.x,q.y,q.h,level.room);
      updateHUD();
    }else if(ui.page==='motion')drawMotion(dt);
    else if(ui.layerScene&&ui.page==='layers'){
      const x=V.lerp(400,1650,Number($('layer-camera').value)/1000);
      ui.layerScene.scenic(t,display);
      ui.layerScene.render(x,343,650,'forest',ui.layerEnabled);
    }
    requestAnimationFrame(frame);
  }
  Promise.all([V.imagesReady,V.rigImages]).then(([worldImages,rigImages])=>{
    images=worldImages;rig=rigImages;
    for(const key of Object.keys(V.partNames)){
      const img=rig[key];
      const figure=document.createElement('figure'),caption=document.createElement('figcaption');
      img.alt=V.partNames[key];caption.textContent=V.partNames[key];figure.append(img,caption);$('parts').append(figure);
    }
    cards.forEach(b=>motionDraw(b.querySelector('canvas'),'jump',poseSamples[b.dataset.pose]));
    ui.scene=new V.SceneView($('world'),images);ui.scene.caveSteps(V.caveSteps);
    if(ui.page==='layers')ui.layerScene=new V.SceneView($('layer-stage'),images,{preview:true});
    $('play').disabled=false;updateHUD();requestAnimationFrame(frame);
  }).catch(error=>{
    console.error(error);
    simple('overlay-copy','游戏画面无法启动。请用开启硬件加速的 Chrome、Edge 或 Safari 打开。');
  });
})();
