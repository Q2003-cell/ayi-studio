(() => {
  'use strict';
  const tag = 'ayi-breeze';
  const replaceHiking = document.currentScript?.hasAttribute('data-replace-hiking');
  if (window.parent !== window && document.querySelector('main > ayi-breeze')) document.documentElement.classList.add('framed');
  if (customElements.get(tag)) return;
  const view = document.createElement('template');
  view.innerHTML = `
<style>
  :host{display:flex;min-width:0;isolation:isolate;container:breeze/inline-size;line-height:1.5;letter-spacing:normal;text-align:left;
    color:#38392f;font-family:system-ui,-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;color-scheme:light}
  :host([hidden]){display:none}
  *,*::before,*::after{box-sizing:border-box}
  section{--pad:clamp(18px,4.85cqi,32px);display:flex;position:relative;flex:1;flex-direction:column;
    padding:var(--pad);width:100%;min-width:0;min-height:var(--breeze-min-height,clamp(302px,86cqi,490px));
    border-radius:var(--breeze-radius,clamp(21px,5.25cqi,31px));overflow:hidden;
    background:var(--breeze-paper,linear-gradient(160deg,#e7f3ec 0%,#eff5f1 46%,#f4f6ee 78%,#e9f2e7 100%));
    box-shadow:inset 0 0 0 1px #435f3b18}
  h2,p{margin:0;padding:0}
  h2{display:flex;align-items:center;gap:clamp(8px,2.25cqi,14px);font:800 clamp(19px,4.85cqi,26px)/1.25 "Songti SC",STSong,"Noto Serif CJK SC",SimSun,serif;letter-spacing:.03em}
  .emblem{display:grid;place-items:center;width:clamp(33px,8cqi,43px);aspect-ratio:1;border-radius:29%;color:#384539;background:#ffffffb8}
  .emblem svg{width:61%;height:61%}
  .lettering{color:#a3513d;width:clamp(83px,21cqi,119px);height:auto;margin-left:-.14em;transform:translateY(.12em) rotate(-3deg);overflow:visible}
  p{margin-top:clamp(9px,2.5cqi,14px);color:#545e53;font-size:clamp(13px,3.28cqi,16px);line-height:1.75;letter-spacing:.015em}
  .scene{flex:1 0 auto;display:grid;align-items:center;min-width:0;position:relative;margin:clamp(10px,2.1cqi,15px) calc(var(--pad)*-.66) clamp(8px,1.5cqi,12px)}
  canvas{display:block;width:100%;height:auto;aspect-ratio:496/206;image-rendering:pixelated;touch-action:pinch-zoom;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
  canvas:focus-visible{outline:2px dashed #658769;outline-offset:-3px;border-radius:12px}
  .controls{display:flex;align-items:center;gap:clamp(8px,2.7cqi,20px);justify-content:space-between;background:#ffffffe0;
    padding:clamp(9px,2.2cqi,14px) clamp(11px,2.85cqi,19px);border-radius:clamp(17px,4.3cqi,24px);
    box-shadow:0 1px 1px #33412a0b,0 4px 13px #40513608,inset 0 0 0 1px #535a4219}
  .weather{display:flex;align-items:center;gap:clamp(8px,2.35cqi,18px);flex:1;justify-content:flex-start}
  .sock{width:clamp(37px,9.5cqi,56px);height:auto;aspect-ratio:34/35;display:block;overflow:visible;flex:none}
  button{border:0;appearance:none;font:inherit;cursor:pointer;color:inherit;touch-action:manipulation;
    background:none;margin:0;padding:0;line-height:1.2;letter-spacing:normal;-webkit-tap-highlight-color:transparent}
  button:focus-visible{outline:2px solid #407456;outline-offset:3px}
  .switch{display:flex;flex-direction:column;align-items:flex-start;gap:5px;font-size:clamp(11px,2.6cqi,13px);line-height:1.12;color:#50564c}
  .track{--d:clamp(22px,5.4cqi,27px);width:calc(var(--d)*1.82);height:var(--d);padding:2px;display:flex;align-items:center;
    background:#d5d8d5;box-shadow:inset 0 1px 3px #48524516;border-radius:50px;transition:background .22s}
  .track::before{content:"";display:block;width:calc(var(--d) - 4px);aspect-ratio:1;
    background:white;box-shadow:0 1px 3px #23382744;border-radius:50%;transition:transform .25s cubic-bezier(.3,.82,.4,1.13)}
  .switch[aria-checked=true] .track{background:#16b974}
  .switch[aria-checked=true] .track::before{transform:translateX(calc(var(--d)*.82))}
  .modes{position:relative;display:flex;isolation:isolate;align-items:center;padding:3px;border-radius:60px;
    background:#e9ebe9;margin-left:clamp(0px,1.25cqi,12px);flex:0 1 160px;max-width:clamp(119px,30cqi,174px)}
  .modes::before{content:"";position:absolute;z-index:-1;inset:3px auto 3px 3px;width:calc(50% - 3px);border-radius:55px;
    box-shadow:0 1px 5px #2f351e25,0 0 0 .5px #4353260f;background:#fff;transition:transform .23s ease}
  .modes[data-mode=storm]::before{transform:translateX(100%)}
  .modes button{flex:1;min-width:44px;white-space:nowrap;height:clamp(31px,7.6cqi,38px);border-radius:50px;
    font-size:clamp(12px,3cqi,15px);color:#62675e}
  .modes button[aria-pressed=true]{color:#282c27;font-weight:650}
  .grow{background:#2d302a;color:white;border-radius:60px;min-height:clamp(36px,8.8cqi,44px);flex:none;
    box-shadow:0 3px 8px #25371c1c;padding:0 clamp(14px,3.6cqi,23px);font-weight:580;
    font-size:clamp(12px,3cqi,15px);letter-spacing:.035em;white-space:nowrap;transition:transform .2s,background .2s,opacity .2s}
  .grow[aria-disabled=true]{background:#575e53;cursor:default}
  .grow:active:not([aria-disabled=true]){transform:scale(.965)}
  .grow[data-growing]{background:#43734e}
  .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
  @media(hover:hover){.grow:not([aria-disabled=true]):hover{background:#405d3e;transform:translateY(-1px)}}
  @media(prefers-reduced-motion:reduce){button,.modes::before,.track,.track::before{transition:none!important}}
  @container breeze (max-width:400px){
    section{--pad:14px}.controls{padding:9px 10px;gap:7px}.weather{gap:7px}.modes{margin:0}.grow{padding:0 12px}.sock{width:34px}
  }
  @container breeze (max-width:345px){
    section{--pad:13px}.controls{flex-direction:column-reverse;padding:0;gap:13px;background:none;box-shadow:none}
    .weather{flex:0 0 auto;justify-content:center;width:100%;background:#ffffffdb;border-radius:16px;box-shadow:inset 0 0 0 1px #535a4219;
      padding:9px 12px;gap:11px}.grow{padding:0 20px}.modes{flex:1;max-width:129px}.sock{width:38px}
    p{font-size:12px;letter-spacing:0}.scene{margin-top:4px;margin-bottom:5px}
  }
  @container breeze (max-width:255px){.lettering,.emblem,.sock{display:none}section{--pad:11px}.weather{padding:8px;gap:6px}}
</style>
<section aria-labelledby="heading">
  <header>
    <h2 id="heading"><span class="emblem" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round">
        <path d="M5 17C1 9 10 7 19.5 3.5 21 15 15 21 8.5 18.5M3 21c2.9-4.6 7-6.6 11.2-11M10.5 14c0-1.2.1-2.2.5-3.3M10.5 14l3.5.1"/>
      </svg>
    </span>风吹树梢
    <svg class="lettering" role="img" aria-label="little breeze" viewBox="0 0 119 28" fill="none" stroke="currentColor" stroke-width="1.86" stroke-linecap="round" stroke-linejoin="round">
      <path d="M1 18C6 15 14 3 10 3 6 4 2 24 9 19L15 13Q10 26 19 16M16.6 8.9l.6-.75M25 5C21 13 14 28 26 16M18 11L29 9M33 5C29 13 22 28 34 16M27 11L37 9M33 17C39 13 45 2 41 3 38 3 31 24 40.6 18 47 14 47 11 44 12 41 13 39 24 50 17"/>
      <path d="M56 20C59 13 68 3 64 3 61 3 58 14 56 20 62 10 69 10 64 17 61 21 57.5 21 60 17Q66 19 71 12L68 20Q74 10 76 13M75 18C84 15 82 10 79 12 74 15 73 25 86 17 94 11 87 10 85 15 82 20 85 22 92 17M92 14Q95 12 100 12L92 20C99 16 98 26 105 17 114 12 108 9 105 14 102 21 107 23 117 16"/>
    </svg></h2>
    <p>点点树冠，拉拉树枝，拖住叶子摇一摇。</p>
  </header>
  <div class="scene">
    <canvas width="496" height="206" tabindex="0" role="button" aria-label="摇一摇灌木" aria-describedby="help">樱花、灌木和枫树。点击轻摇，拖动枝条后松开。</canvas>
    <span class="sr" id="help">点击摇落花叶，按住树枝拖动再松开，拖动叶片摇整株。按左右方向键选择植物，回车或空格轻摇。初始选中灌木。</span>
  </div>
  <footer class="controls">
    <div class="weather">
      <svg class="sock" aria-hidden="true" viewBox="0 0 34 35" shape-rendering="crispEdges">
        <path fill="#51443a" d="M2 3h2v31H2zM1 3h4v2H1zM0 33h7v1H0z"/>
        <path fill="#a99a86" d="M3 6h1v27H3z"/>
        <path fill="#d97847" stroke="#533827" stroke-width=".75" d="M2 1h2v2H2z"/>
        <path class="tie" stroke="#594633" fill="none" stroke-width="1.1"/>
        <g class="cloth" stroke-linejoin="round" stroke-width=".85" stroke="#623f30">
          <path fill="#e2673b"/><path fill="#fff2d7"/><path fill="#e2673b"/><path fill="#fff2d7"/><path fill="#df5531"/>
        </g>
        <path class="hem" fill="none" stroke="#733624" stroke-width="1.55"/>
      </svg>
      <button class="switch" type="button" role="switch" aria-label="天气，开启或关闭风" aria-checked="false"><span>天气</span><span class="track" aria-hidden="true"></span></button>
      <div class="modes" role="group" aria-label="风力，选择后起风" data-mode="storm">
        <button type="button" aria-pressed="false" data-level="light">轻盈</button>
        <button type="button" aria-pressed="true" data-level="storm">风暴</button>
      </div>
    </div>
    <button class="grow" type="button" aria-disabled="true">重新长出来</button>
    <span role="status" class="sr" aria-live="polite"></span>
  </footer>
</section>`;

  const W=496, H=206, soil=185, tau=Math.PI*2;
  const clamp=(n,low=0,high=1)=>n<low?low:n>high?high:n;
  const smooth=t=>{t=clamp(t);return t*t*(3-2*t)};
  const randFrom=seed=>()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  const little=new Uint8Array(new Uint32Array([1]).buffer)[0]===1;
  function color(hex,a=255){
    const n=parseInt(hex,16);
    return little?(a<<24)|(n&255)<<16|(n&65280)|(n>>>16):n<<8|a;
  }
  const palette=line=>line.trim().split(/ +/).map(h=>color(h));
  // Shadow, midtones, sunlit edge. Each species uses a different light ramp.
  const foliage=[
    palette('812e49 9f3451 b84362 ce5670 da6b84 e9899c f19fac fab7be ffcbd0 ffdfdd ffefe7 fff8ee'),
    palette('102817 18371b 214822 2f5923 426f25 5a8629 739e30 8bb439 a2c846 bbd959 d4e87b eaf49e'),
    palette('732c26 933521 aa4325 be5128 d4682d e58036 f09746 f9ac54 ffbe68 ffd17f ffe2a2 fff0c5')
  ];
  const bark=[
    palette('2d1720 402128 53282a 6e3531 914d44 b9725d'),
    palette('152716 28321b 3e4221 594930 76603a 947b43'),
    palette('29171c 3d1f20 572724 703529 934930 bd7446')
  ];
  const floorColors=[
    palette('f6dad9 efbec4 eaa3ad d7768c ba556f 974450'),
    palette('e0e8b0 c2d27e 94b65c 658934 426727 24431e'),
    palette('f9dfb3 fbcb86 f6ab58 df803d b95731 893b2b')
  ];
  // Small leaf patterns are relative palette steps with a transparent surrounding area.
  // Mirror variants retain a stepped pixel edge even on a high density display.
  function cut(pattern){
    const lines=pattern.split('/'),w=Math.max(...lines.map(s=>s.length)),h=lines.length,ink=[];
    for(let y=0;y<h;y++)for(let x=0;x<lines[y].length;x++){
      const c=lines[y][x];
      if(c!=='.')ink.push([x-(w>>1),y-(h>>1),Number(c)-2]);
    }
    return ink;
  }
  const patterns=[
    ['.23/222/11.','..32/.332/221./1...','.3.3./33232/.222./.11..','..32/322./21..','.33./3223/.221/..1.','..3../.232./33223/.212./.1.1.','.33/221','3.2./2223/.11.'],
    ['..3/.32/21.','...3/.332/221./1...','32./.22/..1','..33/.322/211.','...3/3.32/2321/.21.','..33/..22/.221/21..','..3./.322/21..','32/.2'],
    ['..3../3.3.3/.323./22221/..1..','..3.../3.32.3/23232./.22121/..1...','...3.../.3.32.3/.23232./3222212/..211../...1...','.3.3./33232/.222./2.11.','..3/332/.21','..3./3.23/322./.11.','...3./.3.32/3322./.211.','..32/.321/21..'],
    ['2','23','.3/2.','23/1.','..3/22.','22','32/.1']
  ].map(list=>list.map(cut));
  const leafStamps=foliage.map((p,k)=>{
    const build=sh=>[1,-1].map(sign=>Array.from({length:12},(_,i)=>{
      const list=[];
      for(const [x,y,v] of sh)list.push(y*W+x*sign,p[clamp(i+v,0,11)]);
      return list;
    }));
    return [patterns[k].map(build),patterns[3].map(build)];
  });
  // Integer rasterizer, same grid for branches, specks, shadows and airborne petals.
  function createRenderer(ctx){
    const data=ctx.createImageData(W,H),screen=new Uint32Array(data.data.buffer);
    const land=new Uint32Array(W*H);
    let buf=land,owner=0;
    const hit=new Uint16Array(W*H);
    function dot(x,y,c){
      x=Math.round(x);y=Math.round(y);
      if(x>=0&&x<W&&y>=0&&y<H){const ix=y*W+x;buf[ix]=c;if(owner)hit[ix]=owner}
    }
    function stamp(x,y,s){
      x=Math.round(x);y=Math.round(y);
      if(x<4||x>=W-4||y<4||y>=H-4)return;
      const ix=x+y*W;
      for(let i=0;i<s.length;i+=2){const j=ix+s[i];buf[j]=s[i+1];if(owner)hit[j]=owner}
    }
    function ground(){
      const R=randFrom(51779);
      for(const [i,cx,half,dense] of [[0,83,49,17],[1,235,64,47],[2,386,72,23]]){
        const shades=floorColors[i];
        for(let dx=-half;dx<=half;dx++){
          const f=1-Math.abs(dx)/half, y=soil+Math.round(R()*1.4-.65);
          const thickness=1+Math.floor(f*(1.7+1.9*R()));
          for(let v=0;v<thickness;v++){
            if(R()<f+.61)dot(cx+dx,y+v,shades[Math.floor((thickness-v)*.49+R()*.95)]);
          }
          if(Math.abs(dx)<dense||R()<.34*f)dot(cx+dx,y-1,shades[2+Math.floor(2*R())]);
          if(R()<.21)dot(cx+dx,soil+3+Math.floor(2*R()),shades[0]);
        }
        const small=leafStamps[i][1];
        for(let n=0;n<(i===2?192:121);n++){
          const dx=(R()+R()-1)*half*1.3;
          const x=cx+dx,y=soil+(R()+R()-1)*5+.3;
          if(x<W-6&&x>=6&&Math.abs(dx)<half+12)
            stamp(x,y,small[Math.floor(R()*small.length)][n%2][Math.floor(3+R()*6)]);
        }
        for(let n=0;n<(i===1?45:13);n++){
          const x=cx+(R()-.5)*dense*2.3,y=soil+R()*2-1;
          let side=R()<.5?-1:1;
          for(let j=0;j<1+Math.floor(R()*4);j++){
            dot(x+j*side*.45,y-j,shades[j?3:4]);
            if(j===2)dot(x+j*side*.45+side,y-j,shades[2]);
          }
        }
      }
    }
    ground();
    buf=screen;
    // Fade an individual fallen leaf over the existing bed, without erasing
    // the pixels underneath it or making loose leaves intercept pointer events.
    const alphaShift=little?24:0;
    function fade(x,y,shape,opacity){
      if(opacity>.985){stamp(x,y,shape);return}
      x=Math.round(x);y=Math.round(y);
      if(opacity<=0||x<4||x>=W-4||y<4||y>=H-4)return;
      const base=y*W+x;
      for(let j=0;j<shape.length;j+=2){
        const k=base+shape[j],over=shape[j+1],under=screen[k];
        const bg=((under>>>alphaShift)&255)*(1-opacity)/255;
        const a=opacity+bg;
        let pixel=Math.round(a*255)<<alphaShift;
        for(let shift=0;shift<=24;shift+=8){
          if(shift===alphaShift)continue;
          pixel|=Math.round((((over>>>shift)&255)*opacity+((under>>>shift)&255)*bg)/a)<<shift;
        }
        screen[k]=pixel;
      }
    }
    return {dot,stamp,fade,hit,mark(id){owner=id},
      begin(){owner=0;screen.set(land);hit.fill(0)},end(){ctx.putImageData(data,0,0)}};
  }

  // The three silhouettes are drawn in local (offset, height above soil) coordinates.
  // Each stroke is a chain of tapered wood sections. Side shoots begin at an existing fork.
  function makePlant(type,origin,top,seed){
    const random=randFrom(seed),nodes=[],leaves=[],planes=[[],[]],roots=[];
    const name=['樱花树','灌木','枫树'][type],paint=bark[type];
    const pick=a=>a[Math.floor(random()*a.length)];
    const root={x:origin,y:soil,u:0,h:0,width:[12,6,16][type],angle:0,parent:null,dx:0,dy:0,ax:0,ay:0,depth:0};
    function shoot(parent,...path){
      let p=parent;
      const fork=[];
      for(let i=0;i<path.length;i+=3){
        const u=path[i],h=path[i+1],width=path[i+2],du=u-p.u,dv=p.h-h;
        const len=Math.hypot(du,dv)||1, twist=random()*tau;
        const start=i===0&&p!==root?Math.min(p.width,width*1.45+.26):p.width;
        const n={parent:p,u,h,x:origin+u,y:soil-h,du,dv,len,width,start,twist,
          angle:0,dx:0,dy:0,vx:0,vy:0,ax:0,ay:0,depth:p.depth+len,
          spring:14+random()*5+3*h/top, grip:0,grain:Math.floor(997*random())};
        nodes.push(n);fork.push(n);p=n;
      }
      return fork;
    }
    // Each crown is composed of scores of irregular sprays. The direction of light
    // is shared across them. A spray binds to the nearest living twig, not an image.
    function crown(layer,spec){
      for(const [cx,ch,rx,ry,value,slope=0] of spec){
        const orientation=random()*tau,shape=random()*tau;
        const total=Math.ceil(rx*ry*[.124,.186,.118][type]);
        for(let k=0;k<total;k++){
          const a=k*2.399963+orientation;
          const r=Math.sqrt((k+.3)/total)*(.97+.10*Math.cos(3*a+shape)+.07*Math.sin(5*a+orientation));
          const nx=r*Math.cos(a),ny=r*Math.sin(a);
          const u=cx+nx*rx+random()*3.5-1.75;
          const h=ch+ny*ry+nx*slope+random()*3.3-1.65;
          let node=root,dist=Infinity;
          for(const n of nodes){
            const d=(n.u-u)**2+(n.h-h)**2+n.width*2;
            if(d<dist){node=n;dist=d}
          }
          const phase=random()*tau,tuft={node,u,h,x:origin+u,y:soil-h,phase,
            offX:u-node.u,offY:node.h-h,r:r,leaves:[],spin:0};
          const illumination=value+ny*1.36+nx*.72+(random()-.48)*1.64+Math.sin(u*.22+h*.18)*.42;
          const count=type===1?10:8+Math.floor(random()*3);
          const lean=(random()-.5)*.92;
          for(let j=0;j<count;j++){
            const f= j===0?0:Math.sqrt(random()),az=j*2.4+phase+random()*.56;
            const small=j===count-1||random()<(type===1 ? .09 : .14);
            const dx=Math.sin(az)*f*(small?7.9:5.3);
            const dh=Math.cos(az)*f*(small?5.9:4.35)+dx*lean;
            const shade=clamp(Math.round(illumination+dh*.24+dx*.09+(random()-.48)*1.46),0,11);
            const ink=pick(leafStamps[type][small?1:0])[Math.floor(random()*2)];
            const leaf={tuft,x:dx,y:-dh,tone:shade,ink,phase:random()*tau,
              small:pick(leafStamps[type][1])[j%2][shade],wave:Math.floor(random()*128),
              open:true};
            tuft.leaves.push(leaf);leaves.push(leaf);
            
          }
          tuft.leaves.sort((a,b)=>b.y-a.y);
          planes[layer].push(tuft);
        }
      }
    }

    if(type===0){
      // Yoshino cherry. The dark trunk opens into an off-centre fan.
      const t=shoot(root, -1,9,9, 1,24,7, 0,37,6, -5,50,4.8, -9,66,4, -11,79,3.1, -16,93,2.3, -17,107,1.6, -24,120,.95, -23,131,.6);
      const l=shoot(t[3], -16,62,3.5, -31,70,2.6, -39,79,1.9, -50,81,1.2, -60,88,.65);
      shoot(l[1], -32,82,1.7, -37,95,1.3, -47,104,.7);
      shoot(l[2], -48,74,1.3, -55,64,.7);
      shoot(l[0], -19,72,1.55, -24,86,.75);
      const hi=shoot(t[6], -28,101,1.8, -36,113,1.3, -40,125,.6);
      shoot(hi[0],-40,103,1.1,-53,101,.65);
      shoot(t[7], -9,115,1.1, -8,128,.75, -13,139,.55);
      const r=shoot(t[1], 10,33,4.4, 21,36,3.3, 29,43,2.6, 45,45,1.8, 55,52,1);
      shoot(r[2], 34,54,1.7, 33,65,1.15, 42,76,.55);
      shoot(r[1], 17,47,2.1, 19,59,1.1, 16,65,.55);
      const c=shoot(t[3], 4,62,3.6, 8,76,3, 21,88,2.2, 24,102,1.6, 37,111,.85, 46,113,.55);
      shoot(c[1], 4,87,1.8, 12,102,1, 10,115,.6);
      shoot(c[2], 33,90,1.6, 47,100,.85);
      const a=shoot(c[0], 17,71,2.5, 29,72,2.1, 44,80,1.6, 55,79,.65);
      shoot(a[1], 40,66,1.4, 55,67,1, 61,75,.55);
      shoot(t[5], -2,92,1.45, -6,101,.6);
      roots.push([-13,2,6],[10,1,4],[-6,1,9],[6,0,8]);
      crown(0,[
        [-44,73,14,13,3.6,4],[-25,71,18,15,2.8,-4],[-18,58,14,10,3.7,-7],
        [-44,96,17,16,4.9,2],[-29,113,21,16,4.3,-3],[-18,95,21,21,3.4,4],
        [-7,112,19,18,5.3,0],[9,93,22,17,3.7,3],[23,97,18,16,5.2,4],
        [7,71,19,13,2.8,6],[29,72,21,16,3.8,1],[47,72,14,13,4.8,1],
        [41,55,19,16,3.8,4],[33,44,13,10,4.7,0],[51,89,10,12,6.1,-4]
      ]);
      crown(1,[
        [-29,125,13,10,7.6,4],[-12,133,17,9,9.1,-2],[3,125,15,11,8.2,-5],
        [-23,114,15,9,5.5,-6],[-37,111,11,14,6.6,6],[-8,110,13,10,7.1,1],
        [-47,94,14,9,6.5,1],[-53,84,11,10,6.3,-2],[-49,71,12,7,4.9,-4],
        [-30,86,14,11,5.8,4],[-23,73,9,9,4.1,-4],[-12,90,10,11,6.6,-5],
        [-33,61,10,7,4.8,-5],[-18,55,7,6,5.6,0],
        [13,114,12,11,8.6,4],[28,108,15,12,8.4,1],[44,101,14,9,8.4,6],
        [42,89,15,10,6.6,-3],[18,91,13,9,5.7,-4],[4,81,10,10,5.5,-5],
        [29,77,14,13,7.4,2],[48,71,16,11,8.1,-2],[58,58,7,8,6.5,5],
        [16,61,9,8,4.5,-3],[38,59,11,9,5.9,2],[49,46,12,8,6.8,5],
        [34,37,9,7,5.6,3]
      ]);
    }else if(type===1){
      // A low evergreen shrub, compact in the shade, stepped along the sunward rim.
      const s=shoot(root, -4,11,4, -10,25,3, -14,42,2.3, -15,56,1.4,-20,69,.8);
      const west=shoot(s[0],-19,18,3,-31,28,2,-44,30,1,-48,40,.5);
      shoot(west[1],-30,41,1.2,-26,51,.7);
      shoot(s[2],-5,52,1.4,5,67,.65);
      const east=shoot(root,12,12,3,15,23,2.5,29,37,1.6,31,48,.6);
      shoot(east[1],7,35,1.8,9,49,1.1,19,58,.55);
      shoot(east[0],25,16,1.9,38,24,1.3,47,32,.55);
      shoot(root,-19,8,2,-35,9,1.2,-42,14,.6);
      crown(0,[
        [-33,21,17,17,1.4,2],[-17,29,24,24,1.2,2],[11,21,25,18,1.5,3],
        [30,22,18,16,2.6,-2],[1,10,32,8,1,1],[-23,12,20,10,1.3,-1],
        [-10,50,24,17,3.1,1],[11,43,21,22,3.5,-5]
      ]);
      crown(1,[
        [-39,28,13,12,2.9,2],[-31,43,12,12,3.7,7],[-20,58,15,10,5.5,5],
        [-14,68,9,6,6.7,-3],[1,59,18,11,6.6,-5],[18,52,16,10,6.9,-5],
        [31,44,14,10,7.9,-4],[39,31,12,10,6.3,-5],[47,21,8,7,6.7,4],
        [-19,40,10,10,3.6,3],[-5,44,12,9,4.5,-1],[11,37,14,11,5.3,-4],
        [25,29,9,8,5.2,4],[-35,15,13,9,1.8,0],[-15,19,9,11,2.7,2],
        [1,16,13,10,2.4,-2],[22,14,14,10,3.7,2],[38,11,10,7,4.6,3]
      ]);
    }else{
      // Japanese maple. Low crook in the trunk, wide lateral limbs, broken tiers.
      const t=shoot(root, 4,9,13, 8,18,10, 5,29,8.5, -1,40,6.2, -3,55,5.1, -10,67,4.4, -8,82,3.1, -16,93,2.2,-15,108,1.75,-21,123,1,-19,136,.6);
      const r=shoot(t[1], 17,26,5.3,24,39,4,39,41,2.9,52,51,2.2,65,53,1,72,59,.65);
      shoot(r[2],45,50,1.6,43,62,.9,54,70,.55);
      shoot(r[3],56,65,1.4,64,74,.7);
      const l=shoot(t[2], -10,32,5.1,-22,39,3.8,-40,43,2.75,-51,49,1.9,-66,47,1,-72,51,.5);
      shoot(l[2], -45,54,1.9, -56,61,1.25,-57,71,.65);
      shoot(l[1], -24,52,2, -37,63,1.3,-38,74,.65);
      const s=shoot(t[5],-22,74,3.2,-36,75,2.7,-49,84,1.9,-60,84,1.1,-63,93,.55);
      shoot(s[1],-33,86,1.4,-42,93,1.1,-44,104,.65);
      shoot(s[0],-26,88,1.5,-24,99,.75);
      const y=shoot(t[7],-29,102,2,-34,113,1.35,-45,119,.7);
      shoot(y[1],-32,126,.8,-36,132,.45);
      const a=shoot(t[4],9,69,3.9,15,86,3,27,99,2.35,26,114,1.4,34,125,.7);
      shoot(a[1], 6,101,2.1,8,112,1.4,0,127,.7);
      shoot(a[2],41,102,1.7,49,110,.8);
      const low=shoot(t[3],13,45,4,22,59,3.4,36,67,2.4,41,81,1.7,54,87,1,62,84,.6);
      shoot(low[1],31,58,1.7,42,61,.95);
      shoot(low[2], 51,73,1.45,63,72,.85);
      shoot(t[8],-4,118,1.1,-6,133,.7);
      roots.push([-14,1,8],[-8,1,11],[13,1,6],[7,0,8]);
      crown(0,[
        [-45,58,18,11,3.2,3],[-23,57,14,13,3.8,4],[-39,76,19,11,3.9,-4],
        [-16,84,20,16,3.2,8],[-24,106,16,16,4.4,-4],[-6,109,17,19,5.1,-5],
        [17,87,20,16,3.6,5],[31,103,17,10,4.9,-1],[40,72,17,14,4.3,-6],
        [54,61,18,12,5,1],[11,62,19,16,3.4,5],[29,53,15,9,3,0],
        [-60,51,11,8,4.3,-2]
      ]);
      crown(1,[
        [-28,122,13,11,6.8,3],[-15,132,11,10,8,0],[2,127,14,11,8.9,-5],
        [-1,111,13,13,6.2,-5],[-35,110,12,9,6.5,-3],[-44,96,10,8,6.3,4],
        [-23,89,11,13,4.9,1],[-8,93,12,9,5.6,4],[-54,83,12,10,6.4,3],
        [-39,79,11,9,4.8,-2],[-29,68,13,9,5.1,0],[-56,63,13,9,6,4],
        [-66,53,11,8,6.6,3],[-46,48,10,8,5.6,-3],[-23,49,14,8,4.8,4],
        [17,113,12,11,6.7,3],[30,119,10,9,7.2,-6],[40,108,11,10,6.9,-5],
        [47,96,12,8,7.7,5],[27,92,12,10,5.7,-5],[3,79,12,10,5.9,-5],
        [10,66,11,10,5.9,-5],[26,70,14,12,6,3],[43,76,13,9,6.4,1],
        [58,71,12,8,8.2,-4],[67,57,12,9,8.2,3],[51,51,15,9,6.8,-6],
        [35,45,10,6,6.6,3]
      ]);
    }
    return prepare({type,name,origin,top,root,nodes,planes,roots,leaves,paint,random});
  }

  // Shade along the moving normal, with a stable grain across frames.
  function wood(p,renderer){
    const {dot}=renderer,ink=p.paint;
    renderer.mark(p.nodes[0].id);
    for(const [end,rise,join] of p.roots){
      const sign=Math.sign(end);
      for(let x=0;x<=Math.abs(end);x++){
        const hi=rise+Math.floor(join*(1-x/Math.abs(end))**2);
        for(let y=0;y<hi;y++)dot(p.origin+sign*x,soil-y,ink[y===hi-1?3:(x+y)%6===1?2:1]);
      }
    }
    for(const n of p.nodes){
      renderer.mark(n.id);
      const a=n.parent,dx=n.x-a.x,dy=n.y-a.y,dist=Math.hypot(dx,dy)||.1;
      const steps=Math.ceil(dist*1.45),sx=-dy/dist,sy=dx/dist;
      for(let j=0;j<=steps;j++){
        const f=j/steps;
        const cx=a.x+dx*f,cy=a.y+dy*f;
        const radius=(n.start+(n.width-n.start)*f)*.5;
        if(radius<.81){
          dot(cx,cy,ink[radius<.49?2:1]);continue;
        }
        const x0=Math.ceil(cx-radius),x1=Math.floor(cx+radius);
        const y0=Math.ceil(cy-radius),y1=Math.min(soil,Math.floor(cy+radius));
        for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
          const u=x-cx,v=y-cy;
          if(u*u+v*v>radius*radius)continue;
          const fside=(u*sx+v*sy)/radius;
          let c=fside<-.54?0:fside<.08?1:fside<.54?2:3;
          const hash=((Math.floor(fside*5)*57+n.grain+Math.floor(f*4)*13)&31);
          if(hash<5)c--;if(hash>28)c++;
          if(radius>1.85&&fside>.76&&j>steps*.25)c++;
          dot(x,y,ink[clamp(c,0,5)]);
        }
      }
    }
    renderer.mark(0);
    // A few grass tips cross the trunk, tying the roots to the ground line.
    for(let q=-11;q<=11;q++){
      const h=(q*q*7+q*23+67+(p.type+1)*11)%13;
      const x=p.origin+q;
      if(h<8)dot(x,soil,floorColors[p.type][h%4+1]);
      if(h<3)dot(x+1,soil-1,foliage[p.type][6]);
      if(h<2)dot(x+2,soil-2,foliage[p.type][8]);
    }
  }

  // Branches shelter neighbouring sprays. Both front and rear foliage take
  // part in abscission, so gaps really open instead of showing a second canopy.
  const shelter=[
    [[21,88,25,26],[42,61,19,15],[8,106,13,18],[27,45,11,10]],
    [[10,45,13,24],[26,21,23,13],[-5,16,11,12],[32,39,10,10]],
    [[-22,102,20,31],[-7,77,16,20],[19,64,31,14],[45,59,18,12]]
  ];
  function prepare(p){
    p.sprays=p.planes.flat();
    p.count=p.leaves.length;
    p.lost=0;p.cursor=0;p.wind=0;p.swing=0;p.swingSpeed=0;
    p.startLoss=0;p.wave=0;p.swish=0;p.dust=0;
    const R=p.random;
    for(const n of p.nodes){
      n.joint=0;n.speed=0;n.stretch=0;n.radial=0;n.held=false;
      n.soft=clamp(1-n.width/11);
      n.compliance=(.066+.88*n.soft*n.soft)*clamp(n.len/12,.35,1.4);
      n.limit=.083+.29*n.soft;
      n.branches=0;
      if(n.parent!==p.root)n.parent.branches++;
    }
    p.root.bend=0;
    for(const s of p.sprays){
      const d=Math.min(...shelter[p.type].map(([x,h,w,v])=>((s.u-x)/w)**2+((s.h-h)/v)**2));
      s.rank=Math.sqrt(d)+.15*s.r+.08*Math.sin(s.h*.38+s.u*.19)
        +.12*Math.sin(s.u*.31-s.h*.04)+.16*R();
      s.lost=false;s.growth=1;s.bud=0;s.speedX=0;s.speedY=0;
      s.vigor=.5+R()*.5;s.lag=R()*.38;
      s.length=Math.hypot(s.offX,s.offY);
      for(const leaf of s.leaves)leaf.birth=R()*.51;
    }
    p.order=p.sprays.slice().sort((a,b)=>b.rank-a.rank);
    return p;
  }

  function garden(shadow){
    const $=k=>shadow.querySelector(k);
    const canvas=$('canvas'),renderer=createRenderer(canvas.getContext('2d',{alpha:true}));
    const sw=$('.switch'),modes=$('.modes'),grow=$('.grow'),status=$('[role="status"]');
    const choices=Array.from(modes.querySelectorAll('button'));
    const sock=Array.from(shadow.querySelectorAll('.cloth path')),hem=$('.hem'),tie=$('.tie');
    const plants=[makePlant(0,83,145,9043),makePlant(1,235,78,1239),makePlant(2,385,147,15657)];
    const map=[null],air=[],bed=[],height=new Float32Array(W),wave=new Float32Array(128);
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const events=new AbortController(),listen=(o,k,f)=>o.addEventListener(k,f,{signal:events.signal});
    let time=0,weather=false,mode='storm',windAt=0,growing=false,lastBud=0,autoAt=Infinity;
    let raf=0,previous=0,handle=null,focus=1,inView=true,disposed=false;
    let settle=0,showKey=false,observer=null,sockFrame=-1,buttonPhase='';
    const calm=()=>motion.matches ? .29 : 1;
    const missing=()=>plants.some(p=>p.lost>0);
    for(const p of plants){
      for(const n of p.nodes){
        n.id=map.length;map.push({kind:'wood',p,n});
      }
      for(const s of p.sprays){
        s.id=map.length;map.push({kind:'leaf',p,n:s.node,s});
      }
    }

    function windsock(){
      // Five linked fabric panels droop from a fixed ring when the air is calm.
      const force=clamp(plants[0].wind),t=Math.floor(time*16);
      if(t===sockFrame)return;
      sockFrame=t;
      const edge=[];
      let x=8,y=8;
      for(let j=0;j<=5;j++){
        const angle=(1.19-force*1.11)*(.68+j*.104)+force*.14*Math.sin(time*8-j*1.14)*calm();
        const d=3.58-j*.38;
        const nx=Math.sin(angle)*d,ny=Math.cos(angle)*d;
        edge.push([Math.round(x+nx)+' '+Math.round(y-ny),Math.round(x-nx)+' '+Math.round(y+ny)]);
        x+=4.85*Math.cos(angle);y+=4.85*Math.sin(angle);
      }
      tie.setAttribute('d','M'+edge[0][0]+'L3 5 '+edge[0][1]);
      hem.setAttribute('d','M'+edge[0][0]+'L'+edge[0][1]);
      for(let i=0;i<5;i++)sock[i].setAttribute('d','M'+edge[i][0]+'L'+edge[i+1][0]+' '+edge[i+1][1]+' '+edge[i][1]+'Z');
    }
    function controls(){
      const phase=growing?'growing':missing()?'ready':'full';
      if(phase===buttonPhase)return;
      buttonPhase=phase;
      grow.textContent=growing?'生长中…':'重新长出来';
      grow.toggleAttribute('data-growing',growing);
      grow.setAttribute('aria-disabled',String(phase!=='ready'));
    }
    function setWeather(on,next=mode){
      if(on&&growing)finishGrowth();
      if(weather===on&&mode===next)return;
      mode=next;weather=on;windAt=time;
      sw.setAttribute('aria-checked',String(on));
      modes.dataset.mode=mode;
      for(const b of choices)b.setAttribute('aria-pressed',String(b.dataset.level===mode));
      for(const p of plants)p.startLoss=p.lost;
      status.textContent=on?(mode==='storm'?'风暴来了。':'轻风吹过树梢。'):'风停了。';
      autoAt=on?Infinity:time+6;
      settle=Math.max(settle,time+2.1);wake();
    }

    // Eight-second pressure waves pass across the grove. The same envelope drives
    // branch drag, flying leaves and the windsock. Neither the wind nor the loss
    // budget depends on the display frame rate.
    function gust(p){
      if(!weather)return 0;
      const age=time-windAt-p.type*.34;
      if(age<=0)return 0;
      const phase=age%8;
      const crest=(at,width)=>Math.exp(-(((phase-at)/width)**2));
      const swell=.29+.7*crest(1.31,.66)+.58*crest(3.56,.82)+.8*crest(5.97,.94);
      const ripples=.046*Math.sin(age*7.4)+.034*Math.sin(age*3.7);
      return smooth(age/.8)*(swell+ripples)*(mode==='storm'?1:.39);
    }
    function thin(p){
      if(!weather||growing)return;
      const age=time-windAt-p.type*.34;
      const fronts=.28*smooth((age-.22)/1.96)+.32*smooth((age-2.25)/2.42)+.40*smooth((age-4.52)/2.85);
      const budget=Math.floor(p.count*(mode==='storm'?2/3:.115));
      const goal=p.startLoss+Math.max(0,budget-p.startLoss)*fronts;
      while(p.lost<goal&&p.cursor<p.order.length){
        const s=p.order[p.cursor++];
        if(!s.lost)detach(p,s,'wind',0,0);
      }
    }

    // Damped relative rotations give a connected chain all the way to the root.
    // Local bending, whole-tree oscillation, and air pressure are independent.
    function forward(p){
      const wind=p.wind*calm();
      const lean=wind*(p.type===1 ? .208:.223)+p.swing;
      const ripple=wind*.038;
      for(const n of p.nodes){
        const a=n.parent,h=clamp(n.h/p.top);
        n.bend=a.bend+n.joint;
        const drift=h*(lean+ripple*Math.sin(time*6.8-n.depth*.054)+ripple*n.soft*Math.sin(time*10+n.twist));
        n.angle=clamp(n.bend+drift,-1.12,1.12);
        const cs=Math.cos(n.angle),sn=Math.sin(n.angle);
        const len=1+n.stretch;
        n.x=a.x+(n.du*cs-n.dv*sn)*len;
        n.y=Math.min(soil,a.y+(n.dv*cs+n.du*sn)*len);
      }
    }

    // Solve the position of the actual contact point, including points between
    // joints. The weighted inverse Jacobian lets young twigs yield before the trunk.
    function pull(h,dt){
      const n=h.n,a=n.parent,t=h.along;
      const ex=h.anchorX+h.dx-(a.x+(n.x-a.x)*t);
      const ey=h.anchorY+h.dy-(a.y+(n.y-a.y)*t);
      const tx=a.x+(n.x-a.x)*t,ty=a.y+(n.y-a.y)*t;
      let xx=9,yy=9,xy=0;
      for(const j of h.chain){
        const w=j.compliance;
        j.jx=j.parent.y-ty;j.jy=tx-j.parent.x;
        const f=j===n?t:1;
        j.sx=(j.x-j.parent.x)*f;j.sy=(j.y-j.parent.y)*f;
        xx+=w*(j.jx*j.jx+.17*j.sx*j.sx);
        xy+=w*(j.jx*j.jy+.17*j.sx*j.sy);
        yy+=w*(j.jy*j.jy+.17*j.sy*j.sy);
      }
      const det=xx*yy-xy*xy,gain=(1-Math.exp(-51*dt))/det;
      const qx=(ex*yy-ey*xy)*gain,qy=(ey*xx-ex*xy)*gain;
      for(const j of h.chain){
        const amount=j.compliance*(j.jx*qx+j.jy*qy);
        const old=j.joint;
        j.joint=clamp(j.joint+clamp(amount,-.083,.083),-j.limit,j.limit);
        j.stretch=clamp(j.stretch+.17*j.compliance*(j.sx*qx+j.sy*qy),-.098,.115);
        j.speed=j.speed*.68+clamp((j.joint-old)/dt,-3,3)*.32;
      }
      forward(h.p);
    }
    function physics(p,dt){
      p.wind+=(gust(p)-p.wind)*(1-Math.exp(-dt*5.2));
      const low=motion.matches;
      const sh=p.type===1?14:11.8;
      p.swingSpeed+=(-sh*sh*p.swing-(low?2.04:.64)*sh*p.swingSpeed)*dt;
      p.swing=clamp(p.swing+p.swingSpeed*dt,-.215,.215);
      p.swish*=Math.exp(-dt*3.15);
      const dragging=handle&&handle.p===p&&handle.kind==='wood'&&handle.moved;
      for(const n of p.nodes){
        if(dragging&&n.held){
          n.joint*=Math.exp(-.66*dt);n.stretch*=Math.exp(-1.35*dt);
          continue;
        }
        const f=n.spring*.88;
        n.speed-=dt*(n.joint*f*f+n.speed*f*(low?2.1:.63));
        n.joint=clamp(n.joint+n.speed*dt,-n.limit,n.limit);
        n.radial-=dt*(n.stretch*375+n.radial*(low?39:18));
        n.stretch=clamp(n.stretch+n.radial*dt,-.11,.12);
      }
      forward(p);
      if(dragging)pull(handle,dt);
    }

    // Restrict the displacement as a unit at the canvas edge. Keeping the
    // root fixed avoids clipped crowns when a branch is pulled against a gust.
    function positions(p,dt){
      let fit=1;
      const airForce=p.wind*calm();
      const rattle=airForce+p.swish;
      for(const s of p.sprays){
        const n=s.node;
        const f=clamp(s.h/p.top,.12,1);
        const ripple=wave[(s.leaves[0].wave+27)&127];
        const twist=n.angle+rattle*ripple*.052;
        s.cs=Math.cos(twist);s.sn=Math.sin(twist);
        s.nextX=n.x+s.offX*s.cs-s.offY*s.sn+f*(airForce*2.8+rattle*ripple*1.46);
        s.nextY=n.y+s.offY*s.cs+s.offX*s.sn+rattle*(.63*ripple+.56);
        if(s.lost)continue;
        const x0=p.origin+s.u,y0=soil-s.h;
        if(s.nextX<10&&x0>10)fit=Math.min(fit,(x0-10)/(x0-s.nextX));
        if(s.nextX>W-10&&x0<W-10)fit=Math.min(fit,(W-10-x0)/(s.nextX-x0));
        if(s.nextY<10&&y0>10)fit=Math.min(fit,(y0-10)/(y0-s.nextY));
      }
      if(fit<1){
        for(const n of p.nodes){
          n.x=p.origin+n.u+(n.x-p.origin-n.u)*fit;
          n.y=soil-n.h+(n.y-soil+n.h)*fit;
        }
      }
      for(const s of p.sprays){
        const nx=p.origin+s.u+(s.nextX-p.origin-s.u)*fit,ny=soil-s.h+(s.nextY-soil+s.h)*fit;
        s.speedX=dt?clamp((nx-s.x)/dt,-150,150):0;
        s.speedY=dt?clamp((ny-s.y)/dt,-115,115):0;
        s.x=nx;s.y=ny;
      }
    }
    function twigs(p){
      // Short fine branchlets remain visible in the gaps opened by the storm.
      const {mark,dot}=renderer;
      for(const s of p.sprays){
        if(s.length<6||s.lost||s.growth<.15)continue;
        const n=s.node;
        mark(n.id);
        const dx=s.x-n.x,dy=s.y-n.y,steps=Math.ceil(Math.max(Math.abs(dx),Math.abs(dy)));
        const bow=Math.sin(s.phase)*1.33;
        for(let j=0;j<steps;j++){
          const f=j/steps,b=bow*f*(1-f)*4;
          dot(n.x+dx*f+b,n.y+dy*f+b*.54,p.paint[f>.72?3:2]);
        }
      }
      mark(0);
    }
    function paintPlane(p,layer){
      const {stamp,mark,dot}=renderer;
      const movement=p.wind*calm()+p.swish;
      for(const s of p.planes[layer]){
        if(s.lost||s.growth<=0)continue;
        mark(s.id);
        const f=movement*(.3+clamp(s.h/p.top)*.66);
        for(const l of s.leaves){
          const unfold=s.growth===1?1:smooth((s.growth-l.birth)/(1-l.birth));
          if(unfold<=.01)continue;
          const flutter=wave[l.wave]*f;
          const px=s.x+(l.x*s.cs-l.y*s.sn)*unfold+flutter;
          const py=s.y+(l.x*s.sn+l.y*s.cs)*unfold+wave[(l.wave+37)&127]*f*.76;
          l.px=px;l.py=py;
          if(unfold<.26)dot(px,py,foliage[p.type][Math.min(11,l.tone+2)]);
          else if(unfold<.73)stamp(px,py,l.small);
          else stamp(px,py,l.ink[clamp(l.tone+(flutter>.72?1:flutter<-.72?-1:0),0,11)]);
        }
      }
      mark(0);
    }

    // A spray carries a small fan of overlapping painted cells. Removal takes
    // it out of the live plant, and its own colours and velocity enter the air.
    function detach(p,s,cause,xPush,yPush){
      if(s.lost||growing)return;
      const R=p.random,k=p.type,breeze=cause==='wind',light=k===0,scale=calm();
      s.lost=true;s.growth=0;p.lost+=s.leaves.length;
      const count=breeze?(1+(R()<(light ? .54:.26)?1:0)):(cause==='tap'?5:3)+Math.floor(R()*3);
      const stamps=leafStamps[k];
      for(let j=0;j<count;j++){
        const l=s.leaves[Math.floor(R()*s.leaves.length)];
        const a=R()*tau;
        const size=R(),spark=j>0||size<(breeze ? .54:.18);
        const baseSpeed=breeze?20+R()*19:13+R()*29;
        const x=l.px??s.x,y=l.py??s.y;
        const vx=s.speedX*.33+xPush+(breeze?(p.wind*49+7):0)+Math.cos(a)*baseSpeed;
        const vy=s.speedY*.27+yPush+Math.sin(a)*baseSpeed*.78-(breeze?4:22);
        const face=stamps[0][Math.floor(R()*stamps[0].length)];
        const tiny=stamps[1][1+Math.floor(R()*(stamps[1].length-1))];
        const tone=clamp(l.tone+(k===1?0:1),2,10);
        air.push({
          k,x,y,vx:vx*scale,vy:vy*scale,weight:(light?102:k===1?152:133)+R()*68,
          drag:1.26+R()*.61,swirl:3.4+R()*3.8,phase:a,spin:(4.4+R()*6)*(R()<.5?-1:1),
          turn:R()*tau,depth:R()*5-1.7,age:0,tone,spark,face,tiny,
          rear:breeze&&R()<.31,skid:0,hop:R()>.57,fadeAt:Infinity
        });
      }
    }
    function disturbed(){
      autoAt=weather?Infinity:time+5.8;
      settle=Math.max(settle,time+1.85);
    }
    function scatter(p,x,y,count,cause,pushX=0,pushY=0){
      if(growing)return;
      // A few coherent clusters peel from the outward side of the nearest twig.
      // A second tap at the same point works progressively inwards.
      for(let n=0;n<count&&p.lost<p.count*.84;n++){
        let best=Infinity,target;
        for(const s of p.sprays){
          if(s.lost||s.y>soil-4)continue;
          const dx=s.x-x,dy=s.y-y;
          const score=dx*dx+dy*dy-53*s.r+Math.sin(s.phase+2*n)*21;
          if(score<best){target=s;best=score}
        }
        if(!target)break;
        const u=clamp((target.x-x)*2.4,-27,27);
        detach(p,target,cause,pushX+u,pushY-6);
      }
      disturbed();
    }
    function heapLevel(x){
      return Math.min(7.5,Math.sqrt(Math.max(0,height[clamp(Math.round(x),0,W-1)]))*1.17);
    }
    function deposit(b,dir){
      const center=Math.round(b.x);
      for(let i=-3;i<=3;i++){
        const x=center+i;
        if(x>=0&&x<W)height[x]=Math.max(0,height[x]+dir*(4-Math.abs(i))*(b.spark ? .062:.13));
      }
    }
    function settleLeaf(b){
      const R=plants[b.k].random;
      b.vx=b.vy=0;b.landed=time;
      b.turn=R()<.5?-1.55:1.55;
      b.fadeAt=growing?time+R()*.42:time+5.4+R()*7.6;
      b.fadeLength=.9+R()*1.6;
      b.y=soil+b.depth-heapLevel(b.x);
      deposit(b,1);bed.push(b);
    }
    function updateParticles(dt){
      // Compaction avoids splicing hundreds of entries in a single gust.
      let keep=0;
      for(const b of air){
        const p=plants[b.k],m=calm();
        b.age+=dt;
        const gust=p.wind*m,high=clamp((soil-b.y)/99);
        const eddy=Math.sin(time*3.6-b.x*.044+b.y*.018);
        const drift=gust*(.45+.55*high)*(89+23*eddy);
        const flutter=Math.sin(b.phase+b.age*b.swirl);
        const floor=soil+b.depth-heapLevel(b.x);
        if(b.skid>0){
          b.vx*=Math.exp(-dt*7.6);
          b.x+=b.vx*dt;
          b.y=floor-Math.abs(Math.sin((.24-b.skid)*17))*.8;
          b.skid-=dt;
          if(b.skid<=0){settleLeaf(b);continue}
        }else{
          b.turn+=b.spin*(.64+.63*gust)*dt;
          b.vx+=(1.86*(drift-b.vx)+flutter*46*m)*dt;
          b.vy+=(b.weight-b.drag*b.vy+Math.cos(b.turn)*24*m-22*gust*eddy)*dt;
          b.x+=b.vx*dt;
          b.y+=(b.vy+Math.sin(b.phase+b.age*6)*6*m)*dt;
          if(b.y>=floor&&b.vy>0){
            b.y=floor;
            if(b.hop&&b.vy>48&&m>.5){
              b.hop=false;b.vy*=-.19;b.vx*=.68;
            }else{
              b.vy=0;b.vx*=.60;b.skid=.22;
            }
          }
        }
        if(b.x<3||b.x>W-3||b.age>6.4||time>b.fadeAt+1.1)continue;
        air[keep++]=b;
      }
      air.length=keep;
      keep=0;
      for(const b of bed){
        if(time>b.fadeAt+b.fadeLength){deposit(b,-1);continue}
        b.y+=(soil+b.depth-heapLevel(b.x)-b.y)*Math.min(1,dt*8);
        bed[keep++]=b;
      }
      bed.length=keep;
      // After the largest gusts, a little of the fallen litter skims along
      // the soil. No new canopy leaves are spent once the loss target is met.
      if(weather&&bed.length>25&&!motion.matches){
        const p=plants[0];p.dust+=dt*p.wind*6;
        if(p.dust>=1){
          p.dust--;
          const i=Math.floor(p.random()*bed.length),b=bed[i];
          if(time-b.landed>.37&&b.x<W-27&&time<b.fadeAt){
            deposit(b,-1);bed[i]=bed[bed.length-1];bed.pop();
            b.vx=42+p.random()*47;b.vy=-26-p.random()*32;b.age=0;
            b.skid=0;b.hop=false;b.rear=false;
            b.fadeAt=time+1.2;air.push(b);
          }
        }
      }
    }

    function drawAir(rear){
      const {fade}=renderer;
      for(const b of air){
        if(b.rear!==rear)continue;
        const spin=Math.sin(b.turn),edge=clamp(Math.min(b.x-3,W-3-b.x)/13);
        const tone=clamp(b.tone+(spin<-.38?-1:spin>.42?1:0),0,11);
        const mask=b.spark||Math.abs(spin)<.32?b.tiny:b.face;
        const a=smooth(edge)*(1-smooth((time-b.fadeAt)/1.08));
        fade(b.x,b.y,mask[spin>0?0:1][tone],a);
      }
    }
    function paint(){
      const {begin,end,fade,dot}=renderer;
      begin();
      drawAir(true);
      for(const p of plants){
        twigs(p);paintPlane(p,0);wood(p,renderer);paintPlane(p,1);
      }
      for(const b of bed){
        const a=1-smooth((time-b.fadeAt)/b.fadeLength);
        const s=b.spark||b.depth<.5?b.tiny:b.face;
        fade(b.x,b.y,s[b.turn>0?1:0][b.tone],a);
      }
      drawAir(false);
      if(showKey){
        for(let i=0;i<4;i++)for(let j=-i;j<=i;j++)dot(plants[focus].origin+j,196+i,color('486644'));
      }
      end();windsock();controls();
    }
    function beginGrowth(){
      if(growing||!missing())return;
      if(weather)setWeather(false);
      autoAt=Infinity;growing=true;lastBud=time;
      const duration=motion.matches ? .32:2.65;
      for(const p of plants){
        for(const s of p.sprays){
          if(!s.lost)continue;
          // A staggered flush along the living twigs, from the inner branches
          // outwards. Each bud opens several individually delayed little leaves.
          const path=clamp(s.node.depth/(p.top*1.27));
          const radial=clamp(s.length/22);
          const wavefront=.39*path+.12*radial+.32*s.lag+.04*p.type;
          s.bud=time+duration*wavefront;
          s.span=duration*(.19+s.vigor*.16);
          lastBud=Math.max(lastBud,s.bud+s.span);
        }
      }
      for(const b of bed){
        b.fadeAt=Math.min(b.fadeAt,time+.68*plants[b.k].random());
        b.fadeLength=Math.min(1.09,b.fadeLength);
      }
      for(const b of air)b.fadeAt=Math.min(b.fadeAt,time+.46);
      status.textContent='新芽正沿着枝条长出来。';
      controls();wake();
    }
    function finishGrowth(){
      for(const p of plants){
        for(const s of p.sprays){s.lost=false;s.growth=1}
        p.lost=0;p.cursor=0;p.startLoss=0;
      }
      growing=false;autoAt=Infinity;
      status.textContent='花叶重新长满了。';
    }
    function flushBuds(){
      if(!growing)return;
      if(time>=lastBud){finishGrowth();return}
      for(const p of plants)for(const s of p.sprays){
        if(s.growth>=1||time<s.bud)continue;
        if(s.lost){s.lost=false;p.lost-=s.leaves.length}
        s.growth=smooth((time-s.bud)/s.span);
      }
    }

    // The hit buffer is written alongside visible bark and leaf pixels. Thus a
    // newly exposed twig can be caught, and falling petals never block it.
    function point(e){
      const r=canvas.getBoundingClientRect();
      return {x:(e.clientX-r.left)*W/Math.max(1,r.width),y:(e.clientY-r.top)*H/Math.max(1,r.height)};
    }
    function locate(at,touch=false){
      const x=Math.round(at.x),y=Math.round(at.y),radius=touch?11:6;
      let best=Infinity,hit=null;
      const hits=renderer.hit;
      for(let j=Math.max(0,y-radius);j<=Math.min(H-1,y+radius);j++){
        for(let i=Math.max(0,x-radius);i<=Math.min(W-1,x+radius);i++){
          const id=hits[j*W+i];if(!id)continue;
          const d=(x-i)**2+(y-j)**2;
          if(d>radius*radius)continue;
          const h=map[id];
          const score=d-(h.kind==='wood'?(touch?9:2.4):0);
          if(score<best){best=score;hit=h}
        }
      }
      return hit;
    }
    function impact(p,x,y,sign,amplitude=1){
      const power=amplitude*calm();
      for(const n of p.nodes){
        const dx=n.x-x,dy=n.y-y;
        const influence=Math.exp(-(dx*dx+dy*dy)/625);
        if(influence<.007)continue;
        // Project the outward impulse onto each joint's rotational direction.
        const r=Math.hypot(dx,dy)+6;
        const fx=dx/r+sign*.61,fy=dy/r-.28;
        const torque=(n.du*fy-n.dv*fx)/n.len;
        n.speed=clamp(n.speed+power*influence*torque*(1.8+4.4*n.soft),-7,7);
      }
      p.swingSpeed+=sign*power*.37;
      p.swish=Math.max(p.swish,power*.57);
    }
    function tap(p,x,y){
      const sign=x>=p.origin?-1:1;
      impact(p,x,y,sign);
      scatter(p,x,y,1+Math.floor(3*p.random()),'tap',sign*8,-5);
      wake();
    }
    function select(p){
      focus=p.type;canvas.setAttribute('aria-label','摇一摇'+p.name);
    }
    function down(e){
      if(handle||e.button!==0||e.isPrimary===false)return;
      const at=point(e),hit=locate(at,e.pointerType==='touch');
      if(!hit)return;
      e.preventDefault();e.stopPropagation();
      select(hit.p);showKey=false;
      const n=hit.n,a=n.parent,ux=n.x-a.x,uy=n.y-a.y;
      const along=clamp(((at.x-a.x)*ux+(at.y-a.y)*uy)/(ux*ux+uy*uy||1),.2,1);
      const chain=[];
      if(hit.kind==='wood')for(let j=n;j.parent;j=j.parent)chain.push(j);
      handle={...hit,at,last:at,lastTime:e.timeStamp,chain,along,anchorX:a.x+ux*along,anchorY:a.y+uy*along,
        moved:false,id:e.pointerId,dx:0,dy:0,travel:0,burstAt:-1,vx:0,vy:0};
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor='grabbing';
      wake();
    }
    function shakeLeaves(h,dx,dy,first){
      const p=h.p,force=calm();
      const dir=Math.sign(dx+.3*dy)||(h.at.x<p.origin?1:-1);
      // A leaf pull sends momentum through the entire plant, including sibling
      // limbs. It never becomes a branch grab if the caught leaf falls off.
      const push=clamp(dx*.086+dy*.038,-2.1,2.1)+(first?dir*1.44:0);
      p.swingSpeed=clamp(p.swingSpeed+push*force,-3.6*force,3.6*force);
      p.swish=Math.min(1.45*force,p.swish+Math.hypot(dx,dy)*.11*force);
      if(first||(h.travel>10&&time-h.burstAt>.069)){
        impact(p,h.last.x,h.last.y,dir,.47);
        scatter(p,h.last.x,h.last.y,first?3:2,'shake',clamp(h.vx*.21,-48,48),clamp(h.vy*.105,-27,13));
        const far=p.sprays[Math.floor(p.random()*p.sprays.length)];
        if(!far.lost)scatter(p,far.x,far.y,1,'shake',dir*24,-4);
        h.burstAt=time;h.travel=0;
      }
    }
    function move(e){
      const h=handle,at=point(e);
      if(!h){
        if(e.pointerType==='mouse'){
          const result=locate(at);
          canvas.style.cursor=result?(result.kind==='wood'?'grab':'pointer'):'default';
        }
        return;
      }
      if(h.id!==e.pointerId)return;
      e.preventDefault();e.stopPropagation();
      const u=at.x-h.at.x,v=at.y-h.at.y;
      if(!h.moved&&Math.hypot(u,v)<(e.pointerType==='touch'?4:2.45))return;
      const first=!h.moved;h.moved=true;
      const dt=clamp((e.timeStamp-h.lastTime)/1000,.006,.068);
      const dx=at.x-h.last.x,dy=at.y-h.last.y;
      h.vx=.36*h.vx+.64*dx/dt;h.vy=.36*h.vy+.64*dy/dt;
      h.lastTime=e.timeStamp;h.last=at;
      h.travel+=Math.hypot(dx,dy);
      if(h.kind==='leaf'){
        shakeLeaves(h,dx,dy,first);
      }else{
        if(first)for(const n of h.chain)n.held=true;
        const cap=(h.p.type===1?20:32)*(motion.matches ? .67:1);
        const ratio=Math.min(1,cap/(Math.hypot(u,v)||1));
        h.dx=ratio*u;h.dy=ratio*v;
        // Respond to the first pull even if the pointer is released between frames.
        if(first)pull(h,1/90);
        if(h.travel>=19&&time-h.burstAt>.15){
          scatter(h.p,h.anchorX+h.dx,h.anchorY+h.dy,1,'branch',clamp(h.vx*.2,-42,42),-4);
          h.burstAt=time;h.travel=0;
        }
      }
      wake();
    }
    function release(e){
      const h=handle;
      if(!h||e.pointerId!==h.id)return;
      handle=null;
      for(const n of h.chain)n.held=false;
      if(canvas.hasPointerCapture(h.id))canvas.releasePointerCapture(h.id);
      canvas.style.cursor='default';
      if(e.type==='pointerup'&&!h.moved){tap(h.p,h.at.x,h.at.y);return}
      if(h.moved){
        if(e.type==='pointerup'&&h.kind==='wood'){
          // Keep the release velocity of a quick flick; a stationary hold has
          // none. The restoring torque still overshoots before settling.
          const flick=clamp(1-(e.timeStamp-h.lastTime)/105);
          for(const n of h.chain)n.speed*=flick*.69;
          h.p.swish=.64*calm();
          scatter(h.p,h.n.x,h.n.y,2,'branch',clamp(h.vx*.14*flick,-51,51),-3);
        }
        disturbed();
      }
      wake();
    }

    function wake(){
      if(!raf&&!disposed&&inView&&!document.hidden)raf=requestAnimationFrame(frame);
    }
    function pause(){
      if(raf)cancelAnimationFrame(raf);
      previous=0;raf=0;
      if(handle){
        const id=handle.id;
        for(const n of handle.chain)n.held=false;
        handle=null;
        if(canvas.hasPointerCapture(id))canvas.releasePointerCapture(id);
        canvas.style.cursor='default';
        settle=Math.max(settle,time+2);
      }
    }
    function frame(now){
      raf=0;
      if(disposed||document.hidden||!inView){previous=0;return}
      const dt=previous?clamp((now-previous)/1000,0,.09):1/60;
      previous=now;
      const steps=Math.max(1,Math.ceil(dt*120)),step=dt/steps;
      for(let i=0;i<steps;i++){
        time+=step;
        for(const p of plants)physics(p,step);
      }
      for(let i=0;i<128;i++)wave[i]=Math.sin(time*(5+(i%8)*.56)+i*2.39996);
      for(const p of plants){
        positions(p,dt);thin(p);
      }
      updateParticles(dt);
      if(!handle&&!weather&&!growing&&time>=autoAt&&missing())beginGrowth();
      flushBuds();paint();
      if(weather||handle||growing||air.length||bed.length||time<settle||missing())wake();
      else previous=0;
    }

    listen(sw,'click',()=>setWeather(!weather));
    for(const b of choices)listen(b,'click',()=>setWeather(true,b.dataset.level));
    listen(grow,'click',beginGrowth);
    listen(canvas,'pointerdown',down);
    listen(canvas,'pointermove',move);
    listen(canvas,'pointerup',release);
    listen(canvas,'pointercancel',release);
    listen(canvas,'lostpointercapture',release);
    listen(canvas,'keydown',e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||e.isComposing)return;
      if(!['ArrowLeft','ArrowRight','Enter',' '].includes(e.key))return;
      e.preventDefault();e.stopPropagation();if(e.repeat)return;
      showKey=true;
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        select(plants[(focus+(e.key==='ArrowLeft'?2:1))%3]);
        status.textContent='选中'+plants[focus].name;
        wake();
      }else tap(plants[focus],plants[focus].origin,soil-plants[focus].top*.62);
    });
    listen(canvas,'click',e=>{
      if(e.detail===0&&e.clientX===0&&e.clientY===0)tap(plants[focus],plants[focus].origin,soil-plants[focus].top*.62);
    });
    listen(canvas,'blur',()=>{showKey=false;wake()});
    listen(document,'visibilitychange',()=>document.hidden?pause():wake());
    listen(window,'blur',()=>{if(handle){pause();wake()}});
    if('IntersectionObserver' in window){
      observer=new IntersectionObserver(entries=>{
        inView=entries[entries.length-1].isIntersecting;
        if(inView)wake();else pause();
      });
      observer.observe(canvas);
    }
    for(const p of plants){forward(p);positions(p,0)}
    paint();
    return ()=>{disposed=true;events.abort();observer?.disconnect();pause()};
  }

  class AyiBreeze extends HTMLElement{
    constructor(){super();this.attachShadow({mode:'open'}).append(view.content.cloneNode(true))}
    connectedCallback(){
      if(this.teardown)return;
      this.teardown=garden(this.shadowRoot);
      this.hideHike?.();
    }
    disconnectedCallback(){
      this.teardown?.();this.teardown=null;
      this.restoreHike?.();
    }
  }
  customElements.define(tag,AyiBreeze);

  // Optional adapter for the original hobbies grid. The standalone file does
  // not require that grid. Only a hiking section with its own heading matches.
  if(!replaceHiking||document.querySelector('main > ayi-breeze'))return;
  function attach(){
    for(const grid of document.querySelectorAll('.hb')){
      const sections=Array.from(grid.children).filter(node=>node.tagName==='SECTION');
      const old=sections.find(item=>{
        const label=item.querySelector(':scope > .hbh h4, :scope > .hbh h3, :scope > h4, :scope > h3');
        return label&&/^徒步(?:hiking)?$/i.test(label.textContent.replace(/\s+/g,''));
      });
      const prior=grid.querySelector(':scope > ayi-breeze[data-hike-slot]');
      if(prior){
        if(prior.hikeSource===old&&old)continue;
        prior.remove();
      }
      if(!old||grid.querySelector(':scope > ayi-breeze'))continue;
      const widget=document.createElement(tag);
      const display=old.style.getPropertyValue('display'),priority=old.style.getPropertyPriority('display');
      widget.setAttribute('data-hike-slot','');
      widget.hikeSource=old;
      widget.style.minWidth='0';
      widget.style.width='100%';
      widget.hideHike=()=>old.style.setProperty('display','none','important');
      widget.restoreHike=()=>old.style.setProperty('display',display,priority);
      old.before(widget);
    }
  }
  function observeGrid(){
    attach();
    const observer=new MutationObserver(records=>{
      for(const record of records){
        if(record.target.nodeType===1&&record.target.matches('.hb,.hbh,.hbh h4,.hbh h3')){attach();return}
        for(const el of record.addedNodes){
          if(el.nodeType===1&&(el.matches('.hb,.hbh')||el.querySelector('.hb,.hbh'))){attach();return}
        }
      }
    });
    observer.observe(document.body,{childList:true,subtree:true});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',observeGrid,{once:true});
  else observeGrid();
})();
