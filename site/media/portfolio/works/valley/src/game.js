'use strict';
(() => {
  const V=Valley,{clamp,lerp,zone,rooms,ground,ax,ay}=V;
  const xy=(s,x)=>lerp(s.y,s.y2,clamp((x-s.x1)/(s.x2-s.x1),0,1));
  const has=(s,x)=>x>=s.x1-7&&x<=s.x2+7;
  const approach=(value,goal,delta)=>value<goal?Math.min(value+delta,goal):Math.max(value-delta,goal);
  // Same body width as the push contact (67 minus the box half-width of 46).
  const bodyHalfWidth=21,bodyHeight=88;
  const runMix=vx=>clamp((Math.abs(vx)-149)/100,0,1);
  function footstepX(fast,gait){
    if(!fast)return 13;
    return Math.floor(gait*2)%2===0?4:11;
  }
  const dustStyle={
    walk:{count:3,size:4.0,spread:12,life:.29,lift:7,alpha:.59},
    run:{count:7,size:10.0,spread:31,life:.46,lift:17,alpha:.87},
    launch:{count:10,size:11.6,spread:36,life:.52,lift:19,alpha:.92},
    land:{count:9,size:10.4,spread:32,life:.49,lift:17,alpha:.88}
  };
  function makeDust(kind,x,y,facing,at,seed=1){
    const style=dustStyle[kind];
    const random=()=>{
      seed=(Math.imul(seed,1664525)+1013904223)>>>0;
      return seed/4294967296;
    };
    return Array.from({length:style.count},(_,i)=>{
      const sway=kind==='land'&&i%3===0?facing:-facing;
      return {
        x:x+(random()-.5)*style.size*1.45,
        y:y-2-random()*style.size*.47,
        dx:sway*style.spread*(.29+random()*.84),
        up:style.lift*(.30+random()*.76),
        life:style.life*(.67+random()*.41),
        size:style.size*(.48+random()*.62),
        alpha:style.alpha*(.65+random()*.35),
        at:at+random()*.035
      };
    });
  }
  function position(x,y,ground){
    return {x,y,ground,vx:0,vy:0,age:0,jumpSpeed:429,facing:1,land:1,slash:1,
      gait:0,pace:0,coyote:0,jumpBuffer:0,blink:false,shadowY:y,attackFacing:1,jumping:false};
  }
  class Level {
    constructor(callbacks={}){
      this.emit=callbacks.emit||(()=>{});
      this.reset();
    }
    reset(){
      this.time=0;this.room='forest';this.hero=position(288,483,'slope');
      this.platforms=V.platforms();
      this.boxX=529;this.pressure=0;this.power=0;this.springAge=2;this.bounce=null;
      this.transfer=null;this.balloonAge=null;
      this.collected=new Set();this.coinDrops=[];this.coins=0;this.hearts=3;
      this.node=0;this.checkpoint={x:288,y:483,ground:'slope',room:'forest',name:'商店'};
      this.crateBroken=false;this.gateOpen=false;this.activePassage=null;this.spawnSerial=0;
      this.cameThroughCave=false;this.done=false;this.failed=false;this.transition=null;this.cooldown=0;
      this.monster={x:ax(831),y:ay(783),direction:1,alive:true,flash:0,hp:2};
      this.held=new Set();this.pressed=new Set();
      this.taught=new Set();this.visited=new Set();
      this.dust=[];this.dustSequence=0;
    }
    input(key,down){
      if(down){
        // Remember held directions across a fade, but never queue actions during transit.
        if(!this.transition&&!this.transfer&&!this.held.has(key))this.pressed.add(key);
        this.held.add(key);
      }
      else this.held.delete(key);
    }
    release(){this.held.clear();this.pressed.clear();}
    get running(){return this.held.has('ShiftLeft')||this.held.has('ShiftRight');}
    get springCompression(){
      return this.springAge<.115?V.smooth(this.springAge/.115):1-V.smooth((this.springAge-.115)/.16);
    }
    get surfaces(){
      const list=ground[this.room].filter(s=>s.id!=='spare'||!this.crateBroken);
      if(this.room==='cave')list.push(zone('box',this.boxX-46,this.boxX+46,558-6*this.pressure));
      for(const id of this.activePlatforms()){
        const {x,y,half}=this.platforms[id];
        list.push(zone(id,x-half,x+half,y));
      }
      return list;
    }
    activePlatforms(){
      if(this.room==='forest')return ['lift','cart'];
      return this.room==='summit'?['raft']:[];
    }
    note(text,sound){this.emit('note',{text,sound});}
    advance(node){if(node>this.node){this.node=node;this.emit('node',node);}}
    setCheckpoint(x,y,ground,room,name){
      if(this.checkpoint.name===name)return;
      this.checkpoint={x,y,ground,room,name};
      this.note('检查点 · '+name,'confirm');
    }
    transitionTo(action,text='',midpoint=.27,duration=.60){
      if(this.transition||this.transfer)return;
      this.transition={age:0,midpoint,duration,moved:false,action:()=>{this.dust=[];action();}};
      if(text)this.note(text,'splash');
    }
    place(room,x,y,floor){
      const previous=this.hero;
      this.room=room;this.hero=position(x,y,floor);this.spawnSerial++;
      this.hero.gait=previous.gait;
      this.hero.facing=previous.facing;
      this.transfer=null;this.bounce=null;this.springAge=2;this.activePassage=null;
      this.pressed.clear();
    }
    respawn(text='回到检查点'){
      this.transitionTo(()=>{
        const cp=this.checkpoint;
        this.place(cp.room,cp.x,cp.y,cp.ground);
        this.release();
        if(this.hearts<=0)this.hearts=3;
        this.cooldown=.85;
        if(this.room==='cave'&&!this.gateOpen)this.resetBox();
      },text);
    }
    travel(room,x,y,floor,name,node){
      this.transitionTo(()=>{
        this.place(room,x,y,floor);this.node=node;
        this.setCheckpoint(x,y,floor,room,name);
        if(room==='summit')this.cameThroughCave=true;
        this.visited.add(room);
      },'',.22,.44);
    }
    checkPassages(){
      if(this.transition||this.transfer||this.done)return;
      const p=this.hero;
      const zone=V.passages.find(z=>z.room===this.room&&z.floor===p.ground&&
        p.x+bodyHalfWidth>z.left&&p.x-bodyHalfWidth<z.right&&
        p.y>z.top&&p.y-bodyHeight<z.bottom)??null;
      if(zone===this.activePassage)return;
      this.activePassage=zone;
      if(!zone)return;
      if(zone.room==='forest')this.travel('cave',177,305,'entry','晶洞入口',6);
      else if(this.gateOpen&&this.power>=1){
        if(zone.floor==='altar')this.rideEnergy(935,311,'exit');
        else this.travel('summit',164,645,'shore','瀑布浮岛',7);
      }
    }
    resetBox(){
      this.boxX=529;this.pressure=0;
      if(this.hero.ground==='box'||(this.hero.y>548&&Math.abs(this.hero.x-529)<74)){
        this.hero=position(422,648,'road');
      }
    }
    updatePlatforms(dt){
      for(const id of this.activePlatforms()){
        const m=this.platforms[id];
        m.previous=m[m.axis];
        m.wait=Math.max(0,m.wait-dt);
        if(m.wait>0)continue;
        const end=m.dir>0?m.max:m.min;
        m[m.axis]=approach(m.previous,end,m.speed*dt);
        if(m[m.axis]===end){m.dir*=-1;m.wait=id==='cart'?1.8:1.1;}
        if(this.hero.ground===id)this.hero[m.axis]+=m[m.axis]-m.previous;
      }
    }
    context(){
      const {x,y,ground:floor}=this.hero;
      if(this.transfer||this.transition||this.bounce||!floor)return {label:''};
      if(this.room==='cave'){
        if(floor==='entry'&&x<202)return {label:'返回断桥',act:()=>this.travel('forest',1900,530,'bank','晶矿入口',5)};
        if(floor==='exit'&&x>1015&&!this.gateOpen)return {label:'推木箱压住下层的机关'};
        if(this.gateOpen){
          if(this.power<1)return {label:'魔法门正在充能'};
          if((floor==='road'||floor==='box')&&Math.abs(x-672)<188)return {label:'借蓝光升到石台',act:()=>this.rideEnergy(663,457,'altar')};
          if(floor==='altar'||floor==='exit')return {label:''};
          return {label:'靠近中央蓝光'};
        }
        if(floor==='road'||floor==='box')return {label:'重置木箱',act:()=>{this.resetBox();this.note('木箱已复位','confirm');}};
        return {label:floor==='wood'||floor==='altar'?'从平台边缘落到下层':'去下层推木箱'};
      }
      if(this.room==='summit'){
        if(floor==='shore'&&x<217)return {label:'返回洞穴',act:()=>this.travel('cave',1050,311,'exit','晶洞出口',6)};
        if(floor==='turn')return {label:'向左上石阶'};
        if(floor==='returnSteps'||floor==='returnTop')return {label:'向左走到木梯旁，再向右登顶'};
        if(floor==='terrace')return {label:'向右登上旗台'};
        if(floor==='raft')return {label:'靠右岸时向右跳下'};
        if(floor==='island')return {label:'从平台右边跳到第二座浮岛'};
        if(floor==='shore'&&x<390)return {label:'跳到蘑菇上，或从下方搭车'};
        return {label:''};
      }
      if(floor==='lift')return {label:'向右跳上草台'};
      if(floor==='cart')return {label:'向右跳下矿车，落到洞口前'};
      if(floor==='pillar')return {label:'召回矿车',act:()=>{
        const cart=this.platforms.cart;cart.dir=-1;cart.wait=0;this.note('矿车驶向左站','confirm');
      }};
      if(floor==='high')return {label:'助跑，向右跳上吊板'};
      if(x>638&&x<836&&y>398)return {label:'跳上木箱，或挥剑击碎右边的箱子'};
      if(x<234&&y>430)return {label:'与商人交谈',dialogue:true,act:()=>{
        const healed=this.coins>=3&&this.hearts<3;
        if(healed){this.coins-=3;this.hearts=3;}
        this.emit('dialogue',healed ? ['收下这瓶药水吧。','花了 3 枚金币，体力已经恢复了。'] :
          ['小骑士，从木箱跳上草台，就能搭上吊板。','受伤了就来找我，3 枚金币能换一瓶回复体力的药水。']);
      }};
      return {label:''};
    }
    rideEnergy(x,y,floor){
      if(this.transfer||this.transition)return;
      const portal=floor==='exit';
      this.transfer={x0:this.hero.x,y0:this.hero.y,x,y,floor,portal,age:0,fade:0};
      this.hero.jumpBuffer=0;
      this.hero.ground=null;this.hero.vx=0;this.hero.jumping=true;
      this.emit('sound','gate');
    }
    updateEnergy(dt){
      const ride=this.transfer,p=this.hero;
      ride.age+=dt;
      const f=clamp(ride.age/(ride.portal ? .80 : .94),0,1);
      if(ride.portal){
        // Fade in place at both ends. Only the light travels across the gap.
        ride.fade=V.smooth(Math.min(f,1-f)/.25);
        const travel=V.smooth((f-.25)/.50);
        p.x=lerp(ride.x0,ride.x,travel);
        p.y=lerp(ride.y0,ride.y,travel);
        p.shadowY=p.y;
      }else{
        p.x=lerp(ride.x0,ride.x,V.smooth(f));
        p.y=lerp(ride.y0,ride.y,V.smooth(f))-68*Math.sin(Math.PI*f);
        p.vy=lerp(-425,425,f);p.shadowY=p.y+160;
      }
      if(f===1){
        p.vy=0;p.ground=ride.floor;p.land=0;p.jumping=false;p.shadowY=p.y;
        this.transfer=null;this.dustAt('land',p.x,p.y,1);
      }
    }
    updatePuzzle(dt){
      if(this.room!=='cave')return;
      if(!this.gateOpen){
        const aligned=Math.abs(this.boxX-672)<4;
        this.pressure=approach(this.pressure,aligned?1:0,dt*3.5);
        if(this.pressure===1){
          this.gateOpen=true;this.boxX=672;this.note('压板已接通','gate');
        }
      }else if(this.power<1){
        this.power=Math.min(1,this.power+dt*.85);
        if(this.power===1)this.note('石门已开启，借蓝光登上石台','chime');
      }
    }
    pushBox(p,oldX,dt){
      if(this.room!=='cave'||p.y<=560-6*this.pressure||p.ground==='box')return;
      const side=oldX<this.boxX?-1:1;
      if((p.x-this.boxX)*side>=67)return;
      if(!this.gateOpen&&p.ground==='road'){
        const target=clamp(p.x-side*67,359,934);
        this.boxX=approach(this.boxX,target,88*dt);
        if(Math.abs(this.boxX-672)<4)this.boxX=672;
      }
      p.x=this.boxX+side*67;p.vx=(p.x-oldX)/dt;
    }
    breakCrate(){
      if(this.crateBroken)return;
      this.crateBroken=true;
      this.coinDrops=Array.from({length:5},(_,i)=>({
        x:768+i*16,y:457-Math.sin(i*Math.PI/4)*32,taken:false
      }));
      this.note('木箱碎了 · 金币散落在草径上','hit');
    }
    sword(){
      const p=this.hero;
      if(this.room==='forest'){
        const front=(x,range)=>Math.abs(x-p.x)<range&&(x-p.x)*p.attackFacing>-20;
        if(!this.crateBroken&&front(800,80)&&Math.abs(p.y-505)<61)this.breakCrate();
        const m=this.monster;
        if(m.alive&&front(m.x,94)&&Math.abs(p.y-m.y)<70){
          m.hp--;m.flash=.37;
          if(m.hp<=0){
            m.alive=false;this.coins+=3;this.note('击退巡逻怪 · 金币 +3','chime');
          }else this.note('击中巡逻怪','hit');
        }
      }
      this.emit('sound','swing');
    }
    dustAt(kind,x,y,facing){
      this.dust.push(...makeDust(kind,x,y,facing,this.time,++this.dustSequence));
    }
    move(dt){
      const p=this.hero;
      const down=(...keys)=>keys.some(k=>this.held.has(k));
      const press=(...keys)=>keys.some(k=>this.pressed.has(k));
      const direction=Number(down('ArrowRight','KeyD'))-Number(down('ArrowLeft','KeyA'));
      if(press('Enter','Context')){
        const interaction=this.context();
        interaction.act?.();
        if(interaction.dialogue){p.jumpBuffer=0;return;}
      }
      if(this.transition||this.transfer||p!==this.hero)return;
      if(press('Space','KeyW'))p.jumpBuffer=.135;
      p.jumpBuffer=Math.max(0,p.jumpBuffer-dt);
      p.coyote=p.ground ? .105 : Math.max(0,p.coyote-dt);
      const activeGround=p.ground;
      if(press('KeyX')&&p.slash>=1){p.slash=0;p.attackFacing=direction||p.facing;}
      const beforeSlash=p.slash;
      p.slash=Math.min(1,p.slash+dt/V.attackDuration);
      if(beforeSlash<V.strikePhase&&p.slash>=V.strikePhase)this.sword();
      p.land=Math.min(1,p.land+dt/.27);
      if(this.bounce){
        p.vx=0;p.jumpBuffer=0;
        if(this.springAge<.115){
          p.y=this.bounce.y+this.bounce.height*.32*this.springCompression;
          p.shadowY=p.y;
          return;
        }
        p.jumpSpeed=this.bounce.speed;p.vy=-p.jumpSpeed;p.ground=null;p.coyote=0;
        p.jumping=true;p.age=0;p.land=1;this.bounce=null;
        this.dustAt('launch',p.x,p.y,p.facing);this.emit('sound','jump');
      }
      const limit=this.running?251:148;
      p.vx=approach(p.vx,direction*limit,dt*(direction?(p.ground?1420:940):1900));
      if(direction)p.facing=direction;
      if(p.jumpBuffer&&p.coyote){
        this.dustAt('launch',p.x-8*p.facing,p.y,p.facing);
        p.jumpSpeed=this.running?449:425;
        p.vy=-p.jumpSpeed;p.ground=null;p.coyote=0;p.jumpBuffer=0;p.age=0;p.land=1;p.jumping=true;
        this.emit('sound','jump');
      }
      const oldX=p.x,oldY=p.y;
      p.x=clamp(p.x+p.vx*dt,20,rooms[this.room].w-19);
      this.pushBox(p,oldX,dt);
      if(this.room==='cave'&&p.y<362&&this.power<1&&p.x>1056){p.x=1056;p.vx=0;}
      const surfaces=this.surfaces;
      const origin=surfaces.find(q=>q.id===p.ground);
      if(origin&&p.x>=origin.x1&&p.x<=origin.x2){
        p.y=xy(origin,p.x);p.vy=0;
      }else if(origin?.walk){
        // At the two switchbacks, select a flight by the landing just traversed.
        const choices=surfaces.filter(s=>s.walk&&p.x>=s.x1&&p.x<=s.x2&&Math.abs(xy(s,p.x)-oldY)<10);
        const preferred={turn:'returnSteps',returnTop:'terrace',terrace:'lastSteps'};
        const next=choices.find(s=>s.id===preferred[origin.id])||choices[0];
        if(next){p.ground=next.id;p.y=xy(next,p.x);p.vy=0;}
        else if(has(origin,p.x))p.y=xy(origin,p.x);
        else p.ground=null;
      }else if(!origin||!has(origin,p.x))p.ground=null;
      if(!p.ground){
        p.age+=dt;p.vy=Math.min(820,p.vy+916*dt);
        p.y+=p.vy*dt;
        if(p.vy<0&&this.room==='forest'&&!this.crateBroken&&p.x>790&&p.x<836&&oldY>=505&&p.y<505)this.breakCrate();
        if(p.vy>=0){
          const landing=surfaces.filter(s=>has(s,p.x)&&oldY<=(s.id==='lift'?this.platforms.lift.previous:xy(s,p.x))+1.2&&p.y>=xy(s,p.x))
            .sort((a,b)=>xy(a,p.x)-xy(b,p.x))[0];
          if(landing){
            if(p.vy>130&&!activeGround){
              p.land=0;this.emit('sound','land');
              this.dustAt('land',p.x,xy(landing,p.x),p.facing);
            }
            p.y=xy(landing,p.x);p.vy=0;p.ground=landing.id;p.age=0;p.jumping=false;
            if(landing.id==='spring'||landing.id==='mushroom'){
              this.springAge=0;this.bounce={speed:landing.id==='spring'?605:604,y:p.y,height:landing.id==='spring'?94:53};
            }
          }
        }
      }
      const fast=Math.abs(p.vx)>174;
      const beforeStep=Math.floor(p.gait*2);
      p.gait+=Math.abs(p.x-oldX)/lerp(70,101,runMix(p.vx));
      if(activeGround&&p.ground&&p.land>.42&&Math.abs(p.vx)>24&&Math.floor(p.gait*2)>beforeStep){
        const contact=footstepX(fast,p.gait);
        this.dustAt(fast?'run':'walk',p.x+contact*p.facing,p.y,p.facing);
      }
      p.pace=approach(p.pace,clamp(Math.abs(p.vx)/limit,0,1),dt*7);
      const below=surfaces.map(s=>has(s,p.x)?xy(s,p.x):Infinity).filter(y=>y>=p.y-1.2);
      p.shadowY=Math.min(rooms[this.room].fall,...below);
      p.blink=this.cooldown>.15&&Math.floor(this.cooldown*14)%2===0;
    }
    progress(dt){
      const p=this.hero;
      if(p.y>rooms[this.room].fall){this.respawn('落水 · 返回'+this.checkpoint.name);return;}
      if(this.room==='forest'){
        if(p.x>=650)this.advance(1);
        if(p.ground==='high'){this.advance(2);this.setCheckpoint(768,325,'high','forest','水晶高台');}
        if(p.ground==='lift')this.advance(3);
        if(p.ground==='pillar'||p.ground==='cart')this.advance(4);
        if(p.ground==='bank'&&p.x>1695){this.advance(5);this.setCheckpoint(1800,530,'bank','forest','晶矿入口');}
        const m=this.monster;
        if(m.alive){
          m.x+=m.direction*55*dt;
          if(m.x<ax(670)||m.x>ax(1020))m.direction*=-1;
          m.flash=Math.max(0,m.flash-dt);
          if(this.cooldown<=0&&Math.abs(p.x-m.x)<36&&Math.abs(p.y-m.y)<31){
            this.cooldown=1.1;this.hearts--;
            p.vx=(p.x<m.x?-1:1)*175;p.vy=-220;p.ground=null;p.age=0;p.jumping=false;
            this.emit('sound','hit');
            if(this.hearts<=0){
              this.failed=true;this.release();this.emit('fail');return;
            }
          }
        }
        for(const coin of this.coinDrops){
          if(!coin.taken&&Math.abs(coin.x-p.x)<24&&Math.abs(coin.y-(p.y-38))<46){
            coin.taken=true;this.coins++;this.emit('sound','chime');
          }
        }
      }else if(this.room==='summit'){
        if(this.balloonAge===null&&Math.abs(p.x-1247)<42&&p.y>=372&&p.y<=504){
          this.balloonAge=0;this.emit('sound','chime');
        }
        if(p.x>925&&p.ground){this.advance(8);this.visited.add('flag');}
        if(this.gateOpen&&this.cameThroughCave&&Math.abs(p.x-1184)<31&&p.y>=137&&p.y<=225){
          this.done=true;this.emit('win',{gems:this.collected.size,coins:this.coins,time:this.time});
        }
      }
      for(const jewel of V.crystals){
        if(jewel.room!==this.room||this.collected.has(jewel.id))continue;
        if(Math.abs(jewel.x-p.x)<31&&Math.abs(jewel.y-(p.y-44))<49){
          this.collected.add(jewel.id);this.emit('sound','chime');
        }
      }
    }
    retry(){
      if(!this.failed)return;
      this.failed=false;
      this.respawn();
    }
    update(dt){
      if(this.failed||this.done)return;
      this.time+=dt;
      while(this.dust.length&&this.time-this.dust[0].at>.60)this.dust.shift();
      if(this.transition){
        const change=this.transition;change.age+=dt;
        if(change.age>=change.midpoint&&!change.moved){change.action();change.moved=true;}
        if(change.age>=change.duration)this.transition=null;
        this.pressed.clear();return;
      }
      if(!this.transfer&&this.pressed.has('KeyR')){this.respawn();this.pressed.clear();return;}
      this.cooldown=Math.max(0,this.cooldown-dt);
      this.springAge+=dt;
      if(this.balloonAge!==null)this.balloonAge+=dt;
      this.updatePlatforms(dt);
      if(this.transfer)this.updateEnergy(dt);else this.move(dt);
      this.updatePuzzle(dt);
      if(!this.transition)this.progress(dt);
      this.checkPassages();
      this.pressed.clear();
    }
    motion(t){
      const p=this.hero;
      const attacking=p.slash<1;
      const facing=attacking?p.attackFacing:Math.abs(p.vx)>22?Math.sign(p.vx):p.facing;
      const airborne=p.jumping ? clamp((p.vy+p.jumpSpeed)/(p.jumpSpeed*2),0,1) : lerp(.70,1,clamp(p.age/.40,0,1));
      const jump=(p.ground||this.transfer?.portal) ? null : airborne;
      let clip=null;
      if(attacking)clip='attack';
      else if(jump!==null||p.land<1)clip='jump';
      else if(Math.abs(p.vx)>174)clip='run';
      else if(Math.abs(p.vx)>8)clip='walk';
      return {time:t,gait:p.gait,pace:p.pace,runMix:runMix(p.vx),facing,dust:this.dust,dustTime:this.time,
        jump,land:p.land,slash:p.slash,clip,opacity:1-(this.transfer?.fade??0)};
    }
  }
  Object.assign(V,{Level,makeDust,footstepX});
})();
