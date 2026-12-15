'use strict';
(() => {
  const V = Valley, T = V.Theatre;
  const $ = id => document.getElementById(id);
  const stage = $('stage'), screen = $('screen'), hud = $('hud');
  const touch = matchMedia('(pointer:coarse)').matches;
  const book = new V.Checkpoints();
  const ui = {
    mode:'loading', chapter:0, noAudio:true, scene:null, gameCamera:{}, acc:0,
    tutorial:null, toastUntil:0, modeTime:0, lastSave:0, confirm:null, dialogue:null
  };
  let audio = null, rig = null;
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

  const level = new V.Level({emit(event, data) {
    if (event === 'sound') sound(data);
    if (event === 'note') {
      $('toast').textContent = data.text;
      $('toast').hidden = false;
      ui.toastUntil = level.time + 1.9;
      sound(data.sound);
    }
    if (event === 'dialogue') {
      sound('confirm');
      ui.dialogue = {lines:data, index:0, start:performance.now()};
      show('dialogue');
    }
    if (event === 'win' || event === 'fail') {
      if (event === 'win') sound('win');
      book.save(level);
      show(event);
    }
  }});
  T.mount(hud,T.HUD());
  T.mount($('landscape'),T.Landscape());
  const keys = new Set(['ArrowLeft','ArrowRight','KeyA','KeyD','KeyW','Space','ShiftLeft','ShiftRight','Enter','KeyX','KeyR']);
  const sounds = hud.querySelector('.sound');
  const counter = hud.querySelector('.crystal');
  const coins = hud.querySelector('.coin b');
  const hearts = hud.querySelector('.hearts');
  const hint = $('hint');
  function soundToggle() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    ui.noAudio = !ui.noAudio;
    if (!ui.noAudio) {
      audio ||= new AudioContext();
      audio.resume();
      sound('confirm');
    }
    sounds.setAttribute('aria-pressed', String(!ui.noAudio));
    sounds.title = ui.noAudio ? '开启音效' : '关闭音效';
    sounds.setAttribute('aria-label',sounds.title);
  }
  sounds.setAttribute('aria-pressed','false');
  function show(mode) {
    level.release();
    ui.acc = 0;
    ui.mode = mode;
    ui.modeTime = performance.now();
    stage.dataset.mode = mode;
    $('landscape').hidden = mode !== 'home' && mode !== 'chapters';
    hud.hidden = mode !== 'playing';
    const views = {
      home: () => T.Home(book.saved && !book.saved.done),
      chapters: () => T.StageSelect(book,ui.chapter),
      playing: () => '', paused:T.Pause, guide:() => T.Guide(touch),
      confirm:() => T.Modal(ui.confirm), dialogue:T.DialogueBox,
      win:() => T.Result(level), fail:() => T.Result(level)
    };
    T.mount(screen,views[mode]());
    ui.knight = screen.querySelector('.knight');
    if (mode === 'playing') updateHUD(false);
    if (mode === 'dialogue') book.save(level);
    stage.focus({preventScroll:true});
  }
  function start(fresh, chapter) {
    if (fresh) level.reset();
    else if (!book.restore(level,chapter)) return;
    $('world').animate({opacity:[0,1]},reduce.matches ? 0 : 280);
    ui.gameCamera = {};
    ui.tutorial = null;
    $('tutorial').hidden = true;
    $('toast').hidden = true;
    ui.lastSave = level.time;
    book.save(level);
    show('playing');
  }
  function pause() {
    if (ui.mode !== 'playing') return;
    book.save(level);
    show('paused');
  }
  function confirm(action) {
    ui.confirm = action;
    show('confirm');
  }
  function nextLine() {
    const speech = ui.dialogue;
    const line = $('line');
    if (line.textContent !== speech.lines[speech.index]) {
      line.textContent = speech.lines[speech.index];
      speech.start = 0;
    } else if (++speech.index < speech.lines.length) {
      line.textContent = '';
      speech.start = performance.now();
    } else {
      ui.dialogue = null;
      show('playing');
    }
  }
  function contextAction() {
    if (ui.mode !== 'playing' || !level.context().act) return;
    level.input('Context',true);
    level.input('Context',false);
  }
  const actions = {
    start() { ui.chapter=0; show('chapters'); },
    back: () => show('home'),
    enter() {
      if (!book.unlocked(ui.chapter)) return;
      start(!book.saved,ui.chapter);
    },
    continue: () => start(false),
    pause, sound:soundToggle, context:contextAction, next:nextLine,
    resume: () => show('playing'), guide: () => show('guide'), close: () => show('paused'),
    restart: () => confirm('restart'),
    home() {
      if (ui.mode === 'paused') confirm('home');
      else show('home');
    },
    accept() {
      if (ui.confirm === 'restart') start(true);
      else show('home');
    },
    retry() { level.retry(); show('playing'); },
    again: () => start(true)
  };
  stage.addEventListener('click',event => {
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    if (button.hasAttribute('data-chapter')) {
      ui.chapter = Number(button.dataset.chapter);
      const fresh = document.createElement('div');
      T.mount(fresh,T.StageSelect(book,ui.chapter));
      // Retain the badge nodes so the previously selected one can ease back down.
      for (const badge of screen.querySelectorAll('.badge')) {
        badge.setAttribute('aria-pressed',String(Number(badge.dataset.chapter) === ui.chapter));
      }
      for (const selector of ['.window','.chapter-action']) {
        screen.querySelector(selector).replaceWith(fresh.querySelector(selector));
      }
      sound('confirm');
      return;
    }
    const action = button.dataset.do;
    if (action) actions[action]();
    if (ui.mode === 'playing') stage.focus({preventScroll:true});
  });
  window.addEventListener('keydown',ev => {
    if (ev.altKey || ev.metaKey || ev.ctrlKey) return;
    if (ev.code === 'Escape') {
      ev.preventDefault();
      if (ev.repeat) return;
      if (ui.mode === 'playing') pause();
      else if (ui.mode === 'paused') show('playing');
      else if (ui.mode === 'confirm' || ui.mode === 'guide') show('paused');
      else if (ui.mode === 'chapters') show('home');
      else if (ui.mode === 'dialogue') { ui.dialogue=null; show('playing'); }
      return;
    }
    if (!keys.has(ev.code)) return;
    if (ui.mode === 'dialogue') {
      ev.preventDefault();
      if (!ev.repeat && ['Enter','Space'].includes(ev.code)) nextLine();
      return;
    }
    if (ev.target instanceof HTMLButtonElement && (ev.code === 'Enter' || ev.code === 'Space')) {
      if (ev.repeat) ev.preventDefault();
      return;
    }
    if (ui.mode !== 'playing') {
      if (ev.code === 'Enter' && !ev.repeat) {
        ev.preventDefault();
        const primary = {home:'start',chapters:'enter',paused:'resume',guide:'close',fail:'retry',win:'again'}[ui.mode];
        if (primary) actions[primary]();
      }
      return;
    }
    ev.preventDefault();
    if (!ev.repeat) level.input(ev.code,true);
  });
  window.addEventListener('keyup',ev => level.input(ev.code,false));
  window.addEventListener('blur',() => level.release());
  document.addEventListener('visibilitychange',() => { if (document.hidden) pause(); });
  window.addEventListener('pagehide',() => {
    if (ui.mode === 'playing' || ui.mode === 'dialogue') book.save(level);
  });
  for (const button of hud.querySelectorAll('[data-key]')) {
    button.addEventListener('pointerdown',ev => {
      if (ui.mode !== 'playing') return;
      ev.preventDefault();button.setPointerCapture(ev.pointerId);
      level.input(button.dataset.key,true);
    });
    for (const event of ['pointerup','pointercancel','lostpointercapture']) {
      button.addEventListener(event,() => level.input(button.dataset.key,false));
    }
  }
  function tutorial() {
    const p = level.hero, seen = level.taught;
    let current = null;
    if (level.room === 'forest') {
      if (Math.abs(p.x-288)>18) seen.add('move');
      if (p.x > 485 && (p.jumping || ['crate1','crate2','high'].includes(p.ground))) seen.add('jump');
      if (Math.abs(p.x-level.monster.x)<218 && p.y>393 && level.monster.alive) {
        if (p.slash<1) seen.add('attack');
        current='attack';
      } else if (p.x>485 && p.x<820 && p.y>398) current='jump';
      else if (p.x<485) current='move';
    } else if (level.room === 'cave') {
      if (level.gateOpen) seen.add('box');
      if (p.y>480 && Math.abs(p.x-level.boxX)<320) current='box';
    } else {
      if (level.bounce || level.springAge<.4) seen.add('spring');
      if (p.x>225 && p.x<550 && p.y>490) current='spring';
    }
    if (seen.has(current) || level.transition || level.transfer) current=null;
    if (ui.tutorial === current) return;
    if (ui.tutorial) seen.add(ui.tutorial);
    ui.tutorial=current;
    $('tutorial').hidden=!current;
    if (current) T.mount($('tutorial'),T.TutorialNote(current,touch));
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  function updateHUD(animate = true) {
    const total = level.collected.size+' / '+V.crystals.length;
    const value = counter.querySelector('b');
    if (value.textContent !== total) {
      value.textContent = total;
      if (animate && !reduce.matches) counter.animate({transform:['none','translateY(-10%) scale(1.07)','none']},330);
    }
    if (coins.textContent !== String(level.coins)) coins.textContent = level.coins;
    for (let i=0;i<hearts.children.length;i++) {
      const heart=hearts.children[i], spent=i>=level.hearts;
      if (heart.classList.contains('spent') === spent) continue;
      heart.classList.toggle('spent',spent);
      hearts.setAttribute('aria-label','体力 '+level.hearts+' / 3');
      if (spent && animate && !reduce.matches) heart.animate({transform:['none','rotate(-15deg)','rotate(12deg)','none']},270);
    }
    const action = level.context();
    hint.hidden = !action.act;
    if (action.act && hint.textContent !== action.label) hint.textContent = action.label;
    if (level.time>ui.toastUntil) $('toast').hidden=true;
    tutorial();
  }
  const narrowestRoom=Math.min(...Object.values(V.rooms).map(room=>room.w));
  function camera(dt){
    const p=level.hero,view=ui.gameCamera,stage=$('stage');
    const ratio=stage.clientWidth/Math.max(1,stage.clientHeight);
    const height=Math.min(537,narrowestRoom/ratio);
    const lead=Math.min(110,height*ratio*.17);
    const aimX=p.x+lead*(p.facing>0?1:-.48);
    const aimY=p.y-height*.245;
    if(view.spawn!==level.spawnSerial||view.room!==level.room){
      Object.assign(view,{x:aimX,y:aimY,h:height,room:level.room,spawn:level.spawnSerial});
      return;
    }
    const follow=(value,aim,zone,rate)=>{
      const delta=aim-value;
      return value+(delta-V.clamp(delta,-zone,zone))*(1-Math.exp(-rate*dt));
    };
    if(level.transfer?.portal){
      view.x=follow(view.x,aimX,0,9);
      view.y=follow(view.y,aimY,0,9);
    }else{
      view.x=follow(view.x,aimX,Math.min(48,height*ratio*.075),5.8);
      view.y=follow(view.y,aimY,p.ground?25:62,5.2);
    }
    // A long fall or a lift can cross the dead zone faster than the easing catches up.
    view.y=V.clamp(view.y,p.y-height*.39,p.y+height*.5-130);
    view.h=height;
  }
  function paintKnight(now) {
    const canvas = ui.knight;
    const ctx = canvas.getContext('2d');
    const time = (now-ui.modeTime)/1000;
    const state = {time};
    let hop = 0;
    if (ui.mode === 'fail') {
      state.clip = 'jump';
      state.land = .62 * V.smooth(time/.4);
    } else if (ui.mode === 'win' && time<1.35 && !reduce.matches) {
      const phase = V.clamp((time-.14)/.88,0,1);
      state.clip = 'jump';
      if (phase<1) state.jump = phase;
      else state.land = V.clamp((time-1.02)/.33,0,1);
      hop = Math.sin(phase*Math.PI)*60;
    }
    ctx.clearRect(0,0,canvas.width,canvas.height);
    V.paintRig(ctx,rig,V.pose(state),255,392-hop,2.84,1,state);
  }
  function renderWorld(dt) {
    const change=level.transition;
    let opacity=0;
    if(change){
      const {age,midpoint,duration}=change;
      opacity=V.smooth(age<midpoint ? age/midpoint : (duration-age)/(duration-midpoint));
    }
    $('fade').style.opacity=String(opacity);
    camera(dt);
    ui.scene.scenic(level.time,level);
    ui.scene.actor(level.hero,rig,level.motion(level.time));
    const q=ui.gameCamera;
    ui.scene.render(q.x,q.y,q.h,level.room);
  }
  let previous = performance.now();
  function frame(now) {
    const dt = Math.min(.05,(now-previous)/1000);
    previous = now;
    if (ui.mode === 'playing') {
      ui.acc += dt;
      while (ui.acc>=1/120 && ui.mode === 'playing') {
        ui.acc -= 1/120;
        level.update(1/120);
      }
      if (ui.mode === 'playing') {
        updateHUD();
        if (level.time-ui.lastSave >= 1) {
          book.save(level);
          ui.lastSave = level.time;
        }
      }
      renderWorld(dt);
    } else if ($('landscape').hidden && (ui.scene.size.w !== stage.clientWidth || ui.scene.size.h !== stage.clientHeight)) {
      renderWorld(0);
    }
    if (ui.mode === 'dialogue') {
      const {start,lines,index} = ui.dialogue;
      const message = lines[index].slice(0,start ? Math.max(0,Math.floor((now-start)/53)) : undefined);
      if ($('line').textContent !== message) $('line').textContent = message;
    }
    if (ui.knight) paintKnight(now);
    requestAnimationFrame(frame);
  }
  Promise.all([V.imagesReady,V.rigImages]).then(([images,rigImages]) => {
    rig = rigImages;
    ui.scene = new V.SceneView($('world'),images);
    show('home');
    requestAnimationFrame(frame);
  }).catch(error => {
    console.error(error);
    $('loading').textContent = '画面加载失败，请检查素材并开启浏览器硬件加速。';
  });
})();
