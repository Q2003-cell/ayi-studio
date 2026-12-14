import * as THREE from './three.js';
import { Painter, C } from './painter.js';
import { heightAt } from './terrain.js';
import { paintedMesh } from './toon.js';

const stone=C('#e1ceb0'),shadow=C('#b6a28a'),ivory=C('#fff0d1'),mint=C('#5f9d8c'),deep=C('#345866'),
  red=C('#c64637'),roof=C('#b85135'),white=C('#fcf2dd'),wood=C('#86513d'),sail=C('#f3deb4'),
  lamp=C('#ffe2a0'),ink=C('#36374b'),gold=C('#d4a54b'),leaf=C('#81ad56'),aqua=C('#65b6b9');
const tau=Math.PI*2;
function dial(P,x,y,z,a){
  // The local dial plane is vertical. Rotate its normal out of each wall.
  const face=(u,v,d)=>[x+u*Math.cos(a)+d*Math.sin(a),y+v,z-u*Math.sin(a)+d*Math.cos(a)];
  function disk(r,d,color){
    for(let i=0;i<40;i++){
      const v=j=>face(r*Math.cos(j*tau/40),r*Math.sin(j*tau/40),d);
      P.tri(face(0,0,d),v(i),v(i+1),color);
    }
  }
  function mark(angle,lo,hi,w,d,col){
    const q=(r,t)=>face(r*Math.sin(angle)+t*Math.cos(angle),r*Math.cos(angle)-t*Math.sin(angle),d);
    P.quad(q(lo,-w),q(lo,w),q(hi,w),q(hi,-w),col);
  }
  disk(3.66,4.58,deep);disk(3.46,4.63,gold);disk(3.25,4.68,ivory);
  for(let i=0;i<12;i++)mark(i*tau/12,i%3?2.65:2.44,3.07,i%3?.08:.14,4.76,deep);
  mark(-.96,-.31,1.81,.164,4.81,ink);mark(1.045,-.46,2.52,.106,4.86,ink);
  disk(.255,4.92,gold);
}
function clockTower(P,F,x,z){
  const g=heightAt(x,z),square=z+12;
  P.box(x,g-.7,square,54,2.06,46,C('#ecdaba'));
  for(let i=-2;i<=2;i++)P.box(x+i*9,g+.345,square,.14,.03,44,stone);
  for(let i=-2;i<=2;i++)P.box(x,g+.35,square+i*8,52,.03,.14,stone);
  for(const side of [-1,1])for(const offset of [-7,5,18,29]){
    const bx=x+side*22,bz=z+offset;
    P.cyl(bx,g+.34,bz,1.9,1.7,.89,10,shadow);P.cyl(bx,g+1,bz,.24,.18,3.3,6,wood);
    P.sphere(bx,g+5,bz,2.85,8,5,leaf,{sy:.93});P.sphere(bx+.98,g+5.6,bz,2.1,7,5,C('#93b55c'));
    P.box(bx-side*3.6,g+1,bz,.94,.23,3.7,wood);P.box(bx-side*3.3,g+1.48,bz,.15,.72,3.7,wood);
    for(const dz of [-1.3,1.3])P.box(bx-side*3.6,g+.63,bz+dz,.56,.66,.21,deep);
  }
  const fz=z+21;
  P.cyl(x,g+.34,fz,5.8,5.8,.37,16,shadow);P.cyl(x,g+.71,fz,5,5.2,.78,16,stone);
  P.cyl(x,g+1.49,fz,4.68,4.68,.053,16,aqua);
  P.cyl(x,g+1.53,fz,1.05,.42,2.61,10,ivory);P.cyl(x,g+3.72,fz,.87,2.26,.65,12,stone);
  P.cyl(x,g+4.36,fz,2.16,2.16,.06,12,aqua);P.sphere(x,g+4.81,fz,.5,8,5,gold);
  for(let i=0;i<8;i++){const a=i*tau/8;P.cyl(x+Math.cos(a)*1.99,g+1.52,fz+Math.sin(a)*1.99,.075,.12,2.84,4,aqua);}
  P.box(x,g+13.5,z,10,27,10,stone,{nobottom:true});P.box(x,g+1,z,11.3,2,11.3,shadow);
  P.box(x,g+4.75,z+5.12,3.1,6.1,.25,wood);P.box(x,g+4.75,z+5.28,.1,6.15,.08,ink);
  for(const h of [9.3,23.4,27.1,37.25])P.box(x,g+h,z,11.2,.72,11.2,ivory);
  for(const dx of [-4.68,4.68])for(const dz of [-4.68,4.68])P.box(x+dx,g+14,z+dz,.88,26.7,.88,ivory);
  P.box(x,g+32.2,z,9,9.7,9,white);
  for(let i=0;i<4;i++){
    const a=i*tau/4;dial(P,x,g+32.2,z,a);
    for(const u of [-1.55,1.55])P.box(x+5.035*Math.sin(a)+u*Math.cos(a),g+19.4,z+5.035*Math.cos(a)-u*Math.sin(a),1.12,4.3,.13,deep,{ry:a});
  }
  P.pyramid(x,g+37.6,z,11.9,11.9,4,mint);P.cyl(x,g+40,z,2.64,2.42,3.55,8,deep);
  P.cyl(x,g+43.5,z,3.2,3.2,.68,8,mint);P.cone(x,g+44,z,3.27,13.4,8,mint);
  P.sphere(x,g+57.55,z,.64,8,5,gold);P.cyl(x,g+57.55,z,.14,.06,2.2,6,gold);
  F.circle(x,z,6.65,g+59.8);return g+32.2;
}
function lighthouse(P,F,x,z){
  P.cyl(x,-3,z,11,10.5,5.41,30,shadow);P.cyl(x,2.41,z,10.65,10.65,.47,30,ivory);
  P.cyl(x,2.88,z,5.19,4.9,.84,20,stone);
  for(let i=0;i<5;i++)P.cyl(x,3.72+i*4.71,z,4.5-i*.33,4.17-i*.33,4.71,24,i%2?white:red);
  for(const a of [.15,Math.PI+.15]){
    for(const h of [10.1,19.6]){
      const r=4.6-(h-3.72)*.07;
      P.box(x+r*Math.sin(a),h,z+r*Math.cos(a),.85,1.54,.32,deep,{ry:a});
    }
  }
  P.box(x,5.63,z+4.44,1.7,3.85,.25,wood);
  P.cyl(x,27.26,z,3.01,4.07,.8,24,deep);P.cyl(x,28.06,z,4.12,4.12,.27,24,ink);
  P.cyl(x,28.33,z,2.57,2.57,4.15,12,lamp,{emi:2});
  for(let i=0;i<12;i++){
    const a=tau*i/12,d=Math.cos(a),s=Math.sin(a);
    P.cyl(x+2.53*d,28.3,z+2.53*s,.103,.103,4.23,6,deep);
    P.cyl(x+3.87*d,28.3,z+3.87*s,.055,.055,1.25,5,deep);
    const b=a+tau/24;P.box(x+3.74*Math.cos(b),29.55,z+3.74*Math.sin(b),.09,.12,2.09,deep,{ry:-b});
  }
  P.cyl(x,32.42,z,2.98,3.08,.38,16,ink);P.cone(x,32.8,z,3.34,2.92,16,red);
  P.sphere(x,35.73,z,.34,7,4,gold);P.cyl(x,35.8,z,.069,.047,1.27,5,deep);
  F.circle(x,z,10.7,2.9);F.circle(x,z,4.9,37);return [x,30.5,z];
}
function viaduct(P,F,x,z,deck){
  const pitch=25.2,r=10.58,start=x-3*pitch,base=deck-15.45;
  for(let i=0;i<=6;i++){
    const u=start+i*pitch,y=heightAt(u,z)-5;
    P.box(u,(y+deck)/2,z,4.04,deck-y,8.6,stone,{nobottom:true});
    P.box(u,base-.9,z,5.01,1.35,9.56,shadow);P.box(u,base-.12,z,5.28,.42,9.84,ivory);
    P.box(u,y+5,z,5.64,10,10.1,shadow);F.circle(u,z,2.72,deck+1.4);
  }
  for(let i=0;i<6;i++){
    const cx=start+(i+.5)*pitch;
    const v=(j,rr,d)=>[cx-rr*Math.cos(j*Math.PI/16),base+rr*Math.sin(j*Math.PI/16),z+d];
    for(let j=0;j<16;j++){
      const u=v(j,r,4.3),w=v(j+1,r,4.3),b=v(j,r,-4.3),c=v(j+1,r,-4.3);
      P.quad(u,w,[w[0],deck,w[2]],[u[0],deck,u[2]],stone);
      P.quad(c,b,[b[0],deck,b[2]],[c[0],deck,c[2]],stone);P.quad(u,b,c,w,shadow);
      for(const sign of [-1,1]){
        const q=[v(j,r,sign*4.36),v(j+1,r,sign*4.36),v(j+1,r+1.31,sign*4.36),v(j,r+1.31,sign*4.36)];
        if(sign<0)q.reverse();P.quad(...q,j%2?ivory:C('#efdbb9'));
      }
      F.slab(u[0],w[0],Math.min(u[1],w[1]),deck+2.2,z-4.5,z+4.5);
    }
  }
  P.box(x,deck+.47,z,169,.96,9.66,ivory);
  for(const sign of [-1,1]){
    P.box(x,deck+1.55,z+sign*4.26,169,1.2,.74,stone);
    P.box(x,deck+2.19,z+sign*4.26,169,.2,1,ivory);
    for(let j=-10;j<=10;j++)P.box(x+8.25*j,deck+1.68,z+sign*4.27,1.06,1.66,1.13,ivory);
  }
}
function seaArch(P,F,x,z){
  // The inside and outside of a wind-cut bluff, traced from one foot to the other.
  const cut=[[-17,-4],[-16,4],[-17,9],[-14,16],[-11,21],[-5,24],[1,26],[7,24],[13,19],[15,13],[17,7],[16,3],[17,-4]];
  const rim=[[-39,-4],[-36,6],[-34,16],[-31,29],[-25,37],[-17,43],[-7,40],[4,38],[16,35],[26,28],[30,17],[35,6],[37,-4]];
  const pale=['#e8d6b5','#f2e1c3','#ddc5a4','#f0ddba','#f3e5c8','#d6bfa0'].map(C),cool=C('#bca594');
  const edge=(i,t,side)=>{
    const [u,v]=cut[i],[m,n]=rim[i];
    return [x+u+(m-u)*t+side*t*Math.sin(1.37*i)*1.6,v+(n-v)*t+side*t*Math.sin(2.4*i),z+side*(7.1+Math.sin(i*1.54+.7*side)+3.7*Math.sin(t*3.14))];
  };
  for(let i=0;i<cut.length-1;i++){
    for(const s of [-1,1])for(let j=0;j<3;j++){
      const a=j/3,b=(j+1)/3,quad=[edge(i,a,s),edge(i+1,a,s),edge(i+1,b,s),edge(i,b,s)];
      if(s<0)quad.reverse();P.quad(...quad,pale[(i+2*j+(s+1))%pale.length]);
    }
    P.quad(edge(i,0,1),edge(i,0,-1),edge(i+1,0,-1),edge(i+1,0,1),cool);
    P.quad(edge(i,1,-1),edge(i,1,1),edge(i+1,1,1),edge(i+1,1,-1),i>=4&&i<=7?leaf:pale[i%4]);
    if(i>=2&&i<=9)F.slab(x+cut[i][0],x+cut[i+1][0],Math.min(cut[i][1],cut[i+1][1]),Math.max(rim[i][1],rim[i+1][1])+1,z-12,z+12);
  }
  for(const s of [-1,1]){
    F.circle(x+s*26,z,11,20);F.circle(x+s*33,z,6,10);
    for(let i=0;i<6;i++){
      const dx=s*(22+2.36*i),dz=7*Math.sin(i*1.57)+4.8;
      P.cyl(x+dx,-2,z+dz,5.2,3.6,4.5+(i%3)*2.1,6,pale[i],{ry:i*.74});
    }
  }
  for(const [dx,dz,r,h] of [[-43,8,4,16],[40,-8,3.4,9],[-50,-9,2.9,5],[45,7,2.7,4]]){
    P.cyl(x+dx,-3,z+dz,r*1.4,r*.69,h+3,7,pale[1]);P.cone(x+dx,h,z+dz,r*.71,r,7,pale[0]);
    F.circle(x+dx,z+dz,r*1.42,h+r);
  }
  for(const [dx,h,dz,size] of [[-17,42,2,2.2],[-13,41,-2,1.6],[-8,40,4,1.45],[7,37,1,1.7]])P.sphere(x+dx,h,z+dz,size,7,4,leaf,{sy:1.2});
  return {x,z};
}
function windmill(P,F,x,z,index){
  const g=heightAt(x,z)-1.65,ang=[.33,.07,-.19,-.32][index],b=new Painter();
  P.cyl(x,g,z,5.82,3.93,19.4,14,white);P.cyl(x,g+1.8,z,6.05,5.9,1.58,14,stone);
  P.cyl(x,g+19.1,z,4.66,4.6,.7,14,wood);P.cone(x,g+19.8,z,4.85,5.45,14,roof);
  for(let i=0;i<4;i++){
    const a=i*tau/4+ang;P.box(x+4.97*Math.sin(a),g+10.2,z+4.97*Math.cos(a),1.12,2.13,.2,deep,{ry:a});
  }
  P.box(x+5.52*Math.sin(ang),g+5.32,z+5.52*Math.cos(ang),1.97,4.14,.29,wood,{ry:ang});
  const pt=(a,u,v,w)=>[Math.cos(a)*u-Math.sin(a)*v,Math.sin(a)*u+Math.cos(a)*v,w];
  for(let i=0;i<4;i++){
    const a=tau*i/4;
    // Tessellate a single face per side. Every interior edge is shared, with
    // no overlapping spars, canvas or extruded ink on the spinning surface.
    const u=[.18,3.76];
    for(let j=0;j<8;j++){const x=3.76+j*1.63; if(j)u.push(x);u.push(x+.195);}
    const v=[-.28,.26,1.43,1.59,2.96,3.19];
    for(let j=0;j<u.length-1;j++)for(let k=0;k<(j===0?1:5);k++){
      const rib=(j%2===1)||k%2===0, color=rib?wood:(j===12?roof:sail);
      const a0=pt(a,u[j],v[k],.08),a1=pt(a,u[j+1],v[k],.08),
        a2=pt(a,u[j+1],v[k+1],.08),a3=pt(a,u[j],v[k+1],.08);
      b.quad(a0,a1,a2,a3,color,3);
      b.quad(a3,a2,a1,a0,color,3);
    }
  }
  b.sphere(0,0,0,1.13,8,5,wood);b.sphere(0,0,.77,.62,7,5,stone);
  F.circle(x,z,6.5,g+25.3);
  const fx=x+6.4*Math.sin(ang),fz=z+6.4*Math.cos(ang);
  F.slab(fx-15.6,fx+15.6,g+1.1,g+32.9,fz-5.3,fz+5.3);
  return {b,x,z,y:g+17.2,ang};
}
export function buildLandmarks(G,mat,F,L){
  const P=new Painter(),anim=[];
  const cy=clockTower(P,F,L.clock[0],L.clock[2]),lamp=lighthouse(P,F,L.lighthouse[0],L.lighthouse[2]);
  const arch=seaArch(P,F,L.arch[0],L.arch[2]);
  viaduct(P,F,L.viaduct[0],L.viaduct[2],L.viaduct[1]);
  const wheels=L.windmills.map(([x,z],i)=>windmill(P,F,x,z,i));
  const group=paintedMesh(P,G,mat,.74);
  wheels.forEach(({b,x,z,y,ang},i)=>{
    const hub=new THREE.Group(), wheel=paintedMesh(b,G,mat,0);
    hub.position.set(x,y,z);hub.rotation.y=ang;wheel.position.z=6.4;hub.add(wheel);group.add(hub);
    anim.push(t=>{wheel.rotation.z=i*1.75-t*[.61,.52,.72,.57][i];});
  });
  return {group,anim,lamp,arch,clock:[L.clock[0],cy,L.clock[2]]};
}
