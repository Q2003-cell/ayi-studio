import * as THREE from './three.js';
import {isPrague} from './valley.js';
const V=THREE.Vector3, ease=THREE.MathUtils.smoothstep, lerp=THREE.MathUtils.lerp;
const decay=(rate,dt)=>1-Math.exp(-rate*dt);
export const shotNames=['跟拍','广角','特写'];
export class CameraRig {
  constructor(camera,field){
    this.camera=camera;this.field=field;this.mode=0;this.reset=true;
    this.eye=new V();this.aim=new V();this.want=new V();this.target=new V();this.pivot=new V();this.test=new V();
    this.front=new V();this.right=new V();this.roll=0;this.arm=1;
  }
  update(f,dt){
    const c=this.camera,p=f.pos,t=f.time,v=Math.min(f.speed,30);
    const portrait=1-ease(c.aspect,.7,1.36);
    this.front.set(Math.cos(f.yaw),0,-Math.sin(f.yaw));this.right.set(-this.front.z,0,this.front.x);
    // A brief lateral drift over the pier before climbing past the tower.
    const cruise=f.auto&&!f.joining&&this.mode===0;
    const dolly=cruise?ease(t,9,14)*(1-ease(t,16,20)):0;
    const sweep=cruise?ease(t,26,32)*(1-ease(t,38,44)):0;
    const arch=f.auto&&!f.joining?ease(t,104,109)*(1-ease(t,115.8,119)):0;
    const lift=ease(f.pitch,.045,.49);
    const bankPass=f.auto&&!f.joining?ease(t,52,55)*(1-ease(t,58.4,61)):0;
    const tower=cruise?ease(t,19,23.5)*(1-ease(t,26.5,29.5)):0;
    let dist=19.6+.128*v-4.7*dolly+4.9*sweep,up=7.45+.036*v-1.4*dolly+1.15*sweep;
    let side=-5.05-3.95*dolly+7.8*tower,ahead=14.4-10*dolly,look=3.38-.78*dolly,angle=49.5+.19*v-3.5*dolly+3.2*sweep;
    if(this.mode===1){dist=31.6+.135*v;up=11+.052*v;side=-1.6;ahead=21;look=4;angle=59+.15*v;}
    if(this.mode===2){dist=9.45;up=4.67;side=-9.65;ahead=-.8;look=1.59;angle=43;}
    side*=(1-.54*portrait)*(1-.74*arch)*(1-.56*bankPass);
    dist+=portrait*(this.mode===2?5:4)+lift*3.3;
    angle+=portrait*6.2+lift*2.4;
    if(this.mode===0){look-=1.12*lift;up-=.78*lift;}
    if(this.mode===2)look-=.7*lift;
    // Begin reframing on the return over the sea, ahead of the loop seam.
    const returning=ease(t,143,147.8);
    const start=cruise?1-ease(t,2,13)+returning:0;
    look+=start*.98;up+=start*.12;dist+=start*1.18;
    if(portrait&&this.mode===0)dist+=start*2.8*portrait;
    if(arch){
      up=lerp(up,4.16,arch);look=lerp(look,this.mode===2?1.18:2.72,arch);
      dist=lerp(dist,this.mode===2?16.1+portrait*2:17.5,arch);
      if(this.mode===2)side-=arch*2.04;
    }
    if(this.mode===2){
      const profile=f.auto&&!f.joining?ease(t,8,13.5)*(1-ease(t,15.2,19)):0;
      const orbit=profile*(1-.97*portrait);
      dist=lerp(dist,-4.75,orbit);side=lerp(side,-14.3,orbit);
      look=lerp(look,1.47,orbit);up=lerp(up,3.42,orbit);
      if(portrait)dist+=1.8*portrait;
    }
    const dive=ease(-f.pitch,.22,.73);
    // Split the rider, cat and broom in silhouette during the descent. Ease the
    // arm back onto the arch axis as the flight path flattens out.
    const descent=f.auto&&!f.joining?ease(t,98.1,103)*(1-ease(t,109.7,112.2)):0;
    const swing=Math.max(dive,descent);
    if(this.mode===0){up+=swing*8.3;side-=swing*8.1*(1-.23*portrait);dist+=dive*2.5;look+=dive*.85;}
    if(this.mode===1){up+=swing*10.9;side-=swing*11.6*(1-.25*portrait);}
    if(this.mode===2){up+=swing*4.9;side-=swing*4.6*(1-.22*portrait);}
    if(this.mode===0&&cruise){
      const vista=ease(t,28,32)*(1-ease(t,35,39));
      look-=vista*1.85;side+=vista*4.6;
    }
    if(this.mode!==2){
      ahead=lerp(ahead,this.mode===1?12:10,descent);
      ahead=lerp(ahead,4.8,portrait*descent);
    }
    if(bankPass&&this.mode===2)dist+=bankPass*3.9;
    if(isPrague){
      const pass=f.auto&&!f.joining?ease(t,121,129)*(1-ease(t,134.8,139)):0;
      const square=f.auto&&!f.joining?ease(t,26,31)*(1-ease(t,40,44)):0;
      const vista=f.auto&&!f.joining?ease(t,62,72)*(1-ease(t,79,84)):0;
      dist=[21.8,32.7,10.4][this.mode]+portrait*5+lift*2.1;
      up=[7.8,10.9,4.56][this.mode];side=[-5,-2,-9.8][this.mode]*(1-.58*portrait);
      ahead=[14,23,-.7][this.mode];look=[3.98,4.1,1.6][this.mode];angle=[52.6,60,44][this.mode]+portrait*6;
      if(this.mode!==2){
        const turn=f.auto&&!f.joining?ease(t,139,144)*(1-ease(t,151,155)):0;
        side-=square*3.1+vista*5.1;look+=square*.74-vista*.33-turn*1.69;
        dist+=vista*3.6+turn*4.8;angle+=vista*3.3+turn*2.6;
      }
      else {dist+=portrait*1.7;side-=square*2.9;}
      dist=lerp(dist,(this.mode===2?13.9:17.4)+portrait*2.4,pass);
      up=lerp(up,3.98,pass);look=lerp(look,this.mode===2?1.38:2.74,pass);side*=1-.78*pass;
      if(this.mode===2)side-=pass*1.61;
    }
    // Damp camera offset independently of the rider so high-speed banking still frames the broom.
    this.want.copy(this.front).multiplyScalar(-dist).addScaledVector(this.right,side);this.want.y=up;
    this.target.copy(this.front).multiplyScalar(ahead);this.target.y=look+f.pitch*(this.mode===2?1:4.2);
    if(isPrague&&f.auto&&!f.joining&&this.mode!==2){
      const beat=(a,b,c,d)=>ease(t,a,b)*(1-ease(t,c,d));
      const clock=beat(30,35.5,36.35,38.6),castle=beat(66,71,81,86),tram=beat(140,146,149,154);
      const open=1-ease(t,2.5,10)+ease(t,181,186);
      this.target.addScaledVector(this.right,(1-.59*portrait)*(-9.7*clock+14.6*castle-11.2*tram-3.3*open));
      this.target.y+=castle*.95+open*1.46-clock*1.05;
    }
    if(!isPrague)this.target.addScaledVector(this.right,-tower*6.8);
    if(!isPrague&&portrait&&f.auto&&!f.joining&&this.mode!==2)this.target.addScaledVector(this.right,-6.12*portrait*(1-ease(t,1,6)+returning));
    if(!isPrague&&cruise)this.target.addScaledVector(this.right,-start*1.9*(1-portrait));
    const snap=this.reset;
    this.eye.lerp(this.want,snap?1:decay(3.95,dt));this.aim.lerp(this.target,snap?1:decay(5.45,dt));
    this.pivot.copy(p);this.pivot.y+=2.5;
    this.want.copy(p).add(this.eye);
    const samples=Math.ceil(this.eye.length()/1.1);
    let arm=1;
    for(let i=1;i<=samples;i++){
      const v=this.test.lerpVectors(this.pivot,this.want,i/samples);
      if(this.field.blocked(v.x,v.y,v.z)){arm=Math.max(.1,(i-1.2)/samples);break;}
    }
    this.arm=arm<this.arm||snap?arm:lerp(this.arm,arm,decay(3.6,dt));
    c.position.lerpVectors(this.pivot,this.want,this.arm);
    this.target.copy(p).add(this.aim).lerp(this.pivot,1-this.arm);
    c.lookAt(this.target);
    this.roll=lerp(this.roll,f.bankAmt*(this.mode===2?.078:.15)*(1-.5*portrait),snap?1:decay(3.5,dt));
    c.rotateZ(this.roll);c.fov=lerp(c.fov,angle,snap?1:decay(3.5,dt));c.updateProjectionMatrix();this.reset=false;
  }
}
