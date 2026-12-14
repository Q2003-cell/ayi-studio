import * as T from './three.js';
// A fixed orthographic depth atlas for the quays, rooftops, orchards and cliffs.
// It is painted once at sunrise. Moving props are deliberately excluded.
export function sunAtlas(renderer,scene,G,animated){
  const atlasSize=Math.min(3072,renderer.capabilities.maxTextureSize);
  const depth=new T.WebGLRenderTarget(atlasSize,atlasSize,{depthTexture:new T.DepthTexture(atlasSize,atlasSize,T.UnsignedIntType),minFilter:T.NearestFilter,magFilter:T.NearestFilter});
  const sun=new T.OrthographicCamera(-512,512,480,-480,1,1750),centre=new T.Vector3(0,50,-60);
  sun.position.copy(centre).addScaledVector(G.uSunDir.value,815);sun.lookAt(centre);sun.updateMatrixWorld();
  G.uLightVP.value.multiplyMatrices(sun.projectionMatrix,sun.matrixWorldInverse);
  const visible=animated.map(a=>a.visible);animated.forEach(a=>a.visible=false);
  const base=new T.MeshDepthMaterial({side:T.DoubleSide});scene.overrideMaterial=base;
  renderer.setRenderTarget(depth);renderer.render(scene,sun);renderer.setRenderTarget(null);
  scene.overrideMaterial=null;base.dispose();animated.forEach((a,i)=>a.visible=visible[i]);
  G.uLightDepth.value=depth.depthTexture;return depth;
}
export function finishLayer(G){
  const camera=new T.Camera(),scene=new T.Scene();
  const mist={value:0},mat=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{mist,grain:G.uGrain,gold:G.uGold},
  vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`uniform float mist,grain,gold; varying vec2 vUv;
  float paper(vec2 p){vec3 u=fract(p.xyx*vec3(.1031,.103,.0973));u+=dot(u,u.yzx+33.33);return fract((u.x+u.y)*u.z);}
  void main(){vec2 p=gl_FragCoord.xy;float g=paper(floor(p))-.5;float edge=pow(length((vUv-.5)*1.42),2.45);
  float a=.011+edge*(.066+.043*gold)+grain*(.058+.113*g+.037*(paper(floor(p*vec2(.32,.87)))-.5));
  vec3 ink=mix(vec3(.025,.071,.137),vec3(.91,.96,1.),step(.21,g)*.51);
  float milk=mist*(.80+.115*edge);float alpha=a+(1.-a)*milk;
  vec3 finalColor=(ink*a*(1.-milk)+mix(vec3(.984,.986,1.),vec3(1.,.806,.679),gold)*milk)/max(alpha,.0001);
  gl_FragColor=vec4(finalColor,alpha);}`});
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),mat);quad.frustumCulled=false;scene.add(quad);
  return function glaze(renderer,fog){mist.value=fog;renderer.autoClear=false;renderer.render(scene,camera);renderer.autoClear=true;};
}
