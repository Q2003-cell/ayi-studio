import { C } from './painter.js';
import { heightAt as H } from './terrain.js';
import { isPrague } from './valley.js';

const palette=s=>s.split(' ').map(C), pick=(r,a)=>a[Math.floor(r()*a.length)];
const lime=palette('#ffedc9 #f3d699 #ffdfcd #fff5d8 #f7e4bc #dce5da #f6c7ad #f4dca4 #f4e4d1 #f7d3b8 #ffe9b3 #d4deda');
const plaster=palette('#edb59a #ffedca #ffe8ac #f8ce85 #f1adc0 #dae4ce #f4bda6 #e5c081 #b7d6d4 #f7dfbd');
const clay=palette('#c66b50 #b8563c #d97950 #ce6948 #ae5941 #d37d58 #b75744 #c76444 #ac584b #df8c63');
const slate=palette('#56677b #70808a #596778 #537875');
const paints=palette('#467c72 #426782 #a94c3e #6a856a #367078 #536c86 #84554d');
const canvas=palette('#287d69 #bc4b39 #426491 #926086 #df8f34 #2c898c');
const petal=palette('#f15957 #c4414f #e5873c #b170b1 #f55477 #f4ae38');
const ivory=C('#fff4dc'), sandstone=C('#dfc8a6'), brass=C('#d89743'), coffee=C('#74493a'), pane=C('#41586c'),sky=C('#7b9dab'),green=C('#688748'),iron=C('#40505b');
const tint=(col,k)=>col.map(v=>v*k);

// A facade uses one local outward axis. This keeps windows on both gables,
// ribbon courses and canopies aligned even on a winding street.
export function dwelling(P,D,F,r,{x,z,w:width,d:depth,yaw,levels,shop=false,rich=false,ground=null}){
  const c=Math.cos(yaw),s=Math.sin(yaw),w=width*.5,d=depth*.5;
  const pt=(u,y,v)=>[x+u*c+v*s,y,z-u*s+v*c];
  const land=(u,v)=>ground??H(x+u*c+v*s,z-u*s+v*c);
  const corners=[land(-w,d),land(w,d),land(w,-d),land(-w,-d)];
  const low=Math.min(...corners),high=Math.max(...corners),doorstep=land(0,d+.32);
  const unit=(isPrague?3.22:3.06)+r()*.25,street=Math.max(doorstep+.15,high-2.65);
  const y=street+levels*unit+(shop?.44:0),base=low-2.4;
  const wall=pick(r,isPrague?plaster:lime),accent=pick(r,paints),awning=pick(r,canvas),flower=pick(r,petal);
  const type=r(),mansard=type<(isPrague?.26:.135),gable=!mansard&&type>.79;
  const tile=mansard&&r()<.73||r()<(isPrague?.13:.065)?pick(r,slate):pick(r,clay);
  const red=tint(tile,.69),stone=tint(wall,.67),brim=tint(wall,.83);
  const box=(u,h,v,a,b,l,col,src=D)=>src.box(...pt(u,h,v),a,b,l,col,{ry:yaw,nobottom:true});
  box(0,(y+base)/2,0,width,y-base,depth,wall,P);
  box(0,(base+street+.66)/2,0,width+.11,street+.66-base,depth+.11,stone);
  box(0,y-.205,0,width+.31,.31,depth+.31,ivory);
  box(0,y-.437,0,width+.135,.14,depth+.135,brim);
  if(levels>=3||shop)box(0,street+unit+(shop?.36:0),0,width+.25,.157,depth+.25,ivory);
  // Roof planes meet at the ridge, with an overhanging fascia and a shaded
  // strip below it. A minority of houses turn their gables toward the street.
  const roof=(u,h,v)=>gable?pt(v,y+h,-u):pt(u,y+h,v);
  const a=(gable?d:w)+.34,b=(gable?w:d)+.35;
  const rise=mansard?3.78+r()*.86:Math.min(4.74,b*(.47+r()*.31));
  const hip=!gable&&type<.52?Math.min(a*.66,b*.83):0;
  const ring=(u,v,h)=>[roof(-u,h,v),roof(u,h,v),roof(u,h,-v),roof(-u,h,-v)];
  const join=(A,B,col,src)=>{for(let j=0;j<4;j++){const k=(j+1)%4;src.quad(A[j],A[k],B[k],B[j],col)}};
  const eave=ring(a,b,.135);join(ring(a,b,-.06),eave,red,D);
  if(mansard){
    const elbow=ring(a-.98,b-1.13,rise*.76),top=ring(a-1.84,b-2.04,rise);
    join(eave,elbow,tile,P);join(elbow,top,tint(tile,1.14),P);P.quad(...top,tile);
    join(ring(a-.94,b-1.09,rise*.75),ring(a-.94,b-1.09,rise*.79),red,D);
  }else{
    const left=roof(-a+hip,rise,0),right=roof(a-hip,rise,0);
    P.quad(eave[0],eave[1],right,left,tile);P.quad(eave[2],eave[3],left,right,tile);
    const end=hip?tile:wall;
    P.tri(eave[1],eave[2],right,end);P.tri(eave[3],eave[0],left,end);
    const L=(a-hip)*2+.06;
    box(0,y+rise-.038,0,gable?.27:L,.167,gable?L:.27,red);
    if(!hip){
      for(const sign of [-1,1]){
        const at=(u,h,o=0)=>roof(sign*(a+o),h,sign*u);
        D.quad(at(b,-.025),at(-b,-.025),at(-b,.14),at(b,.14),ivory);
        for(const v of [-b,b]){
          const A=at(v,.145,.025),B=at(0,rise,.025),E=at(v,-.026,.025),G=at(0,rise-.18,.025);
          if(v>0)D.quad(E,G,B,A,red);else D.quad(G,E,A,B,red);
        }
        if(rich||gable){
          const centre=at(0,rise*.38,.06);for(let j=0;j<12;j++){
            const disk=(k,rad,o)=>at(rad*Math.cos(k*Math.PI/6),rise*.38+rad*Math.sin(k*Math.PI/6),o);
            D.tri(centre,disk(j+1,.41,.06),disk(j,.41,.06),accent);
            D.quad(disk(j,.41,.06),disk(j+1,.41,.06),disk(j+1,.56,.06),disk(j,.56,.06),ivory);
          }
        }
      }
    }
  }
  if(r()<.84){
    const u=w*(r()<.5?-.56:.56),v=-d*(.105+r()*.37),h=y+rise+(r()*.83+.48);
    box(u,(y+h)/2,v,.76,h-y,.8,r()<.6?ivory:C('#bc7756'),P);
    box(u,h-.1,v,1.01,.21,1.03,coffee);box(u,h+.15,v,.454,.35,.447,red);
    if(rich)box(u+.18,h+.16,v-.22,.22,.42,.22,coffee);
  }
  if(!gable&&(mansard||r()<(rich?.57:.25))){
    const count=width>13.9?3:width>10?2:1;
    const v=mansard?b-.37:b*.643,h=y+(mansard?1.8:rise*.365+.64);
    for(let i=0;i<count;i++){
      const u=(i-(count-1)*.5)*3.16;
      box(u,h-.31,v-.84,1.58,2.15,1.7,ivory);
      const face=(x,y)=>pt(u+x,h+y,v+.05);
      D.quad(face(-.507,-.6),face(.507,-.6),face(.507,.49),face(-.507,.49),pane,1);
      box(u,h-.628,v+.052,1.39,.13,.21,sandstone);
      const tip=face(0,1.51);D.tri(face(-.87,.725),face(.87,.725),tip,ivory);
      for(const dir of [-1,1]){
        const side=[pt(u+dir*.99,h+.694,v+.18),pt(u,h+1.54,v+.18),pt(u,h+1.54,v-1.96),pt(u+dir*.99,h+.694,v-1.96)];
        if(dir>0)side.reverse();D.quad(...side,red);
      }
    }
  }
  if(rich){
    // Downpipes, stone corner piers and cast shadows below the eaves.
    for(const sign of [-1,1]){
      box(sign*(w-.146),(y+street)*.5,d+.043,.24,y-street,.105,brim);
      if(isPrague)for(let k=0;k<levels;k++)box(sign*(w-.19),y-(k+.645)*unit,d+.114,.43,.31,.07,ivory);
    }
    const u=w-.277,mid=(y+street)*.5;
    D.cyl(...pt(u,street+.18,d+.139),.064,.064,y-street-.41,6,coffee);
    for(let j=1;j<=levels;j++)box(u,mid+(j-levels*.5)*unit-.72,d+.139,.168,.128,.155,red);
  }
  const shutters=r()<(isPrague?.36:.68),boxed=r()<.79,balcony=rich&&r()<.3;
  for(let side=0;side<4;side++){
    const front=side===0,back=side===2,sideWall=side%2===1,W=sideWall?d:w;
    const face=(u,h,o=.06)=>side===0?pt(u,h,d+o):side===1?pt(w+o,h,-u):side===2?pt(-u,h,-d-o):pt(-w-o,h,u);
    const panel=(u,h,hw,hh,col,o=.064,light=0)=>D.quad(face(u-hw,h-hh,o),face(u+hw,h-hh,o),face(u+hw,h+hh,o),face(u-hw,h+hh,o),col,light);
    const sill=(u,h,t,b,l,col)=>{const m=face(u,h,l*.5+.086);D.box(...m,t,b,l,col,{ry:yaw+side*Math.PI*.5,nobottom:true})};
    const cols=Math.max(2,Math.round(W*2/(front?3.23:3.7))),pitch=W*2/cols,feature=rich&&front;
    const door=r()<.49?0:cols-1;
    for(let i=0;i<cols;i++){
      const u=(i+.5)*pitch-W;
      for(let j=0;j<levels;j++){
        const groundFloor=j===levels-1,v=y-unit*(j+.548),h=unit*.246;
        const a=Math.min(.62,pitch*.195);
        if(front&&groundFloor){
          const base=land(u,d+.14)+.08,top=street+2.53;
          if(i===door){
            const mid=(top+base)/2,hh=(top-base)*.5;
            panel(u,mid,.942,hh+.137,ivory,.103);panel(u,mid,.787,hh,coffee,.129);
            panel(u,top-.75,.536,.49,pane,.154,1);panel(u,top-.759,.035,.49,sandstone,.176);
            panel(u+.564,mid-.1,.062,.1,brass,.184);sill(u,top+.16,1.97,.19,.253,ivory);
            sill(u,base-.045,1.88,.22,.52,stone);continue;
          }
          if(shop){
            const A=pitch*.482;
            panel(u,street+1.53,A,1.25,accent,.114);panel(u,street+1.62,A-.17,1.014,pane,.14,1);
            panel(u,street+1.62,.043,1.015,ivory,.17);panel(u,street+2.127,A-.131,.05,ivory,.174);
            panel(u,street+.78,A-.19,.149,sky,.16);sill(u,street+.54,A*2,.155,.22,sandstone);continue;
          }
        }
        if(!front&&groundFloor&&v-h<high-.3)continue;
        panel(u,v,a+.133,h+.133,ivory,.078);
        panel(u,v,a,h,pane,.111,1);
        if(feature||front&&isPrague){
          panel(u,v,.032,h,ivory,.148);panel(u,v+h*.34,a,.037,ivory,.149);
          if(isPrague||j===0)sill(u,v+h+.16,2*a+.474,.13,.149,ivory);
        }
        if(front||rich&&back){
          panel(u,v-h-.141,a+.223,.083,sandstone,.155);
          if(shutters&&pitch>2.55)for(const sign of [-1,1]){
            panel(u+sign*(a+.384),v,.213,h+.029,accent,.126);
            if(feature)for(const z of [-.47,.47])panel(u+sign*(a+.384),v+z,.18,.033,tint(accent,.69),.144);
          }
          if(boxed&&r()<(front?.48:.16)&&!groundFloor){
            const b=v-h-.092;
            sill(u,b,1.36,.238,.346,coffee);panel(u,b+.054,.703,.129,flower,.455);
            panel(u,b+.257,.598,.093,green,.411);
            if(feature)for(let k=0;k<5;k++)panel(u+(k-2)*.261,b+.315+.059*Math.sin(k*8+u),.119,.107,k%3?flower:brass,.446);
          }
        }
      }
    }
    if(front&&balcony&&levels>=3){
      const h=y-unit*1.94,span=Math.min(2.91,w*.7);
      sill(0,h,span*2,.18,1.04,sandstone);panel(0,h+.9,span,.061,iron,1.13);
      for(let q=-span;q<=span+.01;q+=span/7)panel(q,h+.47,.031,.431,iron,1.127);
    }
    if(front&&shop){
      const span=w-.44,k=2*Math.ceil(span/.96)+1,v=street+2.67;
      for(let i=0;i<k;i++){
        const l=-span+2*span*i/k,b=-span+2*span*(i+1)/k,t=i%2?ivory:awning;
        const e=face(l,v,1.96),f=face(b,v,1.96),g=face(b,v+.745,.112),h=face(l,v+.745,.112);
        D.quad(e,f,g,h,t);D.quad(h,g,f,e,t);
        D.quad(face(l,v-.267,1.96),face(b,v-.267,1.96),f,e,t);
        D.tri(face(l,v-.267,1.96),face((l+b)*.5,v-.36,1.96),face(b,v-.267,1.96),t);
      }
      const u=door===0?-w+1.247:w-1.247;
      sill(u,v+1.68,.096,.088,1.762,iron);sill(u,v+1.165,.152,.844,1.371,coffee);
      panel(u,v+1.17,.128,.43,brass,1.483);
    }
  }
  F.circle(x,z,Math.hypot(w,d)+.17,y+rise+.49);
}
