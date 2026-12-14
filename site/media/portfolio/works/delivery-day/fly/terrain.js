import * as THREE from './three.js';
import {isPrague,valley} from './valley.js';
import { C } from './painter.js';

/* Harbour world layout (metres). Sea level y = 0, sea to the south (+z).
   c = "distance inland"; the town climbs the hillside north of the bay. */
const ss = (a, b, x) => { const t = Math.min(Math.max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const g = (x, s) => Math.exp(-(x * x) / (s * s));
function n2(x, z) {
  return Math.sin(x * 0.013 + Math.sin(z * 0.009)) * Math.cos(z * 0.011 - x * 0.004)
    + 0.5 * Math.sin(x * 0.031 - z * 0.027) * Math.sin(z * 0.023 + 1.7);
}

export function shoreZ(x) {
  return -11 + 0.00062 * Math.min(680,Math.abs(x)) ** 2 + 4.4*Math.sin(x/57) + 2.2*Math.cos(x/25)
    + 127*g(x-386,82) + 55*g(x+430,76);
}
export const LANDMARKS = {
  clock:[0,34,-132], lighthouse:[-22,0,122], arch:[-292,0,149], viaduct:[210,82,-200],
  windmills:[[-151,-240],[-84,-282],[24,-296],[92,-251]],
};
export const MOLE = [[63,shoreZ(63)+1],[-22,122]];
export const coast = (x,z) => shoreZ(x)-z;
const mix=(a,b,t)=>a+(b-a)*t;
export function heightAt(x,z) {
  if(isPrague)return valley(x,z);
  const c=coast(x,z);
  if(c<=0) return Math.max(-28,c*.145) + ss(0,44,-c)*n2(x,z)*1.35;
  const d=Math.max(0,c-15);
  const countryside=ss(120,340,Math.abs(x))*.8+.2;
  const hills=ss(26,265,c)*countryside;
  let h=Math.min(c*.84,3.1)+d*.24 + (6+13*countryside)*ss(155,345,c) + n2(x,z)*(1.3*ss(10,75,c)+12*hills);
  h+=hills*(12+15*Math.sin(x*.021+c*.009))+ss(220,500,c)*19*Math.sin(x*.011+c*.021);
  h=mix(h,140+37*n2(x*.41,z*.56)+24*Math.sin(x*.009+z*.004),ss(312,765,c));
  h+=17*g(x-390,85)*ss(18,110,c)+12*g(x+400,125)*ss(8,100,c);
  const terraces=(1-ss(142,245,Math.abs(x)))*(1-ss(163,253,c))*ss(20,62,c);
  const band=4, bottom=band*Math.floor(h/band);
  h=mix(h,bottom+band*ss(0.26,.77,(h-bottom)/band),terraces*.56);
  const plaza=Math.max(Math.abs(x)/28,Math.abs(z+121)/24);
  h=mix(h,34,1-ss(.98,1.6,plaza));
  // Continuous bowl across all six openings. The shoulders rise only beyond the abutments.
  const ax=Math.abs(x-210), az=Math.abs(z+200);
  const hollow=31+8*Math.pow(Math.min(1,ax/78),2)+2.8*Math.sin(x*.05+z*.02)+.028*(-z-200);
  h=mix(h,hollow,(1-ss(70,109,ax))*(1-ss(39,134,az)));
  const lip=ss(67,84,ax)*(1-ss(86,129,ax))*(1-ss(7,34,az));
  h=mix(h,82,lip);
  return h;
}

export function makeTerrain(mat) {
  const size = 2600, seg = 368;
  const geo = new THREE.PlaneGeometry(size, size, seg, seg);
  geo.rotateX(-Math.PI / 2);
  const p = geo.attributes.position;
  const col = new Float32Array(p.count * 3), emi = new Float32Array(p.count);
  const sand = C('#ead6a8'), grass = C('#80ad61'), grass2 = C('#a9c96a'), rock = C('#c7b9a0'),
    sea = C('#6aa7a6'), field = C('#c1ce78');
  for (let i = 0; i < p.count; i++) {
    const spread=v=>v*(.38+.62*(v/1300)**2);
    const x=spread(p.getX(i)), z=spread(p.getZ(i))-100;
    const h = heightAt(x, z);
    p.setXYZ(i, x, h, z);
    let k;
    if (h < 0.5) k = sea;
    else if (h < 4.2) k = sand;
    else {
      const m = 0.5 + 0.5 * Math.sin(x * 0.02) * Math.sin(z * 0.017 + 2);
      const light = ss(.08,.93,m+.12*Math.sin(x*.054+z*.13));
      const meadow = ss(76,105,h)*ss(.61,.88,m);
      k = grass.map((v,j)=>mix(mix(v,grass2[j],light),field[j],meadow));
    }
    col.set(k, i * 3);
  }
  geo.computeVertexNormals();
  // steep slopes read as pale rock
  const n = geo.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    if (p.getY(i) > 3 && n.getY(i) < 0.51) col.set(rock, i * 3);
  }
  geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('aEmi', new THREE.BufferAttribute(emi, 1));
  return new THREE.Mesh(geo, mat);
}

/* 256² height texture so the water shader can paint shoreline foam. */
export function makeHeightTexture(extent = 2600, res = 512) {
  const data = new Uint8Array(res * res);
  for (let j = 0; j < res; j++) for (let i = 0; i < res; i++) {
    const x = (i / (res - 1) - 0.5) * extent, z = (j / (res - 1) - 0.5) * extent - 250;
    data[j * res + i] = Math.max(0, Math.min(255, Math.round((heightAt(x, z) + 30) * 6)));
  }
  const t = new THREE.DataTexture(data, res, res, THREE.RedFormat, THREE.UnsignedByteType);
  t.magFilter = t.minFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}
