/* Outdoor geometry stays in room coordinates. Time and weather only update uniforms and lights. */
const OutdoorEnvironment = (() => {
  const halfTurn = Math.PI, turn = 2*Math.PI;
  const presets = {
    day: {
      top:'#88AEE5', middle:'#ABC6EF', horizon:'#C9DCF6', cloud:'#E9E8E2',
      snow:'#E3E5F8', shade:'#96A9D2', pine:'#526B55', pineShade:'#354F4C',
      ridge:'#BCD1F2', ridgeShade:'#9FB8E1', fog:'#BCD1EF', fogDensity:.038,
      ambient:'#FFF4EF', ambientPower:.73, key:'#FFEADA', keyPower:.53,
      sun:[-8,17,10], star:0, lamp:.74, window:1, exterior:.26, shadow:.60,
      exposure:1, snowLevel:'moderate'
    },
    sunset: {
      top:'#A49EBC', middle:'#D2B6C4', horizon:'#EDD0C2', cloud:'#ECDBD1',
      snow:'#E5D3C8', shade:'#AEA6C0', pine:'#796E63', pineShade:'#434F52',
      ridge:'#C1A8BC', ridgeShade:'#9087A8', fog:'#CFC1CE', fogDensity:.043,
      ambient:'#FFF1E5', ambientPower:.72, key:'#FFDBBC', keyPower:.45,
      sun:[-17,10,6], star:.02, lamp:.82, window:.65, exterior:.44, shadow:.76,
      exposure:1, snowLevel:'light'
    },
    night: {
      top:'#1D2A42', middle:'#334059', horizon:'#566078', cloud:'#454E63',
      snow:'#8C9DB5', shade:'#505E78', pine:'#486065', pineShade:'#293F44',
      ridge:'#59667F', ridgeShade:'#46546C', fog:'#515D73', fogDensity:.043,
      ambient:'#F8E4D0', ambientPower:.62, key:'#FFE1BD', keyPower:.32,
      sun:[-7,14,11], star:1, lamp:1, window:1, exterior:1, shadow:.61,
      exposure:.97, snowLevel:'moderate'
    }
  };
  function rng(seed) {
    return () => { seed=(Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296; };
  }
  function smooth(a,b,x) { const t=Math.min(1,Math.max(0,(x-a)/(b-a))); return t*t*(3-2*t); }
  // All terrain consumers, including falling flakes and footprints, sample this same height field.
  function groundHeight(x,z) {
    const edge=Math.max(Math.abs(x)-8.26,Math.abs(z)-5.80);
    const open=smooth(.05,6,edge);
    const roll=.32*Math.sin(x*.33+z*.16)+.25*Math.cos(z*.38-x*.12)+.20*Math.sin(x*.23-z*.43);
    const width=Math.hypot(x,z);
    const trailX=-3.77-.40*(z-6.48)/.44+1.24*Math.sin((z-6.48)*.19/.44);
    const trail=smooth(5.8,7.4,z)*(1-smooth(19,24,z))*Math.exp(-((x-trailX)**2)/1.4);
    return -.43 - trail*.13 + open*(.22+roll + smooth(14,44,width)*(1.16+.63*Math.sin(z*.14)+.57*Math.cos(x*.18)));
  }
  function fromView(lateral,depth) {
    return [.86*lateral+.51*depth,.51*lateral-.86*depth];
  }

  function TimeOfDayController(T) {
    const frames={};
    for(const [name,values] of Object.entries(presets)) {
      const frame={};
      for(const [k,v] of Object.entries(values)) {
        if(k==='snowLevel') continue;
        frame[k]=Array.isArray(v)?new T.Vector3(...v):typeof v==='string'?new T.Color(v):v;
      }
      frames[name]=frame;
    }
    function copy(frame){return Object.fromEntries(Object.entries(frame).map(([k,v])=>[k,v.clone?v.clone():v]));}
    const initial='sunset';
    const current=copy(frames[initial]);
    let start=copy(current), target=frames[initial], elapsed=2.6, name=initial;
    return {current, get name(){return name;}, set(next){
      if(!frames[next]||next===name)return;
      start=copy(current);target=frames[next];elapsed=0;name=next;
    }, step(dt){
      if(elapsed>=2.6)return;
      elapsed=Math.min(2.6,elapsed+dt);const w=smooth(0,2.6,elapsed);
      for(const k of Object.keys(target)){
        if(typeof target[k]==='number')current[k]=start[k]+(target[k]-start[k])*w;
        else current[k].copy(start[k]).lerp(target[k],w);
      }
    }};
  }

  const noiseGLSL=`
    float hash2(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
    float noise2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x),mix(hash2(i+vec2(0,1)),hash2(i+1.),f.x),f.y);}
  `;
  function SkyEnvironment(T,scene,current) {
    const cloudArt=new T.TextureLoader().load('media/winter-cloud.webp');
    const uniforms={cloudArt:{value:cloudArt},topTone:{value:current.top},midTone:{value:current.middle},horizonTone:{value:current.horizon},cloudTone:{value:current.cloud},stellar:{value:0},time:{value:0},skyBasis:{value:new T.Matrix3()},skyAspect:{value:1}};
    const sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
      side:T.DoubleSide,depthTest:false,depthWrite:false,uniforms,
      vertexShader:`uniform mat3 skyBasis;uniform float skyAspect;varying vec3 rayDir;void main(){rayDir=skyBasis*vec3(position.x*skyAspect*.53,position.y*.54,-1.);gl_Position=vec4(position.xy,1.,1.);}`,
      fragmentShader:`uniform sampler2D cloudArt;uniform vec3 topTone,midTone,horizonTone,cloudTone;uniform float stellar,time;varying vec3 rayDir;
      ${noiseGLSL}
      void main(){
        vec3 d=normalize(rayDir);
        float h=max(0.,d.y);vec3 col=mix(horizonTone,midTone,smoothstep(-.068,.075,h));col=mix(col,topTone,smoothstep(.022,.265,h));
        vec2 p=d.xz/max(.046,d.y+.070);p.x+=time*.004;
        float bank=noise2(p*vec2(.55,.85))*.62+noise2(p*vec2(1.51,2.04))*.26+noise2(p*3.6)*.12;
        float clouds=smoothstep(.59,.66,bank)*smoothstep(.012,.07,d.y)*(1.-.46*stellar);
        col=mix(col,cloudTone,clouds*.12);
        float az=atan(d.x,d.z);
        vec2 cloudUV=vec2(fract(az*1.9+time*.0008+.33), (d.y-.052)/.127);
        float strip=floor(az*1.9+time*.0008+.33);
        cloudUV.y+=.25*sin(strip*4.31);cloudUV.x=cloudUV.x*1.4-.2;
        vec4 cloudPaint=texture2D(cloudArt,clamp(cloudUV,0.,1.));
        float inside=step(0.,cloudUV.x)*step(cloudUV.x,1.)*step(0.,cloudUV.y)*step(cloudUV.y,1.);
        col=mix(col,cloudTone*(.91+.09*cloudPaint.r),inside*cloudPaint.a*(.44-.24*stellar));
        vec2 s=vec2(atan(d.x,d.z),asin(d.y))*120.;
        float stars=smoothstep(.992,.999,hash2(floor(s)))*(1.-smoothstep(.035,.13,length(fract(s)-.5)));
        col+=vec3(.62,.60,.53)*stars*stellar*smoothstep(.05,.24,h);
        col+=(hash2(gl_FragCoord.xy)-.5)*.012;
        gl_FragColor=vec4(col,1.);
      }`
    }));
    sky.renderOrder=-100;sky.frustumCulled=false;scene.add(sky);
    return (camera,t)=>{camera.updateMatrixWorld();uniforms.skyBasis.value.setFromMatrix4(camera.matrixWorld);uniforms.skyAspect.value=camera.right/camera.top;uniforms.time.value=t;uniforms.stellar.value=current.star;};
  }

  function LightingManager(T,current,hemi,sun) {
    const direction=new T.Vector3();
    const uniform={sunDir:{value:direction},snowLight:{value:current.snow},snowDark:{value:current.shade},
      forestLight:{value:current.pine},forestDark:{value:current.pineShade},farLight:{value:current.ridge},farDark:{value:current.ridgeShade},
      mist:{value:current.fog},density:{value:current.fogDensity},lamplight:{value:0},shadowStrength:{value:current.shadow},exposure:{value:1},windowGlow:{value:0}};
    function update(){
      direction.copy(current.sun).normalize();sun.position.copy(direction).multiplyScalar(32);
      hemi.color.copy(current.ambient);hemi.intensity=current.ambientPower;
      sun.color.copy(current.key);sun.intensity=current.keyPower;
      uniform.density.value=current.fogDensity;uniform.lamplight.value=current.exterior;
      uniform.shadowStrength.value=current.shadow;uniform.exposure.value=current.exposure;uniform.windowGlow.value=current.window;
    }
    update();
    const materialCache=new Map();
    function material(kind,color='#ffffff') {
      const key=kind+'-'+color;if(materialCache.has(key)) return materialCache.get(key);
      const m=new T.MeshLambertMaterial({color});
      m.customProgramCacheKey=()=>kind;
      m.onBeforeCompile=shader=>{
        Object.assign(shader.uniforms,uniform);
        shader.vertexShader='varying vec3 landscapePos;\n'+shader.vertexShader.replace('#include <project_vertex>',`
          vec4 worldVertex=vec4(transformed,1.);
          #ifdef USE_INSTANCING
            worldVertex=instanceMatrix*worldVertex;
          #endif
          landscapePos=(modelMatrix*worldVertex).xyz;
          #include <project_vertex>`);
        const colors={
          snow:'vec3 bright=snowLight, dark=snowDark;',
          pine:'vec3 bright=forestLight,dark=forestDark;',
          ridge:'vec3 bright=farLight,dark=farDark;',
          summit:'vec3 bright=mix(snowLight,farLight,.34),dark=mix(snowDark,farDark,.55);',
          wood:'vec3 bright=diffuseColor.rgb*mix(vec3(1.03,.98,.92),snowLight,.47),dark=diffuseColor.rgb*mix(vec3(.37,.42,.50),snowDark*.69,.55);',
          glass:'vec3 bright=mix(vec3(.56,.70,.75),vec3(1.,.73,.32),windowGlow),dark=bright*.95;'
        }[kind];
        shader.fragmentShader=`uniform vec3 sunDir,snowLight,snowDark,forestLight,forestDark,farLight,farDark,mist;
          uniform float density,lamplight,shadowStrength,exposure,windowGlow;
          varying vec3 landscapePos;\n`+shader.fragmentShader
          .replace('#include <shadowmap_pars_fragment>', '#include <shadowmap_pars_fragment>\n#include <shadowmask_pars_fragment>')
          .replace('#include <output_fragment>',`
            ${colors}
            float nd=dot(normal,normalize((viewMatrix*vec4(sunDir,0.)).xyz));
            float lit=smoothstep(-.48,.96,nd)*mix(1.,getShadowMask(),shadowStrength);
            vec3 ink=mix(dark,bright,lit);
            ${kind==='snow'||kind==='pine'||kind==='summit'||kind==='ridge'?'ink*=diffuseColor.rgb;':''}
            vec2 paper=landscapePos.xz+landscapePos.y*vec2(.39,-.62);
            ink+=.0035*sin(paper.x*2.8+sin(paper.y*3.1));
            ${kind==='snow'?`
              vec2 p=landscapePos.xz;
              float trailI=(p.y-6.48)/.44;
              float trailX=-3.77-.40*trailI+1.24*sin(trailI*.19);
              float footpath=exp(-(p.x-trailX)*(p.x-trailX)/.61)*smoothstep(5.85,7.,p.y)*(1.-smoothstep(19.,23.,p.y));
              ink=mix(ink,snowDark,.17*footpath);
              float undulation=.5+.5*sin(.28*p.x+.37*p.y+1.3*sin(.17*p.y));
              ink=mix(ink,snowDark,.11*undulation*undulation);
              float pool=.80*exp(-dot((p-vec2(9.4,.2))*vec2(.42,.31),(p-vec2(9.4,.2))*vec2(.42,.31)))
                +.82*exp(-dot(p-vec2(-7.95,6.58),p-vec2(-7.95,6.58))*.20);
              ink=mix(ink,vec3(.99,.77,.48),min(.70,pool*lamplight));
            `:''}
            float range=length(landscapePos.xz);
            float haze=1.-exp(-density*max(0.,range-8.));
            ${kind==='glass'?'haze*=.52;':''}
            outgoingLight=mix(ink*exposure,mist,min(.77,haze));
            #include <output_fragment>`);
      };
      materialCache.set(key,m);return m;
    }
    return {material,update};
  }

  // Batch repeated trees, boulders, rails and cabin details by geometry and material.
  function Batches(T,root) {
    const sets=new Map(), dummy=new T.Object3D();
    return {put(geo,material,x,y,z,sx,sy,sz,rx=0,ry=0,rz=0,tint=1,cast=true){
      const k=geo.uuid+material.uuid+cast;
      if(!sets.has(k))sets.set(k,{geo,material,cast,objects:[]});
      dummy.position.set(x,y,z);dummy.scale.set(sx,sy,sz);dummy.rotation.set(rx,ry,rz);dummy.updateMatrix();
      sets.get(k).objects.push([dummy.matrix.clone(),tint]);
    },finish(){
      const c=new T.Color();
      for(const {geo,material,cast,objects} of sets.values()){
        const mesh=new T.InstancedMesh(geo,material,objects.length);
        objects.forEach(([matrix,tint],i)=>{mesh.setMatrixAt(i,matrix);mesh.setColorAt(i,c.setRGB(tint,tint,tint));});
        mesh.castShadow=cast;mesh.receiveShadow=true;mesh.frustumCulled=false;root.add(mesh);
      }
    }};
  }

  function SnowTerrain(T,root,mat) {
    const g=new T.PlaneGeometry(77,77,96,96);g.rotateX(-halfTurn/2);
    const p=g.attributes.position;
    for(let i=0;i<p.count;i++)p.setY(i,groundHeight(p.getX(i),p.getZ(i)));
    g.computeVertexNormals();const mesh=new T.Mesh(g,mat('snow'));mesh.receiveShadow=true;root.add(mesh);
  }

  function pineSkirt(T,snow,seed,detail) {
    // Snow drapes follow the same branch tips as the foliage, with a wavy, overhanging lip.
    const sides=detail?36:26;
    const profile=snow?[[.17,.12],[.14,.65],[.20,.88],[.30,.93],[.44,.77],[.69,.48],[.93,.22],[1,.045]]:
      [[.10,.08],[.02,.62],[.07,.94],[.16,1],[.26,.84],[.57,.53],[.81,.26],[.99,.028]];
    
    const xyz=[],idx=[];
    for (const [height,radius] of profile) for(let n=0;n<=sides;n++){
      const a=n*turn/sides, wave=5*a+seed+.80*Math.sin(2*a+.4);
      const tip=.5+.5*Math.cos(wave), tip2=.5+.5*Math.sin(3*a-.52);
      const r=radius*(.96+.09*Math.sin(3*a+seed)+.06*Math.cos(2*a-seed))
        *(1+(.21*tip-.08)*Math.pow(1-height,1.5));
      const h=height-(snow?.14:.27)*Math.pow(tip,1.7)*(1-height)**2+.065*tip2*(1-height);
      xyz.push(r*Math.cos(a)+.08*height*height,h,r*Math.sin(a)-.035*height);
    }
    for(let j=0;j<profile.length-1;j++)for(let k=0;k<sides;k++){const a=j*(sides+1)+k,b=a+sides+1;idx.push(a,b,a+1,a+1,b,b+1);}
    // Broad outstretched branch fans break up the cone silhouettes on nearby trees.
    if(detail){
      for(let branch=0;branch<6;branch++){
        const a=turn*branch/6+.24*Math.sin(branch*3.7),width=.20+.04*Math.cos(branch*2.9);
        const length=.94+.13*Math.sin(branch*3.8);
        const start=xyz.length/3;
        for(let j=0;j<5;j++)for(let k=0;k<5;k++){
          const t=j/4,v=k/2-1, arc=a+.10*t, tip=t*t;
          const r=(.42+t*.67)*length*(snow?.90:1);
          const across=width*Math.sin(Math.PI*(.11+.87*t))*v;
          const y=.40*(1-t)-.04*tip-.10*v*v*(1-tip)+(snow?.095:0);
          xyz.push(r*Math.cos(arc)-across*Math.sin(arc),y,r*Math.sin(arc)+across*Math.cos(arc));
        }
        for(let j=0;j<4;j++)for(let k=0;k<4;k++){
          const x=start+j*5+k;idx.push(x,x+1,x+5,x+1,x+6,x+5);
        }
      }
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setIndex(idx);g.computeVertexNormals();return g;
  }
  function PineForest(ctx) {
    const {T,batch,mat,rnd,trunk,accents,mobile}=ctx;
    const pairs=[true,false].map(detail=>[pineSkirt(T,false,.72,detail),pineSkirt(T,true,.72,detail)]);
    function plant(x,z,height,angle,far=false) {
      const lowDetail=far || (mobile && Math.hypot(x,z)>18);
      const y=groundHeight(x,z)-.03, stack=lowDetail?4:5, shape=pairs[lowDetail?1:0],w=height*(.245+.048*rnd());
      const tone=.90+rnd()*.10;
      if(!far)batch.put(trunk,mat('wood','#755A48'),x,y+height*.21,z,height*.047,height*.45,height*.047,0,angle,0,.89);
      for(let i=0;i<stack;i++){
        const ratio=i/(stack-1),base=height*(.12+.67*ratio),h=height*((far?.40:.38)-.16*ratio);
        const r=w*(1-.68*ratio),rotation=angle+i*1.79;
        batch.put(shape[0],mat('pine'),x,y+base,z,r,h,r,0,rotation,0,tone*(.89+.11*ratio),!far);
        batch.put(shape[1],mat('snow'),x,y+base,z,r,h,r,0,rotation,0,.925+ratio*.075,!far);
      }
    }
    // Keep the open sides of the dollhouse clear throughout the allowed orbit.
    const heroTrees=[[-10.7,-4.5,4.2],[-11.9,-7.8,3.2],[10.8,3.0,3.35],[12.3,1.0,2.3]];
    heroTrees.forEach(([x,z,h],i)=>{
      plant(x,z,h,rnd()*turn);
      if(i!==0 && i!==2)return;
      for(let j=0;j<35;j++){
        const f=j/34,y=h*(.20+.65*f),a=turn*f*3.5+.54,r=h*(.275-.217*f);
        accents.push([x+Math.cos(a)*r,groundHeight(x,z)+y,z+Math.sin(a)*r,.078]);
      }
    });
    // Individual copses bracket the room and leave a clearing along the window sightline.
    const copses=[[-14,12,3],[-5,23,2],[8,18,4],[18,13,3],[2,29,3],
      [-21,19,2],[19,24,3],[-20,27,3],[12,29,2]];
    for(const [side,depth,count] of copses)for(let i=0;i<count;i++){
      const [x,z]=fromView(side+(rnd()-.5)*4.3,depth+(rnd()-.5)*4.1);
      plant(x,z,2.35+rnd()*1.55,rnd()*turn,true);
    }
  }

  function DistantLandscape(ctx) {
    const {T,root,mat}=ctx;
    // Concentric ridge meshes have continuous silhouettes even when the camera turns.
    for(let layer=1;layer<3;layer++){
      const pos=[],indices=[],tops=[],n=192, radius=[42,35,29][layer];
      for(let i=0;i<=n;i++){
        const a=i*turn/n, v=layer*2.7;
        const peak=5.2*Math.sin(a*3+v)+3.4*Math.sin(a*7+.7+v)+1.65*Math.cos(a*11+v)+.7*Math.sin(a*21+v);
        const y=([0,1.45,.73][layer]+peak*[0,.095,.055][layer]);
        tops.push([y,radius+2.7*Math.sin(a*9+v)]);
      }
      for(let ring=0;ring<4;ring++)for(let i=0;i<=n;i++){
        const a=i*turn/n,v=layer*2.7,[h,r]=tops[i];
        const dist=r+[1.5,0,-1.8,-4.2][ring],ht=[h-.7,h,h-1.0-.50*Math.sin(a*21+v),-1.4][ring];
        pos.push(Math.cos(a)*dist,ht,Math.sin(a)*dist);
      }
      const geo=new T.BufferGeometry();
      for(let j=0;j<3;j++){const start=indices.length;
        for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;indices.push(a,a+1,b,a+1,b+1,b);}
        geo.addGroup(start,indices.length-start,j<2 && layer<2?0:1);
      }
      geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(indices);geo.computeVertexNormals();
      const rock=mat('ridge'), cap=mat('summit');rock.side=cap.side=T.DoubleSide;
      root.add(new T.Mesh(geo,[cap,rock]));
    }
  }
  function paintedRidgeline(T,root,current) {
    // Distant relief uses a small cutout of the supplied daytime mountain painting.
    // Its silhouette and brushwork stay fixed; only the atmospheric palette changes.
    const tex=new T.TextureLoader().load('media/winter-ridgeline.webp');
    tex.wrapS=T.MirroredRepeatWrapping;
    const uniforms={art:{value:tex},rock:{value:current.ridgeShade},summit:{value:current.ridge},mistColor:{value:current.fog}};
    const m=new T.ShaderMaterial({side:T.BackSide,transparent:true,depthWrite:false,uniforms,
      vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`uniform sampler2D art;uniform vec3 rock,summit,mistColor;varying vec2 v;
      void main(){vec4 ink=texture2D(art,vec2(v.x*7.+.41,v.y));
        float l=dot(ink.rgb,vec3(.28,.55,.17));
        float white=smoothstep(.54,.92,l);
        vec3 c=mix(rock*.91,summit,white);c=mix(c,mistColor,.63);
        gl_FragColor=vec4(c,ink.a*smoothstep(0.,.065,v.y));}`
    });
    const mountains=new T.Mesh(new T.CylinderGeometry(39,39,4.35,164,1,true),m);
    mountains.position.y=1.35;mountains.renderOrder=-20;root.add(mountains);
  }
  function ChimneySmoke(T,root,positions,K) {
    const texture=K.tex(64,64,(ctx,w,h)=>{
      const fill=ctx.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
      fill.addColorStop(0,'rgba(244,231,217,.55)');fill.addColorStop(.49,'rgba(246,235,227,.37)');fill.addColorStop(1,'rgba(255,250,241,0)');
      ctx.fillStyle=fill;ctx.fillRect(0,0,w,h);
    });
    const streams=positions.map(()=>Array.from({length:5},()=>{
      const sprite=new T.Sprite(new T.SpriteMaterial({map:texture,transparent:true,depthWrite:false}));root.add(sprite);return sprite;
    }));
    return (t,night)=>{
      streams.forEach((puffs,i)=>puffs.forEach((p,j)=>{
        const q=(t*.105+j/puffs.length+i*.27)%1,v=positions[i];
        p.position.set(v.x+q*q*1.9+.12*Math.sin(q*8),v.y+q*3.6,v.z+q*.34);
        p.scale.setScalar((.42+1.10*q)*v.scale);p.material.opacity=(.54-.13*night)*Math.sin(q*halfTurn);
      }));
    };
  }
  function villageAndTracks(ctx) {
    const {K,T,root,batch,mat,rnd,round,stone,trunk}=ctx;
    const cedar=mat('wood','#9B6C50'),beam=mat('wood','#72503F'),snow=mat('snow');
    const warmGlass=mat('glass'), coal=mat('wood','#5F5650'), smokes=[];
    function beamBetween(a,b,r,m) {
      const from=new T.Vector3(...a),to=new T.Vector3(...b);
      const axis=to.clone().sub(from),mid=from.lerp(to,.5);
      const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),axis.clone().normalize());
      const rot=new T.Euler().setFromQuaternion(q);
      batch.put(trunk,m,mid.x,mid.y,mid.z,r,axis.length(),r,rot.x,rot.y,rot.z);
    }
    function soft(x,y,z,w,h,d,m,ry=0,tint=1,geo=stone) {
      batch.put(geo,m,x,y,z,w,h,d,0,ry,0,tint);
    }
    function snowBank(x,z,w,h,d,angle) {
      soft(x,groundHeight(x,z)-h*.25,z,w,h,d,snow,angle, .997);
    }
    function snowStone(x,z,s) {
      const y=groundHeight(x,z),a=rnd()*turn;
      soft(x,y+.10*s,z,s*.90,s*.49,s*.68,mat('wood','#8D8683'),a);
      soft(x-.03*s,y+.30*s,z,s*.92,s*.37,s*.70,snow,a);
    }
    function twigs(x,z,h,berries) {
      const y=groundHeight(x,z),tw=mat('wood',berries?'#946B5A':'#7C6E69');
      const branches=berries?4:7;
      for(let i=0;i<branches;i++){
        const a=i*2.39+.3, r=h*(.20+.25*rnd()), end=[x+Math.cos(a)*r,y+h*(.55+.45*rnd()),z+Math.sin(a)*r];
        const joint=berries?[x+(end[0]-x)*.35,y+h*.40,z+(end[2]-z)*.25]:
          [x+.06*h*Math.sin(i*.38),y+h*(.28+.065*i),z+.045*h*Math.cos(i*.32)];
        beamBetween([x,y,z],joint,h*(berries?.019:.030),tw);beamBetween(joint,end,h*.014,tw);
        const fork=[end[0]+h*.13*Math.cos(a+1),end[1]-.07*h,end[2]+h*.10*Math.sin(a+1)];
        beamBetween(joint,fork,h*.011,tw);
        if(berries){for(const k of [end,fork])soft(...k,.075,.091,.069,mat('wood','#B45C4D'));}
        else{
          const tip=[end[0]+h*.10*Math.cos(a),end[1]+h*.18,end[2]+h*.07*Math.sin(a)];
          beamBetween(end,tip,h*.008,tw);
          beamBetween([joint[0],joint[1]+h*.022,joint[2]],[end[0],end[1]+h*.02,end[2]],h*.021,snow);
        }
      }
    }
    const box=K.rbox(1,1,1,'#ffffff',.045).geometry;
    function cottage(l,d,height,heading){
      const [x,z]=fromView(l,d), y=groundHeight(x,z)+.13, scale=height/4.5;
      const c=Math.cos(heading),s=Math.sin(heading);
      const point=(lx,ly,lz)=>[x+(lx*c+lz*s)*scale,y+ly*scale,z+(-lx*s+lz*c)*scale];
      function cube(lx,ly,lz,w,h,depth,m,rz=0){
        const v=point(lx,ly,lz);
        // Compose rather than adding Euler angles on the sloping roof.
        const q0=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),heading);
        const q1=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),rz);
        const rot=new T.Euler().setFromQuaternion(q0.multiply(q1));
        batch.put(box,m,...v,w*scale,h*scale,depth*scale,rot.x,rot.y,rot.z);
      }
      cube(0,1.25,0,4.5,2.62,3.75,cedar);
      const face=new T.Shape();face.moveTo(-2.25,0);face.lineTo(2.25,0);face.lineTo(0,1.63);face.closePath();
      const gable=new T.ExtrudeGeometry(face,{depth:3.74,bevelEnabled:false});const tri=new T.Mesh(gable,cedar);
      tri.position.set(...point(0,2.53,-1.87));tri.scale.setScalar(scale);tri.rotation.y=heading;root.add(tri);
      for(const side of [-1,1]){
        const rotation=side*-.62;
        cube(side*1.25,3.35,0,3.45,.21,4.44,beam,rotation);
        cube(side*1.25,3.54,0,3.52,.34,4.5,snow,rotation);
        for(let j=0;j<6;j++){const v=point(side*2.57,2.53,-1.9+j*.72);
          soft(...v,.20*scale,(.14+.06*rnd())*scale,.44*scale,snow,heading);}
      }
      cube(.12,1.13,1.91,.89,2.11,.09,beam);
      for(const [wx,wy,w,h] of [[-1.28,1.52,1.05,1],[1.38,1.52,.89,.95],[0,3.0,.58,.58]]){
        cube(wx,wy,1.91,w+.18,h+.18,.13,beam);
        cube(wx,wy,2.00,w,h,.045,warmGlass);
        cube(wx,wy,2.05,.063,h,.055,beam);cube(wx,wy,2.05,w,.055,.055,beam);
        cube(wx,wy-h/2-.07,2.04,w+.24,.09,.21,snow);
      }
      cube(-.98,4.06,-.78,.48,1.43,.52,beam);cube(-.98,4.78,-.78,.61,.19,.65,snow);
      for(let i=0;i<3;i++)cube(.12,.13+i*.11,2.56-i*.19,1.32,.24,.52,snow);
      for(const side of [-1,1])for(let i=0;i<11;i++){
        const f=(i+.5)/11, position=point(side*f*2.57,4.27-f*1.87,2.23);
        ctx.accents.push([...position,.12*scale]);
      }
      const [cx,cy,cz]=point(-.98,4.88,-.78);smokes.push({x:cx,y:cy,z:cz,scale});
      return [x,z];
    }
    const villageCabin=cottage(-9.22,23.5,1.91,-.27);
    // Warm pools and lantern halos are local, depth-tested billboards.
    const glow=K.tex(96,96,(c,w,h)=>{
      const g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,'rgba(255,217,144,.96)');g.addColorStop(.20,'rgba(255,190,103,.48)');g.addColorStop(.60,'rgba(255,170,72,.09)');g.addColorStop(1,'rgba(255,170,72,0)');c.fillStyle=g;c.fillRect(0,0,w,h);
    });
    const halos=[],pools=[];
    function lantern(x,z,h) {
      const y=groundHeight(x,z),white=mat('glass');
      batch.put(trunk,beam,x,y+h*.46,z,.069,h*.9,.069);
      batch.put(box,white,x,y+h,z,.28,.37,.28);
      for(const i of [-1,1])for(const j of [-1,1])batch.put(box,coal,x+i*.14,y+h,z+j*.14,.031,.40,.031);
      batch.put(box,coal,x,y+h-.21,z,.37,.09,.37);
      batch.put(stone,coal,x,y+h+.22,z,.28,.15,.28);
      batch.put(stone,snow,x,y+h+.29,z,.25,.10,.25);
      const b=new T.Sprite(new T.SpriteMaterial({map:glow,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));b.scale.setScalar(1.7);b.position.set(x,y+h,z);root.add(b);halos.push(b);
    }
    function lightPool(x,z,w) {
      const m=new T.MeshBasicMaterial({map:glow,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
      const g=new T.PlaneGeometry(w,w*.72,12,12);g.rotateX(-halfTurn/2);
      const a=g.attributes.position;for(let i=0;i<a.count;i++){const px=a.getX(i)+x,pz=a.getZ(i)+z;a.setXYZ(i,px,groundHeight(px,pz)+.045,pz);}
      const o=new T.Mesh(g,m);root.add(o);pools.push(m);
    }
    lightPool(villageCabin[0],villageCabin[1]+.9,2.7);
    lantern(-7.95,6.58,1.28);lantern(9.1,4.9,1.31);
    lightPool(9.1,4.9,3.6);
    // A short snow-covered step meets the existing open floor.
    batch.put(box,cedar,-3.7,-.30,6.05,2.94,.24,.68);
    batch.put(box,snow,-3.7,-.16,6.05,2.98,.09,.69);
    for(const [x,z,w,h,d,a] of [[-9.1,2.5,1.65,.29,.86,.62],[6.7,6.5,1.78,.34,.99,-.48],[9,-5,1.95,.35,1.1,.67]])snowBank(x,z,w,h,d,a);
    for(const [x,z,s] of [[-9.1,3.3,.57],[-9.6,3.55,.36],[7.15,6.62,.57]])snowStone(x,z,s);
    for(const [x,z,h] of [[-9.15,3.5,.75],[7.4,6.7,.79]])twigs(x,z,h,true);
    for(const [x,z,h] of [[15.8,-6.5,2.9]])twigs(x,z,h,false);
    // Snow caps follow both outside wall edges; the cutaway remains open from above.
    for(const [x,y,z,w,h,d] of [[0,6.77,-5.83,16.7,.17,.39],[8.35,6.77,-.02,.40,.17,11.53],[8.57,1.89,-1.04,.40,.17,7.0]]){
      batch.put(box,snow,x,y,z,w,h,d);
    }
    const fenceRun=(x,z,dx,dz,n)=>{
      for(let i=0;i<n;i++){
        const px=x+dx*i,pz=z+dz*i,y=groundHeight(px,pz);batch.put(box,cedar,px,y+.46,pz,.19,.96,.19);
        soft(px,y+.96,pz,.16,.092,.16,snow);
        if(i===n-1)continue;
        const ny=groundHeight(px+dx,pz+dz);
        for(const h of [.36,.74])beamBetween([px,y+h,pz],[px+dx,ny+h,pz+dz],.059,beam);
        beamBetween([px,y+.80,pz],[px+dx,ny+.80,pz+dz],.062,snow);
      }
    };
    fenceRun(9.2,4.7,1.22,.14,3);
    // Shallow bowl footprints with a snowy lip and a lavender hollow.
    const foot=new T.PlaneGeometry(.34,.62,8,14);foot.rotateX(-halfTurn/2);
    const surf=foot.attributes.position,cols=[];
    for(let i=0;i<surf.count;i++){
      const xx=surf.getX(i)/.17,zz=surf.getZ(i)/.31, width=Math.sqrt(Math.max(.007,1-zz*zz));
      surf.setX(i,xx*width*.17);const wear=(1-xx*xx)*(1-zz*zz);surf.setY(i,.022+.027*(1-wear));
      const tone=1-.23*wear;cols.push(tone*.97,tone*.98,tone);
    }
    foot.setAttribute('color',new T.Float32BufferAttribute(cols,3));foot.computeVertexNormals();
    const footMat=mat('summit','#F0F3FF').clone();footMat.onBeforeCompile=mat('summit').onBeforeCompile;footMat.customProgramCacheKey=()=>'summit-foot';footMat.vertexColors=true;
    for(let i=0;i<10;i++){
      const z=6.48+i*.44;
      const x=-3.77-.40*i+1.24*Math.sin(i*.19)+(i%2?.16:-.16);
      batch.put(foot,footMat,x,groundHeight(x,z)+.016,z,.92,.8,.93,0,-.43+(i%2?.13:-.09),0,1,false);
    }
    // A few actual bulbs on the back eave echo the distant cabins at Christmas.
    for(let i=0;i<41;i++)ctx.accents.push([-8.02+i*.40,6.64-.06*Math.sin(i*.56)**2,-5.96,.078]);
    const smoke=ChimneySmoke(T,root,smokes,K);
    return (t,state)=>{smoke(t,state.star);halos.forEach(s=>s.material.opacity=.62*state.exterior);pools.forEach(m=>m.opacity=.46*state.exterior);};
  }

  function ChristmasLights(T,root,accents) {
    const pos=[],sizes=[];
    for(const [x,y,z,r] of accents){pos.push(x,y,z);sizes.push(r);}
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geo.setAttribute('radius',new T.Float32BufferAttribute(sizes,1));
    const uniforms={intensity:{value:0},px:{value:1000},t:{value:0}};
    const m=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,
      vertexShader:`attribute float radius;uniform float px,t;varying float pulse;
        void main(){vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;
        gl_PointSize=clamp(px*radius*2.8/max(1.,-p.z),1.,27.);pulse=.88+.12*sin(t*1.1+position.x*7.);}`,
      fragmentShader:`uniform float intensity;varying float pulse;
        void main(){float r=length(gl_PointCoord-.5)*2.;float core=1.-smoothstep(.05,.24,r);
        float halo=pow(max(0.,1.-r),2.8);vec3 c=mix(vec3(1.,.69,.30),vec3(1.,.95,.75),core);
        gl_FragColor=vec4(c,(.53*halo+.88*core)*intensity*pulse);}`
    });
    const o=new T.Points(geo,m);o.renderOrder=2;root.add(o);
    return (level,px,t)=>{o.visible=level>.005;uniforms.intensity.value=level;uniforms.px.value=px;uniforms.t.value=t;};
  }
  function SnowParticleSystem(T,root,random,mobile) {
    const count=mobile?1000:2380,xyz=new Float32Array(count*3),seed=new Float32Array(count*4),floor=new Float32Array(count);
    for(let i=0;i<count;i++){
      const x=(random()-.48)*43,z=(random()-.65)*41;
      // A sparse curtain outside the window makes falling snow visible through the panes.
      const windowBand=i<count*.065;
      const px=windowBand?9.1+random()*2.2:x, pz=windowBand?-9+random()*8:z;
      xyz.set([px,random()*14,pz],i*3);floor[i]=groundHeight(px,pz);
      seed.set([random(),random(),random(),random()],i*4);
    }
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(xyz,3));
    geo.setAttribute('flake',new T.BufferAttribute(seed,4));geo.setAttribute('floorY',new T.BufferAttribute(floor,1));
    const uniforms={t:{value:0},amount:{value:0},pixels:{value:1000},warmth:{value:0}};
    const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms,
      vertexShader:`uniform float t,amount,pixels,warmth;attribute vec4 flake;attribute float floorY;
      varying float alpha;varying float gold;
      void main(){
        vec3 p=position;
        float ht=14.;
        p.y=floorY+mod(position.y-t*(.30+flake.y*.65),ht);
        p.x+=sin(t*.26+flake.w*31.+p.y*.24)*(.13+.28*flake.y)+p.y*.032;
        p.z+=sin(t*.22+flake.y*45.+p.y*.25)*.19;
        vec4 eye=modelViewMatrix*vec4(p,1.);float depth=-eye.z;
        bool indoors=abs(p.x)<8.55 && abs(p.z)<6.03;
        float margin=max(abs(p.x)-8.55,abs(p.z)-6.03);
        float facade=smoothstep(0.,4.0,margin);
        alpha=smoothstep(0.,.65,p.y-floorY)*(.40+.48*flake.z)*(.19+.81*facade)*smoothstep(1.4,3.4,depth);
        if(p.z>5.8 && abs(p.x)<8.3)alpha*=.31;
        if(p.x>8.55 && p.z<2.)alpha=min(1.,alpha*2.2);
        alpha*=1.-smoothstep(34.,67.,depth)*.23;
        gold=warmth*max(exp(-.014*dot(p-vec3(8.7,2.,0.),p-vec3(8.7,2.,0.))),exp(-.038*dot(p-vec3(-7.95,1.5,6.58),p-vec3(-7.95,1.5,6.58))));
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp(pixels*(.09+.27*flake.x)/max(depth,16.),1.4,17.);
        if(indoors || flake.w>amount || depth<.8)gl_Position=vec4(2.,2.,2.,1.);
      }`,
      fragmentShader:`varying float alpha;varying float gold;
        void main(){float r=length(gl_PointCoord-.5);float a=1.-smoothstep(.17,.49,r);
        gl_FragColor=vec4(mix(vec3(.97,.97,1.),vec3(1.,.82,.60),gold),alpha*a);}`
    });
    const points=new T.Points(geo,m);points.frustumCulled=false;points.renderOrder=5;root.add(points);
    return (t,current,amount,pixels)=>{uniforms.t.value=t;uniforms.warmth.value=current.exterior;uniforms.amount.value=amount;uniforms.pixels.value=pixels;points.visible=amount>.001;};
  }
  function WeatherController() {
    const levels={off:0,light:.13,moderate:.43,heavy:1};
    let explicit=false,name='off',amount=0;
    return {get name(){return name;},choose(value,manual){
      if(!(value in levels)||(!manual && explicit))return;
      if(manual)explicit=true;name=value;
    },step(dt){amount+=(levels[name]-amount)*(1-Math.exp(-dt*4));if(Math.abs(amount-levels[name])<.001)amount=levels[name];return amount;}};
  }

  function build(K,scene,hemi,sun,decor,options) {
    const T=K.T,root=new T.Group();root.name='Snow woodland';scene.add(root);
    const time=TimeOfDayController(T),weather=WeatherController();
    // A broad fill from the window softens the shadow side of the upholstery.
    const windowFill=new T.DirectionalLight('#DDE8FF',.11);
    windowFill.position.set(9,7,2);scene.add(windowFill);
    const lights=LightingManager(T,time.current,hemi,sun);
    const sky=SkyEnvironment(T,scene,time.current),batch=Batches(T,root),rnd=rng(0xAC21A7);
    const ctx={T,K,root,batch,rnd,mobile:options.mobile,accents:[],mat:lights.material,
      stone:new T.IcosahedronGeometry(1,2),trunk:new T.CylinderGeometry(1,1.15,1,8)};
    Object.assign(sun.shadow.camera,{left:-26,right:26,top:24,bottom:-24,near:1,far:83});
    sun.shadow.camera.updateProjectionMatrix();
    SnowTerrain(T,root,lights.material);DistantLandscape(ctx);paintedRidgeline(T,root,time.current);PineForest(ctx);
    const village=villageAndTracks(ctx);batch.finish();
    const christmas=ChristmasLights(T,root,ctx.accents);
    const snow=SnowParticleSystem(T,root,rnd,options.mobile);
    const controls=options.controls;
    const periods=['day','sunset','night'], snowLevels=['off','light','moderate','heavy'];
    const labels={day:'白天',sunset:'夕阳',night:'夜晚',off:'无雪', light:'小雪',moderate:'中雪',heavy:'大雪'};
    const timeIcons={
      day:'<circle cx="12" cy="12" r="3.6"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
      sunset:'<path d="M3 16h18M5 20h14M7 15a5 5 0 0 1 10 0M12 4v3M4 9l2 1.4m14-1.4-2 1.4"/>',
      night:'<path fill="currentColor" stroke="none" d="M19.8 15.1A8.8 8.8 0 0 1 9 4a8.9 8.9 0 1 0 10.8 11.1Z"/>'
    };
    const flake='<path d="M12 2.5v13M6.4 5.8l11.2 6.5m0-6.5L6.4 12.3M9.8 3.9 12 6l2.2-2.1M6.8 8.4l2.7-.2-.8-2.6m6.6 0-.8 2.6 2.7.2M9.8 14.1l2.2-2.2 2.2 2.2"/>';
    const next=(list,key)=>list[(list.indexOf(key)+1)%list.length];
    function icon(button,body,description){
      button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+body+'</svg>';
      button.title=description;button.setAttribute('aria-label',description);
    }
    function updateButtons(){
      const t=time.name,w=weather.name,i=snowLevels.indexOf(w);
      icon(controls.time,timeIcons[t],'当前'+labels[t]+'，切换至'+labels[next(periods,t)]);
      let symbol=flake;
      if(i===0)symbol+='<path d="M5 19h14"/>';
      else for(let j=0;j<i;j++)symbol+='<circle stroke="none" fill="currentColor" r="1.25" cx="'+(12+(j-(i-1)/2)*4.5)+'" cy="19.5"/>';
      icon(controls.snow,symbol,'当前'+labels[w]+'，切换至'+labels[next(snowLevels,w)]);
    }
    function setTime(name){
      document.body.dataset.time = name;
      time.set(name);weather.choose(presets[name].snowLevel,false);
      decor.useTimeLights();document.body.classList.toggle('night',name==='night');
      updateButtons();
    }
    controls.time.onclick=()=>setTime(next(periods,time.name));
    controls.snow.onclick=()=>{weather.choose(next(snowLevels,weather.name),true);updateButtons();};
    setTime(time.name);
    return {update(dt,t,camera,pixels){
      time.step(dt);lights.update();
      const current=time.current,effectTime=options.reduced?0:t;
      windowFill.intensity=.055+.055*(1-current.star);
      decor.lightLevel(current.lamp);sky(camera,effectTime);village(effectTime,current);
      christmas(current.exterior,pixels,effectTime);snow(effectTime,current,weather.step(dt),pixels);
    }};
  }
  return {build};
})();
