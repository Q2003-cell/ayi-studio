'use strict';
window.Valley = window.Valley || {};
(() => {
  const files = {
    body:'body.png', feather:'feather.png', cape:'cape.png', legFar:'legFar.png',
    legNear:'legNear.png', pack:'pack.png', sword:'sword.png', tunic:'tunic.webp',
    upperArm:'upper-arm.webp', forearm:'forearm.webp', glove:'glove.webp',
    thigh:'thigh.webp', shin:'shin.webp', bootFar:'boot-far.webp', bootNear:'boot-near.webp',
    head:'hood-head.webp'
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
  const rest={hipX:0,hipY:-40.7,lean:.025,head:0,
    leftX:-4,leftY:0,leftFoot:0,rightX:5,rightY:0,rightFoot:0,
    leftHandX:10,leftHandY:-45,rightHandX:14,rightHandY:-44,sword:-.49};
  const legs={
    left:{hipX:-3,hipY:0,thigh:18,shin:17},
    right:{hipX:3,hipY:0,thigh:18.2,shin:17}
  };
  const boot={width:20,height:14,anchorX:.39,anchorY:.59};
  const airKeys=[
    {at:0,hipY:-29,lean:.10,leftX:4,rightX:-9,leftHandX:10,rightHandX:20,rightHandY:-38},
    {at:.16,hipY:-30,lean:.20,head:-.06,leftX:-14,leftY:-9,leftFoot:.39,rightX:15,rightY:-14,rightFoot:-.42,
      leftHandX:-4,leftHandY:-34,rightHandX:22,rightHandY:-46,sword:-.9},
    {at:.43,hipX:3,hipY:-29,lean:.24,head:-.13,leftX:-17,leftY:-10,leftFoot:.6,
      rightX:23,rightY:-20,rightFoot:-.38,leftHandX:-4,leftHandY:-30,rightHandX:29,rightHandY:-48,sword:-.72},
    {at:.69,hipX:1,hipY:-29,lean:.12,head:-.05,leftX:3,leftY:-4,leftFoot:.30,
      rightX:15,rightY:-8,rightFoot:-.20,leftHandX:-8,leftHandY:-36,rightHandX:22,rightHandY:-38,sword:-.51},
    {at:1,hipX:0,hipY:-29,lean:.05,leftX:-10,rightX:12,leftHandX:-9,leftHandY:-35,rightHandX:20,rightHandY:-32,sword:-.46}
  ];
  const slashKeys=[
    {at:0},
    {at:.17,hipX:-6,hipY:-24,lean:-.15,head:.08,leftX:13,rightX:-18,rightFoot:-.11,
      leftHandX:12,leftHandY:-31,rightHandX:-9,rightHandY:-45,sword:-1.88},
    {at:.39,hipX:8,hipY:-22,lean:.46,head:.05,leftX:18,rightX:-20,rightFoot:-.25,
      leftHandX:-9,leftHandY:-33,rightHandX:50,rightHandY:-35,sword:.06},
    {at:.58,hipX:8,hipY:-23,lean:.44,head:.11,leftX:20,rightX:-19,rightFoot:-.25,
      leftHandX:-7,leftHandY:-35,rightHandX:47,rightHandY:-31,sword:.28},
    {at:.80,hipX:4,hipY:-26,lean:.17,head:.03,leftX:12,rightX:-12,rightFoot:-.16,
      leftHandX:3,leftHandY:-34,rightHandX:28,rightHandY:-29,sword:.12},
    {at:1}
  ];
  const fields=Object.keys(rest);
  function blend(a,b,amount){
    const out={};
    for(const key of fields)out[key]=lerp(a[key]??rest[key],b[key]??rest[key],amount);
    return out;
  }
  function sample(keys,t){
    const right=keys.findIndex(k=>k.at>=t);
    if(right<=0)return {...rest,...keys[0]};
    const a=keys[right-1],b=keys[right];
    return blend(a,b,smooth((t-a.at)/(b.at-a.at)));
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
    const {time=0,gait=0,pace=0,run=false,jump=null,land=1,slash=1,hang=false}=state;
    const angle=gait*TAU;
    const runMix=state.runMix??(run?1:0);
    const [leftX,leftY,leftFoot]=stride(gait+.5,runMix,pace);
    const [rightX,rightY,rightFoot]=stride(gait,runMix,pace);
    let p={...rest,leftX:leftX-4*(1-pace),leftY,leftFoot,rightX:rightX+5*(1-pace),rightY,rightFoot,
      hipX:pace*lerp(.6,4.1,runMix),
      hipY:lerp(rest.hipY,-33.6,runMix)-pace*lerp(.7,2.4,runMix)*Math.sin(angle*2+.6),
      lean:pace*lerp(.045,.27,runMix),head:-.07*pace+Math.sin(angle*2)*.04*pace,
      leftHandX:7+Math.cos(angle)*lerp(9,14,runMix)*pace,leftHandY:-34-Math.sin(angle)*4*pace,
      rightHandX:16-Math.cos(angle)*lerp(8,12,runMix)*pace,rightHandY:-34+Math.sin(angle)*5*pace,
      sword:-.50+Math.sin(angle-.6)*.21*pace};
    p.hipY=reachableHipHeight(p);
    const shoulderRise=p.hipY+28;
    p.leftHandY+=shoulderRise;
    p.rightHandY+=shoulderRise;
    let capeLift=pace*lerp(.22,.43,runMix)+Math.sin(time*7-gait*.64)*.08;
    let packLean=.15*pace*Math.sin(angle-.93), featherLean=.09*Math.sin(time*5.6-angle*.3), lagY=0;
    if(jump!==null){
      const q=clamp(jump,0,1);
      const blendIn=state.airBlend??1;
      p=blend(p,sample(airKeys,q),blendIn*smooth(q/.12));
      capeLift+=blendIn*(.58*Math.sin(q*Math.PI)-.25*smooth((q-.70)/.30));
      packLean+=blendIn*.18*Math.sin((q-.08)*TAU);
      featherLean+=blendIn*.19*Math.sin(q*2.8+.2);
    }else if(land<1){
      const dip=1-smooth(land/.70);
      const lag=Math.sin(Math.PI*smooth((land-.13)/.87));
      const weight=1-smooth((land-.35)/.65);
      p=blend(p,{...rest,hipY:-29+9*dip,hipX:3*dip,lean:.19*dip,head:.13*dip,leftX:-10,rightX:12,
        rightHandX:20,rightHandY:-31,leftHandX:-6,leftHandY:-29},weight);
      lagY=-9*dip+5*lag;capeLift-=.46*lag;packLean-=.30*lag;
    }
    if(hang){
      p={...p,hipY:-31,lean:.21,leftX:-13,leftY:-6,rightX:10,rightY:-8,leftHandX:9,leftHandY:-51,
        rightHandX:21,rightHandY:-59,sword:.20};capeLift+=.2;
    }
    if(slash<1){
      const q=clamp(slash,0,1);
      const weight=smooth(q/.13)*(1-smooth((q-.72)/.28));
      const strike=sample(slashKeys,q);
      if(jump!==null){
        strike.leftX=p.leftX;strike.rightX=p.rightX;strike.leftY=p.leftY;strike.rightY=p.rightY;
      }
      p=blend(p,strike,weight);
      const follow=smooth((q-.23)/.30)*(1-smooth((q-.52)/.42));
      capeLift+=.55*follow;packLean-=.27*follow;lagY-=3.5*follow;featherLean+=.20*follow;
    }
    return {...p,capeLift,packLean,featherLean,lagY};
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
    const hip=point(p.hipX,p.hipY);
    const neck=offset(hip,-1,-22.5,p.lean);
    const shoulder=offset(hip,-3.5,-17,p.lean);
    const otherShoulder=offset(hip,9,-17,p.lean);
    const leftLeg=legChain(p,'left');
    const rightLeg=legChain(p,'right');
    const leftArm=chain(otherShoulder,point(p.leftHandX,p.leftHandY),12,12,1);
    const rightArm=chain(shoulder,point(p.rightHandX,p.rightHandY),14,15,1);
    return {hip,neck,leftLeg,rightLeg,leftArm,rightArm};
  }
  function slashEffect(ctx,hand,t){
    const life=smooth((t-.25)/.11)*(1-smooth((t-.47)/.26));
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
    function leg(bone,name,angle){
      skin('shin',bone.joint,bone.end,10,4,2);
      skin('thigh',bone.start,bone.joint,13,4,2);
      part(name,bone.end,boot.width,boot.height,boot.anchorX,boot.anchorY,angle);
    }
    function arm(bone,handAngle,weapon){
      skin('forearm',bone.joint,bone.end,9,3.4,2);
      skin('upperArm',bone.start,bone.joint,12.5,3.8,3.1);
      if(weapon)part('sword',bone.end,32,13,.20,.48,p.sword);
      part('glove',bone.end,10.8,11,.43,.51,handAngle);
    }
    ctx.globalAlpha=.82;leg(b.leftLeg,'bootFar',p.leftFoot);arm(b.leftArm,.20,false);ctx.globalAlpha=1;
    part('cape',offset(b.hip,-10,-19+p.lagY,p.lean),42,23,.89,.33,p.capeLift+p.lean*.35);
    part('pack',offset(b.hip,-16,-14+p.lagY,p.lean),24,28,.58,.48,p.lean+p.packLean);
    leg(b.rightLeg,'bootNear',p.rightFoot);
    part('tunic',b.hip,32,31,.53,.85,p.lean);
    const headAngle=p.lean*.35+p.head;
    part('head',b.neck,57,44,.54,.91,headAngle);
    part('feather',offset(b.neck,-10,-28,headAngle),29,32,.83,.84,headAngle+p.featherLean);
    arm(b.rightArm,p.sword*.62,true);
    if(state.slash<1)slashEffect(ctx,b.rightArm.end,state.slash);
    if(state.showBones){
      ctx.strokeStyle='#1c706d';ctx.fillStyle='#8dfff3';ctx.lineWidth=1.25;
      const line=(...pts)=>{
        ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);
        for(const v of pts.slice(1))ctx.lineTo(v.x,v.y);
        ctx.stroke();
        for(const v of pts){ctx.beginPath();ctx.arc(v.x,v.y,1.75,0,TAU);ctx.fill();ctx.stroke();}
      };
      line(b.hip,b.neck,offset(b.neck,0,-22,headAngle));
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
  Object.assign(Valley,{clamp,lerp,smooth,TAU,image,rigImages,pose,skeleton,paintRig,paintDust,partNames:names});
})();
