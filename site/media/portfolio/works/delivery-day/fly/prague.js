import {dwelling} from './houses.js';
import {district,tables,planters} from './streets.js';
import * as T from './three.js';
import {bank,centre,halfWidth,valley as H} from './valley.js';
import {Painter,C} from './painter.js';
import {paintedMesh} from './toon.js';
import {rng} from './town.js';
const pi=Math.PI,tau=2*pi,stone=C('#c3aa8b'),gold=C('#eeb953'),dark=C('#31414b'),glass=C('#384c5b'),
  bone=C('#ffe6bc'),cream=C('#fff2d6'),slate=C('#384355'),copper=C('#619e8e'),sand=C('#e6cda1'),
  red=C('#ba4e35'),umber=C('#805742'),moss=C('#779355'),bronze=C('#4c615a'),pavement=C('#e8cfa7');
const greens=['#86a34d','#77984e','#9fad4d','#679667','#588968'].map(C);
const pick=(a,r)=>a[Math.floor(r()*a.length)];
function tree(d,x,z,h,r){
 const size=4+r()*6;d.cyl(x,h-.7,z,.31,.19,size*.68,5,umber);
 const col=pick(greens,r);d.sphere(x,h+size*.74,z,.42*size,7,4,col,{sy:.9});
 d.sphere(x+size*.22,h+size*.67,z-.3,.289*size,7,4,col);
}
function spire(P,x,y,z,r,h,col=slate){
 P.cyl(x,y,z,r,r*.69,h*.34,8,col);P.cyl(x,y+h*.34,z,r*.74,r*.71,h*.061,8,stone);
 P.cone(x,y+h*.4,z,r*.71,h*.6,8,col);P.sphere(x,y+h,z,.41,7,4,gold);P.cyl(x,y+h,z,.097,.044,1.9,5,gold);
}
function lance(p,x,y,z,w,h,a=0,colour=glass){
 const f=(u,v,b=0)=>[x+u*Math.cos(a)+b*Math.sin(a),y+v,z-u*Math.sin(a)+b*Math.cos(a)];
 p.quad(f(-w,0),f(w,0),f(w,h*.77),f(-w,h*.77),colour,1);p.tri(f(-w,h*.77),f(w,h*.77),f(0,h),colour,1);
 p.quad(f(-.083,0,.04),f(.083,0,.04),f(.083,h,.04),f(-.083,h,.04),stone);
}
function gate(P,F,x,z,g,grand){
 const w=grand?14:11,h=grand?28:21;
 for(const side of [-1,1]){P.box(x,g+5,z+side*(w*.5-1.5),w,10,3,stone);F.circle(x,z+side*(w*.5-1.5),3.6,g+10)}
 P.box(x,g+(h+10)*.5,z,w,h-10,w,grand?stone:sand);F.slab(x-w*.5,x+w*.5,g+10,g+h+16,z-w*.5,z+w*.5);
 for(const y of [10.4,h-4,h])P.box(x,g+y,z,w+.75,.57,w+.75,bone);
 P.pyramid(x,g+h,z,w+1,w+1,grand?16:13,slate);
 for(const s of [-1,1])for(const d of [-1,1]){P.cyl(x+s*(w/2-.7),g+h-2,z+d*(w/2-.7),.92,.78,5,8,sand);spire(P,x+s*(w/2-.7),g+h+3,z+d*(w/2-.7),1.11,6)}
 for(let j=0;j<4;j++)for(const n of [-1,1]){const a=j*pi/2; lance(P,x+(w*.5+.11)*Math.sin(a)+n*2.34*Math.cos(a),g+12,z+(w*.5+.11)*Math.cos(a)-n*2.34*Math.sin(a),1.04,5.54,a)}
}
export const pierFoam=[];
function bridge(P,D,F,z,n,major){
 const w=halfWidth(z),pitch=w*2/n,x0=centre(z)-w,top=major?18.6:14.6,b=major?6:4.3,base=major?4.4:3.3,rad=(pitch-4.9)/2;
 for(let j=0;j<=n;j++){
  const x=x0+pitch*j;
  P.box(x,(top-4)/2,z,5.04,top+4,b*2,stone);P.box(x,2.6,z,5.82,.85,b*2+.9,sand);
  for(const sign of [-1,1])P.cyl(x,-2,z+sign*b,3.11,2.2,6.8,6,stone);
  F.slab(x-2.88,x+2.88,-4,top+1,z-b-2.7,z+b+2.7);
  if(j>0&&j<n)pierFoam.push([x,z,2.75,b]);
  if(j===n)continue;
  const cx=x+pitch*.5, rise=top-base-2.9;
  for(let i=0;i<18;i++){
    function arc(k,s,outer=0){return [cx-(rad+outer)*Math.cos(pi*k/18),base+(rise+outer)*Math.sin(pi*k/18),z+s*(b+outer*.15)]}
    const lo=arc(i,1),hi=arc(i+1,1),a=arc(i,-1),d=arc(i+1,-1),up=q=>[q[0],top,q[2]];
    P.quad(lo,hi,up(hi),up(lo),stone);P.quad(d,a,up(a),up(d),stone);P.quad(a,d,hi,lo,stone);
    for(const s of [-1,1]){
     const t=[arc(i,s,.09),arc(i+1,s,.09),arc(i+1,s,1.17),arc(i,s,1.17)];if(s<0)t.reverse();P.quad(...t,i%2?sand:bone);
    }
    F.slab(lo[0],hi[0],Math.min(lo[1],hi[1]),top+1.6,z-b,z+b);
  }
  if(major)for(const dx of [-.32,0,.32])for(const s of [-1,1]){
    const u=cx+pitch*dx,v=z+s*(b-.58);
    P.box(u,top+1.28,v,1.82,2.5,1.5,sand);P.box(u,top+2.34,v,2.15,.39,1.71,stone);
    D.cyl(u,top+2.5,v,.84,.49,2.91,8,bronze);D.sphere(u,top+5.81,v,.47,7,5,bronze);
    D.sphere(u+.44,top+4.97,v,.32,6,4,bronze,{sy:1.45});D.cyl(u+.66,top+3.1,v,.067,.067,3.64,5,gold);
    F.slab(u-1,u+1,top,top+6.81,v-.9,v+.9);
  }
 }
 P.box(centre(z),top-.11,z,2*w+.84,.49,2*b+.83,pavement);
 for(const s of [-1,1]){
  P.box(centre(z),top+.74,z+s*(b-.18),2*w+1.4,1.3,.61,stone);
  P.box(centre(z),top+1.45,z+s*(b-.18),2*w+1.4,.21,.83,cream);
  const u=bank(s,z,9);P.box(u,(top-1.5)/2,z,19,top+1.5,2*b+1,stone);F.circle(u,z,9,top+.4);
  if(major)gate(P,F,u,z,top,s>0);
  for(let j=0;j<16;j++){const xx=u+s*(10+j*1.56),h=T.MathUtils.lerp(top,H(xx,z),j/16);P.box(xx,h/2,z,1.63,h,2*b,stone);F.circle(xx,z,1.28,h)}
 }
}
function church(P,D,F,x,y,z,large){
 const w=large?32:26,l=large?66:39,h=large?30:24;
 // Nave facing the square. Paired Gothic belfries project above the roof.
 P.box(x,y+h/2,z,l,h,w,sand);P.roof(x,y+h,z,l+1,10,w+2,slate);F.slab(x-l*.5,x+l*.5,y-3,y+h+10,z-w/2,z+w/2);
 F.circle(x,z,w*.6,y+h+10);
 for(const s of [-1,1]){
   const tz=z+s*(w/2-.8),tx=x-l/2,tall=large?36:45;
   P.box(tx,y+tall/2,tz,9.9,tall,9.9,bone);
   for(const d of [-4.48,4.48])for(const sign of [-4.48,4.48])P.box(tx+d,y+tall*.42,tz+sign,1.41,tall*.84,1.41,sand);
   for(const dx of [-1.5,1.5]){lance(D,tx-5.12,y+14,tz+dx,.74,10,-pi/2);lance(D,tx-5.12,y+1,tz+dx,.93,6.3,-pi/2,umber);}
   P.box(tx,y+25.31,tz,10.37,.48,10.37,stone);
   for(const at of [9,tall-11,tall-1])P.box(tx,y+at,tz,10.7,1,10.7,stone);
   for(let k=0;k<4;k++)for(const u of [-1.6,1.6]){const a=k*pi/2;lance(D,tx+u*Math.cos(a)+5.04*Math.sin(a),y+tall-9.3,tz-u*Math.sin(a)+5.04*Math.cos(a),.87,6.67,a)}
   spire(P,tx,y+tall,tz,6.8,22);F.circle(tx,tz,7.3,y+tall+24);
   for(const u of [-3.94,3.94])for(const v of [-3.94,3.94]){P.cyl(tx+u,y+tall-3,tz+v,.83,.66,6,6,sand);spire(P,tx+u,y+tall+3,tz+v,1.18,8)}
   for(let n=0;n<8;n++){
    const u=x-l/2+6+(l-6)*(n+.5)/8,v=z+s*(w/2+.096);
    lance(D,u,y+6,v,1.5,h-8,s>0?0:pi);
    P.box(u-(l-6)/16,y+h*.42,v,1.4,h*.9,3.81,stone);spire(D,u-(l-6)/16,y+h*.87,v,1.14,4);
   }
 }
 for(let i=-2;i<=2;i++)lance(D,x-l/2-.15,y+6,z+i*2.45,1.08,h-7,-pi/2);
 P.pyramid(x-l/2+1.2,y+h,z,4.4,w-4,11,bone);
 // Rose window and projecting jambs distinguish the lit and shaded facades.
 for(const sign of [-1,1]){
  const bx=x+sign*(l/2+.38),angle=sign*pi/2;
  for(const row of [0,1])for(const u of [-6,-3,0,3,6])lance(D,bx,y+2.4+row*9.7,z+u,.91,8.42,angle);
  for(const u of [-9.2,9.2]){P.box(bx,y+h*.45,z+u,2.64,h*.92,1.47,stone);spire(P,bx,y+h*.9,z+u,1.12,5.36)}
  const rose=(a,r,d)=>[bx+sign*d,y+h-2.7+r*Math.sin(a),z+r*Math.cos(a)];
  for(let j=0;j<32;j++){
    const a=j*tau/32,b=(j+1)*tau/32;
    const disk=[rose(a,0,1),rose(a,5,1),rose(b,5,1)];if(sign>0)disk.reverse();D.tri(...disk,j%2?glass:copper);
    const rim=[rose(a,4.35,1.1),rose(a,5.2,1.1),rose(b,5.2,1.1),rose(b,4.35,1.1)];if(sign>0)rim.reverse();D.quad(...rim,gold);
    if(j%2===0)D.sphere(...rose(a,3,1.23),.32,6,4,bone);
  }
 }
 if(large){const tx=x+9,tz=z+w/2; P.box(tx,y+26,tz,13,52,13,stone);
   for(const level of [37,49,52])P.box(tx,y+level,tz,14.2,.89,14.2,bone);
   for(const i of [-3,0,3])lance(D,tx+i,y+38,tz+6.61,1.07,9);
   P.cyl(tx,y+52,tz,6.8,4.1,5,8,copper);P.cyl(tx,y+57,tz,3.43,3.2,5,8,dark);
   P.sphere(tx,y+64,tz,4.27,11,6,copper);spire(P,tx,y+67,tz,2.58,10,copper);F.circle(tx,tz,9,y+79);
 }
}
function orloj(P,D,F,G,mat,root,anim){
 const x=183,z=-116,y=10;
 P.box(x,y+18,z,13,36,12,sand);P.box(x,y+36,z,14.5,1.5,14,bone);P.pyramid(x,y+36.75,z,15,14,14,copper);F.circle(x,z,9,y+53);
 for(const s of [-5.84,5.84])for(const t of [-5.39,5.39])spire(P,x+s,y+36,z+t,1.29,7);
 for(const a of [-1,1]){
   for(const z0 of [-5.7,5.7])P.box(x+6.23*a,y+17.8,z+z0,.9,35.6,.9,stone);
   for(const u of [-2.41,2.41])for(const k of [0,1,2])lance(D,x+a*6.61,y+4+10*k,z+u,.91,5.1,a*pi/2);
 }
 for(const dy of [1.3,10.7,24.6,34])P.box(x,y+dy,z,13.75,.63,12.68,bone);
 for(const dx of [-3,0,3])lance(D,x+dx,y+.14,z+6.16,1.12,7.7,0,umber);
 for(let n=-1;n<=1;n++)lance(D,x+n*3.4,y+26,z+6.12,1.1,7);
 const p=new Painter(),dialZ=z+6.24,cy=y+18.2;
 const point=(a,r,b)=>[x+r*Math.sin(a),cy+r*Math.cos(a),dialZ+b];
 for(const [r,d,c] of [[5.42,0,stone],[5.14,.08,gold],[4.97,.16,dark],[4.01,.22,copper],[3.87,.28,glass],[3.1,.34,gold],[2.89,.39,C('#41778b')],[1.32,.41,bronze]]){
   for(let n=0;n<48;n++)D.tri(point(0,0,d),point(tau*(n+1)/48,r,d),point(tau*n/48,r,d),c,3);
 }
 for(let n=0;n<48;n++){
   const a=n*tau/48,r=n%2?4.58:4.18;
   D.quad(point(a+.015,r,.48),point(a+.015,4.86,.48),point(a-.015,4.86,.48),point(a-.015,r,.48),gold,3);
   if(!(n%4))D.sphere(...point(a,3.55,.47),.185,6,4,bone);
 }
 p.box(0,1.47,0,.124,5.75,.098,gold);p.sphere(0,3.72,.1,.5,10,6,gold,{emi:2});p.sphere(0,0,.14,.33,8,5,bone);
 const hand=paintedMesh(p,G,mat,0);hand.position.set(x,cy,dialZ+.67);root.add(hand);
 const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Prague',hourCycle:'h23',hour:'2-digit',minute:'2-digit',second:'2-digit'});
 let second=-1;anim.push(()=>{const now=Math.floor(Date.now()/1000);if(now===second)return;second=now;
 const [h,m,s]=fmt.format(new Date(now*1000)).split(':').map(Number);hand.rotation.z=pi-tau*(h*3600+m*60+s)/86400;});
}
function traffic(G,mat,root,anim){
 for(const s of [-1,1]){
  const hull=new Painter();hull.box(0,.67,0,5.3,1.75,16.1,cream);hull.box(0,1.53,0,5.46,.41,16.24,s>0?red:copper);
  hull.box(0,2.41,-1.25,4.62,1.72,10.3,glass);hull.box(0,3.36,-1.25,5.12,.41,11.2,bone);
  for(let i=-5;i<=3;i++)hull.box(0,2.47,i,4.77,1.75,.081,cream);
  hull.cyl(0,3.5,1,.46,.46,1.3,8,red);hull.cyl(0,4.8,1,.54,.54,.22,8,dark);
  const ship=paintedMesh(hull,G,mat,.38);root.add(ship);
  anim.push(t=>{const z=s>0?152+87*Math.sin(t*.057): -129+72*Math.sin(.073*t+.7);
   ship.position.set(centre(z)+s*48,Math.sin(t*1.8)*.08,z);ship.rotation.y=Math.atan2(centre(z+1)-centre(z-1),2);});
 }
 const tr=new Painter();tr.box(0,1.66,0,3.7,2.76,13.48,red);tr.box(0,2.47,0,3.76,1.56,13.5,cream);
 tr.box(0,3.37,0,3.88,.29,13.84,slate);tr.box(0,3.89,0,1.49,.95,2.8,dark);
 for(let j=-3;j<=3;j++)tr.box(0,2.48,j*1.85,3.83,1.17,1.4,glass,{emi:1});
 for(const s of [-1,1]){tr.box(0,2.52,s*6.79,3.21,1.11,.13,glass,{emi:1});tr.sphere(0,1.14,6.83*s,.31,8,5,bone,{emi:2});}
 const tram=paintedMesh(tr,G,mat,.51);root.add(tram);
 anim.push(t=>{const z=205+125*Math.sin(.052*t+.57);tram.position.set(bank(1,z,8.35),4.87,z);tram.rotation.y=Math.atan2(bank(1,z+1)-bank(1,z-1),2)});
}
function dome(P,F,x,z){const h=H(x,z);P.box(x,h+10,z,22,22,25,sand);P.cyl(x,h+21,z,10,9,7,16,bone);
 for(let i=0;i<12;i++){const a=i*tau/12;lance(P,x+9.78*Math.sin(a),h+22,z+9.78*Math.cos(a),.93,4.5,a)}
 P.sphere(x,h+28,z,9.95,20,12,copper,{sy:1.29});P.cyl(x,h+39,z,2.1,1.81,4,8,bone);spire(P,x,h+43,z,2.12,8,copper);F.circle(x,z,14,h+54)}
export function buildPrague(G,mat,F){
 const P=new Painter(),D=new Painter(),r=rng(15462),moving=new T.Group(),anim=[],group=new T.Group();let homes=0;
 pierFoam.length=0;bridge(P,D,F,24,5,true);bridge(P,D,F,-333,5,false);
 for(const side of [-1,1]){
  for(let z=-520;z<550;z+=4){
   const pt=(s,h,d)=>[bank(side,z+s,d),h,z+s];
   const face=(a,b,c,d,col)=>{if(side<0)D.quad(d,c,b,a,col);else D.quad(a,b,c,d,col)};
   face(pt(0,-3,0),pt(4,-3,0),pt(4,4.7,0),pt(0,4.7,0),stone);
   face(pt(0,4.77,-.28),pt(4,4.77,-.28),pt(4,4.77,16),pt(0,4.77,16),pavement);
   for(const d of [.2,7.4,9.3]){const y=d===.2?5:4.85;face(pt(0,y,d-.106),pt(4,y,d-.106),pt(4,y,d+.106),pt(0,y,d+.106),d===.2?cream:umber)}
   if(Math.abs(z-24)<11||Math.abs(z+333)<12)continue;
   if(z%16===0){D.cyl(...pt(0,4.7,1.63),.11,.09,3.8,5,dark);D.sphere(...pt(0,8.65,1.63),.407,7,4,bone,{emi:2})}
   if(z%24===0)tree(D,bank(side,z,13.47),z,4.66,r);
  }
 }
 // Tangent streets hug the river. Behind them, old radial lanes meet the
 // square at different angles and break into little gardens on the slopes.
 const preserve=(x,z)=>Math.abs(x-centre(z))<halfWidth(z)+18.65||
   Math.abs(x-205)<62&&Math.abs(z+93)<55 ||Math.abs(x+265)<93&&Math.abs(z+144)<64 ||
   Math.abs(x+152)<22&&Math.abs(z-52)<25||Math.abs(x-191)<23&&Math.abs(z-131)<24 ||
   (Math.abs(z-24)<14||Math.abs(z+333)<14)&&Math.abs(x-centre(z))<halfWidth(z)+51;
 const plant=rng(28691),city=district(P,D,F,r,preserve,(x,z)=>tree(D,x,z,H(x,z),plant));
 const both=[-1,1];
 for(const s of [-1,1]){
   const bankline=[];for(let z=-382;z<=412;z+=21)bankline.push([bank(s,z,16),z]);
   city.road(bankline,5.6,[-s],{main:true,shops:.71,cap:(x,z)=>s>0&&z< -42&&z> -98?4:5});
   const lane=(arr,w,options={},side=both)=>city.road(arr.map(([d,z])=>[bank(s,z,d),z]),w,side,options);
   lane([[61,-398],[54,-330],[71,-280],[54,-198],[47,-147],[60,-73],[65,-4],[62,60],[83,136],[72,182],[52,242],[59,320],[68,402]],5.9,{shops:.32,rich:true});
   lane([[134,-359],[96,-309],[99,-248],[125,-190],[162,-165],[189,-111],[165,-34],[124,16],[132,72],[115,122],[111,200],[139,234],[109,311],[117,371]],6.7,{shops:.16});
   lane([[176,-365],[160,-301],[194,-254],[212,-163],[221,-80],[188,-15],[164,60],[200,120],[175,193],[191,284],[205,367]],5.65,{edge:true});
   lane([[16,24],[54,24],[118,1],[169,8],[227,-16]],8.3,{shops:.52,rich:true});
   lane([[16,-333],[48,-333],[97,-320],[142,-272],[211,-241]],6.3,{shops:.12});
   lane([[16,-202],[58,-205],[114,-228],[170,-192],[227,-190]],5.4);
   lane([[16,-73],[51,-86],[102,-97],[179,-116],[230,-88]],5.2,{shops:.18});
   lane([[16,93],[68,115],[120,88],[162,107],[212,85],[235,65]],5.3,{shops:.26});
   lane([[16,185],[69,170],[104,196],[161,171],[237,198]],6.1);
   lane([[16,274],[58,247],[113,268],[155,242],[198,227],[235,237]],5.5);
   lane([[16,330],[72,310],[119,327],[198,310],[242,334]],5.4,{edge:true});
   lane([[16,-266],[71,-266],[96,-249]],4.3,{edge:true});
   if(s===1){
     city.road([[144,-144],[195,-163],[269,-151],[292,-116],[274,-57],[238,-31],[170,-38],[135,-62]],5.2,[-1],{shops:.43,rich:true});
   }
 }
 const quarter=city.build();homes=quarter.count;
 for(let i=0;i<682;i++){
   const z=plant()*791-394,x=bank(i%2?1:-1,z,32+plant()*232);
   quarter.grove(x,z);if(i%2===1)quarter.grove(x-3.8,z+3.39);
 }
 for(let n=0;n<1390;n++){
  const z=(r()-.5)*1520,x=(r()-.5)*1610;
  if(Math.abs(x-centre(z))<halfWidth(z)+34||Math.abs(z)<414&&Math.abs(x)<363)continue;
  tree(D,x,z,H(x,z),r);
 }
 // Raised stone terraces at the old town and the castle.
 P.box(205,5.12,-93,107,10.1,93,pavement);P.box(-265,60,-144,155,50.35,105,stone);
 for(let i=0;i<16;i++){
   const z=-193+i*6.5;
   P.box(-187,77,z,2.1,16,2.4,sand);P.box(-187,85.6,z,2.24,1.84,2.71,bone);
 }
 for(let k=0;k<3;k++){
   const x=-181+k*14.5;
   for(let n=0;n<23;n++){
     const z=-193+n*5.33,y=H(x,z);D.box(x,y-3.7,z,2,8.6,5.4,stone);D.box(x,y+.46,z,2.46,.45,5.4,bone);
     if(n%2===0)tree(D,x-4,z,H(x-4,z),r);
     if(k!==0)D.sphere(x-2.5,y+1.63,z,2.6,6,4,n%4?moss:C('#e1a665'),{sy:.68});
   }
 }
 for(let i=0;i<5;i++)for(let j=0;j<13;j++){
  const x=-317+j*9.9,z=-91+i*6.2;tree(D,x,z,H(x,z),r);
 }
 for(let k=-5;k<=5;k++){D.box(203+9*k,10.214,-95,.11,.047,86,stone);D.box(204,10.226,-94+k*8,102,.03,.12,stone)}
 for(const [x,z,w,d,h,a] of [[166,-130,17,13,16,0],[184,-135,16,12,15,0],[202,-135,17,12,16,0],[219,-135,14,12,13,0],[162,-54,15,11,15,pi],[181,-54,17,11,12,pi],[199,-54,17,11,15,pi],[217,-54,17,11,14,pi]]){dwelling(P,D,F,r,{x,z,w:w-.49,d,levels:Math.round(h/3.45),yaw:a,rich:true,shop:true,ground:10.17});homes++}
 for(let j=-3;j<=3;j++)for(const s of [-1,1]){
   const x=-265+j*19,z=-144+44*s;
   P.box(x,91,z,18.92,13,11,cream);P.roof(x,97.6,z,19.1,5,11.72,red);F.circle(x,z,10,103);
   for(let n=-2;n<=2;n++)for(const a of [-1,1])lance(D,x+n*3.27,89,z+a*5.62,.61,4.55,a<0?pi:0);
 }
 for(let j=-4;j<=4;j++){tree(D,-333,-144+j*10,85,r);tree(D,-199,-144+j*10,85,r)}
 F.slab(-342,-188,0,85.2,-196,-92);F.slab(151,259,0,10.32,-140,-46);
 church(P,D,F,250,10,-93,false);church(P,D,F,-266,85,-144,true);
 orloj(P,D,F,G,mat,moving,anim);dome(P,F,-152,52);dome(P,F,191,131);
 for(let j=0;j<8;j++){
   const x=158+9.3*j,z=-64;D.box(x,11,z,4.5,1.6,2.93,umber);D.roof(x,13.16,z,5.79,1.13,4,j%2?red:copper);
   for(const s of [-2,2])D.cyl(x+s,11.77,z,.084,.084,1.42,5,umber);
 }
 for(const x of [161,167,173,198,204,210]){tables(D,x,-117,10.24,x<180?1:3);planters(D,x+2.7,-118,10.26,r)}
 traffic(G,mat,moving,anim);
 group.add(paintedMesh(P,G,mat,.72),paintedMesh(D,G,mat,0),moving);
 return {group,homes,anim,moving,foam:pierFoam,clock:[183,28.2,-109.76]};
}
