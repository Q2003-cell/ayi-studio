import { C } from './painter.js';
import {heightAt as H} from './terrain.js';
import {dwelling} from './houses.js';
import {isPrague} from './valley.js';

const paving=C('#e9d3af'), cobble=C('#dbc9b2'), border=C('#f4e2bd');
const lerp=(a,b,t)=>a+(b-a)*t;
function curve(knots){
  // Arc-length sampling keeps adjacent shopfronts together through bends.
  const points=[];let length=0;
  for(let i=0;i<knots.length-1;i++){
    const a=knots[Math.max(0,i-1)],b=knots[i],c=knots[i+1],d=knots[Math.min(knots.length-1,i+2)];
    const n=Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])/.88);
    for(let j=i?1:0;j<=n;j++){
      const t=j/n,h=t*t*(3-2*t),p=b.map((u,k)=>lerp(u,c[k],h)+.5*t*(1-t)*((1-t)*(c[k]-a[k])-t*(d[k]-u)));
      if(points.length){const q=points[points.length-1];length+=Math.hypot(p[0]-q.x,p[1]-q.z);}
      points.push({x:p[0],z:p[1],length});
    }
  }
  const point=l=>{
    l=Math.max(0,Math.min(l,length));let i=1,hi=points.length-1;
    while(i<hi){const m=(hi+i)>>1;if(points[m].length<l)i=m+1;else hi=m;}
    const a=points[i-1],b=points[i],f=(l-a.length)/(b.length-a.length||1);
    return [lerp(a.x,b.x,f),lerp(a.z,b.z,f)];
  };
  const at=(t,offset=0)=>{
    const [x,z]=point(t),a=point(t-3.6),b=point(t+3.6),yaw=Math.atan2(a[1]-b[1],b[0]-a[0]);
    return {x:x+offset*Math.sin(yaw),z:z+offset*Math.cos(yaw),yaw};
  };
  return {points,length,at};
}
function pave(D,line,width,high){
  // Follow the slope across the road as well as along it to avoid floating edges.
  let last;
  for(const p of line.points){
    const half=width*.5,band=width>6?[-half,-half+.35,-half*.49,0,half*.49,half-.35,half]:[-half,0,half];
    const strip=band.map(u=>{const {x,z}=line.at(p.length,u);return [x,H(x,z)+high,z]});
    if(last)for(let i=1;i<strip.length;i++)D.quad(last[i-1],last[i],strip[i],strip[i-1],band.length>3&&(i===1||i===band.length-1)?border:width>5?paving:cobble);
    last=strip;
  }
}
const dot=(u,v)=>u[0]*v[0]+u[1]*v[1];
function plot(x,z,w,d,yaw=0){
  const s=Math.sin(yaw),c=Math.cos(yaw);
  return {x,z,w,d,yaw,u:[c,-s],v:[s,c]};
}
function overlaps(a,b,gap){
  const delta=[a.x-b.x,a.z-b.z];
  if(Math.abs(delta[0])>40||Math.abs(delta[1])>40)return false;
  const span=(v,p)=>.5*(p.w*Math.abs(dot(p.u,v))+p.d*Math.abs(dot(p.v,v)));
  return [a.u,a.v,b.u,b.v].every(v=>Math.abs(dot(delta,v))<span(v,a)+span(v,b)+gap);
}
export function district(P,D,F,r,protectedSite,plant){
  const parcels=[],streets=[],trees=[];
  function road(knots,width,fronts=[],options={}){
    const line=curve(knots),samples=line.points.filter((_,i)=>i%3===0);
    pave(D,line,width,.23+streets.length*.004);
    streets.push({line,samples,width,fronts,...options});return line;
  }
  function inRoad(p,except=null){
    for(const st of streets){if(st===except)continue;
      for(const q of st.samples){const dx=q.x-p.x,dz=q.z-p.z;if(Math.abs(dx)>22||Math.abs(dz)>22)continue;
        if(Math.abs(dx*p.u[0]+dz*p.u[1])<p.w*.5+st.width*.43&&Math.abs(dx*p.v[0]+dz*p.v[1])<p.d*.5+st.width*.43)return true;
      }
    }return false;
  }
  function lot(p,except,options){
    if(protectedSite(p.x,p.z)||parcels.some(b=>overlaps(p,b,.75))||inRoad(p,except))return false;
    const corners=[-1,1].flatMap(i=>[-1,1].map(j=>H(p.x+i*p.u[0]*p.w*.5+j*p.v[0]*p.d*.5,p.z+i*p.u[1]*p.w*.5+j*p.v[1]*p.d*.5)));
    if(Math.min(...corners)<2.6||Math.max(...corners)-Math.min(...corners)>(isPrague?6.6:5.75))return false;
    parcels.push({...p,...options});return true;
  }
  function build(){
    for(const st of streets)for(const sign of st.fronts){
      const {line,width,shops=0,main=false,edge=false}=st;
      let l=r()*4,run=1+Math.floor(r()*4),depth=0;
      const row=()=>{run=(main?3:1)+Math.floor(r()*4);depth=r()*(edge?4.75:main?.69:2.15)};
      row();
      while(l<line.length-3){
        const long=r()<.145,w=(isPrague?10:8.2)+r()*(isPrague?5.6:3.95)+(long?3.8:0),d=(isPrague?9.35:7.38)+r()*2.58;
        const t=l+w*.5;if(t>line.length)break;
        const setback=(main?1.57:1.07)+depth+r()*(main?.44:1.15);
        const offset=sign*(width*.5+setback+d*.5),f=line.at(t,offset),yaw=f.yaw+(sign>0?Math.PI:0)+(r()-.5)*(main?.037:edge?.24:.105);
        const p=plot(f.x,f.z,w,d,yaw);
        const rich=main||st.rich||Math.abs(f.x)<71&&Math.abs(f.z)<165;
        const store=shops>r();let levels=edge?1+Math.ceil(r()*1.25):main?3+Math.floor(r()*(isPrague?2.84:2.18)):2+Math.floor(r()*(isPrague?2.6:2.09));
        if(st.cap)levels=Math.min(levels,st.cap(f.x,f.z));
        const ok=lot(p,st,{levels,shop:store,rich,setback});
        if(!ok){l+=2.63;continue;}
        l+=w+.9+r()*(main?.475:edge?3:1.38);
        if(--run===0){
          const pause=(main?3.71:edge?9.8:4.6)+r()*(main?6.1:edge?22:11);
          const space=line.at(l+pause*.5,offset);trees.push([space.x,space.z]);
          l+=pause;row();
        }
      }
    }
    for(const p of parcels){
      dwelling(P,D,F,r,p);
      // A stone stoop connects every facade to the lane. Follow the ground
      // on both sides so the street has a continuous paved edge on slopes.
      const span=p.w*.5+.27,end=p.d/2+p.setback+.53;
      const meet=(u,v,extra=0)=>{const x=p.x+u*p.u[0]+v*p.v[0],z=p.z+u*p.u[1]+v*p.v[1];return [x,H(x,z)+.165+extra,z]};
      const n=Math.ceil(span/1.13),m=Math.ceil((p.setback+.6)/1.65);
      for(let i=0;i<n;i++)for(let j=0;j<m;j++){
        const a=span*(i*2/n-1),b=a+2*span/n,v=end-j*(p.setback+.73)/m,h=v-(p.setback+.73)/m;
        D.quad(meet(a,v),meet(b,v),meet(b,h),meet(a,h),p.shop?border:cobble);
      }
      if(!p.shop&&p.setback>1.83){
        const s=p.x>0?1:-1;
        for(let i=0;i<4;i++){
          const [x,h,z]=meet(s*(span-.81-i*.89),p.d*.5+1.14);
          D.sphere(x,h+.37,z,.77,6,3,i%2?leaf:C('#849f51'),{sy:.94});
        }
      }
    }
    function grove(x,z){
      if(H(x,z)<4||protectedSite(x,z))return;
      const p=plot(x,z,3.5,3.5);
      if(parcels.some(b=>overlaps(p,b,1.24))||inRoad(p))return;
      plant(x,z);
    }
    for(const [x,z] of trees){grove(x,z);if(r()<.5)grove(x+3.5,z-2.5)}
    return {count:parcels.length,grove,parcels};
  }
  return {road,build};
}

// Promenade details are small groups, leaving space between cafés for the docks.
const fabric=['#c95944','#3b9484','#deb045','#567296','#d87655'].map(C);
const timber=C('#966949'),chain=C('#485361'),leaf=C('#6f9355'),linen=C('#ffefcb');
export function tables(D,x,z,y,scheme){
  const rad=1.95,colour=fabric[scheme%fabric.length];
  D.cyl(x,y-.19,z,.113,.081,3.05,7,timber);D.cyl(x,y+.78,z,1.01,1.01,.135,12,linen);
  const rim=(i,h)=>[x+rad*Math.cos(i*Math.PI/6),h,z+rad*Math.sin(i*Math.PI/6)];
  for(let j=0;j<12;j++){
    const c=j%2?colour:linen,a=rim(j,y+2.68),b=rim(j+1,y+2.68);
    D.tri(a,[x,y+3.33,z],b,c);D.quad(rim(j,y+2.49),a,b,rim(j+1,y+2.49),c);
  }
  for(const a of [0,2.1,4.2]){
    const u=x+Math.cos(a)*1.31,v=z+Math.sin(a)*1.31;
    D.cyl(u,y-.11,v,.107,.078,.67,6,chain);D.cyl(u,y+.49,v,.417,.417,.112,8,timber);
  }
}
export function planters(D,x,z,y,r){
  D.cyl(x,y-.15,z,.61,.84,1.043,8,timber);D.cyl(x,y+.7,z,.871,.862,.127,8,chain);
  D.sphere(x,y+1.1,z,.92,8,4,leaf,{sy:.676});
  for(let j=0;j<5;j++)D.sphere(x+.55*Math.sin(j*1.257),y+1.3+r()*.28,z+.55*Math.cos(j*1.257),.24,6,3,j%2?linen:fabric[0]);
}
