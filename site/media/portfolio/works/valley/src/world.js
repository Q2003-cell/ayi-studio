'use strict';
(() => {
  const V=Valley, {image,clamp}=V;
  const W=2048,H=683;
  const layerInfo=[
    {id:'sky',name:'天空与云',speed:.13},
    {id:'distant',name:'瀑布梯田',speed:.48},
    {id:'balloon',name:'热气球',speed:.25},
    {id:'mill',name:'风车叶片',speed:.48},
    {id:'terrain',name:'步道、草台与树屋',speed:1},
    {id:'objects',name:'绳梯、矿车与水晶',speed:1},
    {id:'smoke',name:'烟圈',speed:1},
    {id:'leaves',name:'树冠与藤枝',speed:1.06}
  ];
  const files = [
    'valley.png','terrain-v2.png','canopy-v2.png','pond-v2.png','cave.png','balloon.png',
    'willow-left.webp','willow-right.webp','sun-gate-v2.webp','lift.png','cart.png','gem.png',
    'crate.png','stone-tile.png','water.png','broken-left.png','broken-right.png','clouds.png','merchant.png','monster.png'
  ];
  const imagesReady=Promise.all(files.map(async file=>[file,await image(file)])).then(Object.fromEntries);
  function sheet(w,h,draw){
    const c=document.createElement('canvas');c.width=w;c.height=h;
    draw(c.getContext('2d'),w,h);
    return c;
  }
  const rect=(ctx,x,y,w,h,r)=>{ctx.beginPath();ctx.roundRect(x,y,w,h,r);};
  function wheel(){
    return sheet(100,100,c=>{
      c.translate(50,50);
      for(let i=0;i<6;i++){
        c.rotate(Math.PI/3);
        const fill=c.createLinearGradient(-7,0,7,0);
        fill.addColorStop(0,'#d9914a');fill.addColorStop(.5,'#fff0b1');fill.addColorStop(1,'#e9a951');
        c.fillStyle=fill;c.beginPath();c.moveTo(0,1);c.bezierCurveTo(-6,-12,-9,-28,-4,-42);
        c.bezierCurveTo(2,-50,10,-40,8,-29);c.quadraticCurveTo(4,-12,0,1);c.fill();
      }
      const h=c.createRadialGradient(-2,-3,1,0,0,9);h.addColorStop(0,'#fff8ce');h.addColorStop(1,'#c77c46');
      c.fillStyle=h;c.beginPath();c.arc(0,0,8,0,V.TAU);c.fill();
    });
  }
  function sky(){
    return sheet(W,H,c=>{
      const blue=c.createLinearGradient(0,0,0,490);blue.addColorStop(0,'#008af4');blue.addColorStop(.25,'#29b6f4');
      blue.addColorStop(.60,'#7ae2ec');blue.addColorStop(1,'#b3eef2');c.fillStyle=blue;c.fillRect(0,0,W,H);
      [[123,74,.73],[407,130,.5],[769,62,1],[1071,136,.59],[1494,64,.92],[1750,100,.65],[1977,119,.74]].forEach(([x,y,s])=>{
        c.save();c.translate(x,y);c.scale(s,s);
        [[-66,6,37],[-35,-8,45],[8,-19,51],[50,0,39],[81,11,24],[0,20,59]].forEach(([a,b,r])=>{
          const g=c.createRadialGradient(a-r*.23,b-r*.35,1,a,b,r);
          g.addColorStop(0,'#fff');g.addColorStop(.59,'#f1fbff');g.addColorStop(.80,'#c8edf8b5');g.addColorStop(1,'#b4e4f900');
          c.fillStyle=g;c.fillRect(a-r,b-r,r*2,r*2);
        });
        c.restore();
      });
    });
  }
  function woodSign(text){
    return sheet(208,88,c=>{
      const g=c.createLinearGradient(0,10,0,73);g.addColorStop(0,'#e4ac63');g.addColorStop(.49,'#bb7541');g.addColorStop(1,'#82502f');
      c.shadowColor='#21160776';c.shadowBlur=7;c.shadowOffsetY=4;
      rect(c,6,10,196,62,14);c.fillStyle=g;c.fill();c.shadowBlur=0;c.shadowOffsetY=0;
      c.strokeStyle='#754728';c.lineWidth=4;c.stroke();
      c.fillStyle='#f7d999';c.beginPath();c.arc(21,41,4,0,V.TAU);c.arc(188,41,4,0,V.TAU);c.fill();
      c.font='bold 23px sans-serif';c.textBaseline='middle';c.textAlign='center';c.fillStyle='#fff4d0';c.fillText(text,104,40);
    });
  }
  function lever(){
    return sheet(128,128,c=>{
      const stone=c.createLinearGradient(0,72,0,119);stone.addColorStop(0,'#a2a1b7');stone.addColorStop(1,'#43465c');
      rect(c,13,86,102,34,8);c.fillStyle=stone;c.fill();c.strokeStyle='#35394d';c.lineWidth=4;c.stroke();
      c.fillStyle='#c68042';rect(c,49,48,19,54,6);c.fill();
      c.strokeStyle='#ffd68e';c.lineWidth=11;c.lineCap='round';c.beginPath();c.moveTo(57,81);c.lineTo(84,33);c.stroke();
      const g=c.createRadialGradient(80,25,3,84,33,17);g.addColorStop(0,'#ffb083');g.addColorStop(.5,'#eb604b');g.addColorStop(1,'#9d362c');
      c.fillStyle=g;c.beginPath();c.arc(84,32,16,0,V.TAU);c.fill();
    });
  }
  function chest(){
    return sheet(146,111,c=>{
      const g=c.createLinearGradient(0,13,0,103);g.addColorStop(0,'#f4a147');g.addColorStop(.4,'#cb553c');g.addColorStop(1,'#633751');
      rect(c,10,13,126,89,23);c.fillStyle=g;c.fill();c.strokeStyle='#e29a3c';c.lineWidth=9;c.stroke();
      c.strokeStyle='#ffd27f';c.lineWidth=7;c.beginPath();c.moveTo(14,54);c.lineTo(130,54);c.moveTo(35,17);c.lineTo(35,96);c.moveTo(111,17);c.lineTo(111,96);c.stroke();
      rect(c,61,46,24,26,6);c.fillStyle='#ffcd64';c.fill();c.fillStyle='#6a4341';c.beginPath();c.arc(73,57,4,0,V.TAU);c.fill();
    });
  }
  function rungTexture(){
    return sheet(16,64,c=>{
      const g=c.createLinearGradient(2,0,14,0);g.addColorStop(0,'#a76c35');g.addColorStop(.45,'#ffd287');g.addColorStop(1,'#b47330');
      c.fillStyle=g;c.fillRect(2,0,12,64);c.strokeStyle='#936222a0';c.lineWidth=2;
      for(let i=-12;i<75;i+=10){c.beginPath();c.moveTo(2,i);c.lineTo(14,i+7);c.stroke();}
    });
  }
  function softDot(color,edge){
    return sheet(100,100,c=>{
      const g=c.createRadialGradient(49,49,0,50,50,49);g.addColorStop(0,color);g.addColorStop(1,edge);
      c.fillStyle=g;c.fillRect(0,0,100,100);
    });
  }
  class SceneView{
    constructor(host,imgs,{preview=false}={}){
      this.host=host;this.images=imgs;this.preview=preview;
      this.renderer=new THREE.WebGLRenderer({alpha:false,antialias:true});

      this.renderer.outputColorSpace=THREE.SRGBColorSpace;
      this.renderer.setClearColor(0x69bfc7);
      this.renderer.domElement.setAttribute('aria-hidden','true');
      this.renderer.domElement.classList.add('scene-art');
      host.append(this.renderer.domElement);
      this.scene=new THREE.Scene();this.camera=new THREE.OrthographicCamera(-1,1,1,-1,.01,200);
      this.camera.position.z=100;
      this.forest=new THREE.Group();this.cavern=new THREE.Group();this.scene.add(this.forest,this.cavern);
      this.layers=Object.fromEntries(layerInfo.map(k=>[k.id,new THREE.Group()]));
      this.forest.add(...Object.values(this.layers));
      this.gateLift=0;
      this.scenicTime=0;
      this.setup();
      this.size={w:0,h:0};
    }
    mesh(source,x,y,w,h,z,parent){
      const tex=source instanceof HTMLCanvasElement?new THREE.CanvasTexture(source):new THREE.Texture(source);
      tex.colorSpace=THREE.SRGBColorSpace;tex.needsUpdate=true;
      const material=new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false});
      const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),material);
      m.position.set(x,-y,z);m.renderOrder=z;parent.add(m);return m;
    }
    art(name,x,y,w,h,z,parent){return this.mesh(this.images[name],x,y,w,h,z,parent);}
    setup(){
      const L=this.layers;
      this.mesh(sky(),W/2,H/2,W,H,0,L.sky);
      this.art('valley.png',W/2,H/2,W,H,1,L.distant);
      this.cloudLayer=new THREE.Group();this.forest.add(this.cloudLayer);
      this.art('clouds.png',W/2,115,W,230,2,this.cloudLayer);
      this.balloon=this.art('balloon.png',1060,93,72,85,2,L.balloon);
      const rotor=wheel();
      this.rotors=[this.mesh(rotor,1249,115,53,53,3,L.mill),this.mesh(rotor,1368,91,51,51,3,L.mill)];
      // The lower shore is a single plate. Only the missing span needs replacement water.
      this.art('pond-v2.png',W/2,629,W,108,4,L.terrain);
      const water=sheet(399,80,(c,w,h)=>{
        c.drawImage(this.images['water.png'],0,0,w,h);
        const alpha=c.createLinearGradient(0,0,0,h);
        alpha.addColorStop(0,'#0000');alpha.addColorStop(.19,'#000');
        alpha.addColorStop(.64,'#000');alpha.addColorStop(1,'#0000');
        c.globalCompositeOperation='destination-in';c.fillStyle=alpha;c.fillRect(0,0,w,h);
        const edge=c.createLinearGradient(0,0,w,0);
        edge.addColorStop(0,'#0000');edge.addColorStop(.12,'#000');
        edge.addColorStop(.89,'#000');edge.addColorStop(1,'#0000');
        c.fillStyle=edge;c.fillRect(0,0,w,h);
      });
      this.mesh(water,1099,561,399,80,4.1,L.terrain);
      this.art('terrain-v2.png',W/2,H/2,W,H,5.1,L.terrain);
      this.art('broken-left.png',967,548,89,67,5.2,L.terrain);
      this.art('broken-right.png',1228,548,74,67,5.2,L.terrain);
      this.art('canopy-v2.png',W/2,92.5,W*1.05,185,12,L.leaves);
      this.vines=[
        {x:1636,length:139,node:this.art('willow-left.webp',1636,69.5,69,139,11,L.leaves)},
        {x:1739,length:240,node:this.art('willow-right.webp',1739,120,117,240,11,L.leaves)}
      ];
      this.rings=Array.from({length:6},()=>{
        const ring=sheet(100,60,c=>{
          c.strokeStyle='#fff5d0';c.lineWidth=8;c.shadowColor='#ffe9b6';c.shadowBlur=5;
          c.beginPath();c.ellipse(50,30,37,15,0,0,V.TAU);c.stroke();
        });
        return this.mesh(ring,318,86,1,1,10,L.smoke);
      });
      this.cart=this.art('cart.png',1531,307,156,69,8,L.objects);
      this.lift=this.art('lift.png',1022,410,156,50,8,L.objects);
      this.ropes=Array.from({length:3},()=>this.mesh(rungTexture(),0,0,9,1,7,L.objects));
      const gemInfo=[[619,289],[669,289],[719,289],[1420,404],[1470,404],[1519,404]];
      this.gems=gemInfo.map(([x,y])=>this.art('gem.png',x,y,38,49,9,L.objects));
      this.gemsInside=[this.art('gem.png',1170,356,43,55,8,this.cavern)];
      this.gemInfo=gemInfo;
      this.crate=this.art('crate.png',802,499,54,62,7,L.objects);
      this.merchant=this.art('merchant.png',146,462,56,69,7,L.terrain);
      this.monster=this.art('monster.png',1590,500,62,53,8,L.objects);
      this.gate=this.art('sun-gate-v2.webp',1889,248,79,146,8.5,L.objects);
      this.gate.material.color.setHex(0xe0d3bb);
      this.mesh(woodSign('小心落水'),920,494,109,47,6,L.terrain);
      this.mesh(woodSign('→'),348,471,44,28,6,L.terrain);
      this.mesh(woodSign('晶矿 →'),1978,497,91,37,10,L.terrain);
      this.mesh(woodSign('候车'),1300,331,63,28,6,L.terrain);
      this.ripples=Array.from({length:9},(_,i)=>this.mesh(softDot('#d4ffff75','#bcfff800'),983+i*30,580+(i%4)*15,55+i%3*11,7,6,L.terrain));
      this.art('cave.png',W/2,H/2,W,H,0,this.cavern);
      this.caveDoor=this.art('sun-gate-v2.webp',1737,242,98,160,7,this.cavern);
      this.caveDoor.material.color.setHex(0xacabbf);
      this.lever=this.mesh(lever(),923,474,72,72,8,this.cavern);
      this.chest=this.mesh(chest(),1302,474,61,44,7,this.cavern);
      this.mesh(woodSign('出口 ↑'),1870,237,96,41,7,this.cavern);
      this.mineHaze=Array.from({length:6},(_,i)=>this.mesh(softDot('#59c9e047','#478bd500'),255+i*284,455-(i%3)*68,160,120,1,this.cavern));
      this.cavern.visible=false;
      this.coinNodes=Array.from({length:5},()=>this.mesh(sheet(64,64,c=>{
        const g=c.createRadialGradient(23,19,2,32,32,29);g.addColorStop(0,'#fff3aa');g.addColorStop(.62,'#ffce47');g.addColorStop(1,'#a26320');
        c.fillStyle=g;c.beginPath();c.arc(32,32,27,0,V.TAU);c.fill();c.strokeStyle='#fff2a4';c.lineWidth=3;
        c.beginPath();c.arc(32,32,20,0,V.TAU);c.stroke();
      }),0,0,19,19,10,L.objects));
      if(this.preview)return;
      this.heroCanvas=sheet(736,652,context=>{
        context.scale(2,2);
        context.imageSmoothingQuality='high';
      });
      this.hero=this.mesh(this.heroCanvas,200,400,184,163,15,this.scene);
      this.shadow=this.mesh(softDot('#17152aad','#2f213300'),200,400,54,12,13,this.scene);
      this.dustCanvas=sheet(640,360,()=>{});
      this.dust=this.mesh(this.dustCanvas,200,400,320,180,14,this.scene);
      this.dust.visible=false;
    }
    caveSteps(steps) {
      const stone=this.images['stone-tile.png'];
      const assembled=sheet(667,340,c=>{
        steps.forEach(({x1,x2,y},index)=>{
          const x=x1-1380, top=y-185;
          const width=x2-x1;
          if(index>0){
            c.fillStyle='#242a48';c.fillRect(x,top+18,width,321-top);
          }
          for(let r=top;r<321;r+=23){
            const darkness=clamp((r-top)/175,0,.76);
            for(let dx=0;dx<width;dx+=48){
              const part=Math.min(48,width-dx);
              const shade=1-darkness;
              c.filter='brightness('+shade+') saturate(.7) hue-rotate(19deg)';
              c.drawImage(stone,x+dx,r,part+.5,23);
            }
          }
          c.fillStyle='#8df1d93e';c.fillRect(x,top,width,2);
        });
        c.filter='none';
      });
      this.mesh(assembled,1713.5,355,667,340,4,this.cavern);
    }
    rope(node,x1,y1,x2,y2){
      node.position.set((x1+x2)/2,-(y1+y2)/2,node.position.z);
      node.scale.y=Math.hypot(x2-x1,y2-y1);
      node.rotation.z=Math.atan2(x2-x1,y2-y1);
    }
    scenic(t,s){
      const dt=Math.max(0,Math.min(.1,t-this.scenicTime));
      this.scenicTime=t;
      this.cloudLayer.userData.drift=18*Math.sin(t*.21);
      this.balloon.position.x=1060+Math.sin(t*.28)*45;
      this.balloon.position.y=-(93+Math.sin(t*.9)*9);
      this.balloon.rotation.z=Math.sin(t*.56)*.055;
      this.rotors.forEach((r,i)=>{r.rotation.z=t*(i===0?.91:-.76);});
      this.vines.forEach(({node,x,length},i)=>{
        const a=Math.sin(t*(1.12+i*.18)+i*.52)*(.042+i*.019);
        const half=length/2;
        node.rotation.z=a;node.position.x=x+Math.sin(a)*half;node.position.y=-Math.cos(a)*half;
      });
      this.rings.forEach((r,i)=>{
        const f=((t*.41+i/6)%1);
        r.position.x=318+f*56+Math.sin(f*6+t)*5;r.position.y=-(88-f*92);
        r.scale.set(12+f*63,6+f*36,1);r.rotation.z=.1+f*.23;
        r.material.opacity=Math.sin(f*Math.PI)*.60;
      });
      this.ripples.forEach((v,i)=>{
        v.position.x=983+i*30+Math.sin(t*.8+i)*12;
        v.material.opacity=.24+.21*Math.sin(t*2.1+i*1.8);
      });
      this.mineHaze.forEach((v,i)=>{v.material.opacity=.35+.24*Math.sin(t*1.4+i);});
      const liftY=s.liftY, liftX=1022, sway=Math.sin(t*2.4)*(.027+.015*Number(Boolean(s.liftMoving)));
      this.lift.position.y=-(liftY+20);this.lift.rotation.z=sway;
      this.rope(this.ropes[0],1018,248,liftX,liftY-63);
      this.rope(this.ropes[1],liftX,liftY-63,liftX-65,liftY+6);
      this.rope(this.ropes[2],liftX,liftY-63,liftX+65,liftY+6);
      this.cart.position.x=s.cartX;
      for(const [i,gem] of [...this.gems,...this.gemsInside].entries()){
        const y=i===6?356:this.gemInfo[i][1];
        gem.position.y=-(y+Math.sin(t*2.4+i*.65)*5);
        gem.scale.x=.72+.28*Math.abs(Math.sin(t*1.4+i*.8));
        gem.visible=!s.collected?.has(i);
      }
      this.crate.visible=!s.crateBroken;
      this.gateLift=s.gateOpen?Math.min(1,this.gateLift+dt*1.8):0;
      const opened=V.smooth(this.gateLift);
      this.gate.visible=this.caveDoor.visible=opened<1;
      this.gate.position.y=-248+opened*104;
      this.caveDoor.position.y=-242+opened*115;
      this.gate.material.opacity=this.caveDoor.material.opacity=1-V.smooth((opened-.55)/.45);
      this.lever.rotation.z=s.gateOpen?.43:0;
      this.chest.rotation.z=s.chestOpen?-.14:0;
      if(s.monster){
        this.monster.visible=s.monster.alive;
        this.monster.position.x=s.monster.x;
        this.monster.position.y=- (s.monster.y-22-Math.abs(Math.sin(t*7))*2);
        this.monster.scale.x=-s.monster.direction;
        this.monster.material.opacity=s.monster.flash>0?.54:1;
      }else this.monster.visible=false;
      this.merchant.position.y=-(460+Math.sin(t*2.15)*1.6);
      this.coinNodes.forEach((m,i)=>{
        const coin=s.coinDrops?.[i];m.visible=Boolean(coin&&!coin.taken);
        if(m.visible){m.position.x=coin.x;m.position.y=-(coin.y+Math.sin(t*5+i)*2);m.scale.x=.45+.55*Math.abs(Math.sin(t*3+i));}
      });
    }
    actor(p,imgs,state){
      if(!this.hero)return;
      const context=this.heroCanvas.getContext('2d');context.clearRect(0,0,368,326);
      V.paintRig(context,imgs,V.pose(state),184,251,2,state.facing,state);
      this.hero.material.map.needsUpdate=true;
      this.hero.position.x=p.x;
      this.hero.position.y=-(p.y-44);
      this.hero.material.opacity=p.blink?.55:1;
      this.shadow.position.x=p.x;
      this.shadow.position.y=-p.shadowY;
      this.shadow.material.opacity=clamp(1-(p.shadowY-p.y)/175,0,1)*.85;
      this.shadow.scale.x=clamp(1-(p.shadowY-p.y)/350,.55,1);
      this.dust.visible=state.dust.length>0;
      if(this.dust.visible){
        const ctx=this.dustCanvas.getContext('2d');
        ctx.clearRect(0,0,640,360);
        V.paintDust(ctx,state.dust,state.dustTime,320-p.x*2,230-p.y*2,2);
        this.dust.position.set(p.x,-p.y+25,14);
        this.dust.material.map.needsUpdate=true;
      }
    }
    render(x,y,height,room='forest',layerState={}){
      if(!this.host.clientWidth||!this.host.clientHeight)return;
      this.renderer.setClearColor(room==='cave'?0x222b42:0x5ebacb);
      this.renderer.domElement.classList.toggle('outside',room==='forest');
      const {clientWidth:w,clientHeight:h}=this.host;
      const dpr=Math.min(window.devicePixelRatio||1,3,Math.sqrt(8294400/(w*h)));
      if(this.size.w!==w || this.size.h!==h || this.size.dpr!==dpr){
        this.size={w,h,dpr};
        this.renderer.setPixelRatio(dpr);
        this.renderer.setSize(w,h,false);
      }
      const halfH=height/2,halfW=halfH*w/h;
      const cx=halfW>=W/2?W/2:clamp(x,halfW,W-halfW);
      this.camera.left=-halfW;this.camera.right=halfW;this.camera.top=halfH;this.camera.bottom=-halfH;
      this.camera.position.x=cx;this.camera.position.y=-clamp(y,Math.min(halfH,H/2),Math.max(halfH,H-halfH));
      this.camera.updateProjectionMatrix();
      this.forest.visible=room==='forest';this.cavern.visible=room==='cave';
      for(const layer of layerInfo){
        const group=this.layers[layer.id];
        group.visible=layerState[layer.id]!==false;
        group.position.x=(cx-W/2)*(1-layer.speed);
      }
      this.cloudLayer.visible=layerState.sky!==false;
      this.cloudLayer.position.x=(cx-W/2)*.87+this.cloudLayer.userData.drift;
      this.renderer.render(this.scene,this.camera);
    }
  }
  Object.assign(V,{SceneView,imagesReady,layerInfo,W,H});
})();
