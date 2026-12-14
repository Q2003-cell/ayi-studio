import {district,tables,planters} from './streets.js';
import { C } from './painter.js';
import { heightAt, coast, shoreZ, MOLE, LANDMARKS } from './terrain.js';

export function rng(seed) {
  let state = seed >>> 0;
  return () => ((state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 4294967296);
}
const pick = (r, colors) => colors[Math.floor(r() * colors.length)];
const colors = (palette) => palette.split(' ').map(C);
const TILE=colors('#c65e41 #b85139 #d2754d #cd6444 #ab4e39 #ce7151 #b5533c #bc583e #a9584d');
const flowers=colors('#e5a35b #cf805a #cf7080 #eed381 #c09cbe');
const LEAF = colors('#73965d #91a866 #68916a #819f60 #95ad6e #779874');
const CANVAS = colors('#fff0c5 #f8dba9 #ffeddb #e8b586');
const TRIM = C('#f4e2bd'), WOOD = C('#916b53');
const QUAY = C('#dfc9a7'), FLAGSTONE = C('#e9d5af'), STONE = C('#b6a68f');
const INK = C('#50676c'), GREEN = C('#527c6b'), BARK = C('#90725c');


function tree(P,x,z,g,size,r,slender) {
  const foliage=pick(r,LEAF);
  P.cyl(x,g-.45,z,.085*size,.045*size,.62*size,5,BARK);
  if(slender){
    P.cyl(x,g+size*.26,z,.095*size,.165*size,.33*size,7,foliage);
    P.cone(x,g+size*.59,z,.166*size,.82*size,7,foliage);
  }else{
    const h=g+size*.71;
    P.sphere(x,h,z,size*.424,9,5,foliage,{sy:.84});
    if(r()>.22){
      P.sphere(x+size*.23,h-.036*size,z+.14*size,size*.305,8,4,pick(r,LEAF),{sy:.81});
      P.sphere(x-.21*size,h-.062*size,z+.04*size,size*.30,6,4,foliage,{sy:.85});
    }
  }
}
export const DOCKS=[[-154,39],[-79,58],[134,46]];
export function harbourPierFoam(){
  return [...DOCKS.map(([x,l])=>[x,shoreZ(x)+l,2.7,.3]),[-22,122,10.7,.35],[-317,149,10,.3],[-268,149,9.7,.2],[-335,157,4,.25],[-252,141,3.3,.2]];
}
function mole(P,D,F){
  const [[ax,az],[bx,bz]]=MOLE,dx=bx-ax,dz=bz-az,L=Math.hypot(dx,dz),ry=Math.atan2(dx,dz);
  const point=(u,t)=>[ax+(dx*t+dz*u)/L,az+(dz*t-dx*u)/L];
  function rect(u,t,y,w,h,l,col){const [x,z]=point(u,t);P.box(x,y,z,w,h,l,col,{ry});}
  rect(0,L*.5,.35,9.2,4.3,L,STONE);rect(0,L*.5,2.58,9.7,.44,L,FLAGSTONE);
  for(const sign of [-1,1]){
    rect(sign*4.44,L*.5-3,2.96,.56,.42,L-8,TRIM);
    for(let t=10;t<L-9;t+=12){const [x,z]=point(sign*4.14,t);D.cyl(x,2.8,z,.24,.19,.73,6,INK);D.cyl(x,3.47,z,.3,.3,.16,6,WOOD);}
  }
  for(let t=6;t<L-7;t+=7){const [x,z]=point(0,t);D.box(x,2.81,z,8.3,.026,.09,QUAY,{ry});F.circle(x,z,5.5,3.2);}
}
function port(P,D,F,r){
  for(let x=-245;x<245;x+=5){
    const a=shoreZ(x),b=shoreZ(x+5),q=7;
    // Cream continuous sea wall and paving following the bay.
    P.quad([x,-2,a+q],[x+5,-2,b+q],[x+5,2.65,b+q],[x,2.65,a+q],QUAY);
    P.quad([x,2.65,a+q],[x+5,2.65,b+q],[x+5,2.65,b-4],[x,2.65,a-4],FLAGSTONE);
    if(x%15===0 && Math.abs(x-63)>7) {
      const z=a+5.8;
      P.cyl(x,2.65,z,.315,.249,.71,6,INK);P.cyl(x,3.31,z,.132,.097,2.9,6,INK);
      P.cyl(x,6.12,z,.31,.427,.76,6,TRIM,{emi:2});P.cone(x,6.88,z,.568,.41,6,INK);
      P.cyl(x,6.07,z,.33,.34,.13,6,INK);P.cyl(x,7.24,z,.083,.037,.26,5,INK);
    }
  }
  mole(P,D,F);
  DOCKS.forEach(([x,l],index)=>{
    const start=shoreZ(x)+3;
    P.box(x,1.0,start+l*.5-1,4.7,3.2,l,QUAY,{nobottom:true});
    P.box(x,2.64,start+l*.5-1,5.05,.23,l+.1,FLAGSTONE);
    F.slab(x-2.5,x+2.5,-3,2.8,start-1,start+l-1);
    for(let j=4;j<l;j+=9){
      for(const side of [-1,1])P.cyl(x+side*1.8,2.75,start+j,.25,.3,.65,5,INK);
    }
    boat(P,x+9,start+l*.49,0.72+index*.13,.1+(index-1)*.23,r);
    boat(P,x-10,start+l*.77,.56+(index%2)*.16,Math.PI+.22,r);
  });
  boat(P,-116,78,1.24,.96,r); boat(P,73,99,1.03,-.62,r); boat(P,-41,33,.88,-.2,r); boat(P,173,87,1.1,-.58,r);
}

export function boat(P,x,z,k,ang,r){
  const c=Math.cos(ang),s=Math.sin(ang);
  const t=(u,y,v)=>[x+k*(c*u+s*v),y*k,z+k*(-s*u+c*v)];
  const ring=[[-3,-4.8],[-2,-6.2],[1.8,-6.2],[2.8,-4.8],[2.6,2.3],[0,7],[-2.6,2.3]];
  const side=pick(r,[GREEN,INK,C('#a76954')]);
  for(let j=0;j<ring.length;j++){
    const a=ring[j],b=ring[(j+1)%ring.length];
    const lo=t(a[0]*.73,.04,a[1]*.93),hi=t(a[0],1.45,a[1]);
    const lo2=t(b[0]*.73,.04,b[1]*.93),hi2=t(b[0],1.45,b[1]);
    P.quad(lo,hi,hi2,lo2,side);
    P.tri(hi,t(0,1.45,0),hi2,WOOD);
  }
  P.cyl(x,1.4*k,z,.13*k,.1*k,12*k,5,WOOD);
  const A=t(0,13.25,0), B=t(.04,2.6,0), D=t(.2,3.05,-5);
  const ridge=t(.77,5.45,-2.7),sail=pick(r,CANVAS);
  for(const [a,b,cc] of [[A,B,ridge],[A,ridge,D],[ridge,B,D]]){
    P.tri(a,b,cc,sail,3); P.tri(cc,b,a,sail,3);
  }
  const jib=[t(0,11.25,.32),t(.06,3,.55),t(.1,2.7,5.6)];
  P.tri(...jib,TRIM,3); P.tri(jib[2],jib[1],jib[0],TRIM,3);
  P.tri(t(0,13.35,0),t(0,12.35,0),t(.2,12.85,-2.35),TILE[0]);
}

const clearLandmark=(x,z)=>Math.abs(x)<33&&Math.abs(z+121)<30 ||
  Math.abs(x-210)<99&&Math.abs(z+200)<108 ||
  LANDMARKS.windmills.some(([mx,mz])=>Math.hypot(x-mx,z-mz)<25);
export function buildTown(P,D,F) {
  const r=rng(10891),gardens=rng(714);
  const {road,build}=district(P,D,F,r,clearLandmark,(x,z)=>tree(D,x,z,heightAt(x,z)-.25,5.3+gardens()*5,gardens,gardens()<.29));
  const bay=(...data)=>data.map(([x,t])=>[x,shoreZ(x)-t]);
  // Sea-facing merchants' row, broken at the docks and the processional street.
  const promenade=[];for(let x=-244;x<249;x+=12)promenade.push([x,shoreZ(x)-10.25]);
  road(promenade,11.2,[-1],{shops:.92,main:true});
  const both=[-1,1];
  road(bay([7,9],[4,37],[-4,68],[0,94]),8.8,both,{shops:.62,rich:true});
  road(bay([-202,8],[-192,42],[-164,69],[-138,116],[-146,168],[-110,215]),5.2,both,{shops:.15});
  road(bay([63,9],[57,36],[76,64],[69,91],[47,121],[48,142],[18,172]),6.3,both,{shops:.31,rich:true});
  road(bay([-78,9],[-90,52],[-73,89],[-80,132],[-66,163],[-90,197]),5.4,both,{shops:.24});
  road(bay([152,9],[135,39],[145,66],[115,87],[98,117]),5.8,both);
  road(bay([-236,69],[-193,56],[-152,52],[-104,67],[-68,59],[-29,49],[2,50],[43,66],[91,56],[133,45],[194,59],[234,50]),5.7,both,{shops:.32});
  road(bay([-234,117],[-181,106],[-138,109],[-111,91],[-72,91],[-42,104],[-27,106]),5.5,both,{shops:.13});
  road(bay([28,95],[50,105],[78,99],[111,82],[164,89],[205,79],[244,103]),4.6,both);
  road([[-32,-93],[-31,-120],[-32,-148],[-12,-159],[24,-151],[32,-135],[31,-98],[10,-89],[-32,-93]],5.7,[-1],{shops:.6,rich:true});
  road([[-255,-153],[-216,-142],[-169,-146],[-127,-155],[-84,-143],[-56,-154],[-31,-145]],5.4,both);
  road([[-173,-194],[-154,-210],[-125,-193],[-90,-201],[-64,-191],[-16,-197],[38,-183],[89,-166],[106,-137]],5.8,both,{edge:true});
  road([[-34,-144],[-52,-179],[-40,-203],[-42,-239],[-24,-266]],4.4,both,{edge:true});
  road([[-208,-16],[-242,-46],[-237,-101],[-259,-149],[-282,-158]],4.8,both,{edge:true});
  road([[33,-149],[67,-178],[61,-205],[70,-232]],4.6,both,{edge:true});
  road([[-281,-70],[-220,-75],[-208,-102],[-158,-146],[-162,-183]],4.9,both,{edge:true});
  road([[224,10],[204,-26],[213,-73]],4.8,both,{edge:true});
  const {count,grove}=build();
  for(let i=0;i<368;i++){
    const x=gardens()*506-264,z=shoreZ(x)-25-gardens()*211;
    if(x>105&&z< -85||Math.abs(x)<18&&z> -100)continue;
    grove(x,z);if(i%3===0)grove(x+4,z+2.7);
  }
  for(const [cx,l] of [[-224,2],[-184,2],[-132,3],[-64,2],[-34,3],[29,3],[91,2],[158,3],[212,2]]){
    for(let i=0;i<l;i++){
      const x=cx+i*5.35,z=shoreZ(x)-7.45+1.04*Math.sin(i+cx);
      tables(D,x,z,3.26,Math.abs(cx)%5);if(i===0)planters(D,x-3.17,z+1.2,3.2,r);
    }
  }
  for(let x=-236;x<239;x+=10.44+r()*7.6){
    if(Math.abs(x)<11||Math.abs(x-63)<10)continue;
    const z=shoreZ(x)-3.95;tree(D,x,z,heightAt(x,z),4+r()*3,r,false);
  }
  for(const x of [-19,-12,10,18])for(const z of [-102,-126])tables(D,x,z,34.37,Math.abs(x)%5);
  // Low garden walls and pairs of plane trees frame the approach to the clock.
  for(const sign of [-1,1]){
    for(const [u,v,h] of [[12,-94,7.1],[17,-94,7.7],[22,-92,6.9],[11,-86,5.3],[22,-84,7.6],[26,-89,6.2]]){
      const x=sign*u;tree(D,x,v,heightAt(x,v)-.3,h,gardens,false);
    }
    for(let j=0;j<11;j++){
      const x=sign*(9.5+j*1.43),z=-90+j*.28,y=heightAt(x,z);
      D.box(x,y-.18,z,1.53,1.68,.61,STONE,{ry:-sign*.2});
      D.box(x,y+.72,z,1.54,.21,.87,TRIM,{ry:-sign*.2});
      D.sphere(x,y+1.07,z-.42,1.07,7,4,LEAF[j%3],{sy:.71});
    }
    for(const x of [8.3,16,24])planters(D,x*sign,-102,34.4,gardens);
  }
  for(let q=0;q<205;q++){
    const cx=(r()-.5)*1710,cz=120-r()*1000;
    const n=3+Math.floor(r()*10);
    for(let j=0;j<n;j++){
      const a=r()*Math.PI*2,rad=r()*43,x=cx+Math.cos(a)*rad,z=cz+Math.sin(a)*rad,d=coast(x,z);
      if(d<14||Math.abs(x)<Math.max(169,264-d*.31)&&d<314||clearLandmark(x,z))continue;
      if(x< -170&&x> -335&&z> -267&&z< -15)continue;
      const size=4.3+r()*8.5;tree(D,x,z,heightAt(x,z)-.4,size,r,r()<.36);
    }
  }
  for(const [mx,mz] of LANDMARKS.windmills){
    for(let i=0;i<9;i++){
      const x=mx-14-i*1.85,z=mz+9+7*Math.sin(i*.43);if(clearLandmark(x,z)&&x>112)continue;
      tree(D,x,z,heightAt(x,z)-.25,4.5+r()*4,r,i%3===0);
    }
  }
  // Groves at the seam between the upper terraces and open pasture.
  for(let i=0;i<710;i++){
    const x=r()*1050-530,z=-45-r()*520,d=coast(x,z);
    if((Math.abs(x)<165&&d<285)||(x< -160&&x> -315&&z> -237)||(x>100&&x<321&&z> -274&&z< -80))continue;
    if(LANDMARKS.windmills.some(([mx,mz])=>Math.hypot(x-mx,z-mz)<21))continue;
    if(x>160&&z> -140&&x<250)continue;
    const h=heightAt(x,z);if(h<9)continue;
    tree(D,x,z,h-.3,4+r()*9,r,r()<.27);
    if(i%5===0)D.sphere(x+4,heightAt(x+4,z)-.14,z,1.6+r()*1.7,6,3,pick(r,flowers),{sy:.61});
  }
  // Wild rose and yellow broom follow the folds of the hills rather than the
  // housing grid. Keep the openings of the viaduct and the flight line clear.
  const bloom=rng(6568);
  for(let j=0;j<430;j++){
    const xx=bloom()*965-467,zz=-34-bloom()*464;
    if((Math.abs(xx)<194&&zz>-290)||(xx< -165&&xx> -339&&zz> -244)||
      (xx>103&&xx<306&&zz> -258&&zz< -129)||heightAt(xx,zz)<13)continue;
    const tone=pick(bloom,flowers),size=1.45+1.86*bloom();
    for(let k=0;k<3;k++){
      const x=xx+k*size*1.12,z=zz+1.83*Math.sin(xx+k*1.7),r0=size*(k===1?1.06:.67);
      D.sphere(x,heightAt(x,z)+r0*.13,z,r0,6,4,k!==0?tone:LEAF[j%LEAF.length],{sy:.68});
    }
  }
  port(P,D,F,r);return count;
}
