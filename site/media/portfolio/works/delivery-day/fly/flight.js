import * as THREE from './three.js';
import { heightAt } from './terrain.js';
const clamp=THREE.MathUtils.clamp;
const decay=(dt,rate)=>1-Math.exp(-dt*rate);
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const flightKeys=new Set(['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space','ShiftLeft','ShiftRight']);
// Authored in seconds. Time-aware Hermite tangents keep the fly-through continuous
// at the seam and straight through the two short vaulted passages.
import {isPrague,riverRoute,stops} from './valley.js';
const track=isPrague?riverRoute:[
  [0,0,31,194],[4,1,30,145],[8,5,29,96],[13,18,29,38],[17,25,33,-9],
  [21,23,43,-58],[25,18,56,-105],[28,20,68,-140],[31,34,81,-176],
  [35,58,100,-225],[38,64,113,-264],[43,107,129,-309],[47,164,121,-312],
  [50,193,98,-284],[53,197.4,69,-248],[55,197.4,55,-224],[57,197.4,51,-200],
  [59,197.4,53,-176],[62,199,69,-135],[67,204,84,-62],[72,196,80,12],
  [78,153,105,95],[84,93,142,171],[91,-7,170,227],[95,-76,174,245],[99,-150,154,255],
  [105,-250,69,244],[109,-289,24,205],[111,-292,16,176],[113,-292,12,149],
  [115,-292,14,120],[118,-267,24,88],[123,-196,34,95],[128,-142,40,152],
  [134,-110,45,241],[139,-55,43,280],[143,-9,35,253],[148,0,31,194]
];
const last=track.length-1,period=track[last][0];
export const duration=period;
export const departures=isPrague?Object.fromEntries(Object.entries(stops).map(([k,[t]])=>[k,t])):{light:0,clock:21,mill:30,bridge:48,arch:107,cloud:85};
const tangents=track.map((_,i)=>{
  const prev=track[i===0||i===last?last-1:i-1],next=track[i===last?1:i+1];
  const h=next[0]-prev[0]+(next[0]<prev[0]?period:0);
  return [0,...[1,2,3].map(j=>(next[j]-prev[j])/h)];
});
function at(t,out){
  t=(t%period+period)%period;
  let i=0;while(i<last-1&&track[i+1][0]<=t)i++;
  const a=track[i],b=track[i+1],h=b[0]-a[0],u=(t-a[0])/h,f=u*u*(3-2*u),l=h*u*(u-1)*(u-1),r=h*u*u*(u-1);
  for(let j=1;j<=3;j++)out.setComponent(j-1,a[j]*(1-f)+b[j]*f+tangents[i][j]*l+tangents[i+1][j]*r);
  return out;
}
export class Flight {
  constructor(canvas){
    this.pos=new THREE.Vector3();this.goal=new THREE.Vector3();this.vector=new THREE.Vector3();this.probe=new THREE.Vector3();
    this.auto=true;this.joining=false;this.keys=new Set();this.resetDrag();this.startAt('light');
    window.addEventListener('keydown',e=>{
      if(!flightKeys.has(e.code)||e.metaKey||e.ctrlKey||e.altKey||e.target.closest?.('select,dialog,input')||(e.code==='Space'&&e.target.closest?.('button')))return;
      e.preventDefault();this.keys.add(e.code);this.manual();
    });
    window.addEventListener('keyup',e=>this.keys.delete(e.code));
    window.addEventListener('blur',()=>{this.keys.clear();this.resetDrag();});
    canvas.addEventListener('pointerdown',e=>{
      if(e.button!==0||!e.isPrimary)return;
      this.pointer={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove',e=>{
      if(this.pointer?.id!==e.pointerId)return;
      const dx=e.clientX-this.pointer.x,dy=this.pointer.y-e.clientY;
      if(Math.hypot(dx,dy)<7){this.steer=this.lift=0;return;}
      this.manual();this.steer=clamp(-dx/135,-1,1);this.lift=clamp(dy/135,-1,1);
    });
    canvas.addEventListener('lostpointercapture',()=>this.resetDrag());
  }
  resetDrag(){this.pointer=null;this.steer=this.lift=0;}
  manual(){this.auto=false;this.joining=false;}
  startAt(name){
    this.keys.clear();this.resetDrag();this.auto=true;this.joining=false;
    this.time=departures[name]??0;this.bankAmt=0;this.follow(0,true);
  }
  resumeRoute(){
    let d=Infinity;
    for(let i=0;i<period;i+=.35){
      const q=at(i,this.goal).distanceToSquared(this.pos);
      if(q<d){d=q;this.time=i;}
    }
    this.keys.clear();this.resetDrag();this.joining=true;this.auto=true;this.targetSpeed=14;this.joinAge=0;this.blend=null;
  }
  follow(dt,snap=false){
    this.time=(this.time+dt)%period;
    const goal=at(this.time,this.goal),v=at(this.time+.09,this.vector).sub(goal).multiplyScalar(1/.09);
    const f=at(this.time+.75,this.probe).sub(goal),yaw=Math.atan2(-v.z,v.x);
    const turn=wrap(Math.atan2(-f.z,f.x)-yaw);
    this.pos.copy(goal);this.yaw=yaw;this.speed=this.targetSpeed=v.length();
    const pitch=Math.atan2(v.y,Math.hypot(v.x,v.z));
    this.pitch=snap?pitch:this.pitch+(pitch-this.pitch)*decay(dt,4.5);
    this.bankAmt+=(clamp(turn*1.75,-.35,.35)-this.bankAmt)*decay(dt,3.1);
    return this;
  }
  update(dt,field){
    if(this.auto&&!this.joining)return this.follow(dt);
    const p=this.pos,K=this.keys,held=(a,b)=>Number(K.has(a)||K.has(b));
    this.targetSpeed=clamp(this.targetSpeed+dt*9*(held('KeyW','ArrowUp')-held('KeyS','ArrowDown')),.35,36);
    let steer=clamp(held('KeyA','ArrowLeft')-held('KeyD','ArrowRight')+this.steer,-1,1);
    let climb=clamp(Number(K.has('Space'))-held('ShiftLeft','ShiftRight')+this.lift,-1,1)*.69;
    if(this.joining){
      // Blend onto a moving point of the circuit without replacing the pilot's position.
      this.joinAge+=dt;
      if(this.blend){
        const {delta,yaw,pitch,speed,bank}=this.blend;
        this.blend.elapsed+=dt;
        const weight=1-THREE.MathUtils.smoothstep(this.blend.elapsed,0,this.blend.duration);
        this.follow(dt,true);p.addScaledVector(delta,weight);
        this.yaw+=wrap(yaw-this.yaw)*weight;this.pitch=THREE.MathUtils.lerp(this.pitch,pitch,weight);
        this.speed=THREE.MathUtils.lerp(this.speed,speed,weight);this.bankAmt=THREE.MathUtils.lerp(this.bankAmt,bank,weight);
        if(weight===0){this.joining=false;this.blend=null;}
        else{p.y=Math.max(p.y,field.floorAt(p.x,p.z)+3);p.y+=field.slabPush(p.x,p.y,p.z,4.7);}
        return this;
      }
      const aim=at(this.time,this.goal),gap=aim.distanceTo(p);
      this.time=(this.time+dt*clamp(1-gap/47,.1,.96))%period;
      const dest=at(this.time+1.65,this.probe),dx=dest.x-p.x,dz=dest.z-p.z;
      const angle=wrap(Math.atan2(-dz,dx)-this.yaw);
      steer=clamp(angle*1.95,-1,1);climb=clamp(Math.atan2(dest.y-p.y,Math.max(6,Math.hypot(dx,dz))),-.68,.68);
      this.targetSpeed=Math.abs(angle)>1.05?6:clamp(12+gap*.24,12,28);
      if((gap<23&&Math.abs(angle)<.49)||this.joinAge>11){
        this.blend={delta:p.clone().sub(aim),yaw:this.yaw,pitch:this.pitch,speed:this.speed,bank:this.bankAmt,elapsed:0,duration:clamp(gap/10,1.6,18)};
      }
    }
    const dist=Math.hypot(p.x,p.z);
    if(dist>770){const home=Math.atan2(p.z,-p.x);steer=THREE.MathUtils.lerp(steer,clamp(wrap(home-this.yaw)*2,-1,1),THREE.MathUtils.smoothstep(dist,770,890));}
    this.bankAmt+=(steer*.48-this.bankAmt)*decay(dt,3.2);
    this.yaw+=this.bankAmt*(1.05+.023*this.speed)*dt;
    this.pitch+=(climb-this.pitch)*decay(dt,2.9);
    const fx=Math.cos(this.yaw),fz=-Math.sin(this.yaw),ahead=Math.max(5,this.speed*.82);
    const floor=field.floorAt(p.x,p.z),upcoming=field.floorAt(p.x+fx*ahead,p.z+fz*ahead);
    const near=Math.max(floor,upcoming),blocked=THREE.MathUtils.smoothstep(near+6-p.y,0,9);
    this.speed+=(this.targetSpeed*(1-.76*blocked)-this.speed)*decay(dt,1.8);
    const step=this.speed*dt*Math.cos(this.pitch),x=p.x+fx*step,z=p.z+fz*step;
    const groundAhead=field.floorAt(x,z);
    if(groundAhead<p.y-2.35){p.x=x;p.z=z;}
    else if(field.floorAt(x,p.z)<p.y-2.35)p.x=x;
    else if(field.floorAt(p.x,z)<p.y-2.35)p.z=z;
    p.y+=Math.sin(this.pitch)*this.speed*dt+clamp(Math.max(near,groundAhead)+4.6-p.y,0,16)*dt;
    const push=field.slabPush(p.x,p.y,p.z,4.9);if(push)p.y+=push*decay(dt,12);
    p.y=clamp(p.y,Math.max(field.floorAt(p.x,p.z)+2.4,heightAt(p.x,p.z)+2.8,2.8),470);
    return this;
  }
}
