import * as THREE from './three.js';

/* Shared GLSL: fog + style-aware toon lighting. No PBR anywhere. */
export const FOG_GLSL = /* glsl */`
vec3 applyFog(vec3 col, float dist, vec3 wpos){
  float f = smoothstep(uFogNear, uFogFar, dist);
  f *= 1.0 - smoothstep(60.0, 420.0, wpos.y) * 0.5;
  return mix(col, uFogCol, f);
}`;

export const LIGHT_GLSL=`
uniform mat4 uLightVP;
uniform sampler2D uLightDepth;
float shadeAt(vec3 world,vec3 normal){
  vec3 uv=(uLightVP*vec4(world+normal*.32,1.)).xyz*.5+.5;
  float mask=1.-smoothstep(.445,.496,max(abs(uv.x-.5),abs(uv.y-.5)));
  if(mask<.001)return 0.;
  float v=0.;
  vec2 pix=1./vec2(textureSize(uLightDepth,0));
  vec2 grid=uv.xy/pix-.5;
  vec2 k=fract(grid);
  vec2 st=(floor(grid)+.5)*pix;
  for(int j=-1;j<=2;j++)for(int i=-1;i<=2;i++){
    vec2 h=vec2(float(i),float(j));vec2 s=max(vec2(0.),vec2(2.)-abs(h-k));
    v+=s.x*s.y*step(texture2D(uLightDepth,st+pix*h).r,uv.z-.00029);
  }
  return mask*v*.0625;
}`;
const TOON_UNIFORMS = `
uniform float uTime; uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uShadow;
uniform vec3 uRim; uniform vec3 uSkyAmb; uniform vec3 uFogCol; uniform float uFogNear;
uniform float uFogFar; uniform float uHatch; uniform float uFlat; uniform float uWin; uniform float uGold;
uniform vec2 uRes;`;

const TOON_VS = /* glsl */`
attribute vec3 aColor; attribute float aEmi;
varying vec3 vCol; varying float vEmi; varying vec3 vN; varying vec3 vW; varying vec3 vView;
void main(){
  vCol = aColor; vEmi = aEmi;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vView = cameraPosition - w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const TOON_FS = /* glsl */`
${TOON_UNIFORMS}
${LIGHT_GLSL}
varying vec3 vCol; varying float vEmi; varying vec3 vN; varying vec3 vW; varying vec3 vView;
${FOG_GLSL}
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y);
}
void main(){
  vec3 N = normalize(vN);
  vec3 V = normalize(vView);
  float dist = length(vView);
  // painterly wobble on the terminator so shadow edges look brushed, not cut
  vec2 pigment=vec2(vW.x*.53+vW.y*.19,vW.z*1.3-vW.y*.75);
  float fleck=vnoise(pigment)*.65+vnoise(pigment*3.7)*.35-.5;
  float brush=fleck*.148;
  float ndl = dot(N, uSunDir) + brush;
  // 3 soft tone steps: lit / half / shadow
  float s1 = smoothstep(-0.02, 0.12, ndl);
  float s2 = smoothstep(0.42, 0.56, ndl);
  float lit = mix(0.0, 0.72, s1) + 0.28 * s2;
  vec3 base=vCol*(1.+fleck*.115);
  float shadowLevel=shadeAt(vW,N);
  float cloud=.5+.5*sin(vW.x*.029+vW.z*.021+uTime*.028+sin(vW.z*.045));
  lit*=1.-shadowLevel*.71;
  vec3 shadowCol = base * mix(uShadow, uSkyAmb, 0.25) * 0.95;
  vec3 litCol = base * uSunCol * 1.06;
  vec3 col = mix(shadowCol, litCol, lit);
  // sky bounce from above, keeps shadows airy
  col += base * uSkyAmb * 0.10 * max(N.y, 0.0);
  // rim light on the sun-facing silhouette
  float rim = pow(1.0 - max(dot(N, V), 0.0), 3.0) * (0.35 + 0.65 * s1);
  col += uRim * rim * 0.038;
  // Moebius: flatten colour, cross-hatch the shadow in screen space
  if (uHatch > 0.01){
    col = mix(col, mix(base * 1.02, base * uShadow * 1.05, 1.0 - s1), uFlat * 0.55);
    vec2 sp = gl_FragCoord.xy / max(uRes.y, 1.0) * 161.0;
    float l1 = abs(fract((sp.x + sp.y) * 0.5) - 0.5);
    float l2 = abs(fract((sp.x - sp.y) * 0.5) - 0.5);
    float shade = max(1.0 - s1,shadowLevel*.91);
    float hatch = (1.0 - smoothstep(0.08, 0.16, l1)) * step(0.35, shade)
                + (1.0 - smoothstep(0.08, 0.16, l2)) * step(0.75, shade) * (1.0 - s2);
    hatch *= 1.0 - smoothstep(48., 294., dist);
    col = mix(col, vec3(0.36, 0.17, 0.32), clamp(hatch, 0.0, 1.0) * 0.52 * uHatch);
  }
  // emissive: aEmi 1 = window, 2 = lamp/lantern
  if (vEmi > 2.5){col=mix(col,base*vec3(1.,.96,.93),.83);}
  else if (vEmi > 0.5){
    vec3 warm = vec3(1.0, 0.62, 0.24);
    float flick = 0.86 + 0.14 * vnoise(vW.xz * 3.0 + uTime * 1.7);
    float room=h21(floor(vW.xz*.42)+floor(vW.y*.38)*vec2(7.,17.));
    float on = vEmi > 1.5 ? max(uWin, 0.35) : uWin*(.12+.86*smoothstep(.15,.55,room));
    warm=mix(vec3(1.,.458,.121),vec3(1.,.81,.416),room);
    col = mix(col, warm * 1.7 * flick, on * 0.92);
  }
  float cloudShade=smoothstep(.48,.91,cloud)*smoothstep(10.,62.,dist);
  col*=mix(vec3(1.),vec3(.827,.898,.97),cloudShade);
  col*=mix(vec3(1.),vec3(.759,.849,.97),shadowLevel);
  if(vEmi<.5)col*=mix(vec3(1.),vec3(.90,.749,.816),uGold);
  col = applyFog(col, dist, vW);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;

export function makeToonMaterial(G, extra = {}) {
  return new THREE.ShaderMaterial({
    uniforms: G, vertexShader: TOON_VS, fragmentShader: TOON_FS, ...extra,
  });
}

/* Inverted-hull outline with constant screen-pixel width.
   Fades out with distance so the far town never turns to ink. */
const OUT_VS = /* glsl */`
uniform float uOutlinePx; uniform vec2 uRes; uniform float uTanHalfFov; uniform float uOutlineFar;
uniform float uWidthMul;
varying float vFade; varying vec3 vW; varying float vDist;
void main(){
  vec4 w = modelMatrix * vec4(position, 1.0);
  vec3 n = normalize(mat3(modelMatrix) * normal);
  float d = distance(cameraPosition, w.xyz);
  float pxWorld = (2.0 * d * uTanHalfFov) / max(uRes.y, 1.0);
  vFade = 1.0 - smoothstep(uOutlineFar * 0.35, uOutlineFar, d);
  w.xyz += n * pxWorld * uOutlinePx * uWidthMul * (0.35 + 0.65 * vFade);
  vW = w.xyz; vDist = d;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const OUT_FS = /* glsl */`
uniform vec3 uInk; uniform vec3 uFogCol; uniform float uFogNear; uniform float uFogFar;
varying float vFade; varying vec3 vW; varying float vDist;
${FOG_GLSL}
void main(){
  if (vFade < 0.02) discard;
  vec3 col = applyFog(uInk, vDist, vW);
  gl_FragColor = vec4(col, vFade);
  #include <colorspace_fragment>
}`;

export function makeOutlineMaterial(G, widthMul = 1) {
  return new THREE.ShaderMaterial({
    uniforms: { ...G, uWidthMul: { value: widthMul } },
    vertexShader: OUT_VS, fragmentShader: OUT_FS,
    side: THREE.BackSide, transparent: true, depthWrite: true,
  });
}

/** Build a mesh + its outline from a Painter. */
export function paintedMesh(painter, G, toonMat, outlineMul = 1) {
  const { geometry, outline } = painter.build(outlineMul>0);
  if(outlineMul>0){
    // Thin fabric is modelled double-sided and should not create an interior ink hull.
    const flags=geometry.getAttribute('aEmi').array;
    const keep=[];
    for(let i=0;i<flags.length;i+=3){if(flags[i]<2.5)keep.push(i,i+1,i+2);}
    if(keep.length!==flags.length)outline.setIndex(keep);
  }
  const group = new THREE.Group();
  group.add(new THREE.Mesh(geometry, toonMat));
  if (outlineMul > 0) {
    const o = new THREE.Mesh(outline, makeOutlineMaterial(G, outlineMul));
    o.renderOrder = -1;
    group.add(o);
  }
  return group;
}
