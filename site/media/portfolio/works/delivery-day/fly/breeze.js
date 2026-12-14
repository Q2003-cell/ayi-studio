import * as T from './three.js';
import {Painter,C} from './painter.js';
import {paintedMesh} from './toon.js';
import {boat,rng} from './town.js';
export function summerBreeze(G,mat){
  const root=new T.Group(),r=rng(265),boats=[],gulls=[];
  for(const [x,z,rx,rz,phase,speed] of [[-75,116,32,15,.86,.056],[128,91,29,21,2.1,.048],[-176,121,32,23,4,.058]]){
    const skin=new Painter();boat(skin,0,0,.79+r()*.33,0,r);
    const ship=paintedMesh(skin,G,mat,.38);root.add(ship);
    const tail=new Painter();for(const sign of [-1,1])for(let i=0;i<14;i++){
      const a=2+i*.33,l=-4-i*1.3;tail.tri([sign*(a-.3),.15,l],[sign*(a+.23),.15,l+.9],[sign*(a+.6),.15,l-2.1],C('#c7f5de'));
    }
    ship.add(paintedMesh(tail,G,new T.MeshBasicMaterial({color:'#e1fbef',transparent:true,opacity:.59,side:T.DoubleSide}),0));
    boats.push({ship,x,z,rx,rz,phase,speed});
  }
  for(let i=0;i<12;i++){
    const bird=new T.Group(),wings=[];root.add(bird);
    for(const side of [-1,1]){
      const p=new Painter(),a=[0,0,.5],b=[0,.055,-.25],d=[side*.75,.15,.02],e=[side*.68,.13,-.3],f=[side*1.55,-.21,-.32];
      for(const [v,w,u,col] of [[a,b,d,'#fff7da'],[b,d,e,'#fff8df'],[d,e,f,'#637889']]){p.tri(v,w,u,C(col));p.tri(u,w,v,C(col));}
      const wing=paintedMesh(p,G,mat,0);bird.add(wing);wings.push(wing);
    }
    gulls.push({bird,wings,i,q:r()*6.28,radius:16+r()*33});
  }
  const dots=new Float32Array(3*130);for(let i=0;i<dots.length;i++)dots[i]=(r()-.5)*99;
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(dots,3));
  const dust=new T.Points(geo,new T.ShaderMaterial({uniforms:G,transparent:true,depthWrite:false,
    vertexShader:`uniform float uTime; varying float opacity;void main(){vec3 w=mod(position+vec3(.63,.17,-.14)*uTime-cameraPosition+49.5,99.)-49.5;
    w.y+=sin(position.x+uTime*.88)*.27; float d=length(w);opacity=(1.-smoothstep(30.,48.,d))*smoothstep(1.5,5.,d)*(.28+.18*sin(position.x*7.+uTime*1.5));
    gl_PointSize=clamp(78./max(1.,d),1.,7.);gl_Position=projectionMatrix*viewMatrix*vec4(w+cameraPosition,1.);}`,
    fragmentShader:`varying float opacity; void main(){gl_FragColor=vec4(1.,.985,.85,(1.-smoothstep(.07,.48,length(gl_PointCoord-.5)))*opacity);}`}));
  dust.frustumCulled=false;root.add(dust);
  return {root,update(t){
    for(const {ship,x,z,rx,rz,phase,speed} of boats){const a=phase+t*speed;ship.position.set(x+rx*Math.cos(a),.08*Math.sin(t+phase),z+rz*Math.sin(a));ship.rotation.set(.016*Math.sin(t*1.3),Math.atan2(-rx*Math.sin(a),rz*Math.cos(a)),.037*Math.cos(t*1.51+phase),'YXZ');}
    for(const {bird,wings,i,q,radius} of gulls){const a=t*(.14+.002*i)+q;
      bird.position.set((i<6?-32:90)+radius*Math.cos(a),14+q*3+3*Math.sin(a*2.23),68+(i<6?23:0)+radius*Math.sin(a));
      bird.rotation.set(0,-a,.19*Math.sin(a),'YXZ');const flap=.12+Math.pow(.5+.5*Math.sin(t*1.38+q),3)*.47*Math.sin(t*9+q);wings[0].rotation.z=-flap;wings[1].rotation.z=flap;
    }
  }};
}
