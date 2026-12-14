import * as T from './three.js';
import {Painter,C} from './painter.js';
import {paintedMesh} from './toon.js';
const V=T.Vector3,TAU=2*Math.PI,{cos,sin}=Math,clamp=T.MathUtils.clamp;
const palette={hair:'#38273d',bang:'#493147',strand:'#674354',skin:'#f5c6a2',blush:'#ec957d',iris:'#553829',
  navy:'#282540',skirt:'#302d50',cape:'#393963',hem:'#fff3d6',fold:'#292641',twill:'#3b375d',silk:'#fff6e5',linen:'#e5d6ce',selvedge:'#b8a8ad',teal:'#449d9d',red:'#dd3347',rose:'#ff5b57',wine:'#91243b',
  boot:'#863540',heel:'#422630',gold:'#dfac4a',brass:'#ae6932',wood:'#854931',grip:'#613533',grain:'#c68a4d',
  bag:'#9e5331',leather:'#b76a3b',flax:'#efba58',honey:'#d99236',cream:'#ffe498',bulb:'#fff2ad',
  fur:'#232338',shade:'#32314a',nose:'#c97b78',ear:'#b56b71',eye:'#ffcf59',pupil:'#201926',light:'#fff8d7'};
const c=Object.fromEntries(Object.entries(palette).map(([k,v])=>[k,C(v)]));
function shape(p,draw,fn){const at=p.tris.length;draw();for(const v of new Set(p.tris.slice(at).flatMap(t=>[t.a,t.b,t.c])))fn(v);}
function egg(p,x,y,z,a,b,d,col,ry=0,rz=0){
  shape(p,()=>p.sphere(0,0,0,1,20,13,col),v=>{
    const h=v[0]*a*cos(rz)-v[1]*b*sin(rz),k=v[0]*a*sin(rz)+v[1]*b*cos(rz);
    v[0]=x+h*cos(ry)+v[2]*d*sin(ry);v[1]=y+k;v[2]=z+v[2]*d*cos(ry)-h*sin(ry);
  });
}
function rod(p,a,b,r,s,col,n=10){
  const d=new V(...b).sub(new V(...a)),l=d.length(),q=new T.Quaternion().setFromUnitVectors(new V(0,1,0),d.normalize()),v=new V();
  shape(p,()=>p.cyl(0,0,0,r,s,l,n,col),w=>{v.fromArray(w).applyQuaternion(q);w[0]=v.x+a[0];w[1]=v.y+a[1];w[2]=v.z+a[2];});
}
function bands(p,rows,colors,n=48,pleat=0){
  const pt=(i,j)=>{const [y,w,d,z=0,dx=0]=rows[i],a=TAU*j/n,r=1+pleat*(1-i/(rows.length-1))*(cos(12*a)+.32*cos(24*a));return [dx+w*r*cos(a),y,d*r*sin(a)+z];};
  for(let i=0;i<rows.length-1;i++)for(let j=0;j<n;j++)p.quad(pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1),colors[i%colors.length]);
}
function cloth(p,a,b,d,e,col){p.quad(a,b,d,e,col);p.quad(e,d,b,a,col);}
function pivot(parent,x=0,y=0,z=0){const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g;}
export function makeWitch(G,mat){
  const group=new T.Group(),waves=[];
  function piece(parent,fn,outline=.4){const p=new Painter();fn(p);const m=paintedMesh(p,G,mat,outline);parent.add(m);return m;}
  function flex(node,fn){
    const attrs=node.children.map(m=>m.geometry.attributes.position),rest=attrs[0].array.slice();
    waves.push((t,wind,bank,dive)=>{
      const xyz=attrs[0].array;for(let i=0;i<xyz.length;i+=3)fn(xyz,i,rest[i],rest[i+1],rest[i+2],t,wind,bank,dive);
      for(const a of attrs){if(a!==attrs[0])a.array.set(xyz);a.needsUpdate=true;}
    });return node;
  }
  // Bent ash handle. The two grip locations stay fixed in the broom's coordinates.
  const path=new T.CatmullRomCurve3([[0,0,-3.16],[0,0,-.28],[0,.28,.67],[0,.95,1.4],[0,1.12,2.25],[0,1.44,3.59],[0,1.43,3.87]].map(a=>new V(...a)));
  piece(group,p=>{
    let a=path.getPoint(0);for(let i=1;i<=38;i++){const b=path.getPoint(i/38);rod(p,a.toArray(),b.toArray(),.128-i*.00127,.134-i*.00124,c.wood);a=b;}
    for(const z of [-2.45,-2.56,-2.66,-2.77,-2.86,-2.98])rod(p,[0,0,z],[0,0,z-.119],.204,.215,z===-2.45||z===-2.98?c.gold:c.wine,16);
    for(let i=0;i<12;i++){const a=path.getPoint(.49+i*.014),b=path.getPoint(.49+i*.014+.014);rod(p,a.toArray(),b.toArray(),.13,.13,i%3===0?c.grain:c.grip);}
    for(let i=0;i<6;i++){const v=path.getPoint(.896+i*.014),w=path.getPoint(.905+i*.014);rod(p,v.toArray(),w.toArray(),.105,.1,i%2===0?c.gold:c.grip);}
    egg(p,0,1.43,3.88,.101,.104,.13,c.gold);
  });
  // Continuous fluted straw silhouette with fine, uneven straw highlights.
  const tuft=piece(group,p=>{
    const point=(q,a,r=1)=>{const bulge=.2*(1-q)+.707*Math.sin(Math.pow(q,.76)*Math.PI)**.87;
      const rad=bulge*(1+.046*cos(a*13+q*.7)+.023*cos(a*21))*r;
      return [rad*cos(a),rad*.83*sin(a)-q*.37+q**4*.55,-2.89-3.42*q];};
    for(let i=0;i<100;i++)for(let j=0;j<19;j++){
      const a=i*TAU/100,b=(i+1)*TAU/100,q=j/19,h=(j+1)/19;
      p.quad(point(q,a),point(h,a),point(h,b),point(q,b),i%9===0?c.honey:i%7===0?c.cream:c.flax);
    }
    for(let i=0;i<35;i++){
      const a=i*2.4;for(let k=0;k<8;k++){
        const q=.045+k*.112,h=q+.112;
        rod(p,point(q,a+.035*sin(5*q+i),1.021),point(h,a+.035*sin(5*h+i),1.021),.006,.004,i%3?c.cream:c.honey,4);
      }
    }
    for(let i=0;i<4;i++){const z=-3.04-i*.085,r=.346+i*.068;rod(p,[0,-.01,z],[0,-.02,z-.09],r,r+.06,i===0||i===3?c.gold:c.wine,24);}
  },0);
  flex(tuft,(a,i,x,y,z,t,w,b,d)=>{const u=clamp((-z-4.16)/2.15,0,1)**2;a[i]=x+u*(b*.56+.043*sin(t*6-u*3)*w);a[i+1]=y+u*(.072*cos(t*5-u*4)*w+.14*d);});
  const torso=pivot(group,0,.39,0),head=pivot(torso,0,2.13,.04);
  piece(torso,p=>{
    bands(p,[[-.49,.65,.53],[-.1,.69,.61],[.7,.5,.37],[1.44,.67,.48],[1.62,.52,.36],[1.76,.25,.23]],[c.navy]);
    p.cyl(0,1.56,0,.236,.233,.72,18,c.skin);
    bands(p,[[.48,.605,.443],[.6,.57,.418],[.665,.56,.415]],[c.grip,c.leather]);
    egg(p,0,.56,-.446,.165,.102,.032,c.gold);
  });
  // Flared wool overskirt and a separately cut lawn petticoat. Their folds
  // share a waist anchor, but never share a triangle or a coplanar edge.
  function cut(parent,rows,n,pleats,at,shade,outline){
    const mesh=piece(parent,p=>{
      const ring=rows.map(([y,w,d,z,k],i)=>Array.from({length:n},(_,j)=>{
        const a=TAU*j/n,q=pleats*a+.33*sin(a*3)+.21*k;
        const tuck=cos(q)+.25*cos(2*q);
        return at(a,k,tuck,y,w,d,z);
      }));
      for(let i=0;i<ring.length-1;i++)for(let j=0;j<n;j++){
        const h=(j+1)%n;
        p.quad(ring[i][j],ring[i+1][j],ring[i+1][h],ring[i][h],shade(i,TAU*(j+.5)/n));
      }
    },outline);
    return mesh;
  }
  const flare=(a,k,f,y,w,d,z)=>{
    const spread=1+k*(.032*f+.033*sin(3*a+.7)+.015*sin(5*a));
    return [w*spread*cos(a),y+k*(.055*sin(3*a-.34)+.035*f+.047*cos(a)),z+d*spread*sin(a)];
  };
  const skirt=cut(group,[[-.54,1.83,1.34,-.37,1],[-.495,1.815,1.32,-.362,.99],[-.34,1.62,1.21,-.317,.84],
    [-.07,1.325,1.05,-.245,.65],[.24,1.08,.874,-.169,.42],[.54,.842,.65,-.091,.2],[.825,.60,.46,-.018,.05],[.97,.555,.417,0,0]],
    100,10,flare,(i,a)=>i===0?c.fold:cos(10*a+.33*sin(a*3))<-.74?c.fold:cos(10*a)>.88?c.twill:c.skirt,.21);
  const lining=cut(group,[[-.855,1.63,1.22,-.34,1],[-.827,1.64,1.23,-.34,1],[-.76,1.625,1.214,-.34,.98],
    [-.585,1.57,1.17,-.33,.9],[-.41,1.446,1.076,-.28,.8],[-.2,1.237,.92,-.185,.62],[.27,.95,.73,-.14,.33]],
    144,18,flare,(i,a)=>i===0?c.selvedge:i===1?c.hem:cos(18*a+.33*sin(a*3))<-.57?c.linen:c.silk,.16);
  // Conceal the open underside while leaving the gathered edge free to move.
  const facing=piece(group,p=>{egg(p,0,-.571,-.316,1.56,.127,1.143,c.linen);},0);
  for(const [layer,lag] of [[skirt,0],[lining,.42],[facing,.32]])flex(layer,(a,i,x,y,z,t,w,b,d)=>{
    const k=clamp((.92-y)/1.51,0,1)**1.74,back=clamp(.5-z*.43,0,1),q=Math.atan2(z,x),phase=t*6.2+q*2.94-1.9*k-lag;
    a[i]=x+k*(.078*w*sin(phase)+b*.98);
    a[i+1]=y+k*((.065+.52*w+.14*d)*back+w*(.111*sin(phase)+.051*cos(4*t-q*4))+.23*b*x);
    a[i+2]=z-k*(.14+.735*w)*back;
  });
  const cape=cut(torso,[[.465,1.135,.897,-.093,1],[.49,1.16,.908,-.087,1],[.584,1.156,.895,-.081,.94],
     [.61,1.143,.891,-.08,.92],[.94,1.063,.789,-.07,.62],[1.298,.975,.698,-.059,.33],[1.596,.819,.544,-.02,.16],
     [1.765,.588,.421,0,.03],[1.826,.36,.321,0,0],[1.903,.32,.324,0,0]],
     96,8,(a,k,f,y,w,d,z)=>[w*(1+k*.013*f)*cos(a),y+k*(.021*f-.054*cos(a*2)),z+d*(1+k*.018*f)*sin(a)],
     (i,a)=>i===1||i===8?c.hem:i===0||i===7?c.navy:i===2?c.linen:cos(a*8)<-.86?c.twill:c.cape,.22);
  flex(cape,(a,i,x,y,z,t,w,b)=>{const k=clamp((1.72-y)/1.25,0,1)**2,back=clamp(.45-z*.79,0,1);a[i]=x+b*.49*k;a[i+1]=y+k*(w*(.219+.064*sin(7*t+3*x))*back+.13*b*x);a[i+2]=z-k*(.064+.365*w)*back;});
  // Small brass clasp on the collar and an enamel centre.
  piece(torso,p=>{for(const s of [-1,1])rod(p,[0,1.56,.573],[s*.231,1.67,.506],.024,.011,c.gold,6);egg(p,0,1.566,.588,.105,.125,.048,c.gold);egg(p,0,1.57,.627,.065,.081,.028,c.teal);},.12);
  const legs=[],arms=[];
  for(const s of [-1,1]){
    const leg=pivot(group,s*.278,-.255,.27+(s<0?.18:0));legs.push(leg);
    piece(leg,p=>{
      rod(p,[0,.38,0],[s*.038,-.92,-.35],.179,.105,c.skin);
      rod(p,[s*.035,-.415,-.24],[s*.09,-.96,-.35],.15,.116,c.hem);
      rod(p,[s*.07,-.75,-.28],[s*.13,-1.23,-.36],.2,.157,c.boot);
      rod(p,[s*.08,-.81,-.293],[s*.09,-.88,-.31],.207,.207,c.gold);
      egg(p,s*.125,-1.215,-.221,.185,.158,.324,c.boot);egg(p,s*.125,-1.333,-.205,.185,.068,.34,c.heel);
      p.box(s*.125,-1.38,-.42,.268,.15,.2,c.heel);p.box(s*.124,-.845,-.502,.138,.114,.06,c.gold);
    });
    const hold=path.getPoint(s===1?.60:.52);hold.x=s*.095;
    const hand=hold.toArray();piece(group,p=>{egg(p,...hand,.172,.164,.168,c.skin);egg(p,s*.05,hold.y+.12,hold.z+.014,.083,.072,.115,c.skin);});
    const arm=piece(group,p=>{rod(p,[0,0,0],[0,.5,0],.195,.156,c.cape);rod(p,[0,.49,0],[0,.931,0],.16,.112,c.navy);rod(p,[0,.921,0],[0,.997,0],.132,.13,c.hem);},0);
    arms.push({arm,s,hold,base:arm.children[0].geometry.attributes.position.array.slice()});
  }
  // A sculpted face, little turned-up fringe and overlapping locks.
  const eyes=pivot(head,0,.5,.53),locks=[];
  piece(head,p=>{
    egg(p,0,.49,.098,.601,.671,.552,c.skin);
    egg(p,0,.655,-.08,.714,.734,.693,c.hair);
    for(const s of [-1,1]){
      egg(p,s*.56,.398,.073,.126,.16,.084,c.skin);egg(p,s*.6,.22,.103,.049,.088,.049,c.teal);
      egg(p,s*.338,.363,.545,.112,.043,.025,c.blush,s*.51);
      egg(p,s*.225,.73,.593,.109,.026,.021,c.hair,s*.41,s*.07);
      egg(p,s*.48,.815,.419,.138,.41,.159,c.bang,s*.22,s*.36);
    }
    egg(p,0,.425,.649,.048,.045,.042,c.skin);
    for(let i=-3;i<3;i++){const x=i*.037;rod(p,[x,.236+2*x*x,.611],[x+.037,.236+2*(x+.037)**2,.611],.01,.01,c.wine,5);}
    for(let i=-2;i<=2;i++)egg(p,.16*i,.985+.041*sin(i*2),.521-.026*i*i,.166,.271+.019*i,.124,c.hair,0,-.42);
  });
  piece(eyes,p=>{for(const s of [-1,1]){egg(p,s*.235,.018,.055,.067,.106,.036,c.iris,s*.36);egg(p,s*.24,.037,.073,.052,.083,.027,c.pupil,s*.38);egg(p,s*.232-.015,.069,.104,.019,.021,.018,c.light);}});
  for(let i=0;i<11;i++){
    const a=-1.91+i*.382,r=.529,x=r*sin(a),z=-r*cos(a)-.007,lock=pivot(head,x,.664,z);
    lock.rotation.order='YXZ';lock.rotation.y=-a;
    const l=.872+.065*cos(i*2.6)+.085*Math.abs(x);
    piece(lock,p=>{
      bands(p,[[-l,.021,.04,-.062,.053],[-l*.88,.137,.106,-.08,.035],[-l*.52,.203,.164,-.053],[-.09,.185,.142],[.19,.09,.075,.018]],[i%3===0?c.bang:c.hair],18);
      if(i%2===1)rod(p,[-.02,-.25,-.194],[.034,-.49,-.214],.019,.01,c.strand,4);
    },.13);locks.push(lock);
  }
  const knot=pivot(head,.16,1.29,-.31),wings=[];
  piece(knot,p=>{egg(p,0,0,0,.212,.188,.157,c.red);egg(p,0,-.015,-.146,.068,.075,.037,c.gold);});
  for(const s of [-1,1]){
    const wing=pivot(knot,s*.067,0,0);wings.push(wing);
    piece(wing,p=>{
      const arc=(t,a)=>[s*(.04+.92*t),.28*t+sin(a)*(.084+.29*sin(Math.PI*t*.88))*Math.sqrt(1-t**6),.04+t*.13+cos(a)*.18*sin(t*2.95)];
      for(let i=0;i<14;i++)for(let j=0;j<20;j++){
        const a=TAU*j/20,b=a+TAU/20,q=i/14,h=(i+1)/14,side=[arc(q,a),arc(h,a),arc(h,b),arc(q,b)];
        if(s<0)side.reverse();p.quad(...side,j===10||j===11?c.wine:j<=2?c.rose:c.red);
      }
    });
    const ribbon=piece(knot,p=>{
      function strip(t,h){const w=.154*(1-.205*t);return [s*(.07+t*.643)+w*h,-.055-t*.78,-.14-(s>0?1.88:1.55)*t+(t===1&&h===0?.143:0)];}
      for(let i=0;i<21;i++)for(const k of [-1,0])cloth(p,strip(i/21,k),strip(i/21,k+1),strip((i+1)/21,k+1),strip((i+1)/21,k),k<0?c.red:c.rose);
    },0);
    flex(ribbon,(a,i,x,y,z,t,w,b)=>{const k=(-y-.055)/.78;a[i]=x+k*(s*.153+b*1.45+.22*w*sin(t*9-k*5+s));a[i+1]=y+k*(.82*w-.14+.18*sin(9*t-k*8+s))+k*x*.08;a[i+2]=z+.7*k*(.67-w);});
    const cord=piece(group,p=>{for(let i=0;i<9;i++)rod(p,[s*.266,-.04-.092*i,-2.68-i*.11],[s*.266,-.132-.092*i,-2.79-i*.11],.032,.034,c.red,5);egg(p,s*.266,-.866,-3.67,.065,.08,.066,c.gold);rod(p,[s*.266,-.912,-3.71],[s*.266,-1.22,-4.07],.041,.105,c.red,7);},0);
    flex(cord,(a,i,x,y,z,t,w,b)=>{const k=clamp(-y/1.22,0,1);a[i]=x+k*(s*.565+.41*b+.095*cos(9*t-6*k+s));a[i+1]=y+k*(.39*w+.095*sin(t*8-7*k+s));a[i+2]=z-k*w*.34;});
  }
  const pack=pivot(group,1.047,.83,.24),lantern=pivot(group,0,1.36,3.37);
  piece(group,p=>{rod(p,[.49,1.21,.27],[.95,.93,.22],.067,.067,c.bag);rod(p,[0,1.32,3.37],[.26,1.32,3.37],.043,.035,c.brass);});
  pack.scale.setScalar(.81);
  piece(pack,p=>{
    rod(p,[0,0,0],[.14,-.45,-.21],.049,.055,c.grip);p.box(.154,-.76,-.24,.383,.743,.94,c.bag);
    p.box(.18,-.474,-.24,.458,.271,.984,c.leather);p.box(.402,-.593,-.24,.038,.308,.94,c.leather);
    p.box(.425,-.73,-.24,.052,.4,.145,c.grip);p.box(.467,-.707,-.24,.049,.176,.212,c.gold);p.box(.494,-.707,-.24,.012,.094,.112,c.grip);
    for(let j=0;j<9;j++)p.box(.36,-1.076,-.642+j*.101,.035,.02,.053,c.cream);
    rod(p,[.142,-.262,-.818],[.142,-.262,.337],.135,.14,c.hem,14);
    rod(p,[.142,-.262,-.828],[.142,-.262,-.813],.086,.087,c.grain);
    rod(p,[.142,-.262,-.842],[.142,-.262,-.825],.06,.06,c.hem);
    rod(p,[.142,-.262,-.30],[.142,-.262,-.177],.153,.155,c.grip);egg(p,.288,-.247,-.23,.048,.087,.084,c.red);
    for(let i=0;i<3;i++)for(let j=0;j<2;j++)rod(p,[.372,-.89+.05*j,-.557+.092*i],[.372,-.84+.05*j,-.465+.092*i],.01,.011,c.gold,4);
  });
  piece(lantern,p=>{
    rod(p,[.24,0,0],[.24,-.62,0],.02,.022,c.grip);p.cyl(.24,-1.22,0,.224,.224,.492,6,c.bulb,{emi:2});
    p.cyl(.24,-1.28,0,.208,.294,.107,6,c.brass);p.cyl(.24,-.771,0,.312,.091,.185,6,c.gold);
    p.cyl(.24,-.813,0,.31,.31,.056,6,c.brass);egg(p,.24,-1.308,0,.08,.093,.08,c.gold);
    for(let i=0;i<6;i++){const a=TAU*i/6;p.cyl(.24+.235*cos(a),-1.197,.235*sin(a),.023,.023,.408,5,c.brass);}
  });
  const cat=pivot(group,-.017,.477,-4.19),body=pivot(cat),face=pivot(body,0,.737,.119),ears=[],tail=[];
  piece(cat,p=>{for(const s of [-1,1])for(const z of [-.242,.26])egg(p,.207*s,.012,z,.128,.104,.164,c.shade);});
  piece(body,p=>{
    egg(p,0,.362,0,.381,.471,.444,c.fur);egg(p,0,.633,.106,.286,.342,.313,c.fur);
    p.cyl(0,.682,.105,.322,.302,.104,20,c.red);egg(p,.266,.657,.245,.078,.093,.057,c.gold);
    for(const s of [-1,1])egg(p,.226*s,.196,.253,.109,.227,.112,c.fur);
  });
  piece(face,p=>{
    egg(p,0,.268,.037,.467,.398,.411,c.fur);egg(p,0,.171,.448,.043,.029,.019,c.nose);
    for(const s of [-1,1]){
      egg(p,s*.188,.286,.406,.093,.103,.038,c.eye,s*.45);egg(p,s*.184,.289,.436,.028,.083,.015,c.pupil);
      egg(p,s*.169,.332,.455,.022,.021,.015,c.light);
      for(const j of [-1,1])rod(p,[s*.225,.15+.025*j,.378],[s*.588,.169+.099*j,.382],.009,.003,c.shade,4);
    }
  });
  for(const s of [-1,1]){
    const ear=pivot(face,s*.248,.508,.013);ears.push(ear);
    piece(ear,p=>{
      const a=[-.183,-.073,.158],b=[.183,-.073,.158],d=[0,-.06,-.17],v=[s*.128,.421,-.005];
      p.tri(a,b,v,c.fur);p.tri(b,d,v,c.fur);p.tri(d,a,v,c.fur);p.tri([-.095,.01,.145],[.095,.01,.145],[s*.103,.308,.052],c.ear);
    },.18);
  }
  let base=pivot(cat,-.17,.276,-.25);
  for(let i=0;i<10;i++){
    const arc=pivot(base,0,i?.173:0,0),r=.082-i*.0029;
    piece(arc,p=>{p.cyl(0,0,0,r,r-.003,.18,8,c.fur);egg(p,0,.174,0,r,r,r,c.fur);},0);tail.push(arc);base=arc;
  }
  const shoulder=new V(),elbow=new V();let gaze=0,lean=0,drag=0,fabric=.43,dip=0,lampVel=0,lampSwing=0,lastSpeed=12;
  return {group,cat,head,update(t,f,dt){
    const k=rate=>1-Math.exp(-dt*rate),v=f.speed,s=clamp(v/25,0,1.22),vertical=v*sin(f.pitch);
    lean+=(f.bankAmt-lean)*k(6);drag+=(lean-drag)*k(3);fabric+=(.17+s*.8-fabric)*k(4.5);dip+=(T.MathUtils.smoothstep(-vertical,1.9,6.9)-dip)*k(6);
    const accel=clamp((v-lastSpeed)/Math.max(dt,.002),-10,10);lastSpeed=v;
    torso.rotation.set(.077+s*.15+.04*dip,.066*sin(.75*t),-.29*lean,'YXZ');
    const turn=f.auto?T.MathUtils.smoothstep(f.time,9,13)*(1-T.MathUtils.smoothstep(f.time,15.2,18.5)):0;
    head.rotation.set(-.073-.11*s+.16*f.pitch,-lean*.91+.157*sin(.84*t)+turn*.524,.14*lean,'YXZ');
    eyes.scale.y=1-.97*Math.pow(Math.max(0,sin(2.11*t+.5*sin(t*2.69))),150);
    torso.updateMatrix();
    for(const {arm,hold,s:sign,base} of arms){
      shoulder.set(sign*.522,1.46,.117).applyMatrix4(torso.matrix);
      elbow.copy(shoulder).lerp(hold,.51);elbow.x+=sign*.34;elbow.y-=.17;elbow.z-=.12;
      const a=arm.children[0].geometry.attributes.position;
      for(let i=0;i<base.length;i+=3){const u=base[i+1],v=1-u;a.array[i]=base[i]+v*v*shoulder.x+2*v*u*elbow.x+u*u*hold.x;a.array[i+1]=v*v*shoulder.y+2*u*v*elbow.y+u*u*hold.y+base[i+2];a.array[i+2]=v*v*shoulder.z+2*v*u*elbow.z+u*u*hold.z;}
      a.needsUpdate=true;arm.children[0].geometry.computeVertexNormals();arm.children[0].frustumCulled=false;
    }
    legs.forEach((g,i)=>{g.rotation.x=.08+s*.25+.071*cos(t*2.51+i);g.rotation.z=.44*drag+.078*sin(t*2.3+i*2.1);});
    locks.forEach((g,i)=>{g.rotation.x=.084+fabric*(.193+.097*sin(8*t+i*1.33));g.rotation.z=-drag*.27+.04*cos(7*t+i);});
    wings.forEach((g,i)=>{g.rotation.x=-.22*fabric+.11*sin(t*9+i*2);g.rotation.z=.088*sin(t*8+i*1.66);});
    for(const move of waves)move(t,fabric,drag,dip);
    lampVel+=(24*(.5*fabric+.023*accel-.36*f.pitch-lampSwing)-3.9*lampVel)*dt;lampSwing+=lampVel*dt;
    lantern.rotation.set(lampSwing+.052*sin(t*3.57),0,.85*drag+.12*sin(t*2.7));pack.rotation.set(.08+.36*fabric-.16*f.pitch+.042*sin(t*2.63),0,.17+.45*drag);
    const glance=v<8?1.55*sin(t*.87):.29*sin(t*.57)-.64*lean+1.44*Math.pow(Math.max(0,sin(t*.53+.38)),6);
    gaze+=(Math.max(glance,turn*1.48)-gaze)*k(3.68);face.rotation.set(.17*dip-.142*f.pitch,gaze,.07*cos(t*1.85),'YXZ');
    body.scale.y=1-.21*dip-.065*s+.02*sin(3*t);body.rotation.z=.23*lean;
    ears.forEach((e,i)=>{e.rotation.x=-.86*dip;e.rotation.z=(i?1:-1)*(.12+.5*dip+.27*Math.pow(Math.max(0,sin(1.9*t+2*i)),32));});
    tail.forEach((g,i)=>{g.rotation.z=i===0?1.19:.104*cos(t*2-i*.43)+.057*drag-.17+.11*dip;g.rotation.x=i===0?-.34-.73*dip:.047*sin(2.56*t-i*.45);});
  }};
}
