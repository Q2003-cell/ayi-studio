'use strict';
(() => {
  const V=Valley, {image,clamp}=V;
  const layerInfo=[
    {id:'sky',name:'天空与远处洞壁',speed:.28},
    {id:'ridge',name:'山脉与风车塔',speed:.54},
    {id:'distant',name:'山谷与瀑布',speed:.77},
    {id:'balloon',name:'热气球',speed:.36},
    {id:'mill',name:'风车叶片',speed:.54},
    {id:'terrain',name:'地形与建筑',speed:1},
    {id:'objects',name:'机关与水晶',speed:1},
    {id:'actors',name:'商人与巡逻怪',speed:1},
    {id:'smoke',name:'树屋烟圈',speed:1},
    {id:'leaves',name:'花草与藤蔓',speed:1.04}
  ];
  const files=[...Object.keys(V.artBounds).map(name=>name+'.png'),
    'a-sky.webp','b-rock.webp','c-sky.webp','sun-gate-v2.webp','gem.png','merchant.png',
    'crate.png','pond-v2.webp','canopy-v2.webp'];
  const imagesReady=Promise.all(files.map(async file=>[file,await image(file)])).then(Object.fromEntries);
  function sheet(w,h,draw){
    const c=document.createElement('canvas');c.width=w;c.height=h;
    draw(c.getContext('2d'),w,h);
    return c;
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
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));
      this.renderer.outputColorSpace=THREE.SRGBColorSpace;
      this.renderer.setClearColor(0x69bfc7);
      this.renderer.domElement.setAttribute('aria-hidden','true');
      this.renderer.domElement.classList.add('scene-art');
      host.append(this.renderer.domElement);
      this.scene=new THREE.Scene();this.camera=new THREE.OrthographicCamera(-1,1,1,-1,.01,200);
      this.camera.position.z=100;
      this.regions={};
      for(const key of Object.keys(V.rooms)){
        const group=new THREE.Group();
        const layers=Object.fromEntries(layerInfo.map(k=>[k.id,new THREE.Group()]));
        group.add(...Object.values(layers));this.scene.add(group);
        this.regions[key]={group,layers};
      }
      this.size={w:0,h:0};this.drifts=[];this.vines=[];this.rotors=[];this.lights=[];this.flows=[];
      this.setup();
    }
    mesh(source,x,y,w,h,z,parent){
      const tex=source instanceof HTMLCanvasElement?new THREE.CanvasTexture(source):new THREE.Texture(source);
      tex.colorSpace=THREE.SRGBColorSpace;tex.needsUpdate=true;
      const material=new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false});
      const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),material);
      m.position.set(x,-y,z);m.renderOrder=z;parent.add(m);return m;
    }
    art(name,x,y,w,h,z,parent){return this.mesh(this.images[name],x,y,w,h,z,parent);}
    cut(id,z,parent,scale=1,dx=0,dy=0){
      const [x,y,w,h]=V.artBounds[id];
      const node=this.art(id+'.png',dx+(x+w/2)*scale,dy+(y+h/2)*scale,w*scale,h*scale,z,parent);
      node.userData={x:node.position.x,y:-node.position.y,w:w*scale,h:h*scale};
      return node;
    }
    outside(room,prefix){
      const L=this.regions[room].layers;
      const start=room==='forest',w=V.rooms[room].w,h=start?683:756;
      this.art(prefix+'-sky.webp',w/2,h/2,w,h,0,L.sky);
      this.cut(prefix+'-ridge',1,L.ridge);
      this.cut(prefix+'-valley',2,L.distant);
      const scale=start?V.approachMap.scale:1344/1672;
      const dx=start?V.approachMap.x:0,dy=start?V.approachMap.y:0;
      const airship=start?this.cut('a-balloon',1.5,L.balloon,scale,dx,dy):this.cut('c-balloon-air',1.5,L.balloon);
      this.drifts.push(airship);
      if(start){
        for(let i=0;i<2;i++)this.rotors.push(this.cut('a-mill-'+i,1.2,L.mill,scale,dx,dy));
      }
      this.flows.push(this.cut(prefix+'-falls',2.1,L.distant));
      this.cut(prefix+'-land',5,L.terrain,start?scale:1,dx,dy);
      this.cut(prefix+'-flowers',18,L.leaves,start?scale:1,dx,dy);
      this.cut('a-canopy',19,L.leaves,scale,dx,dy);
      for(let i=0;i<4;i++)this.vines.push(this.cut(prefix+'-vine-'+i,18.5,L.leaves,start?scale:1,dx,dy));
      this.lights.push(this.cut(prefix+'-light',7,L.objects,start?scale:1,dx,dy));
    }
    setup(){
      const L=this.regions.forest.layers;
      this.outside('forest','a');
      this.outside('summit','c');
      const map=V.approachMap;
      const A=(name,z,parent=L.objects)=>this.cut('a-'+name,z,parent,map.scale,map.x,map.y);
      this.art('pond-v2.webp',1024,629,2048,108,4,L.terrain);
      this.cut('start-land',5.2,L.terrain);
      this.water=A('water',5.3,L.terrain);
      A('track',6,L.terrain);
      this.strap=A('sling',7);this.cord=A('cord',6.5);this.lift=A('lift',8);this.cart=A('cart',8);
      this.monster=A('patrol',11,L.actors);
      this.crate=this.art('crate.png',802,499,54,62,7,L.objects);
      this.merchant=this.art('merchant.png',146,462,56,69,11,L.actors);
      const crown=sheet(910,185,c=>c.drawImage(this.images['canopy-v2.webp'],0,0,910,185,0,0,910,185));
      this.mesh(crown,455,92.5,910,185,18,L.leaves);
      this.rings=Array.from({length:6},()=>{
        const ring=sheet(100,60,c=>{
          c.strokeStyle='#fff5d0';c.lineWidth=8;c.shadowColor='#ffe9b6';c.shadowBlur=5;
          c.beginPath();c.ellipse(50,30,37,15,0,0,V.TAU);c.stroke();
        });
        return this.mesh(ring,318,86,1,1,10,L.smoke);
      });
      const B=this.regions.cave.layers;
      this.art('b-rock.webp',672,378,1344,756,0,B.sky);
      this.cut('b-land',5,B.terrain);
      this.cut('b-foreground',18,B.leaves);
      this.lights.push(this.cut('b-light',7,B.objects));
      this.portal=this.cut('b-portal',6,B.objects);
      this.mushroom=this.cut('b-mushroom',8,B.objects);
      this.cut('b-base',6.5,B.objects);
      this.button=this.cut('b-button',7,B.objects);
      this.box=this.cut('b-box',9,B.objects);
      this.art('b-arch.png',1127,234,174,158,5.6,B.terrain).scale.x=-1;
      this.gate=this.art('sun-gate-v2.webp',1126,240,99,148,7,B.objects);
      this.gate.material.color.setHex(0xafa5b9);
      this.circuit=sheet(530,420,()=>{});
      this.circuitNode=this.mesh(this.circuit,866,451,530,420,6.4,B.objects);
      this.powerGlow=this.mesh(softDot('#a5faffb8','#5bcfff00'),672,540,207,214,8,B.objects);
      this.portalFlash=this.mesh(softDot('#ad90ffed','#4934f500'),0,0,143,190,16,B.objects);
      this.portalFlash.material.blending=THREE.AdditiveBlending;
      this.portalFlash.visible=false;
      const C=this.regions.summit.layers;
      this.pool=this.art('c-pool.png',700,717,325,79,4,C.terrain);
      this.spring=this.cut('c-spring',8,C.objects);
      this.raft=this.cut('c-raft',8,C.objects);
      this.yellow=this.cut('c-balloon',8,C.objects);
      this.cut('c-pole',7,C.objects);
      this.flag=this.cut('c-flag',8,C.objects);
      this.gems=V.crystals.map(({room,x,y,art})=>{
        const parent=this.regions[room].layers.objects;
        if(art==='gem')return this.art('gem.png',x,y,38,49,10,parent);
        const [,,w,h]=V.artBounds[art],scale=room==='forest'?V.approachMap.scale:1;
        return this.art(art+'.png',x,y,w*scale,h*scale,10,parent);
      });
      this.coinNodes=Array.from({length:5},()=>this.mesh(sheet(64,64,c=>{
        const g=c.createRadialGradient(23,19,2,32,32,29);g.addColorStop(0,'#fff3aa');g.addColorStop(.62,'#ffce47');g.addColorStop(1,'#a26320');
        c.fillStyle=g;c.beginPath();c.arc(32,32,27,0,V.TAU);c.fill();c.strokeStyle='#fff2a4';c.lineWidth=3;
        c.beginPath();c.arc(32,32,20,0,V.TAU);c.stroke();
      }),0,0,19,19,10,L.objects));
      if(this.preview)return;
      this.heroCanvas=sheet(368,326,()=>{});
      this.hero=this.mesh(this.heroCanvas,200,400,184,163,15,this.scene);
      this.shadow=this.mesh(softDot('#17152aad','#2f213300'),200,400,54,12,13,this.scene);
      this.dustCanvas=sheet(640,360,()=>{});
      this.dust=this.mesh(this.dustCanvas,200,400,320,180,14,this.scene);
      this.dust.visible=false;
    }
    illuminate(t,s){
      // The pulse first climbs from the switch to the portal, then crosses to the door.
      const c=this.circuit.getContext('2d');
      c.clearRect(0,0,530,420);
      c.beginPath();c.moveTo(71,397);c.lineTo(71,281);c.lineTo(71,218);
      c.lineTo(190,218);c.lineTo(190,162);c.lineTo(315,162);c.lineTo(392,76);c.lineTo(521,76);
      c.lineJoin='round';c.lineWidth=3;c.strokeStyle='#0b324ab8';c.stroke();
      if(s.power>0){
        c.save();c.setLineDash([1+820*s.power,1000]);
        c.strokeStyle='#c9fbff';c.shadowBlur=12;c.shadowColor='#49cfff';c.stroke();c.stroke();c.restore();
      }
      this.circuitNode.material.map.needsUpdate=true;
      const glow=s.power*(.84+.12*Math.sin(4*t));
      this.portal.material.opacity=.19+glow*.81;
      this.powerGlow.material.opacity=glow;
      this.powerGlow.position.y=-(s.transfer?s.hero.y-48:537);
      this.powerGlow.position.x=s.transfer?s.hero.x:672;
      const fade=s.transfer?.fade??0;
      this.portalFlash.visible=fade>0;
      if(this.portalFlash.visible){
        this.portalFlash.position.set(s.hero.x,48-s.hero.y,16);
        this.portalFlash.material.opacity=fade;
        this.portalFlash.scale.set(.6+.4*fade,.85+.15*fade,1);
      }
      const open=V.smooth((s.power-.62)/.38);
      this.gate.position.y=-240+open*132;
      this.gate.material.opacity=1-open;this.gate.visible=open<1;
      this.button.position.y=-this.button.userData.y-s.pressure*8;
      this.button.scale.y=1-.32*s.pressure;
      this.button.material.color.setHex(s.gateOpen?0x66ecff:s.pressure>0?0xffcc78:0xffffff);
      this.box.position.x=s.boxX;this.box.position.y=-this.box.userData.y+6*s.pressure;
    }
    scenic(t,s){
      this.drifts.forEach(node=>{
        node.position.x=node.userData.x+Math.sin(t*.32)*32;
        node.position.y=-node.userData.y+Math.sin(t*.84)*8;
        node.rotation.z=Math.sin(t*.56)*.048;
      });
      this.rotors.forEach((node,i)=>{node.rotation.z=t*(i===0?.91:-.76);});
      this.vines.forEach((node,i)=>{
        const angle=Math.sin(t*(1.05+i*.06)+i*.66)*.046;
        node.rotation.z=angle;node.position.x=node.userData.x+Math.sin(angle)*node.userData.h/2;
      });
      this.rings.forEach((r,i)=>{
        const f=(t*.41+i/6)%1;
        r.position.x=318+f*56+Math.sin(f*6+t)*5;r.position.y=-(88-f*92);
        r.scale.set(12+f*63,6+f*36,1);r.rotation.z=.1+f*.23;
        r.material.opacity=Math.sin(f*Math.PI)*.60;
      });
      this.lights.forEach((lamp,i)=>{
        lamp.material.blending=THREE.AdditiveBlending;
        lamp.material.opacity=.11+.055*Math.sin(t*6+i)+.035*Math.sin(t*11);
      });
      for(const node of this.flows){
        const f=(t*.95)%1;
        node.position.y=-node.userData.y-13*f;node.material.opacity=.52*Math.sin(f*Math.PI);
      }
      this.water.position.x=this.water.userData.x+Math.sin(t*1.4)*5;
      this.water.material.opacity=.66;this.pool.position.x=700+Math.sin(t*1.6)*4;
      const {lift,cart,raft}=s.platforms;
      this.lift.position.y=-lift.y-19.4;this.strap.position.y=-lift.y+34;
      const length=lift.y-65-240;
      this.cord.scale.y=length/this.cord.userData.h;this.cord.position.y=-240-length/2;
      this.cart.position.x=cart.x;this.raft.position.x=raft.x;
      this.gems.forEach((gem,i)=>{
        gem.visible=!s.collected.has(i);
        gem.position.y=-(V.crystals[i].y+Math.sin(t*2.4+i*.65)*4);
        gem.scale.x=.82+.18*Math.abs(Math.sin(t*1.4+i*.8));
        gem.material.opacity=.92+.08*Math.sin(t*4+i);
      });
      this.crate.visible=!s.crateBroken;
      const m=s.monster;
      this.monster.visible=m.alive;this.monster.position.x=m.x;
      this.monster.position.y=-(m.y-26-Math.abs(Math.sin(t*7))*2);
      this.monster.scale.x=-m.direction;this.monster.material.opacity=m.flash>0?.54:1;
      this.merchant.position.y=-(460+Math.sin(t*2.15)*1.6);
      this.coinNodes.forEach((node,i)=>{
        const coin=s.coinDrops[i];node.visible=Boolean(coin&&!coin.taken);
        if(node.visible){node.position.x=coin.x;node.position.y=-(coin.y+Math.sin(t*5+i)*2);node.scale.x=.45+.55*Math.abs(Math.sin(t*3+i));}
      });
      if(s.room==='cave')this.illuminate(t,s);
      const squash=s.springCompression;
      for(const node of [this.spring,this.mushroom]){
        node.scale.y=1-.32*squash;
        node.position.y=-node.userData.y-.16*squash*node.userData.h;
      }
      const age=s.balloonAge||0;
      this.yellow.visible=age<3;this.yellow.position.y=-this.yellow.userData.y+age*185;
      this.yellow.position.x=this.yellow.userData.x+Math.sin(t*1.9)*(2+age*10);
      this.yellow.rotation.z=Math.sin(t*2)*.055;
      this.flag.scale.x=.94+.06*Math.sin(t*3.4);
      this.flag.position.x=1187+this.flag.scale.x*(this.flag.userData.x-1187);
      this.flag.rotation.z=.046*Math.sin(3*t);this.flag.position.y=-this.flag.userData.y+1.9*Math.sin(3*t);
    }
    actor(p,imgs,state){
      if(!this.hero)return;
      const context=this.heroCanvas.getContext('2d');context.clearRect(0,0,368,326);
      V.paintRig(context,imgs,V.pose(state),184,251,2,state.facing,state);
      this.hero.material.map.needsUpdate=true;
      this.hero.position.x=p.x;
      this.hero.position.y=-(p.y-44);
      this.hero.material.opacity=(p.blink ? .55 : 1)*state.opacity;
      this.shadow.position.x=p.x;
      this.shadow.position.y=-p.shadowY;
      this.shadow.material.opacity=clamp(1-(p.shadowY-p.y)/175,0,1)*.85*state.opacity;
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
      const {clientWidth:w,clientHeight:h}=this.host;
      if(!w||!h)return;
      if(this.size.w!==w||this.size.h!==h){
        this.size={w,h};this.renderer.setSize(w,h,false);
      }
      const bounds=V.rooms[room];
      const halfH=Math.min(height,bounds.h,bounds.w*h/w)/2,halfW=halfH*w/h;
      const cx=clamp(x,halfW,bounds.w-halfW),cy=clamp(y,halfH,bounds.h-halfH);
      this.camera.left=-halfW;this.camera.right=halfW;this.camera.top=halfH;this.camera.bottom=-halfH;
      this.camera.position.set(cx,-cy,100);this.camera.updateProjectionMatrix();
      // Ease from the original village grading to the two new paintings as the hoist passes.
      const village=room==='forest'?1-V.smooth((cx-590)/530):0;
      this.renderer.domElement.style.filter=village>0?
        `saturate(${1-.31*village}) contrast(${1-.09*village}) brightness(${1-.01*village}) blur(${.36*village}px)`:'none';
      for(const [name,region] of Object.entries(this.regions))region.group.visible=name===room;
      const {layers}=this.regions[room];
      for(const {id,speed} of layerInfo){
        const group=layers[id];group.visible=layerState[id]!==false;
        // The edge of the back plate must always extend beyond the view. Stay inside the cave's padded seams.
        const offset=(cx-bounds.w/2)*(1-speed);
        group.position.x=room==='cave'?clamp(offset,-3,3):id==='leaves'?clamp(offset,-5,5):offset;
      }
      this.renderer.render(this.scene,this.camera);
    }
  }
  Object.assign(V,{SceneView,imagesReady,layerInfo});
})();
