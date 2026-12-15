'use strict';
(() => {
  const V = Valley;
  const src = file => window.VALLEY_EMBEDDED?.[file] || 'assets/' + file;
  const uiFile = name => 'ui-' + name + '.png';
  function picture(file, css = '') {
    return `<img class="${css}" alt="" draggable="false" data-art="${file}">`;
  }
  const art = (name, css) => picture(uiFile(name), css);
  function mount(host, html) {
    host.innerHTML = html;
    for (const img of host.querySelectorAll('[data-art]')) img.src = src(img.dataset.art);
  }
  for (const name of ['wood','dialogue','paper','rail','post','note','fibre','boards']) {
    document.documentElement.style.setProperty('--' + name, `url("${src(uiFile(name))}")`);
  }
  function WoodenButton(action, text, css = '') {
    return `<button type="button" class="wood ${css}" data-do="${action}">${text}</button>`;
  }
  function IconButton(action, name, label, content = '') {
    return `<button type="button" class="icon ${action}" data-do="${action}" aria-label="${label}" title="${label}">${art(name)}${content}</button>`;
  }
  function ParchmentBanner(title, name = 'banner') {
    return `<h2 class="banner ${name}">${art(name)}<span>${title}</span></h2>`;
  }
  function Curtain(side) { return art(side,'curtain ' + side); }
  function TheatreFrame(title, content, type = 'menu') {
    const banner = type === 'menu' ? 'banner' : type;
    return `<section class="theatre ${type}" role="dialog" aria-label="${title}">
      <div class="backdrop"></div>
      ${type==='victory' ? art('flag','goal-prop') + picture('c-flowers.png','footlights') : ''}
      <div class="post left"></div><div class="post right"></div>
      <div class="rail top"></div><div class="rail bottom"></div>
      <div class="drapes">${Curtain('left')}${Curtain('right')}</div>
      ${art('cap','cap left')}${art('cap','cap right')}
      ${ParchmentBanner(title, banner)}<div class="performance">${content}</div>
    </section>`;
  }
  function ResourceCounter(kind, value) {
    return `<span class="counter ${kind}" aria-label="${kind === 'coin' ? '金币' : '水晶'}">${art(kind)}<b>${value}</b></span>`;
  }
  function HeartIndicator(count) {
    return `<div class="hearts" aria-label="体力 ${count} / 3">${[0,1,2].map(i => art('heart',i<count?'':'spent')).join('')}</div>`;
  }
  function StarRating(lit, decorative = false) {
    return `<span class="stars" ${decorative?'aria-hidden="true"':`aria-label="${lit?'已完成':'待完成'}"`}>${art(lit?'star':'dim-star')}</span>`;
  }
  const chapters = [
    {name:'树屋', icon:'house', scene:'village'}, {name:'晶洞', icon:'crystal', scene:'cavern'},
    {name:'浮岛', icon:'island', scene:'islands'}, {name:'旗台', icon:'flag', scene:'summit'}
  ];
  function ChapterBadge(chapter, index, unlocked, complete, selected) {
    const icon = index === 1 ? picture('a-crystal-1.png','token') : art(chapter.icon,'token');
    return `<button type="button" class="badge ${unlocked?'':'locked'}" data-chapter="${index}"
      aria-pressed="${selected}" aria-label="${chapter.name}${unlocked?'':index===3?'，查看进度':'，尚未解锁'}">
      ${art('badge','arch')}${icon}<span class="region">${chapter.name}</span>${StarRating(complete)}</button>`;
  }
  function StageSelect(book, current) {
    const s = book.saved;
    const complete = [s?.visited.includes('cave'),s?.cameThroughCave,s?.visited.includes('flag'),s?.done];
    const show = chapters[current];
    const enter = book.unlocked(current);
    const caption = current === 3 ? (s?.done?'已抵达终点':s?.visited.includes('flag')?'沿石阶登上旗台':'从浮岛沿石阶登顶') : '尚未解锁';
    return `<section class="chapters" aria-label="冒险章节">
      ${IconButton('back','back','返回首页')}${ResourceCounter('crystal',`${s?.collected.length || 0} / ${V.crystals.length}`)}
      <div class="playhouse">
        <div class="window">${picture('ui-'+show.scene+'.webp')}</div>
        ${art('theatre','frame')}<h2>冒险章节</h2>
        <div class="badges">${chapters.map((chapter,i) => ChapterBadge(chapter,i,book.unlocked(i),!!complete[i],i===current)).join('')}</div>
        <div class="chapter-action">${enter ? WoodenButton('enter','从'+show.name+'出发','primary') : `<span class="caption">${caption}</span>`}</div>
      </div>
    </section>`;
  }
  function Landscape() {
    return `<div class="valley">
      ${picture('c-sky.webp','plate')}${picture('clouds.webp','clouds')}${picture('c-ridge.png','plate')}
      ${picture('c-valley.png','plate')}${picture('c-falls.png','falls')}${picture('a-mill-0.png','mill')}
      ${picture('c-balloon-air.png','airship')}
    </div>${picture('canopy-v2.webp','canopy')}${art('ledge','ledge')}${picture('c-flowers.png','flowers')}`;
  }
  function character() { return '<canvas class="knight" width="510" height="460" aria-hidden="true"></canvas>'; }
  function Home(resumable) {
    return `<section class="home">${character()}
      <h1 class="logo">${art('logo')}<strong aria-label="溪谷风车"><span>溪</span><span>谷</span><span>风</span><span>车</span></strong><small lang="en">WINDMILL VALLEY</small></h1>
      <div class="choices">${WoodenButton('start','开始冒险')}${resumable?WoodenButton('continue','继续冒险'):''}</div>
    </section>`;
  }
  function HUD() {
    function touch(code, label) {
      return `<button data-key="${code}" class="icon">${art('square')}<span>${label}</span></button>`;
    }
    return `<div class="resources">${ResourceCounter('crystal','0 / '+V.crystals.length)}${ResourceCounter('coin',0)}${HeartIndicator(3)}</div>
      <div class="controls">${IconButton('sound','square','开启音效','<span>♫</span>')}${IconButton('pause','pause','暂停')}</div>
      <div id="tutorial" hidden></div><div id="toast" role="status" hidden></div>
      <button id="hint" data-do="context" class="wood" hidden></button>
      <div class="touch"><div>${touch('ArrowLeft','←')}${touch('ArrowRight','→')}${touch('ShiftLeft','跑')}</div>
      <div>${touch('KeyX','剑')}${touch('Space','跳')}</div></div>`;
  }
  function TutorialNote(id, touch) {
    const notes = {
      move:['←　→','左右移动'], jump:[touch?'跳':'空格','跳上木箱'],
      attack:[picture('a-patrol.png')+'　'+(touch?'剑':'X'),'挥剑击退巡逻怪'],
      box:[picture('b-box.png')+'　→　'+picture('b-button.png'),'把木箱推到压板上'],
      spring:[picture('c-spring.png')+'　↑','踩蘑菇弹上浮岛']
    };
    const [demo, text] = notes[id];
    return `<div class="note"><strong>${demo}</strong><span>${text}</span></div>`;
  }
  function DialogueBox() {
    return `<button type="button" class="dialogue" data-do="next" aria-label="继续对话" aria-describedby="line">
      <span class="portrait">${picture('merchant.png','merchant')}${art('portrait','rim')}</span>
      <b>蘑菇店主</b><span id="line" aria-live="polite"></span></button>`;
  }
  function Pause() {
    return TheatreFrame('休息一下',`<div class="choices">
      ${WoodenButton('resume','继续冒险','primary')}${WoodenButton('guide','操作指南')}
      ${WoodenButton('restart','重新开始')}${WoodenButton('home','返回首页')}</div>`);
  }
  function Guide(touch) {
    const rows = touch ? [['← →','移动'],['跑 + 方向','小跑'],['跳 / 剑','跳跃 / 挥剑'],['点木牌','对话或使用机关']] :
      [['← →  /  A D','移动'],['Shift + 方向','小跑'],['空格 / X','跳跃 / 挥剑'],['回车','对话或使用机关'],['R','回检查点']];
    return TheatreFrame('操作指南',`<div class="guide">${rows.map(([keys,act])=>`<div><b>${keys}</b><span>${act}</span></div>`).join('')}
      ${WoodenButton('close','返回')}</div>`);
  }
  function Modal(action) {
    const restart = action==='restart';
    return TheatreFrame(restart?'重新开始？':'返回首页？', `<div class="confirm">
      <p>${restart?'本局收集和检查点将清空。':'下次将从最近的检查点继续。'}</p>
      ${WoodenButton('accept',restart?'重新开始':'返回首页')}${WoodenButton('close','取消','primary')}</div>`);
  }
  function Result(level) {
    const win = level.done;
    const content = win ? `<div class="score">${ResourceCounter('crystal',level.collected.size+' / '+V.crystals.length)}${ResourceCounter('coin',level.coins)}</div>` :
      '<p>休息一下，再出发吧。</p>';
    return TheatreFrame(win?'冒险完成！':'冒险暂时落幕',`${character()}
      ${win ? `<div class="sparkles" aria-hidden="true">${StarRating(true,true).repeat(4)}</div>` : ''}
      <div class="result">${content}
      <div class="choices">${WoodenButton(win?'again':'retry',win?'再玩一次':'再试一次','primary')}${WoodenButton('home','返回首页')}</div></div>`,win?'victory':'defeat');
  }
  V.Theatre = {mount, Landscape, Home, StageSelect, HUD, TutorialNote, DialogueBox, Pause, Guide, Modal, Result};
})();
