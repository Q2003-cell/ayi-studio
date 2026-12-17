// Positions are local to the named furniture group or room. Angles are in radians.
const WINTER_LAYOUT = {
  avatar: [-1.82,0,4.06], avatarHeight: 2.57,
  camera: {theta:-.382, pitch:.318, targetY:3.36},
  desk: [-5.05,.11,-4.57], chair: [-4.95,0,-2.7,-.10],
  laptop: [-.17,1.78,.08,-.08], board: [-4.54,3.54,-5.48],
  workShelf: [-5.10,5.09,-5.23], art: [-1.0,4.35,-5.52],
  wreath: [1.08,4.53,-5.47], lowerShelf: [3.85,3.30,-5.26],
  upperShelf: [3.85,4.79,-5.26], macrame: [6.10,4.95,-5.49],
  sofa: [1.42,0,-4.42,0,1.16], lamp: [-2.13,0,-4.30],
  table: [1.64,.145,-.75], books:[.72,1.09,.15,-.11], phone:[-.49,1.09,.94,-.16],
  cup:[-.89,1.09,-.01,-.35], vase:[.36,1.09,-.58],
  roundRug:[1.50,.055,-.64], flowerRug:[-.73,.045,2.54],
  cabinet:[-7.43,0,1.14,.17,1.10], plant:[-7.78,0,-2.73],
  pouf:[-3.68,.085,1.12], pillow:[-5.04,.085,3.83,-.60], rabbit:[-3.45,.085,4.07,-.24],
  tree: [6.28,0,-3.77], gifts:[5.78,0,-1.83],
  piano:[7.23,0,3.46,-1.46,[1.28,1.12,1.12]], bench:[5.67,0,3.60,-1.46], map:[8.07,4.58,4.15,-Math.PI/2],
  anchors:{cork:[.78,-.53,.08],laptop:[.22,-.43,.38],books:[.19,.04,0],phone:[-.19,-.17,0],
    gifts:[0,-.08,.16],piano:[-.62,-1.51,-.04],map:[0,0,0]}
};

async function buildWinterRoom(K, root, state, slots, yieldForInput) {
  const T = K.T, { at, grp } = K;
  const C = { wall: '#F6DCCD', cream: '#F6E5CF', linen: '#E5CAA4', oak: '#E0B180', walnut: '#996945',
    red: '#AD5140', pine: '#4C6042', leaf: '#71805B', brass: '#C59954', shade: '#634B38' };
  const TAU = Math.PI * 2;
  const art=winterAssetKit(K);
  let seed = 821;
  function random() { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; }
  // These historical seeds reproduce the selected assets independently of the rest of the room.
  function historicalRandom(initialSeed) {
    let state=initialSeed;
    return () => {
      state=(Math.imul(state,1664525)+1013904223)>>>0;
      return state/4294967296;
    };
  }
  const grain = K.tex(192,192,(ctx,w,h) => {
    const px = ctx.createImageData(w,h);
    for (let i=0;i<px.data.length;i+=4) {
      const tone = 241 + random()*14;
      px.data[i]=px.data[i+1]=px.data[i+2]=tone; px.data[i+3]=255;
    }
    ctx.putImageData(px,0,0);
    for(let i=0;i<240;i++) { ctx.fillStyle='rgba(145,123,96,.035)'; ctx.fillRect(random()*w,random()*h,2+random()*10,1+random()*3); }
  });
  grain.wrapS = grain.wrapT = T.RepeatWrapping; grain.repeat.set(2,2);
  const mats = new Map();
  function mat(color) {
    if (typeof color !== 'string') return color;
    if (!mats.has(color)) mats.set(color,new T.MeshStandardMaterial({color,map:grain,roughness:1}));
    return mats.get(color);
  }
  function add(parent, obj, x=0,y=0,z=0) { parent.add(at(obj,x,y,z)); return obj; }
  function place(key,parent=root,node=grp()) {
    const [x,y,z,angle=0,scale=1]=WINTER_LAYOUT[key];
    node.name=key;node.rotation.y=angle;
    if(Array.isArray(scale)) node.scale.fromArray(scale); else node.scale.setScalar(scale);
    return add(parent,node,x,y,z);
  }
  function block(w,h,d,c,r=.045) { return K.rbox(w,h,d,mat(c),r); }
  function box(parent,w,h,d,c,x,y,z,r) { return add(parent,block(w,h,d,c,r),x,y,z); }
  const ovalGeometry=new T.SphereGeometry(1,16,12);
  function ellipse(parent,rx,ry,rz,c,x,y,z) {
    const o=K.mesh(ovalGeometry,mat(c)); o.scale.set(rx,ry,rz); return add(parent,o,x,y,z);
  }
  // Rounded, slightly bulging fabric volumes keep the sofa soft at room scale.
  function cushion(parent,w,h,d,c,x,y,z,exponent=.49) {
    const g=new T.SphereGeometry(1,40,26),positions=g.attributes.position;
    const curve=v=>Math.sign(v)*Math.pow(Math.abs(v),exponent);
    for(let i=0;i<positions.count;i++){
      const a=positions.getX(i), b=positions.getY(i), f=positions.getZ(i);
      positions.setXYZ(i,.5*w*curve(a),.5*h*curve(b),.5*d*curve(f));
    }
    g.computeVertexNormals();
    const fabric=mat(c).clone();fabric.map=weave;fabric.bumpMap=weave;fabric.bumpScale=.008;
    return add(parent,K.mesh(g,fabric),x,y,z);
  }
  function tube(points,radius,c) {
    return K.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),Math.max(10,points.length*3),radius,6,false),mat(c));
  }
  function cylinder(parent,rt,rb,h,c,x,y,z) { return add(parent,K.cyl(rt,rb,h,mat(c),32),x,y,z); }
  function star(radius,depth,c) {
    const shape=new T.Shape();
    for(let i=0;i<10;i++) { const a=Math.PI/2+i*Math.PI/5, r=i%2?radius*.47:radius;
      if(i===0) shape.moveTo(r*Math.cos(a),r*Math.sin(a)); else shape.lineTo(r*Math.cos(a),r*Math.sin(a)); }
    shape.closePath();
    const g=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelThickness:.018,bevelSize:.016,bevelSegments:2});
    g.translate(0,0,-depth/2); return K.mesh(g,mat(c));
  }
  function ribbon(parent,x,y,z,s=1,color=C.red){
    const bow=add(parent,grp(),x,y,z); bow.scale.setScalar(s);
    function fold(curve,width){
      const geo=new T.PlaneGeometry(1,1,20,4);
      const p=geo.attributes.position;
      const path=new T.CubicBezierCurve3(...curve.map(v=>new T.Vector3(...v)));
      for(let i=0;i<=20;i++){
        const t=i/20,v=path.getPoint(t),d=path.getTangent(t);
        const len=Math.hypot(d.x,d.y)||1;
        for(let j=0;j<5;j++){
          const u=j/2-1, w=width*(.57+1.10*Math.sin(t*Math.PI)**.76);
          p.setXYZ(j*21+i,v.x-d.y/len*u*w,v.y+d.x/len*u*w,v.z+.040*(1-u*u)+.019*Math.cos((u+1)*Math.PI*1.5)*Math.sin(t*Math.PI));
        }
      }
      // The return fold shows the underside. Keep its normals outward so both faces can be batched.
      const front=geo.getIndex().array;
      const indices=Array.from(front), back=geo.attributes.position.count;
      const coordinates=geo.attributes.position.array, uv=geo.attributes.uv.array;
      for(let i=0;i<front.length;i+=3)indices.push(front[i]+back,front[i+2]+back,front[i+1]+back);
      geo.setAttribute('position',new T.Float32BufferAttribute([...coordinates,...coordinates],3));
      geo.setAttribute('uv',new T.Float32BufferAttribute([...uv,...uv],2));
      geo.deleteAttribute('normal');geo.setIndex(indices);geo.computeVertexNormals();
      add(bow,K.mesh(geo,mat(color)));
    }
    for(const side of [-1,1]){
      fold([[side*.045,0,.025],[side*.65,.48,.08],[side*.58,-.12,.18],[side*.045,0,.14]],.117);
      fold([[side*.065,-.015,.045],[side*.075,-.23,.09],[side*.32,-.25,.10],[side*.27,-.50,.055]],.066);
    }
    ellipse(bow,.105,.125,.113,color,0,.005,.132);return bow;
  }
  // Periodic oak fibres keep adjacent UV tiles continuous; surface colour comes from the plank.
  const woodTexture=K.tex(512,128,(ctx,w,h)=>{
    const pixels=ctx.createImageData(w,h);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const u=TAU*x/w,v=TAU*y/h;
      const bend=.68*Math.sin(u+.9*Math.sin(v))+.32*Math.sin(2*u-v);
      const band=Math.sin(7*v+bend);
      const pore=Math.pow(.5+.5*Math.sin(31*v+2.6*bend),9);
      const light=245+4*band-10*pore+2*Math.sin(61*v+3*bend);
      const i=(y*w+x)*4;
      pixels.data.set([light+4,light,light-5,255],i);
    }
    ctx.putImageData(pixels,0,0);
  });
  woodTexture.wrapS=woodTexture.wrapT=T.RepeatWrapping;
  woodTexture.repeat.set(.36,.85);
  function floorMaterial(color) { const id='board'+color; if(!mats.has(id))mats.set(id,new T.MeshStandardMaterial({color,map:woodTexture,roughness:1}));return mats.get(id); }
  const prints=winterPrints(K,random);
  function textile(w,h,draw,bump=.012){
    const map=K.tex(w,h,draw);
    return new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:bump,roughness:1});
  }
  const weave=K.tex(160,160,(ctx,w,h)=>{ctx.fillStyle='#fef9f4';ctx.fillRect(0,0,w,h);prints.knit(ctx,w,h,5);});
  weave.wrapS=weave.wrapT=T.RepeatWrapping;weave.repeat.set(4,2);
  function loop(parent,r,thickness,color,x,y,z) {
    const ring=add(parent,K.tor(r,thickness,mat(color)),x,y,z);ring.rotation.x=Math.PI/2;return ring;
  }
  // A closed blade with an arched midrib, cambered sides, and a downward curling tip.
  const bladeGeometry=new T.SphereGeometry(1,12,10);
  const bladePositions=bladeGeometry.attributes.position;
  for(let i=0;i<bladePositions.count;i++){
    const x=bladePositions.getX(i), y=bladePositions.getY(i), z=bladePositions.getZ(i);
    const t=(1+y)*.5, width=1-.46*t;
    const ridge=Math.max(0,1-Math.abs(x)*1.7)*Math.sin(Math.PI*t);
    bladePositions.setXYZ(i,x*width,y,.105*z+.20*ridge-.31*t*t+.085*x*x);
  }
  bladeGeometry.computeVertexNormals();
  function leaf(parent,x,y,z,sz,tilt,index=0){
    const palette=['#66824C','#93A75F','#788F55'];
    const l=add(parent,K.mesh(bladeGeometry,mat(palette[index%3])),x,y,z);
    l.scale.set(sz*.60,sz,sz);
    l.rotation.set(.20*Math.sin(index),-.18+.65*Math.cos(index*2.4),tilt);
  }
  function planter(parent,x,y,z,s,trail,initialSeed){
    const random=historicalRandom(initialSeed);
    const p=add(parent,grp(),x,y,z);p.scale.setScalar(s);
    cylinder(p,.29,.248,.41,'#EAD0A8',0,.215,0);loop(p,.277,.025,C.cream,0,.42,0);
    cylinder(p,.249,.249,.014,'#715139',0,.418,0);
    for(let i=0;i<11;i++){
      const t=i*2.4,dx=Math.cos(t)*(.22+.22*random()),dz=Math.sin(t)*.26,h=.56+random()*.57;
      add(p,tube([[0,.36,0],[dx*.36,h*.91,dz*.4],[dx,h,dz]],.014,C.leaf));
      const lean=dx<0?1:-1;
      leaf(p,dx,h,dz,.24+random()*.11,lean*(.58+.80*random()),i);
    }
    if(trail)for(let j=0;j<3;j++){
      const chain=[],length=trail*(1-j*.18);
      for(let i=0;i<=10;i++){
        const x=(j-1)*.26+Math.sin(i+j)*.064,y=.56-i*length/10;
        chain.push([x,y,.46]);leaf(p,x+(i%2?.11:-.11),y,.46,.164,i%2?.65:-.65,i+j);
      }
      add(p,tube([[0,.56,0],...chain],.015,'#736542'));
    }
  }
  function berries(parent,scale=1,pot=false){
    const v=add(parent,grp());v.scale.setScalar(scale);
    if(pot)cylinder(v,.25,.22,.43,'#C49669',0,.22,0);
    else{
      ellipse(v,.221,.245,.221,'#F5DEB5',0,.22,0);
      cylinder(v,.114,.108,.155,'#F5DEB5',0,.42,0);
      loop(v,.11,.016,'#FFEBC4',0,.50,0);
    }
    const berryLeaves=[];
    for(let i=0;i<7;i++){
      const a=i*2.4,x=.39*Math.cos(a),z=.29*Math.sin(a),y=.84+random()*.42;
      add(v,tube([[0,.40,0],[x*.34,.69,z*.33],[x,y,z]],.015,'#88613E'));
      berryLeaves.push(art.berryLeaf(x*.55,.72,z*.55,.129,-Math.sign(x)*.74,i));
      for(const f of [.76,1])ellipse(v,.059,.061,.057,i%2?'#C0402C':'#AC382D',x*f+(1-f)*.27,.49+(y-.49)*f,z*f);
    }
    art.mergeMeshes(v,berryLeaves);
  }
  const amber=new T.MeshBasicMaterial({color:'#FFF5B7'});
  function warm(parent,x,y,z,level,distance){
    const light=new T.PointLight('#FFC176',level,distance,1.7);add(parent,light,x,y,z);
    const aura=new T.Sprite(new T.SpriteMaterial({map:haloMap,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.35}));
    add(parent,aura,x,y,z+.06);aura.scale.setScalar(.95);
    return {light,aura};
  }
  function lantern(parent,x,y,z,s=1){
    const l=add(parent,grp(),x,y,z);l.scale.setScalar(s);
    const bronze='#8B542F';
    for(const h of [.07,.55])box(l,.43,.10,.37,bronze,0,h,0,.04);
    cylinder(l,.09,.244,.126,bronze,0,.632,0);
    add(l,K.tor(.136,.025,mat('#634227')),0,.777,0);
    box(l,.317,.39,.271,amber,0,.31,0,.035);
    for(const i of [-1,1])for(const j of [-1,1])cylinder(l,.024,.024,.445,bronze,.17*i,.31,.14*j);
    warm(l,0,.34,.23,.34,2.65);
  }
  const snowGlobes=[];
  const flakeGeometry=new T.IcosahedronGeometry(.015,0);
  function globe(parent,x,y,z,s=1){
    const g=add(parent,grp(),x,y,z);g.scale.setScalar(s);
    g.name='snowGlobe';
    const mahogany='#894431';
    cylinder(g,.37,.43,.24,mahogany,0,.13,0);
    for(const h of [.04,.235])loop(g,.407,.041,'#AB6040',0,h,0);
    box(g,.24,.092,.025,'#E6AE57',-.08,.14,.394,.011).rotation.y=-.20;
    const snowBed=mat('#FFFAEE').clone();
    snowBed.emissive.set('#FFB14D');
    snowBed.emissiveIntensity=.85;
    const baseSnow=ellipse(g,.42,.092,.42,snowBed,0,.326,0);
    baseSnow.name='globeSnowBed';
    const hut=add(g,grp(),-.103,.37,.033);hut.rotation.y=-.54;
    box(hut,.30,.21,.28,'#C37C4C',0,.12,0,.022);
    for(const side of [-1,1])box(hut,.26,.066,.36,'#FFF6E7',side*.092,.264,0,.026).rotation.z=-side*.72;
    box(hut,.066,.083,.014,amber,0,.14,.144,.006);
    for(let i=0;i<3;i++){const y=.484+i*.106,r=.134-i*.023;
      cylinder(g,.012,r,.209,C.pine,.216,y,-.047);
      cylinder(g,.014,r*.74,.145,'#EDF2EF',.216,y+.051,-.047);
    }
    // Keep the original resting flakes and the room's texture seed sequence.
    const resting=Array.from({length:15},()=>new T.Vector3(random()*.58-.29,.50+random()*.40,random()*.51-.21));
    const flakes=add(g,new T.InstancedMesh(flakeGeometry,new T.MeshBasicMaterial({color:'#FFFCF1',depthWrite:false}),32));
    flakes.name='globeFlakes';
    flakes.userData.skipPick=true;
    flakes.frustumCulled=false;
    flakes.instanceMatrix.setUsage(T.DynamicDrawUsage);
    const transform=new T.Object3D();
    function restSnow(){
      flakes.count=resting.length;
      transform.scale.setScalar(.8);
      resting.forEach((point,i)=>{
        transform.position.copy(point);
        transform.updateMatrix();
        flakes.setMatrixAt(i,transform.matrix);
      });
      flakes.instanceMatrix.needsUpdate=true;
    }
    restSnow();
    const glass=new T.ShaderMaterial({transparent:true,depthWrite:false,
      vertexShader:'varying vec3 n; void main(){n=normalMatrix*normal; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:`varying vec3 n;void main(){
        vec3 N=normalize(n);float rim=pow(1.-abs(N.z),1.85);
        float glint=smoothstep(.982,.996,dot(N,normalize(vec3(-.42,.67,.62))));
        glint+=.8*smoothstep(.997,.999,dot(N,normalize(vec3(.48,.48,.74))));
        gl_FragColor=vec4(mix(vec3(.78,.87,.98),vec3(1.),min(1.,rim+glint)),.11+.82*rim+.82*glint);
      }`});
    const shell=add(g,K.sph(.53,glass,36),0,.646,0);shell.castShadow=false;
    const glow=add(g,new T.Sprite(new T.SpriteMaterial({map:haloMap,transparent:true,
      depthWrite:false,blending:T.AdditiveBlending,opacity:.82})),0,.62,.05);
    glow.scale.set(.72,.72,1);
    glow.visible=true;
    const effect={
      object:g,
      toggle(){
        glow.visible=!glow.visible;
        snowBed.emissiveIntensity=glow.visible ? .85 : 0;
        if(!glow.visible)restSnow();
      },
      update(time){
        if(!glow.visible)return;
        flakes.count=flakes.instanceMatrix.count;
        for(let i=0;i<flakes.count;i++){
          const phase=(time*(.12+i%5*.015)+i*.61803)%1;
          const y=1.12-.72*phase;
          // Horizontal slices shrink towards the top of the glass sphere.
          const slice=Math.sqrt(.50**2-(y-.646)**2);
          const angle=i*2.39996+time*.37+.24*Math.sin(time+i);
          const radius=slice*(.22+.72*((i*17%31)/31));
          transform.position.set(Math.cos(angle)*radius,y,Math.sin(angle)*radius);
          transform.scale.setScalar((1+.20*(i%3))*Math.min(1,10*phase,10*(1-phase)));
          transform.updateMatrix();
          flakes.setMatrixAt(i,transform.matrix);
        }
        flakes.instanceMatrix.needsUpdate=true;
      }
    };
    snowGlobes.push(effect);
  }
  function doily(parent,width,depth,x,y,z){
    const lace=textile(352,220,prints.lace,.009);lace.alphaTest=.28;
    const cloth=fabricGrid(36,30,(u,v)=>{
      const drop=Math.max(0,v-.80)/.2;
      return [(u-.5)*width,-drop*(.104+.14*(1-Math.abs(u*2-1))+.04*Math.sin(u*TAU*8)),(Math.min(v/.8,1)-.5)*depth+.025*drop];
    },lace);
    add(parent,cloth,x,y,z);
  }
  const covers=['#877B58','#AF6845','#DDB685','#576B5B','#BA8A5E'];
  function standing(parent,x,y,z,n,height){
    for(let i=0;i<n;i++){
      const h=height*(.85+random()*.15);
      box(parent,.168,h,.41,covers[i%5],x+i*.18,y+h/2,z,.022);
      for(const f of [.19,.79])box(parent,.103,.019,.008,'#EAD29A',x+i*.18,y+h*f,z+.205,.003);
    }
  }
  function shelf(key,w){
    const s=place(key);
    box(s,w,.147,.78,floorMaterial('#D49561'),0,-.074,0,.036);
    for(const x of [-.36*w,.36*w])box(s,.087,.26,.26,C.walnut,x,-.24,-.16);
    return s;
  }


  const groundShade = K.tex(96,96,(ctx,w,h)=>{
    const grad=ctx.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);grad.addColorStop(0,'rgba(83,53,41,.49)');grad.addColorStop(.60,'rgba(83,53,41,.19)');grad.addColorStop(1,'rgba(74,42,25,0)');
    ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
  });
  function shadow(x,z,w,d,y=.023) {
    const o=K.plane(w,d,groundShade,true);o.userData.skipPick=true;o.rotation.x=-Math.PI/2;o.material.depthWrite=false;add(root,o,x,y,z);
  }
  await yieldForInput();
  // Thin board with a layered end-grain edge and staggered, broad oak flooring.
  box(root,16.6,.30,11.6,C.walnut,0,-.235,0,.09);
  box(root,16.52,.095,11.52,'#C69A72',0,-.088,0,.03);
  const boards=['#DAAE80','#DFB486','#DFAC7E','#E5BB91','#DCB185'];
  const boardRandom=historicalRandom(2642499528);
  for(let row=0;row<13;row++) {
    const z=-5.7+(row+.5)*11.4/13;let left=-8.2;
    for(let col=0;left<8.19;col++) {
      const len=Math.min(8.2-left,col===0?2.2+(row*2.63)%4:4.1+boardRandom()*1.7);
      box(root,len-.014,.072,11.4/13-.012,floorMaterial(boards[(row*3+col)%boards.length]),left+len/2,-.02,z,.012); left+=len;
    }
  }
  seed=2748863470; // Resume the V4 decor sequence after laying the V2 planks.
  const wallH=6.65, backZ=-5.79, rightX=8.30;
  box(root,16.82,wallH,.22,C.wall,0,wallH/2,backZ);
  box(root,16.8,.13,.30,'#EBD9C1',0,wallH+.04,backZ,.03);
  box(root,16.41,.25,.10,'#B48A66',0,.13,backZ+.14,.02);
  for(let i=0;i<30;i++) {
    box(root,.542,6.42,.04,i%3?'#FFE6D4':'#FBE2D1',-7.91+i*.546,3.39,-5.65,.01);
  }
  box(root,16.4,.105,.105,'#FFEBD9',0,2.61,-5.59,.025);
  // True right-wall opening. The outdoor world is directly visible through the frame.
  const wz=-1.04, ww=6.56, wy=3.95, wh=3.95, z0=wz-ww/2,z1=wz+ww/2, low=wy-wh/2, high=wy+wh/2;
  function wallPiece(y0,y1,a,b) { box(root,.22,y1-y0,b-a,C.wall,rightX,(y0+y1)/2,(a+b)/2,.012); }
  wallPiece(0,wallH,-5.8,z0);wallPiece(0,wallH,z1,5.73);wallPiece(0,low,z0,z1);wallPiece(high,wallH,z0,z1);
  box(root,.29,.13,11.60,'#EBD9C1',rightX,wallH+.04,-.03,.03);
  box(root,.11,.25,11.47,'#B48A66',8.15,.13,0,.025);
  const win=add(root,grp(),8.18,wy,wz);win.rotation.y=-Math.PI/2;
  for(const side of [-1,1]){
    box(win,.16,wh+.34,.18,C.walnut,side*(ww/2+.015),0,.10);
    box(win,ww+.32,.17,.20,C.walnut,0,side*(wh/2+.02),.10);
  }
  box(win,.08,wh,.12,C.oak,0,0,.13,.015); box(win,ww,.09,.12,C.oak,0,-.13,.13,.018);
  box(win,ww+.60,.16,.52,'#B58865',0,-wh/2-.13,.16);
  const rod=cylinder(win,.047,.047,ww+.85,C.brass,0,wh/2+.30,.24);rod.rotation.z=Math.PI/2;
  function fabricGrid(cols,rows,point,c) {
    const geo=new T.PlaneGeometry(1,1,cols,rows),p=geo.attributes.position;
    for(let row=0;row<=rows;row++)for(let col=0;col<=cols;col++)p.setXYZ(row*(cols+1)+col,...point(col/cols,row/rows));
    geo.computeVertexNormals();const m=mat(c).clone();m.side=T.DoubleSide;return K.mesh(geo,m);
  }
  // V4 hanging linen: the top pleats gather through a fabric cuff and fan out at the hem.
  const curtainCloth=art.fabric('linen','#F7E7CD');
  const edgeCloth=art.fabric('linen','#E9D9BD');
  for(const side of [-1,1]){
    const edge=side*(ww/2+.20), length=wh+.61, tie=.59;
    const widthAt=v=>.41+(v<tie?.98:.93)*(1-Math.exp(-((v-tie)**2)/(v<tie?.049:.024)));
    function curtain(u,v){
      const spread=widthAt(v),phi=TAU*(3.65*u+.092*Math.sin(5*u+3*v)*v);
      return [edge-side*(u*spread+.035*Math.sin(v*6)),wh/2+.215-v*length+
        (.065*Math.cos(phi)+.045*Math.sin(5*u))*v**5,.37+(.041+.08*spread)*Math.cos(phi)+.052*v*v];
    }
    const cloth=fabricGrid(54,37,curtain,curtainCloth);add(win,cloth);
    const hems=[];
    for(const u of [0,1])hems.push(art.cord(Array.from({length:40},(_,i)=>curtain(u,i/39)),.011,edgeCloth,43));
    hems.push(art.cord(Array.from({length:65},(_,i)=>curtain(i/64,1)),.018,edgeCloth,67));
    const cuff=fabricGrid(32,6,(u,v)=>{
      const t=tie+(v-.5)*.041,pt=curtain(u,t);pt[2]=.475+.028*Math.sin(Math.PI*u);pt[1]+=.035*Math.sin(Math.PI*u);return pt;
    },edgeCloth);add(win,cuff);
    for(let i=0;i<5;i++){
      const u=(i+.45)/5,pt=curtain(u,0);
      const ring=add(win,K.tor(.087,.022,mat('#CCA775')),pt[0],wh/2+.268,.24);ring.rotation.y=Math.PI/2;
      hems.push(art.cord([[pt[0],wh/2+.20,.245],[pt[0],wh/2+.175,.30],pt],.024,edgeCloth,6));
    }
    // Consolidate the piping per panel, all in the window's local space.
    art.mergeMeshes(win,hems);
  }
  await yieldForInput();
  // Soft upholstery, welted seats and a knitted throw draped over the left arm.
  const sofa=place('sofa');
  const sofaFabric=art.fabric('linen','#F1DDC4'), welt=art.fabric('linen','#DEC6A8');
  for(const x of [-2.02,2.02])for(const z of [-.65,.68]){
    const foot=box(sofa,.30,.35,.31,floorMaterial('#B48454'),x,.18,z,.064);
    foot.rotation.z=-Math.sign(x)*.046;
  }
  const apron=cushion(sofa,4.67,.62,1.91,'#E2CAA9',0,.62,0,.32);
  apron.material=art.fabric('linen','#E6D0B5');
  const weltParts=[];
  function upholstery(w,h,d,x,y,z,kind){
    const o=cushion(sofa,w,h,d,C.cream,x,y,z,kind==='arm'?.52:.41);
    o.material=sofaFabric;const p=o.geometry.attributes.position;
    for(let i=0;i<p.count;i++){
      const a=p.getX(i)/(w*.5),b=p.getY(i)/(h*.5),c=p.getZ(i)/(d*.5);
      if(kind==='seat')p.setY(i,p.getY(i)+.066*(1-a*a)*(1-c*c)*Math.max(0,b)-.043*(1-a*a)*Math.exp(-9*(c+.31)**2)*Math.max(0,b));
      if(kind==='back')p.setZ(i,p.getZ(i)-.11*b+.085*(1-a*a)*(1-b*b));
      if(kind==='arm')p.setY(i,p.getY(i)+.092*(1-c)*Math.max(0,b)-.032*c*c);
    }
    o.geometry.computeVertexNormals();
    const border=[],pow=v=>Math.sign(v)*Math.abs(v)**.46;
    for(let i=0;i<=64;i++){
      const a=TAU*i/64,xx=pow(Math.cos(a)),yy=pow(Math.sin(a));
      if(kind==='seat')border.push([x+w*.48*xx,y+.09,z+d*.475*yy]);
      else if(kind==='back')border.push([x+w*.475*xx,y+h*.47*yy,z+d*.27-.102*yy]);
      else border.push([x+w*.447*Math.sign(x),y+h*.46*yy+.05*(1-xx),z+d*.46*xx]);
    }
    weltParts.push(art.cord(border,.014,welt,78,5));return o;
  }
  for(const x of [-1.025,1.025]){
    upholstery(2.035,.51,1.70,x,1.025,.11,'seat');
    upholstery(2.10,1.35,.66,x,1.68,-.64,'back');
  }
  for(const x of [-2.18,2.18])upholstery(.68,1.24,2.04,x,1.12,.005,'arm');
  art.mergeMeshes(sofa,weltParts);
  for(const [x,y,color,yaw,size] of [[-1.32,1.64,'#B45441',.10,1.02],[0,1.56,'#EDD3B1',-.06,.99],[1.31,1.64,'#B95441',-.13,1.03]]){
    const pad=x===0?art.knitPillow(size,.98*size,.49):
      art.cushionPanel(size,size*.98,.53,art.fabric('linen',color),Math.sign(x)).group;
    pad.name=x===0?'knit-pillow':x<0?'left-pillow':'right-pillow';
    add(sofa,pad,x,y,-.045);pad.rotation.set(-.235,yaw,-yaw*1.26);
  }
  const blanket=add(sofa,grp());blanket.name='throw';
  const drape=art.path([[-1.79,1.42,0],[-1.91,1.65,0],[-2.10,1.82,0],[-2.35,1.82,0],
    [-2.52,1.63,0],[-2.55,1.24,0],[-2.56,.77,0],[-2.60,.35,0]]);
  const drapedPoint=(u,v)=>{
    const spine=drape.getPointAt(v),q=Math.sin(TAU*(3.15*u+.07*Math.sin(v*4)));
    return [spine.x-(.028+.055*v)*q,spine.y+.027*q+.030*v*v*Math.cos(u*7),-.12+1.25*u+.064*Math.sin(v*3.2)+.035*q*v];
  };
  const checked=textile(480,680,prints.plaid,.009);
  const softCloth=art.fabric('linen','#F0DFC9');
  checked.normalMap=softCloth.normalMap;checked.normalScale.set(.25,.25);checked.roughnessMap=softCloth.roughnessMap;
  add(blanket,fabricGrid(44,46,drapedPoint,checked));
  const trim=[],yarn=art.fabric('wool','#EAD6B8');
  for(const u of [0,1])trim.push(art.cord(Array.from({length:49},(_,i)=>drapedPoint(u,i/48)),.016,yarn,50));
  trim.push(art.cord(Array.from({length:45},(_,i)=>drapedPoint(i/44,1)),.024,yarn,48));
  for(let i=0;i<24;i++){
    const [x,y,z]=drapedPoint((i+.5)/24,1),h=.15+.037*Math.cos(i*1.8);
    trim.push(art.cord([[x,y,z],[x-.019,y-.05,z+.009],[x-.026,y-h*.73,z+.022],[x-.016,y-h,z+.029]],.019,yarn,8,5));
  }
  art.mergeMeshes(blanket,trim);
  await yieldForInput();
  // Hand-tied wreath, positioned on the same axis as the sofa.
  const wreath=place('wreath');
  add(wreath,K.tor(.83,.070,mat('#4C6140')));
  const wreathSprays=[];
  for(let i=0;i<40;i++)for(let row=0;row<3;row++){
    const a=TAU*(i+row*.31)/40, radial=.77+row*.073+.025*Math.sin(3*a);
    const length=.42+.060*Math.sin(i*2.8+row);
    wreathSprays.push({p:[Math.cos(a)*radial,Math.sin(a)*radial,.10+row*.032],
      r:[.17+.12*Math.sin(a),.07*Math.cos(a),a+[.43,-.34,-.95][row]],order:'ZXY',
      s:[length*1.77,length,length],c:['#597341','#758746','#46683D','#829751'][(i+row)%4]});
  }
  art.needles(wreath,wreathSprays);
  for(let i=0;i<10;i++){const a=i*2.39;ellipse(wreath,.075,.075,.07,C.red,Math.cos(a)*.88,Math.sin(a)*.88,.21);}
  ribbon(wreath,0,.85,.23,1.15);
  const flowerRug=place('flowerRug'), roundRug=place('roundRug');
  const floralDepth=4.75;
  box(flowerRug,10.5,.075,floralDepth,'#E8CFAC',0,0,0,.035);
  cylinder(roundRug,3.015,3.00,.071,'#E0CDB1',0,.012,0);
  const table=place('table');
  for(const x of [-.91,.91]) for(const z of [-.80,.80]){
    const leg=cylinder(table,.108,.085,.89,C.oak,x,.45,z);
    leg.rotation.z=Math.sign(x)*.13;leg.rotation.x=-Math.sign(z)*.10;
  }
  const rim=[[0,-.09],[1.57,-.09],[1.615,-.075],[1.645,-.045],[1.65,.009],[1.636,.057],[1.602,.083],[1.55,.09],[0,.09]];
  const topGeo=new T.LatheGeometry(rim.map(([r,y])=>new T.Vector2(r,y)),80);
  const topPositions=topGeo.attributes.position,topUV=topGeo.attributes.uv;
  for(let i=0;i<topPositions.count;i++)topUV.setXY(i,.5+topPositions.getX(i)*.57,.5+topPositions.getZ(i)*.57);
  add(table,K.mesh(topGeo,floorMaterial('#E4BC88')),0,.99,0);
  const books=place('books',table),phone=place('phone',table);
  function volume(parent,x,y,z,w,d,color) {
    const b=add(parent,grp(),x,y,z);
    box(b,w-.035,.095,d-.025,'#E9D2A2',0,.063,0,.018);
    for(const h of [.014,.116])box(b,w,.026,d,color,0,h,0,.011);
    box(b,w,.124,.065,color,0,.065,d/2-.02,.026);
    for(const side of [-1,1])box(b,.018,.081,.009,C.brass,side*w*.34,.065,d/2+.015,.003);
    return b;
  }
  volume(books,0,0,0,.80,.58,'#A46639');
  volume(books,.01,.13,0,.74,.54,'#687552').rotation.y=.12;
  box(phone,.36,.06,.64,'#EAD7AC',0,.033,0,.029);
  box(phone,.312,.014,.566,'#393C42',0,.066,0,.006);
  box(phone,.11,.005,.013,'#838180',0,.075,-.244,.002);
  portal('books',books,['journey']);portal('phone',phone,['contact']);
  const cup=place('cup',table);
  cylinder(cup,.236,.216,.42,C.red,0,.218,0);
  cylinder(cup,.225,.225,.016,'#FFE5BD',0,.427,0);
  cylinder(cup,.201,.201,.012,'#734431',0,.437,0);
  add(cup,K.tor(.135,.036,mat(C.red)),-.222,.235,0);
  // Feathered, curling ribbons rise from the drink on their own.
  const vaporTexture = K.tex(96, 160, (ctx, width, height) => {
    const ink = ctx.createLinearGradient(0, 0, 0, height);
    ink.addColorStop(0, 'rgba(255,250,237,0)');
    ink.addColorStop(.35, 'rgba(255,250,237,.72)');
    ink.addColorStop(.73, 'rgba(255,247,227,.96)');
    ink.addColorStop(1, 'rgba(252,235,211,0)');
    ctx.lineCap = 'round';
    ctx.strokeStyle = ink;
    ctx.moveTo(width*.52, height*.98);
    ctx.bezierCurveTo(width*.93, height*.69, width*.12, height*.65, width*.44, height*.43);
    ctx.bezierCurveTo(width*.82, height*.20, width*.47, height*.12, width*.40, 0);
    for (const [thickness, alpha] of [[23,.10], [13,.24], [6,.68]]) {
      ctx.lineWidth = thickness; ctx.globalAlpha = alpha; ctx.stroke();
    }
  });
  const steam = add(cup, grp(), 0, .42, 0);
  for (let i=0; i<3; i++) {
    steam.add(new T.Sprite(new T.SpriteMaterial({
      map: vaporTexture, transparent: true, depthWrite: false
    })));
  }
  await yieldForInput();
  // Taper each skirt with its own scalloped edge and offset the tips slightly.
  const tree=place('tree');
  cylinder(tree,.17,.22,.88,C.walnut,0,.44,0);
  const skirts=[[.61,2.80,1.35],[1.43,2.50,1.10],[2.21,2.03,.90],[2.91,1.85,.68]];
  function branchSkirt(base,height,radius,level) {
    const pos=[],idx=[],segments=52;
    const rings=[[.016,.11],[.0,.83],[.095,1],[.22,.88],[.46,.60],[.74,.31],[1,.028]];
    for (const [h,r] of rings) for(let i=0;i<=segments;i++) {
      const a=TAU*i/segments,edge=(1-h)**3;
      const rr=radius*r*(1+(.035*Math.cos(7*a+level)+.024*Math.sin(3*a-level))*edge);
      pos.push(rr*Math.cos(a)+.055*h*Math.sin(level),base+height*h+edge*(.08*Math.sin(7*a+level)+.045*Math.cos(3*a)),rr*Math.sin(a));
    }
    for(let j=0;j<rings.length-1;j++)for(let i=0;i<segments;i++){const a=j*(segments+1)+i,b=a+segments+1;idx.push(a,b,a+1,a+1,b,b+1);}
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();
    const m=mat(['#435B44','#536D4D','#627C53','#74895D'][level]).clone();m.side=T.DoubleSide;
    add(tree,K.mesh(geo,m));
  }
  skirts.forEach(([b,h,r],i)=>branchSkirt(b,h,r,i));
  const finial=add(tree,star(.36,.10,'#E4B967'),.025,4.92,0);finial.material=finial.material.clone();finial.rotation.y=-.38;
  function treeRadius(y) {
    return Math.max(...skirts.map(([b,h,r])=>{const u=(y-b)/h;return u<0||u>1?0:r*Math.min(1,.88+u*1.25)*(1-u+.1);}));
  }
  // Depth-tested halos keep the bloom on the bulbs and their immediate surroundings.
  const haloMap=K.tex(96,96,(c,w,h)=>{
    const g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
    g.addColorStop(0,'rgba(255,248,207,1)');g.addColorStop(.09,'rgba(255,226,159,.91)');
    g.addColorStop(.23,'rgba(255,196,100,.50)');g.addColorStop(.55,'rgba(254,169,66,.15)');g.addColorStop(1,'rgba(248,150,60,0)');
    c.fillStyle=g;c.fillRect(0,0,w,h);
  });
  const bulbs=[], haloGroups=[];
  function luminousPoints(parent, points, diameters) {
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));
    geometry.setAttribute('span',new T.Float32BufferAttribute(diameters,1));
    const uniforms={halo:{value:haloMap},strength:{value:0},sizing:{value:48},moment:{value:0}};
    const material=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms,
      vertexShader:`attribute float span;uniform float sizing,moment;varying float flicker;
        void main(){vec4 p=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*p;
          gl_PointSize=clamp(sizing*span,2.,56.);flicker=.89+.11*sin(moment*1.17+position.y*4.2+position.x*8.);}`,
      fragmentShader:`uniform sampler2D halo;uniform float strength;varying float flicker;
        void main(){vec4 c=texture2D(halo,gl_PointCoord);gl_FragColor=vec4(c.rgb,c.a*strength*flicker);}`
    });
    const cloud=new T.Points(geometry,material);cloud.renderOrder=3;parent.add(cloud);
    haloGroups.push(uniforms);return uniforms;
  }
  const fairy=[],diameters=[];
  const wirePoints=[];
  for(let i=0;i<175;i++){
    const y=.90+i/174*3.60,a=-.75+i/174*TAU*5.3,r=treeRadius(y)+.092;
    wirePoints.push([Math.cos(a)*r,y,Math.sin(a)*r]);
    if(i%2===0){fairy.push(wirePoints[i]);diameters.push(.26+(i%7)*.014);}
    if(i%3===0){const m=new T.MeshStandardMaterial({color:'#E7C68A',emissive:'#F9B14F',emissiveIntensity:.2,roughness:.8});
      const b=add(tree,K.sph(.057,m,10),...wirePoints[i]);b.castShadow=false;bulbs.push(m);}
  }
  fairy.push([.025,4.93,.12]);diameters.push(.64);
  const treeBloom=luminousPoints(tree,fairy,diameters);
  const windowWire=[],windowLamps=[],windowDiam=[];
  for(let i=0;i<37;i++){
    const x=-ww/2+ww*i/36, h=wh/2+.23-.19*Math.sin(Math.PI*i/12)**2;
    windowWire.push([x,h,.33]);
    if(i%3===0){windowLamps.push([x,h-.025,.34]);windowDiam.push(.41+(i%2)*.10);}
  }
  add(win,tube(windowWire,.012,'#91774B'));
  const bulbMat=new T.MeshStandardMaterial({color:'#E9D4A4',roughness:.93,emissive:'#FFC779',emissiveIntensity:0});
  windowLamps.forEach(([x,y,z])=>{const bulb=add(win,K.sph(.045,bulbMat,9),x,y,z);bulb.castShadow=false;});
  const windowBloom=luminousPoints(win,windowLamps,windowDiam);
  const windowLight=new T.PointLight('#FFE1AD',0,8.1,1.4);
  add(win,windowLight,0,-.30,.53);
  const wireMaterial = new T.MeshStandardMaterial({color:'#CD994A',emissive:'#FFBF4C'});
  tree.add(tube(wirePoints,.013,wireMaterial));
  for(let i=0;i<29;i++){
    const a=i*2.40+.25,y=1.04+i/28*3.1,r=treeRadius(y)+.065,x=r*Math.cos(a),z=r*Math.sin(a);
    const s=.125+(i%3)*.023;ellipse(tree,s,s*1.04,s,[C.red,'#FFE9BB','#DCAB4F'][i%3],x,y,z);cylinder(tree,.040,.045,.052,C.brass,x,y+s+.012,z);
  }
  const parcels=place('gifts');
  const parcelEffects=[];
  function present(x,z,w,h,d,color,paper,featured=false) {
    const g=add(parcels,grp(),x,.025,z);
    const wall=.055, height=h-.065;
    const lidThickness=.15, lidCenterY=h-.03, lidHalfHeight=lidThickness/2;
    const lidWidth=w+.055, lidRoundness=.028;
    const finalTilt=-42*Math.PI/180;
    const pivotY=featured?height:lidCenterY;
    const supportLocalX=featured ? lidWidth/2-lidRoundness-w/2 : 0;
    const supportLocalY=featured ? lidCenterY-height-lidHalfHeight : 0;
    const supportTargetX=featured ? w/2+supportLocalX : 0;
    const supportTargetZ=featured ? d/2-lidRoundness/6 : 0;
    box(g,w-.035,.07,d-.035,color,0,.037,0,.02);
    for(const side of [-1,1]){
      box(g,w,height,wall,color,0,height/2,side*(d-wall)/2,.024);
      box(g,wall,height,d-wall*2,color,side*(w-wall)/2,height/2,0,.024);
      box(g,.15,height,.016,paper,0,height/2,side*(d/2+.004),.006);
      box(g,.016,height,.115,paper,side*(w/2+.004),height/2,0,.006);
      for(let i=0;i<3;i++){
        ellipse(g,.024,.024,.009,parcelEffects.length===0?'#B77250':'#E4B36B',
          side*w*(.24+(i%2)*.096),h*(.14+i*.26),d/2+.001);
      }
    }
    const lid=featured
      ? add(g,grp(),w/2,pivotY,0)
      : add(g,grp(),0,lidCenterY,-d/2);
    lid.name='giftLid';
    const lidParts=featured?add(lid,grp(),-w/2,lidCenterY-pivotY,0):lid;
    const lidCenterZ=featured?0:d/2;
    box(lidParts,lidWidth,lidThickness,d+.055,color,0,0,lidCenterZ,lidRoundness);
    box(lidParts,.15,.154,d+.061,paper,0,0,lidCenterZ,.01);
    box(lidParts,w+.061,.158,.115,paper,0,0,lidCenterZ,.01);
    const bow=ribbon(lidParts,0,.12,featured ? .01 : d/2+.01,.69,paper);bow.rotation.x=-.92;
    const lidRest=lid.position.clone();
    const featuredOpenDuration=.35;
    const lidTrack=[
      {time:0,supportX:supportTargetX,supportY:lidCenterY-lidHalfHeight,supportZ:0,angle:0},
      {time:.05,supportX:supportTargetX+.025,supportY:height+.025,supportZ:supportTargetZ*.25,angle:-2*Math.PI/180},
      {time:.075,supportX:supportTargetX+.010,supportY:height+height*.35,supportZ:supportTargetZ,angle:-18*Math.PI/180},
      {time:.15,supportX:supportTargetX,supportY:height+height*.315,supportZ:supportTargetZ,angle:-32*Math.PI/180},
      {time:.20,supportX:supportTargetX,supportY:height+height*.063,supportZ:supportTargetZ,angle:finalTilt},
      {time:.30,supportX:supportTargetX,supportY:height+.006,supportZ:supportTargetZ,angle:finalTilt},
      {time:.35,supportX:supportTargetX,supportY:height,supportZ:supportTargetZ,angle:finalTilt}
    ];
    // Solve the lid group from its beveled lower-right corner and the box's right rim.
    function featuredLidPose(progress){
      const elapsed=progress*featuredOpenDuration;
      let next=1;
      while(next<lidTrack.length-1 && elapsed>lidTrack[next].time)next++;
      const from=lidTrack[next-1],to=lidTrack[next];
      const fromIndex=next-1,duration=to.time-from.time;
      const amount=Math.max(0,Math.min(1,(elapsed-from.time)/duration));
      const amount2=amount*amount,amount3=amount2*amount;
      const tangent=(index,property)=>{
        if(index===0 || index===lidTrack.length-1)return 0;
        const before=lidTrack[index-1],after=lidTrack[index+1];
        return (after[property]-before[property])/(after.time-before.time);
      };
      const interpolate=property=>{
        const startTangent=tangent(fromIndex,property),endTangent=tangent(next,property);
        const value=(2*amount3-3*amount2+1)*from[property]
          +(amount3-2*amount2+amount)*duration*startTangent
          +(-2*amount3+3*amount2)*to[property]
          +(amount3-amount2)*duration*endTangent;
        return Math.max(Math.min(from[property],to[property]),
          Math.min(Math.max(from[property],to[property]),value));
      };
      return {
        supportX:interpolate('supportX'),
        supportY:interpolate('supportY'),
        supportZ:interpolate('supportZ'),
        angle:interpolate('angle')
      };
    }
    let open=false, progress=0, previous=null, delayRemaining=0, glowAge=0;
    let panelOpen=false, panelProgress=0, glow, sparks, stars, fillLight, rays, core;
    const particle=new T.Object3D(), starTransform=new T.Object3D(), rayTransform=new T.Object3D();
    const beamUp=new T.Vector3(0,1,0),beamStart=new T.Vector3(),beamEnd=new T.Vector3(),beamDirection=new T.Vector3();
    const rayPaths=[
      {x:-.16,z:.09,rise:.34,radius:.052},{x:-.08,z:-.16,rise:.32,radius:.042},
      {x:.07,z:.15,rise:.36,radius:.05},{x:.19,z:-.03,rise:.32,radius:.048},
      {x:.16,z:.14,rise:.29,radius:.04}
    ];
    function setOpen(value,delay=0){
      const next=Boolean(value);
      if(open===next && delay===0)return;
      if(next && !open)glowAge=0;
      open=next;delayRemaining=open?delay:0;
      if(open && !glow)addLight();
      previous=null;
    }
    function addLight(){
      // Create effects on first use, after the closed box's navigation bounds are measured.
      glow=add(g,new T.Sprite(new T.SpriteMaterial({map:haloMap,transparent:true,
        depthWrite:false,opacity:0,blending:T.AdditiveBlending})),0,featured?height+.02:h,0);
      sparks=add(g,new T.InstancedMesh(new T.OctahedronGeometry(1),
        new T.MeshBasicMaterial({color:'#FFE59A'}),12));
      sparks.name='giftSparks';
      sparks.instanceMatrix.setUsage(T.DynamicDrawUsage);
      sparks.frustumCulled=false;
      sparks.userData.skipPick=true;
      if(featured){
        const shape=new T.Shape();
        for(let i=0;i<8;i++){
          const angle=-Math.PI/2+i*Math.PI/4,radius=i%2===0?1:.20;
          const x=Math.cos(angle)*radius,y=Math.sin(angle)*radius;
          if(i===0)shape.moveTo(x,y);else shape.lineTo(x,y);
        }
        shape.closePath();
        stars=add(g,new T.InstancedMesh(new T.ShapeGeometry(shape),
          new T.MeshBasicMaterial({color:'#FFF0B1',transparent:true,opacity:.92,
            depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,toneMapped:false}),4));
        stars.name='giftStarSparks';stars.userData.skipPick=true;
        stars.instanceMatrix.setUsage(T.DynamicDrawUsage);stars.frustumCulled=false;
        rays=add(g,new T.InstancedMesh(new T.ConeGeometry(1,1,7,1,true),
          new T.MeshBasicMaterial({color:'#FFE3A0',transparent:true,opacity:0,
            depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,toneMapped:false}),rayPaths.length));
        rays.name='giftLightRays';rays.userData.skipPick=true;
        rays.instanceMatrix.setUsage(T.DynamicDrawUsage);rays.frustumCulled=false;
        core=add(g,new T.Mesh(new T.SphereGeometry(1,12,8),
          new T.MeshBasicMaterial({color:'#FFF3C0',transparent:true,opacity:0,
            depthWrite:false,blending:T.AdditiveBlending,toneMapped:false})),0,height-.09,0);
        core.name='giftLightCore';core.userData.skipPick=true;core.scale.setScalar(.04);
        fillLight=add(g,new T.PointLight('#FFD17B',0,2.5,2),0,height*.72,0);
      }
      sparks.visible=glow.visible=false;
      if(stars)stars.visible=false;
      if(rays)rays.visible=false;
      if(core)core.visible=false;
    }
    parcelEffects.push({
      lid,
      toggle(){setOpen(!open);},
      setOpen,
      setPanelOpen(value){panelOpen=Boolean(value);previous=null;},
      update(time){
        if(!open && progress===0 && panelProgress===Number(panelOpen))return;
        const delta=previous===null?0:Math.min(time-previous,.12);
        previous=time;
        if(delayRemaining>0){delayRemaining=Math.max(0,delayRemaining-delta);return;}
        const rate=featured?1/featuredOpenDuration:1.65;
        progress=motion?Math.max(0,Math.min(1,progress+(open?1:-1)*delta*rate)):Number(open);
        if(open)glowAge+=delta;
        panelProgress=motion?panelProgress+(Number(panelOpen)-panelProgress)*Math.min(1,delta*3):Number(panelOpen);
        const eased=progress*progress*(3-2*progress);
        const lift=featured?progress:eased;
        if(featured){
          const pose=featuredLidPose(progress);
          const cosine=Math.cos(pose.angle),sine=Math.sin(pose.angle);
          const supportX=cosine*supportLocalX-sine*supportLocalY;
          const supportY=sine*supportLocalX+cosine*supportLocalY;
          lid.position.set(pose.supportX-supportX,pose.supportY-supportY,pose.supportZ);
          lid.rotation.set(0,0,pose.angle);
        }else lid.rotation.x=-1.78*lift;
        if(!glow)return;
        const peakProgress=Math.min(1,glowAge/.20);
        const decayProgress=Math.max(0,Math.min(1,(glowAge-.20)/.70));
        const peak=featured?peakProgress*peakProgress*(3-2*peakProgress):lift;
        const decay=1-.64*decayProgress*decayProgress*(3-2*decayProgress);
        const burstEnergy=featured ? peak*decay : lift;
        const glowEnergy=featured
          ? (open?burstEnergy:progress*Math.max(.28,decay))*(1-panelProgress*.58)
          : lift;
        const particleEnergy=featured
          ? (open?burstEnergy:progress*Math.max(.28,decay))*(1-panelProgress*.76)
          : lift;
        glow.visible=sparks.visible=lift>.025;
        if(stars)stars.visible=glow.visible;
        if(rays)rays.visible=glow.visible;
        if(core)core.visible=glow.visible;
        if(!glow.visible){if(fillLight)fillLight.intensity=0;return;}
        glow.material.opacity=featured ? .62*glowEnergy : .92*Math.max(0,lift);
        if(featured){
          glow.position.set(0,height+.02,0);
          glow.scale.set(w*1.16,d*.76,1);
          core.material.opacity=.58*glowEnergy;
          core.scale.setScalar(.04+.028*glowEnergy);
          core.position.y=height-.09;
          rays.material.opacity=.17*glowEnergy;
          for(let i=0;i<rayPaths.length;i++){
            const path=rayPaths[i];
            beamStart.set(path.x*.12,height-.075,path.z*.12);
            beamEnd.set(path.x,height-.075+path.rise,path.z);
            beamDirection.copy(beamEnd).sub(beamStart);
            const beamLength=beamDirection.length();
            rayTransform.position.copy(beamStart).add(beamEnd).multiplyScalar(.5);
            rayTransform.quaternion.setFromUnitVectors(beamUp,beamDirection.normalize());
            rayTransform.scale.set(path.radius,beamLength,path.radius);
            rayTransform.updateMatrix();
            rays.setMatrixAt(i,rayTransform.matrix);
          }
          rays.instanceMatrix.needsUpdate=true;
        }else{
          glow.material.opacity=.92*Math.max(0,lift);
          glow.position.y=h-.10+lift*.28;
          glow.scale.set(w*1.30,Math.max(.04,lift*1.18),1);
        }
        if(fillLight)fillLight.intensity=featured?1.55*glowEnergy:1.25*Math.max(0,lift);
        if(featured)sparks.count=panelProgress>.8?3:12;
        if(stars)stars.count=panelProgress>.8?2:4;
        const t=motion?time:0;
        for(let i=0;i<sparks.count;i++){
          const phase=(i*.61803+t*(.32+i%3*.055))%1;
          const angle=i*2.39996+t*.59;
          const spread=featured ? .07+phase*.22 : .08+phase*.28;
          particle.position.set(w*spread*Math.cos(angle),
            featured ? height-.10+phase*.36 : h-.13+lift*phase*1.25,
            d*spread*Math.sin(angle));
          const energy=featured?particleEnergy:lift;
          const particleFade=featured?Math.pow(Math.max(0,Math.sin(Math.PI*phase)),.7):Math.sin(Math.PI*phase);
          const size=(featured ? .055 : .048)*Math.max(0,energy)*particleFade;
          particle.scale.set(size*.69,size*1.45,size*.69);
          particle.updateMatrix();
          sparks.setMatrixAt(i,particle.matrix);
        }
        sparks.instanceMatrix.needsUpdate=true;
        if(stars){
          for(let i=0;i<stars.count;i++){
            const phase=(i*.31+t*(.24+i*.035))%1,angle=i*2.39996+t*.44;
            const radius=featured ? .04+phase*.18 : .055+phase*.20;
            starTransform.position.set(w*radius*Math.cos(angle),
              featured ? height-.035+phase*.32 : h-.04+lift*phase*1.08,
              d*radius*Math.sin(angle));
            starTransform.rotation.set(0,0,t*(i%2?-.55:.55)+i*.7);
            const energy=featured?particleEnergy:lift;
            const particleFade=featured?Math.pow(Math.max(0,Math.sin(Math.PI*phase)),.7):Math.sin(Math.PI*phase);
            const size=(featured ? .085 : .064)*Math.max(0,energy)*particleFade;
            starTransform.scale.set(size,size,1);starTransform.updateMatrix();
            stars.setMatrixAt(i,starTransform.matrix);
          }
          stars.instanceMatrix.needsUpdate=true;
          if(featured)stars.material.opacity=.92*particleEnergy;
        }
      }
    });
    return g;
  }
  const gifts=[present(-.65,-.19,.96,.78,.84,'#F8D6AA',C.red),
    present(-.27,.62,.71,.48,.65,C.red,'#EDBA75',true),present(.55,.18,.89,.66,.78,'#C68B41','#B64732')];
  portal('gifts',parcels,['products']);
  const lamp=place('lamp');
  cylinder(lamp,.37,.44,.13,C.walnut,0,.07,0);cylinder(lamp,.045,.057,3.30,C.brass,0,1.74,0);
  const shadeMat=new T.MeshStandardMaterial({color:'#F9EACB',map:weave,emissive:'#FFE2A3',roughness:1,side:T.DoubleSide});
  const shade=new T.Mesh(new T.CylinderGeometry(.43,.71,.80,40,1,true),shadeMat);add(lamp,shade,0,3.52,0);
  const lip=add(lamp,K.tor(.707,.021,mat('#E4C59A')),0,3.12,0);lip.rotation.x=Math.PI/2;
  const lampLight=new T.PointLight('#FFBC79',0,10,1.3);add(lamp,lampLight,0,3.28,.16);
  const treeLight=new T.PointLight('#FFCC82',0,7.2,1.45);add(tree,treeLight,-.35,2.22,.39);
  await yieldForInput();
  // Register independent groups with the studio slot system.
  function portal(key,node,types){slots(key,node,types);return node;}
  const desk=place('desk');
  box(desk,4.81,.18,1.82,floorMaterial('#E4B67D'),0,1.67,0,.07);
  box(desk,4.43,.22,.12,C.walnut,0,1.49,-.70);
  for(const x of [-2.11,2.11])for(const z of [-.68,.68]){const leg=cylinder(desk,.084,.064,1.73,C.oak,x,.745,z);leg.rotation.z=-.035*Math.sign(x);}
  const chair=place('chair');
  cushion(chair,1.39,.19,1.32,C.oak,0,.96,0,.48);
  for(const x of [-1,1])for(const z of [-1,1]){
    const leg=cylinder(chair,.068,.052,.94,C.oak,x*.49,.47,z*.43);
    leg.rotation.z=.15*x;leg.rotation.x=-.13*z;
  }
  add(chair,tube([[-.52,.98,.45],[-.66,1.97,.55],[-.48,2.18,.59],[0,2.24,.62],[.48,2.18,.59],[.66,1.97,.55],[.52,.98,.45]],.069,C.oak));
  for(let i=-2;i<=2;i++)add(chair,tube([[.17*i,.99,.52],[.20*i,1.58,.57],[.23*i,2.21,.60]],.034,C.oak));
  const laptop=place('laptop',desk);
  box(laptop,1.35,.063,.90,'#CBC1B0',0,.035,0,.027);
  const lid=add(laptop,grp(),0,.08,-.415);lid.rotation.x=-.12;
  box(lid,1.36,.90,.065,'#414C49',0,.43,0,.03);
  const screenArt=K.tex(320,198,prints.forest);
  add(lid,K.plane(1.23,.73,screenArt,true),0,.44,.041);
  const keyboard=K.tex(280,85,(ctx)=>{
    ctx.fillStyle='#424545';for(let i=0;i<14;i++)for(let j=0;j<5;j++)ctx.fillRect(i*20,j*17,17,14);
  });
  add(laptop,K.plane(1.16,.39,keyboard,true),0,.067,-.105).rotation.x=-Math.PI/2;
  box(laptop,.45,.006,.223,'#A39A8D',0,.07,.249,.002);
  portal('laptop',laptop,['works']);
  const board=K.board(3.08,1.9,mat(C.oak),prints.cork);
  board.children[1].material=new T.MeshBasicMaterial({map:board.children[1].material.map});
  place('board',root,board);portal('cork',board,['about']);
  const piano=place('piano');
  box(piano,2.75,2.07,.70,'#51543B',0,1.20,-.15,.09);box(piano,2.85,.11,.83,'#626444',0,2.29,-.16,.04);
  box(piano,2.73,.12,.67,'#51543B',0,1.23,.44,.045);
  for(let i=0;i<25;i++){const x=-1.23+i*.102;
    box(piano,.099,.057,.44,'#EDE0C9',x,1.32,.48,.008);
    if([0,1,3,4,5].includes(i%7)&&i<24)box(piano,.061,.075,.25,'#353D37',x+.049,1.375,.39,.008);
  }
  for(const x of [-1.20,1.20])box(piano,.14,1.17,.20,'#4E5438',x,.66,.58,.049);
  box(piano,2.35,.033,.018,C.brass,0,1.82,.225,.006);
  portal('piano',piano,['hobbies']);
  const bench=place('bench');
  box(bench,1.43,.16,.78,'#51573C',0,.68,0);
  cushion(bench,1.52,.24,.86,C.cream,0,.85,0,.46);
  for(const x of [-.58,.58])for(const z of [-.29,.29])box(bench,.12,.70,.12,'#505336',x,.35,z);
  const map=K.board(1.97,1.59,mat(C.walnut),prints.travel);
  place('map',root,map);portal('map',map,['travel']);
  const cabinet=place('cabinet');
  for(const x of [-.85,.85])for(const z of [-.35,.35])cylinder(cabinet,.07,.055,.29,C.walnut,x,.145,z);
  box(cabinet,2.0,1.44,.10,floorMaterial('#BB885D'),0,.99,-.48);
  for(const x of [-.94,.94]) box(cabinet,.11,1.49,1.02,floorMaterial('#DCA66F'),x,.99,0);
  for(const y of [.32,.99,1.73])box(cabinet,2.01,.09,1.04,floorMaterial('#DCA66F'),0,y,0);
  const plant=place('plant');
  const pouf=place('pouf'),pillow=place('pillow'),rabbit=place('rabbit');
  cushion(pouf,1.85,1.02,1.85,C.cream,0,.52,0,.75);
  const embroidered=textile(520,414,prints.embroidered,.012);
  const floorPad=art.cushionPanel(1.50,1.14,.44,embroidered,.2).group;
  floorPad.rotation.x=-Math.PI/2+.09;add(pillow,floorPad,0,.25,0);
  for(const [key,w,d,h] of [['desk',5.5,2.6],['chair',1.95,1.85],['sofa',6.6,3.4],['table',4.15,3.76,.153],
      ['tree',3.7,3.6],['gifts',3,2.16],['piano',2.28,4.45],['bench',1.25,2],['cabinet',2.58,2.1],
      ['pouf',2.5,2.45,.098],['pillow',1.98,1.68,.098],['rabbit',1.40,1.18,.098],['plant',1.75,1.65]]) {
    const [x,,z]=WINTER_LAYOUT[key];shadow(x,z,w,d,h);
  }

  await yieldForInput();
  // Work desk, brass task light, paint brushes and the mantel above the corkboard.
  planter(plant,0,0,0,1.88,0,1446265608);
  const work=shelf('workShelf',5.00);
  planter(work,-2.01,0,.13,.93,2.58,285952132);
  standing(work,-1.24,0,.01,4,.82);
  const radio=add(work,grp(),.04,0,.04);
  box(radio,.94,.61,.42,'#9E582E',0,.32,0,.076);
  box(radio,.77,.29,.045,'#513827',0,.39,.21);
  for(let i=-8;i<=8;i++)box(radio,.019,.25,.008,'#C18E54',i*.043,.395,.237,.003);
  for(const x of [-.30,.30])ellipse(radio,.048,.048,.041,'#F0C283',x,.131,.24);
  box(radio,.24,.06,.01,C.brass,0,.138,.224);
  lantern(work,1.01,0,.06,1.05);
  const bird=add(work,grp(),1.89,.02,.03);
  ellipse(bird,.235,.16,.149,'#FFF4DA',0,.184,0);
  ellipse(bird,.139,.153,.128,'#FFF8E8',.17,.311,0);
  ellipse(bird,.056,.032,.041,'#E6AA52',.301,.304,.02);
  ellipse(bird,.015,.016,.01,'#45392A',.20,.342,.116);
  ellipse(bird,.145,.062,.085,'#FFF3DA',-.202,.23,0).rotation.z=-.55;
  for(const x of [-1.35,1.31]){
    box(desk,1.14,.35,1.04,floorMaterial('#D39C69'),x,1.383,.29,.046);
    ellipse(desk,.07,.044,.052,C.walnut,x,1.37,.841);
  }
  box(desk,.73,.74,.75,'#B88457',1.58,.29,.04);
  box(desk,.76,.20,.78,'#BF8D5B',1.58,.58,.04);
  box(desk,.113,.65,.016,'#D9AE7D',1.59,.30,.435);
  const task=add(desk,grp(),-1.96,1.77,-.22);
  task.name='deskLamp';
  cylinder(task,.252,.30,.104,C.walnut,0,.054,0);
  add(task,tube([[0,.07,0],[-.14,.46,0],[-.13,1.04,0],[.18,1.29,0],[.39,1.18,.045]],.038,'#985D2F'));
  cylinder(task,.10,.135,.115,C.brass,.39,1.14,.047);
  const shadeGlow=new T.MeshStandardMaterial({color:'#F4C081',emissive:'#FFAB38',emissiveIntensity:.27,side:T.DoubleSide});
  const dome=add(task,K.mesh(new T.SphereGeometry(.47,28,14,0,TAU,0,Math.PI*.5),shadeGlow),.38,.79,.07);
  dome.scale.y=.69;dome.rotation.z=.13;
  const taskBulb=ellipse(task,.144,.116,.144,amber,.41,.77,.09);
  const unlitBulb=new T.MeshStandardMaterial({color:'#DACDB7',roughness:.85});
  const taskGlow=warm(task,.42,.73,.13,.43,3);
  const taskIntensity=taskGlow.light.intensity;
  const coffee=add(desk,K.mug('#FFEDD0'),-1.27,1.80,.54);coffee.scale.setScalar(.67);
  cylinder(desk,.23,.20,.035,'#F4D7AA',-1.27,1.785,.54);
  cylinder(desk,.121,.121,.014,'#986246',-1.27,2.06,.54);
  cylinder(desk,.187,.151,.421,'#617443',1,1.99,.10);
  for(let i=0;i<7;i++){
    const a=i*2.4;
    const brush=add(desk,grp(),1+.06*Math.cos(a),2.12,.10+.06*Math.sin(a));
    brush.rotation.set(.24*Math.sin(a),0,.25*Math.cos(a));
    cylinder(brush,.021,.018,.35,covers[i%5],0,.12,0);
    ellipse(brush,.025,.062,.025,['#E77834','#54948D','#D13C2A','#EAB650'][i%4],0,.326,0);
  }
  for(let i=0;i<4;i++)volume(desk,1.79,1.77+i*.137,-.12,.67,.52,covers[(i+2)%5]).rotation.y=.09*Math.sin(i);
  for(const [x,y] of [[-1.04,.64],[-.13,.58],[.82,.66],[.40,-.40],[1.06,-.27]])ellipse(board,.046,.048,.041,C.brass,x,y,.102);

  await yieldForInput();
  // Forest print, snow globe, greenery and knotted cotton wall hanging.
  place('art',root,K.board(.98,1.26,mat(C.oak),prints.forest));
  const lower=shelf('lowerShelf',2.34),upper=shelf('upperShelf',2.34);
  globe(lower,-.71,.003,.054,.70);standing(lower,-.08,0,.012,5,.82);
  add(upper,K.board(.41,.56,mat(C.walnut),prints.botanical),-.55,.38,-.075).rotation.x=-.13;
  planter(upper,.68,0,.105,.82,1.75,1096094188);
  const hanging=place('macrame');
  add(hanging,tube([[-.56,0,0],[0,.58,-.03],[.56,0,0]],.022,C.linen));
  cylinder(hanging,.059,.059,1.31,C.walnut,0,0,0).rotation.z=Math.PI/2;
  for(let j=-7;j<=7;j++){
    const x=j*.066,h=1.96-Math.abs(j)*.10;
    const cord=add(hanging,grp(),x,0,0);
    add(cord,K.tor(.085,.027,mat('#F5D9A8'))).rotation.y=Math.PI/2;
    cylinder(cord,.028,.03,h,'#F6DCAE',0,-h/2,.024);
    for(let k=0;k<3;k++)ellipse(cord,.055,.078,.056,'#FFE5B9',0,-.69-k*.15+Math.abs(j)*.071,.067);
    cylinder(cord,.034,.058,.20,'#F1CF9D',0,-h,.03);
  }
  for(const side of [-1,1]) {
    ellipse(win,.106,.103,.10,C.oak,side*(ww/2+.43),wh/2+.30,.24);
  }
  const glazing=new T.MeshBasicMaterial({color:'#7286AE',transparent:true,opacity:.40,depthWrite:false});
  add(win,K.mesh(new T.PlaneGeometry(ww,wh),glazing),0,0,0).castShadow=false;
  berries(place('vase',table),.99);
  // A curved enamel print on the front of the mug.
  const snowflake=K.tex(120,120,(c,w,h)=>{
    c.translate(60,60);c.strokeStyle='#fff8d2';c.lineWidth=6;c.lineCap='round';
    for(let i=0;i<6;i++){c.rotate(TAU/6);c.beginPath();c.moveTo(0,0);c.lineTo(0,-52);
      c.moveTo(-12,-40);c.lineTo(0,-28);c.lineTo(12,-40);c.stroke();}
  });
  const enamel=new T.MeshBasicMaterial({map:snowflake,transparent:true,depthWrite:false});
  add(cup,K.mesh(new T.CylinderGeometry(.239,.223,.31,24,1,true,-.72,1.44),enamel),0,.237,0).castShadow=false;
  loop(table,1.614,.047,'#E4BA88',0,1.053,0);
  await yieldForInput();
  // The desk objects, piano trimmings and parcels belong to their own hover groups.
  doily(piano,2.39,.799,0,2.366,-.134);
  lantern(piano,-.71,2.38,-.14,.65);
  berries(add(piano,grp(),.77,2.38,-.14),.78,true);
  for(const x of [-.21,0,.21])box(piano,.096,.045,.32,C.brass,x,.21,.39,.02);
  box(piano,1.26,.064,.18,C.walnut,0,1.44,.372,.02);
  for(const side of [-1,1]){
    const page=add(piano,grp(),side*.257,1.81,.342);page.rotation.set(-.14,side*.14,0);
    box(page,.519,.668,.05,'#BE976F',0,0,0,.015);
    add(page,K.plane(.505,.65,K.tex(144,212,prints.score),true),0,0,.026);
    box(piano,.081,.15,.59,'#636440',side*1.33,1.34,.48);
    box(piano,.079,1.91,.086,'#6B714E',side*1.31,1.1,.185);
  }
  box(piano,2.86,.16,.82,'#4E5438',0,.122,-.11,.045);
  for(const x of [-.35,.35])ellipse(bench,.038,.014,.037,'#CFB591',x,.96,0);

  doily(cabinet,1.69,1.01,0,1.795,.027);
  globe(cabinet,-.09,1.79,-.04,1.10);
  standing(cabinet,.11,1.04,.175,4,.59);
  for(let i=0;i<3;i++)volume(cabinet,-.445,1.045+i*.134,.13,.71,.56,covers[i]);
  const wicker=textile(288,108,(c,w,h)=>{
    c.fillStyle='#895830';c.fillRect(0,0,w,h);
    for(let j=0;j<9;j++)for(let i=-1;i<13;i++){
      const x=i*24+(j%2)*12;
      c.fillStyle=(i+j)%2?'#D49B59':'#E1AF70';c.fillRect(x,j*12,22,10);
      c.fillStyle='#F1BD82';c.fillRect(x,j*12,21,3);
    }
  });
  box(cabinet,1.48,.52,.78,C.oak,0,.629,.10);
  add(cabinet,K.mesh(new T.PlaneGeometry(1.43,.47),wicker),0,.63,.494);
  box(cabinet,.32,.085,.013,'#765032',0,.727,.5);
  function matTop(parent,g,material,h) {
    const top=add(parent,K.mesh(g,material),0,h,0);
    top.castShadow=false;top.rotation.x=-Math.PI/2;
  }
  const floral=textile(1536,792,prints.floral,.010);
  floral.normalMap=art.fabric('linen','#F0DFC3').normalMap;floral.normalScale.set(.31,.31);
  matTop(flowerRug,new T.PlaneGeometry(10.41,floralDepth-.08),floral,.043);
  const binding=[],edgeMat=art.fabric('wool','#E4C9A3');
  for(const sign of [-1,1]){
    binding.push(art.cord([[-5.17,.041,sign*(floralDepth*.5-.055)],[0,.047,sign*(floralDepth*.5-.05)],[5.17,.041,sign*(floralDepth*.5-.055)]],.035,edgeMat,55));
    binding.push(art.cord([[sign*5.19,.041,-floralDepth*.5+.07],[sign*5.20,.045,0],[sign*5.19,.041,floralDepth*.5-.07]],.035,edgeMat,32));
  }
  art.mergeMeshes(flowerRug,binding);
  await yieldForInput();
  art.ropeRug(roundRug);
  const stuffedPouf=pouf.children[0];
  stuffedPouf.material=textile(768,384,(c,w,h)=>{
    c.fillStyle='#EEE0C4';c.fillRect(0,0,w,h);
    c.lineCap='round';c.lineJoin='round';
    for(let i=0;i<12;i++){
      const x=(i+.5)*w/12,space=w/12;
      for(const direction of [-1,1]){
        c.beginPath();c.moveTo(x+direction*space*.42,0);
        for(let row=0;row<4;row++){
          const y=row*h/4;
          c.quadraticCurveTo(x+direction*space*.40,y+h/20,x,y+h/8);
          c.quadraticCurveTo(x-direction*space*.40,y+h*.19,x-direction*space*.42,y+h/4);
          c.moveTo(x+direction*space*.42,y+h/4);
        }
        c.strokeStyle='#A6A5A3';c.lineWidth=6;c.stroke();
        c.strokeStyle='#CDD1CB';c.lineWidth=2;c.stroke();
      }
    }
    winterPrints(K,historicalRandom(223432043)).knit(c,w,h,8);
  },.013);
  for(const r of [.20,.35])loop(pouf,r,.014,'#B0B2AB',0,1.027,0);
  await yieldForInput();
  const lavender=art.fabric('plush','#A7B6D3'),creamPlush=art.fabric('plush','#F4DEBF');
  const pinkPlush=art.fabric('plush','#ECBBAA'),blueVelvet=art.fabric('plush','#5887A6');
  const faceInk=new T.MeshStandardMaterial({color:'#413632',roughness:.38});
  const buttonNose=new T.MeshStandardMaterial({color:'#CA806D',roughness:.68});
  function plushBall(rx,ry,rz,material,x,y,z,tilt=0){
    const m=ellipse(rabbit,rx,ry,rz,material,x,y,z);m.rotation.z=tilt;return m;
  }
  plushBall(.399,.476,.329,lavender,0,.48,0);
  plushBall(.474,.448,.392,lavender,0,1.033,.018);
  const plushSeams=[];
  for(const side of [-1,1]){
    const ear=art.surface(20,22,(u,v)=>{
      const a=TAU*u,t=v,w=.119*Math.pow(Math.max(.001,Math.sin(Math.PI*t)),.53);
      return [side*(.177+.066*t+.064*t*t)+w*Math.cos(a),1.29+.69*t,
        -.018+.065*Math.sin(t*Math.PI)-.052*t*t+w*.74*Math.sin(a)];
    });
    const earMat=lavender.clone();earMat.side=T.DoubleSide;add(rabbit,K.mesh(ear,earMat));
    const lining=art.surface(13,20,(u,v)=>{
      const a=.30+u*(Math.PI-.60),t=.12+.78*v,w=.119*Math.sin(Math.PI*t)**.53;
      const inset=.73*Math.sin(Math.PI*v)**.46*Math.cos(a);
      return [side*(.177+.066*t+.064*t*t)+w*inset,1.29+.69*t,
        -.018+.065*Math.sin(t*Math.PI)-.052*t*t+.005+w*.74*Math.sqrt(Math.max(.001,1-inset**2))];
    });
    const liningMat=pinkPlush.clone();liningMat.side=T.DoubleSide;add(rabbit,K.mesh(lining,liningMat));
    plushBall(.121,.235,.148,lavender,side*.326,.493,.057,side*.22);
    plushBall(.177,.197,.213,creamPlush,side*.232,.199,.221,side*.08);
    plushBall(.131,.137,.051,pinkPlush,side*.232,.198,.395);
    plushBall(.147,.102,.065,creamPlush,side*.102,.946,.371);
    plushBall(.043,.051,.031,faceInk,side*.186,1.094,.374);
    plushBall(.075,.057,.036,pinkPlush,side*.302,.981,.298);
    const wing=plushBall(.112,.078,.052,blueVelvet,side*.093,.706,.313,side*.29);
    wing.rotation.y=side*.16;
    plushSeams.push(art.cord([[0,.970,.433],[side*.053,.939,.430],[side*.090,.947,.425]],.009,art.fabric('plush','#9F7868'),9,4));
  }
  plushBall(.055,.045,.044,buttonNose,0,.992,.423);
  plushBall(.046,.058,.040,blueVelvet,0,.709,.356);
  plushBall(.145,.132,.128,creamPlush,.06,.36,-.317);
  art.mergeMeshes(rabbit,plushSeams);
  // Interlocking, drooping sprays overlap the underlying volume instead of ringing each tier with beads.
  for(const [tier,[base,height,radius]] of skirts.entries()){
    for(let row=0;row<2;row++){
      const count=Math.round((row?14:19)*radius);
      const t=row?.32:.12;
      for(let i=0;i<count;i++){
        const a=TAU*(i+.45*row)/count+tier*.72;
        const r=radius*(1.02-t*.89);
        const y=base+height*t+.052*Math.cos(5*a+tier);
        const frond=add(tree,K.mesh(bladeGeometry,mat(['#527047','#668153','#496745'][(i+tier+row)%3])),
          r*Math.cos(a),y,r*Math.sin(a));
        frond.rotation.order='YXZ';
        frond.rotation.y=Math.PI/2-a;
        frond.rotateX(2.60+.15*Math.sin(a*3));
        frond.scale.set(.20+.11*radius,.26+.12*radius,.36);
      }
    }
  }


  // Gentle local occlusion against the wainscot and contact shadows under small items.
  function wallShade(key,w,h) {
    const [x,y]=WINTER_LAYOUT[key];
    const shade=add(root,K.plane(w,h,groundShade,true),x+.07,y-.13,-5.621);
    shade.material.opacity=.85;shade.material.depthWrite=false;
  }
  for(const [key,w,h] of [['workShelf',6.1,.90],['upperShelf',3.5,.84],['lowerShelf',3.5,.94],
      ['macrame',1.5,2.5],['board',4.5,2.95],['wreath',2.83,2.83],['art',2.02,2.65]])wallShade(key,w,h);
  for(const [node,w,d] of [[cup,.88,.79],[books,1.24,.93],[phone,.72,.88],[table.getObjectByName('vase'),.77,.78]]) {
    const shade=add(table,K.plane(w,d,groundShade,true),node.position.x,1.084,node.position.z);
    shade.rotation.x=-Math.PI/2;shade.material.depthWrite=false;
  }
  await yieldForInput();
  // Batch opaque, grain-finished details inside one movable group at a time.
  // Exclude named child groups, glass, textiles, lights and animated materials.
  const detailMaterial=new T.MeshStandardMaterial({map:grain,roughness:1,vertexColors:true});
  function batchDetails(group){
    const parts=[];
    function collect(obj) {
      if(obj!==group && obj.name)return;
      if(obj.isMesh && obj.castShadow && obj.material.map===grain &&
          obj.material.side===T.FrontSide && obj!==finial && !obj.children.length)parts.push(obj);
      obj.children.forEach(collect);
    }
    collect(group);
    if(parts.length<6)return;
    const inverse=group.matrixWorld.clone().invert();
    const vertices=parts.reduce((n,m)=>n+m.geometry.attributes.position.count,0);
    const geo=new T.BufferGeometry();
    for(const name of ['position','normal','uv','color']){
      const dim=name==='uv'?2:3;
      geo.setAttribute(name,new T.BufferAttribute(new Float32Array(vertices*dim),dim));
    }
    const index=[], matrix=new T.Matrix4(), normal=new T.Matrix3(), vec=new T.Vector3();
    let start=0;
    for(const mesh of parts) {
      matrix.multiplyMatrices(inverse,mesh.matrixWorld);normal.getNormalMatrix(matrix);
      const g=mesh.geometry,a=g.attributes,count=a.position.count;
      for(let i=0;i<count;i++){
        const j=start+i;
        vec.fromBufferAttribute(a.position,i).applyMatrix4(matrix).toArray(geo.attributes.position.array,j*3);
        vec.fromBufferAttribute(a.normal,i).applyNormalMatrix(normal).toArray(geo.attributes.normal.array,j*3);
        if(a.uv)geo.attributes.uv.setXY(j,a.uv.getX(i),a.uv.getY(i));
        mesh.material.color.toArray(geo.attributes.color.array,j*3);
      }
      for(let i=0;i<(g.index?g.index.count:count);i++)index.push(start+(g.index?g.index.getX(i):i));
      start+=count;mesh.removeFromParent();
    }
    geo.setIndex(index);group.add(K.mesh(geo,detailMaterial));
  }
  root.updateMatrixWorld(true);
  snowGlobes.forEach(globe=>batchDetails(globe.object));
  parcelEffects.forEach(parcel=>batchDetails(parcel.lid));
  let batchStart=performance.now();
  for(const group of [chair,desk,laptop,board,books,phone,piano,bench,plant,cabinet,tree,
    ...gifts,wreath,sofa,lamp,work,upper,lower,hanging,cup,table.getObjectByName('vase'),
    rabbit,pouf,roundRug,win]){
    batchDetails(group);
    if(performance.now()-batchStart>14){
      await yieldForInput();
      batchStart=performance.now();
    }
  }


  await yieldForInput();
  const controls = new Map();
  let treeLevel=0, lampLevel=0, treeOverride=null, lampOverride=null;

  function bind(id,objects,activate) {
    const targets=[];
    objects.forEach((obj,index)=>obj.traverse(child=>{
      if(child.isMesh && child.material.visible && !child.userData.skipPick) {child.userData.roomAction=id;child.userData.part=index;targets.push(child);}
    }));
    controls.set(id,{targets,activate});
  }
  bind('tree',[tree],()=>{treeOverride=treeLevel>.01?0:1;lightLevel(lastLevel);});
  bind('lamp',[lamp],()=>{lampOverride=lampLevel>.01?0:1;lightLevel(lastLevel);});
  bind('gift', [gifts[1]],()=>{parcelEffects[1].toggle();return 'product-gift';});
  bind('gift-locked',[gifts[0],gifts[2]],()=> 'gift-locked');
  bind('globe',snowGlobes.map(globe=>globe.object),index=>snowGlobes[index].toggle());

  bind('deskLamp',[task],()=>{
    const on=!taskGlow.aura.visible;
    taskGlow.aura.visible=on;
    taskGlow.light.intensity=on?taskIntensity:0;
    shadeGlow.emissiveIntensity=on?.27:0;
    taskBulb.material=on?amber:unlitBulb;
  });

  let lastLevel=0;
  function useTimeLights() {
    treeOverride=lampOverride=null;
  }
  function lightLevel(level) {
    lastLevel=level;treeLevel=treeOverride ?? level;lampLevel=lampOverride ?? level;
    wireMaterial.emissiveIntensity=.59*treeLevel;
    treeLight.intensity=.60*treeLevel;lampLight.intensity=.63*lampLevel;
    treeBloom.strength.value=.75*treeLevel;windowBloom.strength.value=.56*level;
    bulbMat.emissiveIntensity=level*1.20;windowLight.intensity=level*.26;
    finial.material.emissive.setHex(0xffbf5d);finial.material.emissiveIntensity=treeLevel*.75;
    shadeMat.emissiveIntensity=.23*lampLevel;
  }
  const motion= !matchMedia('(prefers-reduced-motion: reduce)').matches;
  state.anim.push(time=>{
    haloGroups.forEach(u=>{u.moment.value=motion?time:0;});
    bulbs.forEach((m,i)=>{m.emissiveIntensity=treeLevel*(1+(motion?.13*Math.sin(time*.83+i*2.7):0));});
    const effectTime = motion ? time : 0;
    snowGlobes.forEach(globe=>globe.update(time));
    parcelEffects.forEach(parcel=>parcel.update(time));
    steam.children.forEach((wisp,i) => {
      const phase = (effectTime*.43 + (i+.5)/3) % 1;
      wisp.position.set((i-1)*.065 + Math.sin(phase*4+i)*.06,
        .10 + phase*.60, (i-1)*.035);
      wisp.scale.set(.19+phase*.20, .36+phase*.36, 1);
      wisp.material.opacity = .90*Math.sin(Math.PI*phase);
    });
  });
  const finishedMaterials=new Set();
  root.traverse(node=>{
    const material=node.material;
    if(!material?.isMeshStandardMaterial || finishedMaterials.has(material))return;
    finishedMaterials.add(material);
    material.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <output_fragment>', `
        vec3 excess=max(outgoingLight-vec3(.80),vec3(0.));
        outgoingLight=min(outgoingLight,vec3(.80)) + .20*(1.-exp(-excess/.20));
        #include <output_fragment>`);
    };
  });
  // Pick from the built room before adding the avatar or the outdoor environment.
  const pickSurfaces=[];
  root.traverse(o=>{
    if(o.isMesh && o.material.visible && o.material.depthWrite)pickSurfaces.push(o);
  });
  const windowOpening=add(win,new T.Mesh(new T.PlaneGeometry(ww,wh),new T.MeshBasicMaterial({visible:false,side:T.DoubleSide})));
  pickSurfaces.push(windowOpening);
  const seats={sofa,chair,bench};
  for(const [object,seat] of [[sofa,'sofa'],[chair,'chair'],[bench,'bench'],[piano,'bench']]){
    object.traverse(child=>{if(child.isMesh)child.userData.roomSeat=seat;});
  }
  const walking={
    seats,
    floor:{left:-8.20,right:8.15,back:-5.64,front:5.70},
    blockers:[desk,chair,sofa,table,lamp,tree,...gifts,piano,bench,cabinet,plant,pouf,pillow,rabbit],
    pickSurfaces,
    surfaceHeight(x,z) {
      const rect=Math.min(5.25-Math.abs(x-flowerRug.position.x),floralDepth/2-Math.abs(z-flowerRug.position.z));
      const circle=3.05-Math.hypot(x-roundRug.position.x,z-roundRug.position.z);
      const smooth=edge=>{const q=Math.max(0,Math.min(1,(edge+.08)/.16));return q*q*(3-2*q);};
      return .016+Math.max(.072*smooth(rect),.126*smooth(circle));
    }
  };
  return {walking,useTimeLights,lightLevel,haloScale(pixelsPerUnit){haloGroups.forEach(u=>{u.sizing.value=pixelsPerUnit;});},targets:[...controls.values()].flatMap(o=>o.targets),activate(hit){
    const action=controls.get(hit.userData.roomAction);if(!action)return false;
    return action.activate(hit.userData.part) ?? true;
  },
  setProductPanelOpen(open){parcelEffects[1].setPanelOpen(open);},
  closeFeaturedGift(){parcelEffects[1].setOpen(false);parcelEffects[1].setPanelOpen(false);}
  };
}
