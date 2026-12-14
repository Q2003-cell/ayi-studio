// Shared modelling tools for the winter upholstery, foliage and textile assets.
function winterAssetKit(K) {
  const T=K.T, tau=Math.PI*2, vec=(x,y,z)=>new T.Vector3(x,y,z);
  function surface(cols,rows,point) {
    const pos=[],uv=[],idx=[];
    for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
      const u=i/cols,v=j/rows;pos.push(...point(u,v));uv.push(u,1-v);
      if(i<cols && j<rows){const a=j*(cols+1)+i;idx.push(a,a+1,a+cols+1,a+1,a+cols+2,a+cols+1);}
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g;
  }
  function path(points){return new T.CatmullRomCurve3(points.map(p=>vec(...p)));}
  function cord(points,r,material,steps=points.length*2,sides=6){
    return K.mesh(new T.TubeGeometry(path(points),steps,r,sides,false),material);
  }
  function instances(parent,geometry,material,items){
    const m=new T.InstancedMesh(geometry,material,items.length);
    const d=new T.Object3D(),white=new T.Color('white');
    items.forEach((a,i)=>{
      d.position.fromArray(a.p);d.rotation.set(...(a.r||[0,0,0]),a.order||'XYZ');d.scale.fromArray(a.s||[1,1,1]);d.updateMatrix();
      m.setMatrixAt(i,d.matrix);m.setColorAt(i,a.c?white.set(a.c):white.set(0xffffff));
    });
    m.castShadow=m.receiveShadow=true;parent.add(m);return m;
  }
  const bank=new Map();
  function fabric(type,color) {
    if(!bank.has(type)){
      const n=128,normal=new Uint8Array(n*n*4),rough=new Uint8Array(n*n*4),tone=new Uint8Array(n*n*4);
      const height=new Float32Array(n*n);
      let seed=65729;
      for(let y=0;y<n;y++)for(let x=0;x<n;x++){
        seed=(Math.imul(seed,1664525)+1013904223)>>>0;
        const rnd=seed/4294967296, u=tau*x/n,v=tau*y/n;
        height[y*n+x]=type==='plush'?.42*Math.sin(19*u+12*v+1.8*Math.sin(7*v))+.45*rnd:
          .30*Math.sin(16*u+.65*Math.cos(16*v))+.24*Math.sin(16*v+.7*Math.sin(16*u))+.3*rnd;
      }
      for(let y=0;y<n;y++)for(let x=0;x<n;x++){
        const i=y*n+x,h=height[i],k=i*4;
        const dx=height[y*n+(x+1)%n]-height[y*n+(x+n-1)%n],dy=height[((y+1)%n)*n+x]-height[((y+n-1)%n)*n+x];
        const l=Math.hypot(dx,dy,1),c=242+10*h;
        normal.set([128-126*dx/l,128+126*dy/l,128+126/l,255],k);
        tone.set([c,c,c,255],k);const r=type==='plush'?243+8*h:224+15*h;rough.set([r,r,r,255],k);
      }
      function tex(array){const t=new T.DataTexture(array,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.repeat.set(5,4);t.needsUpdate=true;return t;}
      bank.set(type,{map:tex(tone),normalMap:tex(normal),roughnessMap:tex(rough)});
    }
    const key=type+color;
    if(!bank.has(key)){
      const m=new T.MeshStandardMaterial({...bank.get(type),color,roughness:1});
      m.normalScale.setScalar(type==='plush'?.43:.32);m.name=type;bank.set(key,m);
    }
    return bank.get(key);
  }
  const vein=K.tex(256,384,(c,w,h)=>{
    c.fillStyle='#fafaf5';c.fillRect(0,0,w,h);c.lineCap='round';
    for(let i=0;i<7;i++)for(const side of [-1,1]){
      const y=h*(.14+i*.107);c.strokeStyle='#e4e7d0';c.lineWidth=2.3;
      c.beginPath();c.moveTo(w*.5,y);c.bezierCurveTo(w*(.5+side*.18),y-h*.027,w*(.5+side*.34),y-h*.12,w*(.5+side*.47),y-h*.16);c.stroke();
    }
    c.strokeStyle='#e0e4b3';c.lineWidth=4;c.beginPath();c.moveTo(w*.5,h);c.lineTo(w*.5,0);c.stroke();
  });
  const leafMat=new T.MeshStandardMaterial({map:vein,bumpMap:vein,bumpScale:.014,side:T.DoubleSide,roughness:.78});
  function blade(heart,curve){
    return surface(10,22,(u,v)=>{
      const s=u*2-1, t=v, sin=Math.max(.009,Math.sin(Math.PI*t));
      const width=heart?.55*Math.pow(sin,.66)*(1.37-.9*t):.38*Math.pow(sin,.86)*(1.18-.40*t);
      const lobes=heart?.23*Math.pow(1-t,4)*Math.sin(Math.PI*Math.abs(s)):0;
      return [s*width,curve*Math.sin(Math.PI*t)-.27*t*t+.105*(1-Math.abs(s))*sin-.14*s*s*sin, t-lobes+.045*s*Math.sin(t*Math.PI)];
    });
  }
  const blades=[blade(false,.29),blade(false,.19),blade(true,.20)];
  const ceramicGrain=fabric('linen','#E9CDA5');
  const potMat=new T.MeshStandardMaterial({color:'#E9CDA5',roughness:.61,normalMap:ceramicGrain.normalMap});
  potMat.normalScale.set(.07,.07);
  const cutterLeaf=new T.MeshStandardMaterial({color:'#80945A',map:vein,bumpMap:vein,bumpScale:.011,side:T.DoubleSide,roughness:.70});
  function berryLeaf(x,y,z,size,tilt,index){
    const mesh=K.mesh(blades[index%2],cutterLeaf);mesh.position.set(x,y,z);mesh.scale.set(.80*size,size,1.55*size);
    mesh.rotation.set(-.53,tilt*.83,.24*Math.sin(index));return mesh;
  }
  const potProfile=[[0,.016],[.214,.016],[.249,.036],[.26,.08],[.288,.39],[.292,.433],[.281,.45],[.257,.45],[.25,.432],[.247,.382],[0,.382]];
  const potGeo=new T.LatheGeometry(potProfile.map(([x,y])=>new T.Vector2(x,y)),40);
  const soilMat=new T.MeshStandardMaterial({color:'#68503B',roughness:1});
  const stalkMat=new T.MeshStandardMaterial({color:'#73864D',roughness:.76});
  function foliage(parent,x,y,z,scale,trail=0){
    const g=new T.Group();parent.add(g);g.position.set(x,y,z);g.scale.setScalar(scale);
    g.name=trail?'shelf-vine':'potted-canopy';
    g.add(K.mesh(potGeo,potMat));const soil=K.mesh(new T.CylinderGeometry(.253,.244,.025,30),soilMat);soil.position.y=.40;g.add(soil);
    const base=[], shades=['#74864B','#8A9957','#667F45','#92A35B','#798E51'],leaves=[[],[],[]];
    const count=trail?8:11;
    for(let i=0;i<count;i++){
      const a=i*2.399+.30*Math.sin(i*2.13),cr=Math.cos(a),si=Math.sin(a);
      const ring=i%3,h=(trail?.32:.48)+(i%3)*.21+.17*Math.sin(i*3.7);
      const reach=(trail?.18:.27)+.07*(2-ring);
      const tip=[si*reach,.42+h,cr*reach],stem=[si*.054,.402,cr*.054];
      base.push(cord([stem,[si*reach*.25,.43+h*.53,cr*reach*.25],tip],trail?.012:.020,stalkMat,9,5));
      const length=(trail?.34:.57)+.11*Math.sin(i*1.66)+.07*(2-ring);
      leaves[trail?2:i%2].push({p:tip,r:[-.14-.19*ring,a,.12*Math.sin(3*i)],order:'YXZ',s:[length,length,length],c:shades[i%5]});
    }
    if(trail)for(let j=0;j<3;j++){
      const length=trail*(1-.18*j), anchor=(j-1)*.19;
      const cp=[[0,.47,.04],[anchor,.50,.20],[anchor+.045,.29,.38],[anchor-.09,-length*.46,.44],[anchor+.130*Math.sin(j+2),-length*.82,.47],[anchor-.04,-length+.31,.50]];
      const line=path(cp);base.push(K.mesh(new T.TubeGeometry(line,32,.012,5,false),stalkMat));
      for(let i=1;i<=9-j;i++){
        const t=(i/(9-j))**1.33*.97,p=line.getPointAt(t),side=(i+j)%2?1:-1;
        const end=[p.x+side*.085,p.y+.035,p.z+.025];base.push(cord([p.toArray(),[p.x+side*.055,p.y+.04,p.z+.01],end],.008,stalkMat,4,4));
        const len=.34-.105*t+.045*Math.sin(i*4+j);
        leaves[2].push({p:end,r:[1.15+.19*t,side*(.83+.2*Math.cos(i)),-side*.56],order:'ZYX',s:[len,len,len],c:shades[(i+2*j)%5]});
      }
    }
    mergeMeshes(g,base);
    leaves.forEach((items,i)=>{if(items.length)instances(g,blades[i],leafMat,items)});
    return g;
  }
  // Combine only homogeneous material batches, in the named parent's local coordinates.
  function mergeMeshes(parent,parts) {
    if(!parts.length)return;
    const pos=[],uv=[],norm=[],idx=[],v=new T.Vector3(),nm=new T.Matrix3();let start=0;
    for(const m of parts){
      m.updateMatrix();nm.getNormalMatrix(m.matrix);
      const g=m.geometry,a=g.attributes;
      for(let i=0;i<a.position.count;i++){
        v.fromBufferAttribute(a.position,i).applyMatrix4(m.matrix).toArray(pos,pos.length);
        v.fromBufferAttribute(a.normal,i).applyNormalMatrix(nm).toArray(norm,norm.length);
        uv.push(a.uv.getX(i),a.uv.getY(i));
      }
      const n=g.index?g.index.count:a.position.count;
      for(let i=0;i<n;i++)idx.push(start+(g.index?g.index.getX(i):i));
      start+=a.position.count;
    }
    const geo=new T.BufferGeometry();
    for(const [name,data,size] of [['position',pos,3],['normal',norm,3],['uv',uv,2]])geo.setAttribute(name,new T.Float32BufferAttribute(data,size));
    geo.setIndex(idx);const merged=K.mesh(geo,parts[0].material);parent.add(merged);return merged;
  }
  // A single reusable conifer spray, with a rachis and staggered pointed needles.
  function spruceGeometry(){
    const pos=[],idx=[],colors=[];const shade=new T.Color();
    function needle(a,b,width,depth,tint){
      const from=vec(...a),to=vec(...b),axis=to.clone().sub(from),side=vec(-axis.y,axis.x,0).normalize();
      const mid=from.clone().lerp(to,.52);mid.z+=depth*.6;const start=pos.length/3;
      for(const p of [from,mid.clone().addScaledVector(side,width),mid.clone().add(vec(0,0,depth)),mid.clone().addScaledVector(side,-width),to]){
        pos.push(...p.toArray());shade.setRGB(tint*.97,tint,tint*.93).toArray(colors,colors.length);
      }
      for(const i of [0,1,2,0,2,3,1,4,2,2,4,3,0,3,1,1,3,4])idx.push(start+i);
    }
    needle([0,0,0],[0,.95,.06],.021,.033,.70);
    for(let i=0;i<10;i++)for(const s of [-1,1]){
      const f=i/10,y=.045+.76*f,spread=.26*(1-.65*f),z=.055*Math.sin(2.8*f);
      needle([0,y,z],[s*spread,y+.26-.08*f,z+.09+.027*Math.cos(i)],.046-.015*f,.028,.77+.19*(1+Math.sin(i*1.6+s))/2);
      if(i%2===0)needle([0,y,z+.012],[s*spread*.61,y+.22,z+.20],.038,.025,.94);
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.setIndex(idx);g.computeVertexNormals();return g;
  }
  const spray=spruceGeometry(), pineMat=new T.MeshStandardMaterial({color:'white',vertexColors:true,roughness:.89});
  function needles(parent,items){return instances(parent,spray,pineMat,items);}
  function cushionPanel(w,h,d,material,skew=0){
    const g=new T.Group(), split=[];
    function face(u,v,back){
      const x=2*u-1,y=1-2*v,fill=Math.max(0,(1-x*x)*(1-y*y));
      const pinchX=1-.080*(1-y*y),pinchY=1-.077*(1-x*x);
      const tension=.073*Math.sin(16*(x+y*.56))*Math.pow(Math.abs(x*y),2.25);
      const z=d*(.052+.49*Math.pow(fill,.44)+tension)*(back?-.83:1)*(1+.055*x-.03*y);
      return [w*.5*x*pinchX+skew*.025*(1-y*y),h*.5*y*pinchY+.015*x,z];
    }
    const cover=material.clone();cover.side=T.DoubleSide;
    for(const back of [false,true])g.add(K.mesh(surface(30,22,(u,v)=>face(back?u:1-u,v,back)),cover));
    const rim=surface(96,4,(u,v)=>{
      const a=4*u, k=Math.min(3,Math.floor(a)),t=a-k;
      const [px,py]=[[t,0],[1,t],[1-t,1],[0,1-t]][k];
      const f=face(px,py,false),b=face(px,py,true);
      return [f[0]*(1+.009*Math.sin(Math.PI*v)),f[1]*(1+.009*Math.sin(Math.PI*v)),f[2]*(1-v)+b[2]*v];
    });
    g.add(K.mesh(rim,cover));
    for(let i=0;i<=96;i++){const a=4*i/96,k=Math.min(3,Math.floor(a)),t=a-k;const [x,y]=[[t,0],[1,t],[1-t,1],[0,1-t]][k];const p=face(x,y,false);p[2]*=.15;split.push(p);}
    g.add(cord(split,.009,material,108,5));
    return {group:g,face};
  }
  function knitPillow(w,h,d){
    const yarn=fabric('wool','#F1D6AE'), parts=[];
    const {group,face}=cushionPanel(w,h,d,fabric('wool','#D6B590'));
    // Each course is one continuous strand. Alternating depth around the loop
    // brings its two arms across the course below.
    for(const back of [false,true]){
      for(let row=0;row<8;row++){
        const chain=[];
        for(let col=0;col<6;col++){
          for(let j=0;j<14;j++){
            const a=j/14*tau,t=(col+(j/14)-.30*Math.sin(a))/6;
            const v=(row+.50+.64*Math.cos(a))/8;
            const p=face(.022+.956*t,.025+.95*v,back);
            p[2]+=(back?-1:1)*(.020+.026*Math.sin(a));
            chain.push(p);
          }
        }
        parts.push(cord(chain,.040,yarn,chain.length,7));
      }
    }
    mergeMeshes(group,parts);return group;
  }
  function ropeRug(group){
    const yarn=fabric('wool','#F0DBC0'), parts=[],rMax=3.01,turns=15;
    // Three strands wind along the same Archimedean spiral from centre to selvage.
    for(let strand=0;strand<3;strand++){
      const geo=surface(1200,6,(u,v)=>{
        const a=u*tau*turns,r=.052+(rMax-.052)*u;
        const twist=a*(1.60+7.2*u)+strand*tau/3;
        const lateral=.045*Math.cos(twist),lift=.032*Math.sin(twist);
        const section=-v*tau;
        const rr=r+lateral+.056*Math.cos(section);
        return [rr*Math.cos(a),.071+lift+.050*Math.sin(section),rr*Math.sin(a)];
      });
      const m=K.mesh(geo,yarn);parts.push(m);
    }
    mergeMeshes(group,parts);
  }
  function tuftedPouf(group){
    const cream=fabric('linen','#EDDBC1'),thread=fabric('wool','#939FB0'),parts=[];
    // Meridian parameter u is periodic. The embroidered paths use the same profile
    // as the body so their lines meet exactly across the UV seam.
    function skin(a,t,offset=0){
      const p=Math.PI*t, r=.94*Math.pow(Math.max(.0001,Math.sin(p)),.72);
      const crown= .061*Math.exp(-27*t*t), groove=.012*(1-Math.cos(a*12))*.5;
      return [(r+offset-groove)*Math.cos(a),.52+.50*Math.sign(Math.cos(p))*Math.abs(Math.cos(p))**.73-crown+offset*Math.cos(p),(r+offset-groove)*Math.sin(a)];
    }
    const upholstery=cream.clone();upholstery.side=T.DoubleSide;
    group.add(K.mesh(surface(96,32,(u,v)=>skin(u*tau,v)),upholstery));
    for(let j=0;j<12;j++){
      const a=j*tau/12;
      const side=[];for(let i=0;i<=31;i++){const t=.25+i/31*.67;side.push(skin(a,t,.003));}
      parts.push(cord(side,.011,thread,34,5));
      for(const sign of [-1,1]){
        const petal=[];for(let i=0;i<=27;i++){const t=i/27;petal.push(skin(a+sign*.162*Math.sin(Math.PI*t),.095+t*.16,.002));}
        parts.push(cord(petal,.012,thread,28,5));
      }
    }
    for(const t of [.045,.079,.102]){
      const ring=[];for(let i=0;i<=72;i++)ring.push(skin(tau*i/72,t,.008));
      parts.push(cord(ring,.011,thread,76,5));
    }
    mergeMeshes(group,parts);
  }
  return {berryLeaf,cushionPanel,knitPillow,ropeRug,tuftedPouf,surface,path,cord,instances,fabric,foliage,needles,mergeMeshes};
}
