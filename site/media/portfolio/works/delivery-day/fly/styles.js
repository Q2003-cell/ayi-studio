import * as THREE from './three.js';

/* Three art directions. Keys 1/2/3 blend between them with no reload.
   Colours are authored as sRGB hex; THREE.Color converts to linear. */
export const STYLE_ORDER = ['moebius', 'ghibli', 'golden'];

export const STYLES = {
  moebius: {
    label: '莫比乌斯清线',
    sunDir: [-0.35, 0.82, 0.45], sunCol: '#fff7ea', shadow: '#c3aecb', rim: '#fff2e6',
    skyAmb: '#e9f4ee', skyTop: '#5cb8aa', skyMid: '#a2dcce', skyHor: '#ffcbb8',
    fogCol: '#f7d9cb', fogNear: 260, fogFar: 1500,
    ink: '#5b2c52', outlinePx: 1.42, hatch: 1, flat: 1, win: 0, planet: 1, beam: 0,
    cloudLit: '#fffaf1', cloudShade: '#e6c4d3',
    waterShallow: '#93dccb', waterDeep: '#4b9db6', glint: '#fff6ea', gold: 0,
    grain: 0.3, exposure: 1.0,
  },
  ghibli: {
    label: '吉卜力晴夏',
    sunDir: [-0.45, 0.72, 0.52], sunCol: '#fff3d9', shadow: '#889bcc', rim: '#fff4dd',
    skyAmb: '#cfe4f6', skyTop: '#1a62bf', skyMid: '#5da9e8', skyHor: '#f3f8ef',
    fogCol: '#c4def0', fogNear: 148, fogFar: 1110,
    ink: '#2b2a40', outlinePx: 0.63, hatch: 0, flat: 0, win: 0, planet: 0, beam: 0,
    cloudLit: '#ffffff', cloudShade: '#99b3df',
    waterShallow: '#37c6b8', waterDeep: '#20589b', glint: '#ffffff', gold: 0,
    grain: 0.2, exposure: 1.0,
  },
  golden: {
    label: '金色黄昏',
    sunDir: [-.358,.238,-.91], sunCol: '#ffbd72', shadow: '#725886', rim: '#ffcf8a',
    skyAmb: '#ab8096', skyTop: '#49365f', skyMid: '#db6860', skyHor: '#ffd08a',
    fogCol: '#efb38a', fogNear: 200, fogFar: 1250,
    ink: '#3a2132', outlinePx: .85, hatch: 0, flat: 0, win: 1, planet: 0, beam: 1,
    cloudLit: '#ffd59c', cloudShade: '#94699c',
    waterShallow: '#a87367', waterDeep: '#494364', glint: '#ffd27a', gold: 1,
    grain: 0.24, exposure: 1.0,
  },
};

const COLOR_KEYS = ['sunCol', 'shadow', 'rim', 'skyAmb', 'skyTop', 'skyMid', 'skyHor', 'fogCol',
  'ink', 'cloudLit', 'cloudShade', 'waterShallow', 'waterDeep', 'glint'];
const NUM_KEYS = ['fogNear', 'fogFar', 'outlinePx', 'hatch', 'flat', 'win', 'planet', 'beam', 'gold', 'grain'];

const uname = (k) => 'u' + k[0].toUpperCase() + k.slice(1);

/** Shared uniforms used by every material in the scene. */
export function makeGlobals() {
  const G = {
    uTime: { value: 0 }, uLightVP:{value:new THREE.Matrix4()}, uLightDepth:{value:null},
    uSunDir: { value: new THREE.Vector3(0, 1, 0) },
    uRes: { value: new THREE.Vector2(1920, 1080) },
    uTanHalfFov: { value: Math.tan(THREE.MathUtils.degToRad(30)) },
    uOutlineFar: { value: 420 },
  };
  for (const k of COLOR_KEYS) G[uname(k)] = { value: new THREE.Color() };
  for (const k of NUM_KEYS) G[uname(k)] = { value: 0 };
  return G;
}

const _tmp = new THREE.Color();
const _v = new THREE.Vector3();

/** Blend globals toward a style. a = 1 snaps. */
export function blendStyle(G, name, a) {
  const s = STYLES[name];
  for (const k of COLOR_KEYS) G[uname(k)].value.lerp(_tmp.set(s[k]), a);
  for (const k of NUM_KEYS) {
    const u = G[uname(k)];
    u.value += (s[k] - u.value) * a;
  }
  _v.set(s.sunDir[0], s.sunDir[1], s.sunDir[2]).normalize();
  G.uSunDir.value.lerp(_v, a).normalize();
}
