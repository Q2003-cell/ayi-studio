'use strict';
(() => {
  const V=Valley,{clamp,lerp,W,H}=V;
  const LIFT_BOTTOM=389,LIFT_TOP=302,LIFT_X=1022;
  const CART_LEFT=1452,CART_RIGHT=1788,CART_Y=280;
  const names=['商店起点','木箱阶梯','水晶高台','绳梯上升','石柱候车','矿车轨道','崖顶落地','水晶洞窟','终点旗台'];
  const task=[
    '沿小路向右走，利用木箱爬上水晶高台',
    '借两级木箱向左跳到水晶高台',
    '面向右侧，按住 Shift 助跑跳向吊板',
    '站在吊板上，按 ↑ 升到石柱高度',
    '等矿车靠站，再跳上去',
    '坐到右端后跳上石阶。按 ↓ 可探身取晶',
    '太阳纹石门挡住上行路，沿石阶下到洞口',
    '在洞内拉杆开启石门，再沿石阶登顶',
    '触碰红旗，完成溪谷关卡'
  ];
  const zone=(id,x1,x2,y,y2=y,walk=false)=>({id,x1,x2,y,y2,walk});
  const forestFloor=[
    zone('field',0,286,482,482,true),zone('slope',286,421,482,523,true),
    zone('grass',421,688,523,529,true),zone('crates-base',688,961,529,529,true),
    zone('lower-right',1238,2048,526,520,true),
    zone('crate1',696,770,470),zone('crate2',730,808,416),zone('spare',776,829,470),
    zone('high',540,798,325),zone('pillar',1170,1350,342),
    zone('rim1',1577,1620,506,506,true),zone('rim2',1617,1654,485,485,true),
    zone('rim3',1650,1682,463,463,true),zone('rim4',1679,1710,439,439,true),
    zone('rim5',1707,1747,417,417,true),zone('rim6',1744,1781,394,394,true),
    zone('rim7',1778,1814,371,371,true),zone('rim8',1811,1854,347,347,true),
    zone('rim9',1850,1882,322,322,true),zone('rim10',1851,2048,273),
    zone('flag',1808,2048,175)
  ];
  const caveSteps=[
    zone('step1',1400,1448,476,476,true),zone('step2',1448,1496,450,450,true),
    zone('step3',1496,1544,424,424,true),zone('step4',1544,1592,398,398,true),
    zone('step5',1592,1640,372,372,true),zone('step6',1640,1688,346,346,true),
    zone('step7',1688,1736,320,320,true),zone('step8',1736,1784,294,294,true),
    zone('step9',1784,1832,268,268,true),zone('step10',1832,1880,242,242,true),
    zone('step11',1880,2046,216,216,true)
  ];
  const caveFloor=[zone('cave-floor',0,W,501,501,true),...caveSteps];
  const xy=(s,x)=>lerp(s.y,s.y2,clamp((x-s.x1)/(s.x2-s.x1),0,1));
  const has=(s,x)=>x>=s.x1-7&&x<=s.x2+7;
  const approach=(value,goal,delta)=>value<goal?Math.min(value+delta,goal):Math.max(value-delta,goal);
  const runMix=vx=>clamp((Math.abs(vx)-149)/100,0,1);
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
      gait:0,pace:0,coyote:0,jumpBuffer:0,blink:false,shadowY:y,hang:false,attackFacing:1,jumping:false};
  }
  class Level {
    constructor(callbacks={}){
      this.emit=callbacks.emit||(()=>{});
      this.reset();
    }
    reset(){
      this.time=0;this.room='forest';this.hero=position(288,483,'slope');
      this.viewX=540;this.viewY=347;this.viewH=550;
      this.liftY=LIFT_BOTTOM;this.liftGoal=LIFT_BOTTOM;this.liftMoving=false;this.liftIdle=0;
      this.cartX=CART_LEFT;this.cartDirection=1;this.cartWait=1.7;
      this.collected=new Set();this.coinDrops=[];this.coins=0;this.hearts=3;
      this.node=0;this.checkpoint={x:288,y:483,ground:'slope',room:'forest',name:'商店'};
      this.crateBroken=false;this.gateOpen=false;this.chestOpen=false;this.cliffReached=false;
      this.cameThroughCave=false;this.done=false;this.transition=null;this.cooldown=0;
      this.monster={x:1560,y:523,direction:1,alive:true,flash:0,hp:2};
      this.hint='';this.held=new Set();this.pressed=new Set();
      this.dust=[];this.dustSequence=0;
    }
    input(key,down){
      if(down){if(!this.held.has(key))this.pressed.add(key);this.held.add(key);}
      else this.held.delete(key);
    }
    release(){this.held.clear();this.pressed.clear();}
    get running(){return this.held.has('ShiftLeft')||this.held.has('ShiftRight');}
    get surfaces(){
      if(this.room==='cave')return caveFloor;
      const list=this.crateBroken?forestFloor.filter(x=>x.id!=='spare'):forestFloor;
      return [...list,zone('lift',LIFT_X-71,LIFT_X+71,this.liftY),
        zone('cart',this.cartX-66,this.cartX+66,CART_Y)];
    }
    note(text,sound){this.emit('note',{text,sound});}
    advance(node){if(node>this.node){this.node=node;this.emit('node',node);}}
    setCheckpoint(x,y,ground,room,name){
      if(this.checkpoint.name===name)return;
      this.checkpoint={x,y,ground,room,name};
      this.note('检查点 · '+name,'confirm');
    }
    transitionTo(action,text=''){
      if(this.transition)return;
      this.transition={age:0,moved:false,action:()=>{this.dust=[];action();}};
      if(text)this.note(text,'splash');
    }
    respawn(text='回到检查点'){
      this.transitionTo(()=>{
        const cp=this.checkpoint;
        this.room=cp.room;this.hero=position(cp.x,cp.y,cp.ground);
        this.hearts=3;this.cooldown=.7;
        this.liftGoal=LIFT_BOTTOM;this.liftY=LIFT_BOTTOM;this.liftIdle=0;
        this.cartX=CART_LEFT;this.cartDirection=1;this.cartWait=2;
        this.viewX=cp.x+180;this.viewY=clamp(cp.y-130,290,390);
      },text);
    }
    enterCave(){
      this.advance(7);
      this.transitionTo(()=>{
        this.room='cave';this.hero=position(218,501,'cave-floor');
        this.viewX=520;this.viewY=360;
        this.setCheckpoint(218,501,'cave-floor','cave','洞窟入口');
        this.note('蓝光通往洞窟深处','confirm');
      });
    }
    leaveCave(){
      this.advance(8);
      this.transitionTo(()=>{
        this.room='forest';this.hero=position(2026,175,'flag');this.hero.facing=-1;
        this.cameThroughCave=true;this.viewX=1780;this.viewY=310;
        this.note('回到地面，向左触碰红旗','confirm');
      });
    }
    updatePlatforms(dt){
      const p=this.hero;
      const oldY=this.liftY,oldX=this.cartX;
      const usingLift=this.room==='forest'&&p.ground==='lift';
      if(usingLift)this.liftIdle=0;else this.liftIdle+=dt;
      if(this.liftIdle>=3)this.liftGoal=LIFT_BOTTOM;
      this.liftY=approach(this.liftY,this.liftGoal,(LIFT_BOTTOM-LIFT_TOP)/2.4*dt);
      this.liftMoving=Math.abs(this.liftY-this.liftGoal)>.05;
      if(usingLift)p.y+=this.liftY-oldY;
      this.cartWait=Math.max(0,this.cartWait-dt);
      if(this.cartWait===0){
        const goal=this.cartDirection>0?CART_RIGHT:CART_LEFT;
        this.cartX=approach(this.cartX,goal,90*dt);
        if(this.cartX===goal){
          this.cartDirection*=-1;this.cartWait=2;
        }
      }
      if(this.room==='forest'&&p.ground==='cart')p.x+=this.cartX-oldX;
    }
    context(){
      const {x,y,ground}=this.hero;
      if(this.room==='cave'){
        if(Math.abs(x-923)<96&&y>453&&!this.gateOpen)return {label:'E / ↑  拉动机关',act:()=>{
          this.gateOpen=true;this.note('太阳纹石门开启','gate');
        }};
        if(Math.abs(x-1302)<74&&y>455&&!this.chestOpen)return {label:'E  打开洞窟宝箱',act:()=>{
          this.chestOpen=true;this.coins+=8;this.hearts=3;this.note('宝箱 · 金币 +8，体力恢复','chime');
        }};
        if(x>1890&&y<280)return {label:'沿石阶走进出口的光里'};
        if(x>1580&&!this.gateOpen)return {label:'石门锁着，回到洞内拉杆'};
        return {label:this.gateOpen?'向右登上洞内石阶':'沿灯笼继续前进'};
      }
      if(this.cameThroughCave&&y<205)return {label:'向左走到旗杆处'};
      if(ground==='lift')return {label:this.liftMoving?'绳梯正在移动':this.liftY>LIFT_TOP+1?'↑ / E  升起绳梯':'向右跳到石柱',act:()=>{
        if(this.liftY>LIFT_TOP+1){this.liftGoal=LIFT_TOP;this.note('绳梯上升','confirm');}
      }};
      if(ground==='cart')return {label:this.hero.hang?'↑ / E  翻回车顶 · 空格松手':'↓ 探身收集 · 到右端后跳向石阶',act:()=>{
        if(this.hero.hang){this.hero.hang=false;this.hero.y=CART_Y;}
      }};
      if(ground==='pillar')return {label:'等矿车靠站 · E 召回',act:()=>{
        this.cartDirection=-1;this.cartWait=0;
        if(this.cartX<CART_LEFT+1)this.cartWait=2;
        this.note('矿车驶向左站','confirm');
      }};
      if(x>1920&&y>474&&this.cliffReached)return {label:'E / ↑  进入晶矿洞窟',act:()=>this.enterCave()};
      if(x>1800&&y<390&&this.cliffReached&&!this.gateOpen)return {label:'太阳纹门关闭 · 沿石阶下到洞口'};
      if(x>855&&x<966&&y>470)return {label:'断桥过不去 · 回到木箱，走上层路线'};
      if(ground==='high')return {label:'按住 Shift 小跑，空格跳上绳梯'};
      if(x>638&&x<835&&y>398)return {label:'空格 逐级跳上木箱 · X 可击碎右侧木箱'};
      if(x<260&&y>430)return {label:'E  与蘑菇商人交谈',act:()=>{
        if(this.coins>=3&&this.hearts<3){this.coins-=3;this.hearts=3;this.note('药水 · 体力恢复','confirm');}
        else this.note('商人：断桥在前面，从木箱爬上草台。药水 3 金币。','confirm');
      }};
      return {label:''};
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
      if(press('Space','KeyW'))p.jumpBuffer=.135;
      p.jumpBuffer=Math.max(0,p.jumpBuffer-dt);
      p.coyote=p.ground ? .105 : Math.max(0,p.coyote-dt);
      const activeGround=p.ground;
      if(p.ground==='cart'&&press('ArrowDown','KeyS')){
        p.hang=!p.hang;p.y=p.hang?CART_Y+149:CART_Y;
      }
      if(press('KeyX')&&p.slash>=1){p.slash=0;p.attackFacing=direction||p.facing;}
      const beforeSlash=p.slash;
      p.slash=Math.min(1,p.slash+dt/.38);
      if(beforeSlash<.36&&p.slash>=.36)this.sword();
      p.land=Math.min(1,p.land+dt/.27);
      if(press('ArrowUp','KeyE'))this.context().act?.();
      if(this.transition)return;
      if(p.hang){
        p.x=clamp(p.x+direction*dt*73,this.cartX-60,this.cartX+60);
        p.vx=0;p.shadowY=574;
        if(direction)p.facing=direction;
        if(p.jumpBuffer>0){p.hang=false;p.ground=null;p.coyote=0;p.jumpBuffer=0;p.vy=75;p.age=0;}
        return;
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
      p.x=clamp(p.x+p.vx*dt,20,W-19);
      if(this.room==='forest'&&!this.gateOpen&&p.y<317&&p.y>168&&p.x>1874&&p.x<1911){
        p.x=oldX<=1874?1874:1911;p.vx=0;
      }
      if(this.room==='cave'&&!this.gateOpen&&p.x>1718){p.x=1718;p.vx=0;}
      const surfaces=this.surfaces;
      const origin=surfaces.find(q=>q.id===p.ground);
      if(origin?.walk){
        const side=surfaces.filter(s=>s.walk&&has(s,p.x)&&p.x>=s.x1-.4&&p.x<=s.x2+.4&&
          Math.abs(xy(s,p.x)-oldY)<=29).sort((a,b)=>xy(a,p.x)-xy(b,p.x))[0];
        if(side){p.ground=side.id;p.y=xy(side,p.x);p.vy=0;}
        else if(has(origin,p.x)){p.y=xy(origin,p.x);p.vy=0;}
        else p.ground=null;
      }else if(origin&&has(origin,p.x)){
        p.y=xy(origin,p.x);p.vy=0;
      }else p.ground=null;
      if(!p.ground){
        p.age+=dt;p.vy=Math.min(820,p.vy+916*dt);
        p.y+=p.vy*dt;
        if(p.vy<0&&this.room==='forest'&&!this.crateBroken&&p.x>790&&p.x<836&&oldY>=505&&p.y<505)this.breakCrate();
        if(p.vy>=0){
          const landing=surfaces.filter(s=>has(s,p.x)&&oldY<=xy(s,p.x)+1.2&&p.y>=xy(s,p.x))
            .sort((a,b)=>xy(a,p.x)-xy(b,p.x))[0];
          if(landing){
            if(p.vy>130&&!activeGround){
              p.land=0;this.emit('sound','land');
              this.dustAt('land',p.x,xy(landing,p.x),p.facing);
            }
            p.y=xy(landing,p.x);p.vy=0;p.ground=landing.id;p.age=0;p.jumping=false;
          }
        }
      }
      const fast=Math.abs(p.vx)>174;
      const beforeStep=Math.floor(p.gait*2);
      p.gait+=Math.abs(p.x-oldX)/lerp(70,101,runMix(p.vx));
      if(activeGround&&p.ground&&p.land>.42&&Math.abs(p.vx)>24&&Math.floor(p.gait*2)>beforeStep){
        const contact=fast?-17:21;
        this.dustAt(fast?'run':'walk',p.x+contact*p.facing,p.y,p.facing);
      }
      p.pace=approach(p.pace,clamp(Math.abs(p.vx)/limit,0,1),dt*7);
      const below=surfaces.map(s=>has(s,p.x)?xy(s,p.x):Infinity).filter(y=>y>=p.y-1.2);
      p.shadowY=Math.min(578,...below);
      p.blink=this.cooldown>.15&&Math.floor(this.cooldown*14)%2===0;
    }
    progress(dt){
      const p=this.hero;
      if(this.room==='cave'){
        if(p.x>=1990&&p.y<275&&this.gateOpen)this.leaveCave();
      }else{
        if(p.x>=650&&this.node<1)this.advance(1);
        if(p.ground==='high'){
          this.advance(2);this.setCheckpoint(768,325,'high','forest','水晶高台');
        }
        if(p.ground==='lift')this.advance(3);
        if(p.ground==='pillar')this.advance(4);
        if(p.ground==='cart')this.advance(5);
        if(this.node>=5&&p.x>1797&&p.y<421&&p.ground&&p.ground!=='cart'){
          this.cliffReached=true;this.advance(6);
        }
        if(this.cliffReached&&p.x>2024&&p.y>480&&!this.cameThroughCave)this.enterCave();
        if(this.cameThroughCave&&this.gateOpen&&p.y<201&&Math.abs(p.x-1909)<33){
          this.done=true;this.advance(8);this.emit('win',{gems:this.collected.size,coins:this.coins,time:this.time});
        }
        if(p.y>572)this.respawn('落水 · 返回'+this.checkpoint.name);
        const m=this.monster;
        if(m.alive){
          m.x+=m.direction*55*dt;m.y=xy(forestFloor[4],m.x);
          if(m.x<1470||m.x>1592)m.direction*=-1;
          m.flash=Math.max(0,m.flash-dt);
          if(this.cooldown<=0&&Math.abs(p.x-m.x)<36&&Math.abs(p.y-m.y)<31){
            this.cooldown=1.1;this.hearts-=1;
            p.vx=(p.x<m.x?-1:1)*175;p.vy=-220;p.ground=null;p.age=0;p.jumping=false;
            this.emit('sound','hit');
            if(this.hearts<=0)this.respawn('体力耗尽 · 返回'+this.checkpoint.name);
          }
        }
        this.coinDrops.forEach(coin=>{
          if(!coin.taken&&Math.abs(coin.x-p.x)<24&&Math.abs(coin.y-(p.y-38))<46){
            coin.taken=true;this.coins++;this.emit('sound','chime');
          }
        });
      }
      const pairs=this.room==='cave'?[[1170,356,6]]:
        [[619,289,0],[669,289,1],[719,289,2],[1420,404,3],[1470,404,4],[1519,404,5]];
      for(const [x,y,i] of pairs){
        if(!this.collected.has(i)&&Math.abs(x-p.x)<36&&Math.abs(y-(p.y-37))<34){
          this.collected.add(i);this.emit('sound','chime');
        }
      }
    }
    update(dt){
      this.time+=dt;
      while(this.dust.length&&this.time-this.dust[0].at>.60)this.dust.shift();
      if(this.done)return;
      if(this.transition){
        const change=this.transition;change.age+=dt;
        if(change.age>=.27&&!change.moved){change.action();change.moved=true;}
        if(change.age>=.60)this.transition=null;
        this.pressed.clear();return;
      }
      if(this.pressed.has('KeyR')){this.respawn();this.pressed.clear();return;}
      this.cooldown=Math.max(0,this.cooldown-dt);
      this.updatePlatforms(dt);this.move(dt);this.progress(dt);
      this.hint=this.context().label;
      this.pressed.clear();
    }
    motion(t){
      const p=this.hero;
      const facing=p.slash<1?p.attackFacing:Math.abs(p.vx)>22?Math.sign(p.vx):p.facing;
      const airborne=p.jumping ? clamp((p.vy+p.jumpSpeed)/(p.jumpSpeed*2),0,1) : lerp(.70,1,clamp(p.age/.40,0,1));
      return {time:t,gait:p.gait,pace:p.pace,runMix:runMix(p.vx),facing, dust:this.dust, dustTime:this.time,
        jump:p.ground||p.hang?null:airborne,airBlend:p.jumping?1:clamp(p.age/.13,0,1),
        land:p.land,slash:p.slash,hang:p.hang};
    }
  }
  Object.assign(V,{Level,caveSteps,names,task,makeDust});
})();
