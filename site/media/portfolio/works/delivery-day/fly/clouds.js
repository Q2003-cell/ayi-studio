import * as T from './three.js';
// Surface nets join the crown and shoulder forms into a single shell. The same
// scalar field is sampled in camera space to keep the mist attached to the cloud.
function cloudShape(seed){
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const lobes=[[0,.12,0,.89,.24,.59],[-.58,.1,.04,.52,.188,.382],[.526,.09,0,.51,.19,.401]];
  const side=random()>.5?-1:1;
  // Each bank grows upwind from a different shoulder. Make small billows on
  // the lower edge too, so a passing camera sees depth underneath the crown.
  const offset=(random()-.5)*.57, crown=.49+random()*.27;
  for(let i=0;i<7;i++){
    const a=6.283*i/7+.24,r=.155+.13*random();
    lobes.push([.762*Math.cos(a),.01+.096*random(),.408*Math.sin(a),1.31*r,.69*r,r]);
  }
  for(let i=0;i<12;i++){
    const a=i*2.3999,r=.18+random()*.175;
    lobes.push([.847*Math.cos(a),.092+.158*random(),.46*Math.sin(a),r*1.2,r*(.54+random()*.27),r]);
  }
  for(let j=0;j<8;j++){
    const a=j*2.3999,r=.22+.17*random();
    lobes.push([.58*Math.cos(a)+offset*.66,.262+.248*random(),.33*Math.sin(a),r,r*(.79+.24*random()),r]);
  }
  lobes.push([offset+.208*side,crown,.01,.414,.365,.396],[offset-.319*side,.491,.045,.347,.265,.321],
    [offset+.186*side,crown+.187,-.021,.293,.253+.091*random(),.287],[offset+.356*side,.592,.151,.226,.225,.214],
    [offset-.08*side,.59,-.26,.261,.229,.218],[offset-.24*side,.39,.34,.256,.218,.223]);
  function field(x,y,z){
    let d=3;
    for(const [a,b,c,w,h,l] of lobes){
      const m=Math.sqrt(((x-a)/w)**2+((y-b)/h)**2+((z-c)/l)**2);
      const u=(m-1)*Math.min(w,h,l),t=Math.max(.057-Math.abs(u-d),0);
      d=Math.min(d,u)-t*t/.228;
    }
    return d+.009*Math.sin(16*x+2*Math.sin(7*y-6*z))*Math.cos(11*z+9*y)+.006*Math.cos(23*y+12*x+2*z);
  }
  const nx=51,ny=30,nz=35,k=.056,st=[1,nx,nx*ny],corners=[0,1,nx,nx+1,nx*ny,nx*ny+1,nx*(ny+1),nx*(ny+1)+1];
  const samples=new Float32Array(nx*ny*nz),ids=new Int32Array(samples.length).fill(-1),pos=[],index=[];
  for(let z=0;z<nz;z++)for(let y=0;y<ny;y++)for(let x=0;x<nx;x++)samples[x+nx*(y+ny*z)]=field((x-25)*k,(y-6)*k,(z-17)*k);
  for(let z=0;z<nz-1;z++)for(let y=0;y<ny-1;y++)for(let x=0;x<nx-1;x++){
    const base=x+nx*(y+ny*z);let mask=0;
    for(let n=0;n<8;n++)if(samples[base+corners[n]]<0)mask|=1<<n;
    if(mask===0||mask===255)continue;
    const centre=[0,0,0];let count=0;
    for(let n=0;n<8;n++)for(let i=0;i<3;i++){
      if(n&(1<<i))continue;const a=base+corners[n],da=samples[a],db=samples[a+st[i]];
      if((da<0)===(db<0))continue;
      for(let j=0;j<3;j++)centre[j]+=i===j?da/(da-db):((n>>j)&1);count++;
    }
    const id=pos.length/3;ids[base]=id;
    pos.push((x+centre[0]/count-25)*k,(y+centre[1]/count-6)*k,(z+centre[2]/count-17)*k);
    for(let i=0;i<3;i++){
      if((samples[base]<0)===(samples[base+st[i]]<0))continue;
      const a=st[(i+1)%3],b=st[(i+2)%3],p=ids[base-a],q=ids[base-a-b],r=ids[base-b];
      if(Math.min(p,q,r)<0)continue;
      if(samples[base]<0)index.push(id,p,q,id,q,r);else index.push(id,r,q,id,q,p);
    }
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(index);geo.computeVertexNormals();
  return {geo,field};
}
const vertexShader=`varying vec3 n,w,local;
void main(){local=position;vec4 p=modelMatrix*vec4(position,1.);mat3 m=mat3(modelMatrix);n=normalize(m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))));w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`;
const fragmentShader=`uniform vec3 uSunDir,uCloudLit,uCloudShade,uFogCol; uniform float uGold,uHatch;
varying vec3 n,w,local;
void main(){
 vec3 N=normalize(n),V=normalize(cameraPosition-w);float d=length(cameraPosition-w);
 float brush=.027*sin(local.x*37.+local.z*19.+sin(local.y*37.))*cos(local.y*29.-local.x*17.);
 float hemi=dot(N,uSunDir)*.33+N.y*.117+local.y*.27+brush;
 float scallop=.5+.5*cos(9.*local.z-3.*local.x)*sin(11.*local.y+local.x*8.);
 float mid=smoothstep(-.082,.12,hemi),top=smoothstep(.168,.398,hemi);
 vec3 col=mix(uCloudShade*(.88+.14*scallop),vec3(.756,.849,.994),mid);
 col=mix(col,uCloudLit*vec3(1.051,1.039,.99),top);col=mix(col,vec3(.29,.44,.735),.39*(1.-smoothstep(-.12,.08,local.y)));
 float edge=pow(1.-clamp(dot(N,V),0.,1.),2.2);
 col+=edge*mix(vec3(.065,.092,.127),vec3(.244,.21,.145),top);
 vec3 dusk=mix(vec3(.121,.061,.146),vec3(.388,.151,.192),smoothstep(-.183,.271,hemi));
 dusk=mix(dusk,vec3(1.,.42,.16),smoothstep(.112,.46,hemi));
 dusk+=vec3(1.,.458,.159)*edge*(.22+.48*top);
 col=mix(col,dusk,uGold);
 col=mix(col,mix(vec3(.536,.411,.614),vec3(1.,.915,.78),smoothstep(-.12,.24,hemi)),uHatch*.84);
 col=mix(col,uFogCol,.48*smoothstep(492.,1660.,d));
 // Let the white aerial glaze take over before the shell reaches the rider.
 float veil=smoothstep(6.,48.,d);
 gl_FragColor=vec4(col,veil);
 #include <colorspace_fragment>
}`;
export function makeClouds(G){
  const group=new T.Group(),shapes=[56,938,82,9274].map(cloudShape),clouds=[],local=new T.Vector3();
  const mat=new T.ShaderMaterial({uniforms:G,vertexShader,fragmentShader});
  const veil=new T.ShaderMaterial({uniforms:G,vertexShader,fragmentShader,transparent:true,depthWrite:false});
  // Low, reachable banks, scattered midfield cumulus, then the large distant crowns.
  const sites=[[-70,158,244,63,1.05],[422,142,-95,56,.72],[-373,196,-78,73,-.38],[77,197,-538,96,-.22,1.04],
    [-244,156,-435,107,.28,.96],[247,163,-416,75,-.4,.78],[-463,183,-512,107,.62],[-108,187,-718,69,.35,1.02],
    [-730,208,-490,122,.17],[-553,170,-898,139,-.13],[497,183,-671,114,-.18],[847,222,-539,137,-.46],
    [716,180,46,108,.58],[368,175,665,112,.85],[-338,184,717,153,-.8],[-738,217,300,128,1.2],
    [11,218,1020,221,0],[843,237,516,150,-1.05],[-846,162,-197,154,1.01],[512,227,-1044,175,.6],
    [-316,153,-1068,208,0,1.11],[179,155,-1012,203,0,.89],[-335,215,163,36,1.6],[-168,147,-435,36,-.63,.41],[184,174,-465,37,-.3,.43],[-86,204,-552,37,.7,.55]];
  for(const [i,[x,y,z,r,a,height]] of sites.entries()){
    const shape=shapes[i%shapes.length],m=new T.Mesh(shape.geo,mat);
    m.position.set(x,y,z);m.rotation.y=a;m.scale.set(r,r*(height??(i===0?.81:.8+.22*Math.sin(i*41))),r*.855);
    m.userData.baseY=y;m.userData.tall=m.scale.y;group.add(m);clouds.push({m,x,z,shape,r});
  }
  let amount=0;
  function update(t,eye,dt,reset,rider){let inside=0;
    for(const {m,x,z,shape,r} of clouds){
      m.position.x=x+Math.sin(t*.014+z)*Math.min(10,r*.15);m.position.z=z+4*Math.sin(t*.01+x);
      if(z<-350){
        m.position.y=m.userData.baseY+G.uPlanet.value*(x<0?-13:33)+G.uGold.value*19;
        const k=1-G.uPlanet.value*.32-G.uGold.value*.18;
        m.scale.x=r*k; m.scale.y=m.userData.tall*(.58+.42*k); m.scale.z=.855*r*k;
        m.position.x+=G.uPlanet.value*(x>0?151:-114)+G.uGold.value*(x<0?-179:8);
      }
      const near=eye.distanceToSquared(m.position)<(r*1.59+62)**2;
      m.material=near?veil:mat;
      if(!near)continue;
      for(const point of [eye,rider]){
        local.copy(point).sub(m.position).applyAxisAngle(T.Object3D.DEFAULT_UP,-m.rotation.y).divide(m.scale);
        const d=shape.field(local.x,local.y,local.z);
        const amount=(1-T.MathUtils.smoothstep(d,-.065,.254))*(point===eye?1:.72);
        inside=Math.max(inside,amount);
      }
    }
    amount+=(inside-amount)*(reset?1:1-Math.exp(-dt*8));return amount;
  }
  return {group,update};
}
