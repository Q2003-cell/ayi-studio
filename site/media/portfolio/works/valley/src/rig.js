'use strict';
window.Valley = window.Valley || {};
(() => {
  const files = {
    body:'body.png', feather:'feather.png', cape:'cape.png', legFar:'legFar.png',
    legNear:'legNear.png', pack:'pack.png', sword:'sword.png',
    thigh:'thigh.webp', shin:'shin.webp', walkBody:'walk-body.webp', walkHand:'walk-hand.webp',
    walkSword:'walk-sword.webp', walkCape:'walk-cape.webp', walkNear:'walk-near.webp', walkFar:'walk-far.webp',
    attackFrames:'attack-frames.webp', walkFrames:'walk-frames.webp',
    jumpFrames:'jump-frames.webp', runFrames:'run-frames.webp'
  };
  const clamp = (n,a,b) => Math.max(a,Math.min(b,n));
  const lerp = (a,b,t) => a+(b-a)*t;
  const smooth = n => {const t=clamp(n,0,1);return t*t*(3-2*t);};
  const TAU = Math.PI*2;
  const fraction = n=>n-Math.floor(n);
  const image = name => new Promise((resolve,reject)=>{
    const img=new Image();
    img.onload=()=>resolve(img);
    img.onerror=()=>reject(Error('无法加载素材 '+name));
    img.src=window.VALLEY_EMBEDDED?.[name] || 'assets/'+name;
  });
  const names={body:'身体',feather:'羽毛',cape:'披风',legFar:'远脚',legNear:'近脚',pack:'背包',sword:'剑'};
  const rigImages=Promise.all(Object.entries(files).map(async ([key,file])=>[key,await image(file)])).then(Object.fromEntries);

  // All targets are relative to the feet contact plane. Positive values point downward.
  // Crop pivots are measured on the 560 x 512 standing pose, at half the atlas scale.
  const pixel=.305;
  const hipRow=359;
  const legs={
    left:{hipX:-3,hipY:0,thigh:18,shin:17},
    right:{hipX:3,hipY:0,thigh:18.2,shin:17}
  };
  const boots={
    left:{name:'walkNear',width:65*pixel,height:66*pixel,anchorX:.48,anchorY:.69},
    right:{name:'walkFar',width:77*pixel,height:64*pixel,anchorX:.39,anchorY:.68}
  };
  // Timelines use the original video frame numbers. Atlas cells start at zero.
  const strikePhase=.36,attackDuration=.72;
  const attackKeys=[[0,18],[.12,23],[.20,29],[.28,35],[.32,37],
    [strikePhase,40],[.43,43],[.53,55],[.62,67],[.74,72],[.9,79],[1,84]];
  const flightKeys=[[0,31],[.08,34],[.20,41],[.36,47],[.5,53],
    [.66,62],[.82,69],[.94,73],[1,75]];
  const landingKeys=[[0,76],[.15,80],[.34,86],[.62,94],[1,105]];

  function trackFrame(keys,phase){
    const right=keys.findIndex(([at])=>at>=phase);
    if(right<0)return keys[keys.length-1][1];
    if(right===0)return keys[0][1];
    const [from,value]=keys[right-1],[to,target]=keys[right];
    return Math.round(lerp(value,target,(phase-from)/(to-from)));
  }
  function atlasCell(state){
    if(state.clip==='walk')return Math.floor(fraction(state.gait)*27);
    if(state.clip==='run'){
      // One 17-frame cycle per stride. Frames 100 and 109 make foot contact.
      return Math.floor(fraction(state.gait)*17+2.5)%17;
    }
    if(state.clip==='attack')return trackFrame(attackKeys,state.slash)-18;
    if(state.crouch!=null)return Math.round(state.crouch*16);
    if(state.jump!=null)return trackFrame(flightKeys,state.jump)-14;
    return trackFrame(landingKeys,state.land)-14;
  }
  function drawAction(ctx,imgs,state){
    const sheet=imgs[state.clip+'Frames'];
    const cell=atlasCell(state);
    const column=cell%8,row=Math.floor(cell/8);
    // All four clips share a foot pivot. The jump video has a closer crop.
    const scale=state.clip==='jump' ? .545 : 2*pixel;
    ctx.drawImage(sheet,column*280,row*256,280,256,-140*scale,-246*scale,280*scale,256*scale);
    if(state.clip==='attack')slashEffect(ctx,point(35,-44),state.slash);
  }
  function stride(phase,runMix,pace){
    const step=fraction(phase);
    const support=lerp(.57,.41,runMix);
    const track=lerp(70,101,runMix)*support/2;
    const heel=-.24, toe=lerp(.53,.66,runMix);
    if(step<support){
      const q=step/support;
      const roll=heel*(1-smooth(q/.24))+toe*smooth((q-.56)/.44);
      return [lerp(track,-track,q)*pace,0,roll*pace];
    }
    const swing=(step-support)/(1-support);
    const lift=Math.sin(Math.PI*swing);
    const roll=lerp(toe,heel,smooth(swing));
    return [lerp(-track,track,smooth(swing))*pace,-lerp(10,16,runMix)*lift*pace,roll*pace];
  }
  function pose(state) {
    if(state.clip)return null;
    const {time=0,gait=0,pace=0,hang=false,runMix=0}=state;
    const angle=gait*TAU;
    const [leftX,leftY,leftFoot]=stride(gait+.5,runMix,pace);
    const [rightX,rightY,rightFoot]=stride(gait,runMix,pace);
    const breath=(1-pace)*Math.sin(time*2.7);
    const swing=pace*Math.cos(angle-.25);
    const p={
      leftX:leftX-11.5*(1-pace),leftY,leftFoot,
      rightX:rightX+8*(1-pace),rightY,rightFoot,
      hipX:pace*lerp(.6,4.1,runMix),
      hipY:-40.7-.7*pace*Math.sin(angle*2+.6),
      lean:pace*lerp(.045,.17,runMix),
      rise:-.85*breath,
      armAngle:-.39*swing+.025*breath,
      swordAngle:.22*swing-.035*breath,
      capeLift:.21*pace+.075*Math.sin(time*4.3-angle*.4)
    };
    if(hang){
      return {...p,hipY:-31,lean:.18,leftX:-13,leftY:-6,rightX:10,rightY:-8,
        armAngle:-1.8,swordAngle:-.6,capeLift:.34};
    }
    p.hipY=reachableHipHeight(p);
    return p;
  }
  const point=(x,y)=>({x,y});
  const offset=(p,x,y,a)=>point(p.x+x*Math.cos(a)-y*Math.sin(a),p.y+x*Math.sin(a)+y*Math.cos(a));
  function chain(start,target,a,b,side){
    const dx=target.x-start.x,dy=target.y-start.y;
    const raw=Math.max(.001,Math.hypot(dx,dy));
    const ux=dx/raw,uy=dy/raw;
    const length=clamp(raw,Math.abs(a-b)+.01,a+b-.01);
    const along=(a*a-b*b+length*length)/(2*length);
    const bend=Math.sqrt(Math.max(0,a*a-along*along))*side;
    return {
      start,joint:point(start.x+ux*along-uy*bend,start.y+uy*along+ux*bend),
      end:point(start.x+ux*length,start.y+uy*length)
    };
  }
  function ankleTarget(p,side){
    const boot=boots[side];
    const angle=p[side+'Foot'];
    const contactX=boot.width*(angle<0?-boot.anchorX:1-boot.anchorX)*.88;
    const sole=boot.height*(1-boot.anchorY)*.96;
    const soleDepth=sole*Math.cos(angle)+contactX*Math.sin(angle);
    return point(p[side+'X'],p[side+'Y']-soleDepth);
  }
  function hipJoint(p,side,y=p.hipY){
    const leg=legs[side];
    return offset(point(p.hipX,y),leg.hipX,leg.hipY,p.lean*.42);
  }
  function reachableHipHeight(p){
    // Raise the pelvis for weight-bearing. At a wide step, lower it only enough for both boots to reach.
    let y=p.hipY;
    for(const [side,leg] of Object.entries(legs)){
      const joint=hipJoint(p,side,0);
      const ankle=ankleTarget(p,side);
      const reach=leg.thigh+leg.shin-.38;
      const rise=Math.sqrt(Math.max(0,reach*reach-(ankle.x-joint.x)**2));
      y=Math.max(y,ankle.y-joint.y-rise);
    }
    return y;
  }
  function legChain(p,side){
    const limb=legs[side];
    return chain(hipJoint(p,side),ankleTarget(p,side),limb.thigh,limb.shin,-1);
  }
  function skeleton(p){
    const hip=point(p.hipX,p.hipY+p.rise);
    const local=(x,y)=>offset(hip,(x-280)*pixel,(y-hipRow)*pixel,p.lean);
    const arm=(start,angle,elbowX,elbowY,handX,handY)=>({
      start,angle,
      joint:offset(start,elbowX*pixel,elbowY*pixel,angle),
      end:offset(start,handX*pixel,handY*pixel,angle)
    });
    return {
      hip,neck:local(277,311),cape:local(191,354),
      leftLeg:legChain(p,'left'),rightLeg:legChain(p,'right'),
      leftArm:arm(local(255,340),p.lean+p.armAngle,-13,29,-22,59),
      rightArm:arm(local(320,350),p.lean+p.swordAngle,9,20,29,31)
    };
  }
  function slashEffect(ctx,hand,t){
    const life=smooth((t-.30)/(strikePhase-.30))*(1-smooth((t-.54)/.23));
    if(life<=0)return;
    ctx.save();
    ctx.translate(hand.x+14,hand.y+3);ctx.rotate(-.12);ctx.scale(.87,.90);
    ctx.globalAlpha=life*.92;
    const light=ctx.createLinearGradient(20,-34,12,29);
    light.addColorStop(0,'#fff1b92b');light.addColorStop(.50,'#ffe2a6');light.addColorStop(.85,'#fff5c5');light.addColorStop(1,'#f5b7604f');
    ctx.fillStyle=light;
    ctx.beginPath();ctx.moveTo(5,-34);ctx.bezierCurveTo(53,-21,45,15,-13,19);
    ctx.bezierCurveTo(13,10,35,-9,5,-34);ctx.fill();
    ctx.strokeStyle='#fff7d0';ctx.lineWidth=1.15;ctx.beginPath();ctx.moveTo(9,-31);ctx.bezierCurveTo(46,-15,38,12,-6,18);ctx.stroke();
    ctx.fillStyle='#ffe1a1';
    for(const [x,y,r] of [[28,-28,3.2],[36,-18,2],[43,-9,1.65]]){
      ctx.beginPath();ctx.moveTo(x-r,y);ctx.quadraticCurveTo(x,y-.45,x,y-r);
      ctx.quadraticCurveTo(x+.4,y,x+r,y);ctx.quadraticCurveTo(x,y+.45,x,y+r);ctx.quadraticCurveTo(x-.4,y,x-r,y);ctx.fill();
    }
    ctx.restore();
  }
  function paintRig(ctx,imgs,p,feetX,feetY,scale=1,facing=1,state={}) {
    ctx.save();
    ctx.translate(feetX,feetY);ctx.scale(scale*facing,scale);
    if(state.clip){
      drawAction(ctx,imgs,state);
      ctx.restore();
      return;
    }
    const b=skeleton(p);
    function part(name,at,w,h,ox,oy,rot=0){
      ctx.save();ctx.translate(at.x,at.y);ctx.rotate(rot);
      ctx.drawImage(imgs[name],-w*ox,-h*oy,w,h);ctx.restore();
    }
    function skin(name,boneA,boneB,w,top,bottom){
      const dx=boneB.x-boneA.x,dy=boneB.y-boneA.y;
      const length=Math.hypot(dx,dy);
      const h=length+top+bottom;
      part(name,boneA,w,h,.50,top/h,Math.atan2(dy,dx)-Math.PI/2);
    }
    function leg(bone,boot,angle){
      skin('shin',bone.joint,bone.end,10,4,2);
      skin('thigh',bone.start,bone.joint,13,4,2);
      part(boot.name,bone.end,boot.width,boot.height,boot.anchorX,boot.anchorY,angle);
    }
    // Match the cuts in tools/walk_parts.py. Rotate around the attachment
    // inside each cut, keeping the hand, guard and blade together.
    function piece(name,joint,pivotX,pivotY,angle){
      ctx.save();
      ctx.translate(joint.x,joint.y);
      ctx.rotate(angle);
      ctx.scale(pixel,pixel);
      ctx.drawImage(imgs[name],-pivotX,-pivotY);
      ctx.restore();
    }
    piece('walkCape',b.cape,73,24,p.lean+p.capeLift);
    leg(b.rightLeg,boots.right,p.rightFoot);
    leg(b.leftLeg,boots.left,p.leftFoot);
    piece('walkSword',b.rightArm.start,7,66,b.rightArm.angle);
    piece('walkBody',b.hip,160,hipRow-116,p.lean);
    piece('walkHand',b.leftArm.start,49,20,b.leftArm.angle);
    if(state.showBones){
      ctx.strokeStyle='#1c706d';ctx.fillStyle='#8dfff3';ctx.lineWidth=1.25;
      const line=(...pts)=>{
        ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);
        for(const v of pts.slice(1))ctx.lineTo(v.x,v.y);
        ctx.stroke();
        for(const v of pts){ctx.beginPath();ctx.arc(v.x,v.y,1.75,0,TAU);ctx.fill();ctx.stroke();}
      };
      line(b.hip,b.neck,offset(b.neck,0,-22,p.lean));
      for(const joint of [b.leftLeg,b.rightLeg,b.leftArm,b.rightArm])line(joint.start,joint.joint,joint.end);
    }
    ctx.restore();
  }

  // A few shaded lobes per particle retain the soft clay-like silhouette of the art.
  let puffCanvas;
  function brush(){
    if(puffCanvas)return puffCanvas;
    const c=document.createElement('canvas');c.width=c.height=72;
    const ctx=c.getContext('2d');
    for(const [x,y,r] of [[35,41,29],[47,37,22],[29,26,20],[19,44,15]]){
      const edge=ctx.createRadialGradient(x-5,y-9,1,x,y,r);
      edge.addColorStop(0,'#fff4e1f6');edge.addColorStop(.54,'#e9cbaaeb');
      edge.addColorStop(.82,'#bc9a7a91');edge.addColorStop(1,'#aa896e00');
      ctx.fillStyle=edge;ctx.fillRect(x-r,y-r,r*2,r*2);
    }
    puffCanvas=c;return c;
  }
  function paintDust(ctx,particles,now,originX,originY,scale=1){
    if(!particles?.length)return;
    ctx.save();
    for(const puff of particles){
      const elapsed=now-puff.at;
      if(elapsed<0||elapsed>=puff.life)continue;
      const f=elapsed/puff.life,motion=1-Math.exp(-5*elapsed);
      const x=originX+(puff.x+puff.dx*motion)*scale;
      const y=originY+(puff.y-puff.up*motion)*scale;
      const r=puff.size*(.55+f*.78)*scale;
      ctx.globalAlpha=(1-smooth(f)) * puff.alpha * smooth(elapsed/.035);
      ctx.drawImage(brush(),x-r,y-r,r*2,r*2);
    }
    ctx.restore();
  }
  Object.assign(Valley,{clamp,lerp,smooth,TAU,image,rigImages,pose,skeleton,paintRig,paintDust,strikePhase,attackDuration,partNames:names});
})();
