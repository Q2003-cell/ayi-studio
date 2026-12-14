import * as THREE from './three.js';
import {isPrague} from './valley.js';
import { MOLE } from './terrain.js';
import { FOG_GLSL, LIGHT_GLSL } from './toon.js';

/* Two-tone hand-painted sea: brushed flowing highlights, shoreline foam
   from a height texture, foam rings around piers, liquid-gold path at dusk. */
const VS = /* glsl */`
uniform float uTime;
varying vec3 vW; varying vec3 vView;
void main(){
  vec4 w = modelMatrix * vec4(position, 1.0);
  w.y += sin(w.x * 0.05 + uTime * 0.9) * 0.12 + cos(w.z * 0.043 - uTime * 0.7) * 0.12;
  vW = w.xyz; vView = cameraPosition - w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const FS = /* glsl */`
uniform float uTime; uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uSkyHor; uniform vec3 uSkyMid;
uniform vec3 uWaterShallow; uniform vec3 uWaterDeep; uniform vec3 uGlint; uniform float uGold;
uniform float uHatch; uniform vec3 uInk; uniform vec3 uFogCol; uniform float uFogNear; uniform float uFogFar;
uniform float uRiver;uniform vec4 uMole; uniform sampler2D uHeight; uniform vec4 uFoamPts[8];
varying vec3 vW; varying vec3 vView;
${FOG_GLSL}
${LIGHT_GLSL}
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ return vn(p) * 0.55 + vn(p * 2.1 + 3.1) * 0.3 + vn(p * 4.3 - 1.7) * 0.15; }
void main(){
  vec2 uv = vec2(vW.x / 2600.0 + 0.5, (vW.z + 250.0) / 2600.0 + 0.5);
  float ground = texture2D(uHeight, uv).r * 255.0 / 6.0 - 30.0;
  float depth = max(-ground, 0.0);
  float dist = length(vView);
  vec3 V = normalize(vView);
  // two painted tones split by a brushed depth threshold
  float tone = smoothstep(3.0, 25.0, depth + (fbm(vW.xz * 0.018) - 0.5) * 8.0);
  vec3 col = mix(uWaterShallow, uWaterDeep, tone);
  col=mix(col,mix(vec3(.178,.51,.49),vec3(.047,.219,.321),tone),uRiver*(1.-uGold)*.68);
  // sky reflection lifts the far water toward the horizon colour
  float fres = pow(1.0 - max(V.y, 0.0), 4.0);
  col = mix(col, mix(uSkyMid, uSkyHor, 0.6), fres * 0.38);
  // flowing highlight strokes, stretched along x, drifting with time
  vec2 sp = vec2(vW.x * 0.045 + uTime * 0.05, vW.z * 0.16 + uTime * 0.22);
  float stroke = fbm(sp) * fbm(sp * 0.5 + vec2(uTime * 0.03, 0.0));
  float hi = smoothstep(0.36, 0.40, stroke) * (1.0 - smoothstep(0.0, 900.0, dist) * 0.6);
  col = mix(col, mix(uWaterShallow, uGlint, 0.55), hi * 0.55);
  // sun glint / dusk liquid gold path
  vec3 R = reflect(-V, vec3(0.0, 1.0, 0.0));
  float sd = max(dot(R, normalize(uSunDir)), 0.0);
  float glintMask = smoothstep(0.30, 0.44, fbm(sp * 1.7 + 4.0));
  float path = pow(sd, mix(220.0, 36.0, uGold)) * mix(1.0, 1.15, uGold);
  col += uGlint * glintMask * path * 1.3;
  col = mix(col, uGlint * vec3(1.05, 0.82, 0.45) * 1.25, uGold * smoothstep(0.88, 0.99, sd) * glintMask * 0.7);
  float az=max(dot(normalize(R.xz+vec2(.00001)),normalize(uSunDir.xz)),0.);
  float lane=pow(az,32.)*smoothstep(.14,.35,stroke+.09*vn(sp*4.7));
  col=mix(col,vec3(1.64,.965,.36),uGold*lane*.51);
  col+=vec3(1.4,.721,.235)*uGold*pow(az,81.)*smoothstep(.45,.71,vn(sp*vec2(3.,4.)));
  // shoreline foam: soft bands creeping in with the swell
  float shore = 1.0 - smoothstep(0.0, 2.6, depth);
  float wave = sin(depth * 4.0 - uTime * 1.6 + fbm(vW.xz * 0.06) * 6.0);
  float foam = shore * smoothstep(0.35, 0.65, wave * 0.5 + 0.5 + shore * 0.5);
  if(uRiver<.5){
  vec2 seaWall=uMole.zw-uMole.xy;
  vec2 rel=vW.xz-uMole.xy;
  float moleD=length(rel-seaWall*clamp(dot(rel,seaWall)/dot(seaWall,seaWall),0.,1.))-4.6;
  foam=max(foam,(1.0-smoothstep(0.,2.9,moleD))*step(-.5,moleD));
  float dockDistance=1000.;
  for(int idx=0;idx<3;idx++){
    vec2 dock=uFoamPts[idx].xy;
    float len=idx==0?39.:(idx==1?58.:46.);
    dockDistance=min(dockDistance,length(vec2(vW.x-dock.x,vW.z-clamp(vW.z,dock.y-len,dock.y)))-2.55);
  }
  foam=max(foam,(1.-smoothstep(.2,2.4,dockDistance))*step(-.6,dockDistance));
  }
  // pier / rock foam rings
  for (int i = 0; i < 8; i++){
    vec4 f = uFoamPts[i];
    if (f.z <= 0.0) continue;
    vec2 rel0=vW.xz-f.xy;if(uRiver>.5)rel0.y-=clamp(rel0.y,-f.w,f.w);float d = length(rel0) - f.z;
    float ring = 1.0 - smoothstep(0.0, 2.2 + f.w*(1.-uRiver), d);
    ring *= smoothstep(0.25, 0.6, fbm(vW.xz * 0.25 + uTime * 0.4) + (1.0 - smoothstep(0.0, 0.8, d)));
    foam = max(foam, ring * step(-0.5, d));
  }
  foam *= smoothstep(0.32, 0.5, fbm(vW.xz * 0.18 + vec2(uTime * 0.15, -uTime * 0.1)) + shore * 0.3);
  col = mix(col, vec3(1.0, 0.99, 0.96) * mix(vec3(1.0), uSunCol, 0.35), clamp(foam, 0.0, 1.0) * 0.9);
  // Moebius: flat fills + sparse ink ripple lines
  if (uHatch > 0.01){
    float rip = abs(fract(vW.z * 0.06 + fbm(vW.xz * 0.03) * 2.0 + uTime * 0.05) - 0.5);
    float ink = (1.0 - smoothstep(0.02, 0.05, rip)) * smoothstep(0.45, 0.6, fbm(vW.xz * 0.05));
    ink *= 1.0 - smoothstep(80.0, 500.0, dist);
    col = mix(col, uInk, ink * 0.35 * uHatch);
  }
  float flash=fbm(sp*2.63);
  col+=uGlint*.58*smoothstep(.765,.845,flash)*smoothstep(.41,.72,stroke+.2);
  col*=mix(vec3(1.),vec3(.52,.732,.88),shadeAt(vW,vec3(0.,1.,0.)));
  col = applyFog(col, dist, vW);
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;

export function makeWater(G, heightTex, foamPts) {
  const pts = [];
  for (let i = 0; i < 8; i++) {
    const f = foamPts[i];
    pts.push(f ? new THREE.Vector4(f[0], f[1], f[2], f[3] || 0) : new THREE.Vector4(0, 0, 0, 0));
  }
  const mat = new THREE.ShaderMaterial({
    uniforms: { ...G, uRiver:{value:isPrague?1:0}, uMole: {value:new THREE.Vector4(...MOLE[0],...MOLE[1])}, uHeight: { value: heightTex }, uFoamPts: { value: pts } },
    vertexShader: VS, fragmentShader: FS,
  });
  const geo = new THREE.PlaneGeometry(6000, 6000, 160, 160);
  geo.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(0, 0, -250);
  mesh.frustumCulled = false;
  return mesh;
}
