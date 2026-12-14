import * as THREE from './three.js';

/* Sky dome: painted gradient + sun + (Moebius) ringed planet & orbital arc. */
const VS = /* glsl */`
varying vec3 vDir;
void main(){
  vDir = normalize(position);
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`;

const FS = /* glsl */`
uniform vec3 uSkyTop; uniform vec3 uSkyMid; uniform vec3 uSkyHor; uniform vec3 uFogCol;
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uInk; uniform float uPlanet;
uniform float uGold; uniform float uTime;
varying vec3 vDir;
float h21(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 45758.5453); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
float line(float d, float w){ return 1.0 - smoothstep(w * 0.4, w, abs(d)); }
void main(){
  vec3 d = normalize(vDir);
  float y = d.y;
  // painted gradient with soft brushed streaks
  float streak = vn(vec2(atan(d.z, d.x) * 3.0, y * 9.0)) * 0.06;
  float t = clamp(y + streak, -0.2, 1.0);
  vec3 col = mix(uSkyHor, uSkyMid, smoothstep(0.0, 0.28, t));
  col = mix(col, uSkyTop, smoothstep(0.22, 0.85, t));
  col = mix(col, uFogCol, smoothstep(0.05, -0.12, y));
  float stroke=vn(vec2(d.x*12.+d.z*7.+uTime*.0012,y*91.+sin(d.x*12.)*1.5));
  float veil=smoothstep(.36,.71,vn(vec2(d.z*5.+d.x*2.,y*19.)))*smoothstep(.08,.29,y);
  col=mix(col,vec3(1.),veil*stroke*.255);
  // sun + warm halo
  float sd = max(dot(d, normalize(uSunDir)), 0.0);
  col += uSunCol * (pow(sd, 6.0) * 0.18 + pow(sd, 48.0) * 0.35 * (1.0 + uGold));
  col = mix(col, uSunCol * 1.25, smoothstep(0.9993, 0.9996, sd));
  vec3 dusk=mix(uSkyHor,uSkyMid,smoothstep(-.08,.28,y));
  dusk=mix(dusk,uSkyTop,smoothstep(.23,.49,y));
  dusk+=vec3(1.,.28,.073)*(.63*pow(sd,13.)+.98*pow(sd,128.));
  dusk=mix(dusk,vec3(1.,.995,.863),smoothstep(.9981,.99855,sd));
  col=mix(col,dusk+veil*stroke*vec3(.28,.082,.025),uGold);

  // --- Moebius: ringed giant planet + orbital arc, fine plum ink lines ---
  if (uPlanet > 0.01){
    vec3 P = normalize(vec3(-.026,.239,-1.));
    float R = .085;
    vec3 Nr = normalize(vec3(.239,1.,.065));
    float cosA = dot(d, P);
    float ang = acos(clamp(cosA, -1.0, 1.0));
    vec3 pc = mix(vec3(.94,.975,.848), vec3(.718,.886,.823), 0.5);
    vec3 ink = uInk;
    vec3 pl = col;
    // ring: ray-plane hit around the planet centre
    float dn = dot(d, Nr);
    float tr = dot(P, Nr) / (abs(dn) < 1e-4 ? 1e-4 : dn);
    vec3 hit = d * tr;
    float rr = length(hit - P);
    float inRing = step(0.0, tr) * smoothstep(R*1.45, R*1.48, rr) * (1.0 - smoothstep(R*2.35, R*2.38, rr));
    float gap = line(rr - R*1.92, R*0.035);
    vec3 ringCol = mix(vec3(1.0, 0.92, 0.84), vec3(0.86, 0.78, 0.86), smoothstep(R*1.5, R*2.3, rr));
    // body
    float disc = 1.0 - smoothstep(R - 0.0015, R, ang);
    vec3 loc = d - P;
    float band = sin((dot(loc, Nr) / R) * 15.0 + vn(loc.xz * 40.0) * 1.2);
    vec3 body = mix(pc, vec3(.59,.774,.811), smoothstep(0.3, 0.9, band) * 0.5);
    // terminator lit from the sun
    vec3 nrm = normalize(loc + P * (R * 0.7));
    float lit = smoothstep(-0.2, 0.25, dot(normalize(loc / R + P * 0.6), normalize(uSunDir)));
    body = mix(body * vec3(0.78, 0.72, 0.86), body, lit);
    // cross-hatching in the planet's shadow side
    vec2 hp = vec2(dot(loc, vec3(1,0,0)), dot(loc, vec3(0,1,0))) * 900.0;
    float hatch = line(fract((hp.x + hp.y) * 0.5) - 0.5, 0.12) * (1.0 - lit);
    body = mix(body, ink, hatch * 0.35);
    // ring in front of the planet if its hit is closer than the disc surface
    bool front = dot(hit - P, d) < 0.0;
    pl = mix(pl, ringCol, inRing * (1.0 - disc) * 0.92);
    pl = mix(pl, body, disc);
    pl = mix(pl, ringCol, inRing * disc * (front ? 0.92 : 0.0));
    pl = mix(pl, ink, gap * inRing * 0.5);
    // ink outlines: planet limb + ring edges
    float inkL = line(ang - R, 0.0016);
    inkL = max(inkL, line(rr - R*1.47, R*0.012) * step(0.0, tr) * ((1.0 - disc) + (front?1.0:0.0)));
    inkL = max(inkL, line(rr - R*2.36, R*0.012) * step(0.0, tr) * ((1.0 - disc) + (front?1.0:0.0)));
    pl = mix(pl, ink, clamp(inkL, 0.0, 1.0) * 0.85);
    // orbital arc: a thin dashed great circle sweeping the sky
    vec3 An = normalize(vec3(.142,1.,.255));
    float arc = line(dot(d, An), 0.0022) * smoothstep(-0.02, 0.15, y);
    float dash = step(0.35, fract(atan(d.z, d.x) * 22.0));
    pl = mix(pl, vec3(1.,.92,.76), arc * mix(.4,.89,dash)*(1.-disc));
    // a few tiny moons on the arc
    float moon = 0.0;
    for (int i = 0; i < 3; i++){
      vec3 m = normalize(vec3(-0.55 + float(i) * 0.48, 0.38 - float(i) * 0.07, -0.85 + float(i) * 0.25));
      m = normalize(m - An * dot(m, An));
      float a = acos(clamp(dot(d, m), -1.0, 1.0));
      moon = max(moon, line(a - 0.007, 0.0012));
      pl = mix(pl, vec3(1.0, 0.95, 0.9), (1.0 - smoothstep(0.006, 0.007, a)));
    }
    pl = mix(pl, ink, moon * 0.85);
    col = mix(col, pl, uPlanet);
  }
  gl_FragColor = vec4(col, 1.0);
  #include <colorspace_fragment>
}`;

export function makeSky(G) {
  const mat = new THREE.ShaderMaterial({
    uniforms: G, vertexShader: VS, fragmentShader: FS,
    side: THREE.BackSide, depthWrite: false,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(4000, 48, 24), mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return mesh;
}
