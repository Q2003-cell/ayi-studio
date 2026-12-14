import * as THREE from './three.js';

/* ------------------------------------------------------------------
   Painter — a tiny procedural geometry accumulator.
   Everything is welded into ONE flat-shaded mesh (plus one outline
   mesh) so a whole town costs ~2 draw calls.
-------------------------------------------------------------------*/

export const C = (hex) => {
  const c = new THREE.Color(hex);       // linear-space, colour-managed
  return [c.r, c.g, c.b];
};

const key = (x, y, z) =>
  (Math.round(x * 20) / 20) + '|' + (Math.round(y * 20) / 20) + '|' + (Math.round(z * 20) / 20);

export class Painter {
  constructor() {
    this.tris = [];               // {a,b,c,col,emi}
  }

  tri(a, b, c, col, emi = 0) {
    this.tris.push({ a, b, c, col, emi });
  }

  /** quad given in CCW order seen from outside */
  quad(a, b, c, d, col, emi = 0) {
    this.tri(a, b, c, col, emi);
    this.tri(a, c, d, col, emi);
  }

  /* ---------------- primitives ---------------- */

  box(cx, cy, cz, sx, sy, sz, col, o = {}) {
    const ry = o.ry || 0;
    const emi = o.emi || 0;
    const hx = sx / 2, hy = sy / 2, hz = sz / 2;
    const cs = Math.cos(ry), sn = Math.sin(ry);
    const P = (x, y, z) => [cx + x * cs + z * sn, cy + y, cz - x * sn + z * cs];
    const p000 = P(-hx, -hy, -hz), p100 = P(hx, -hy, -hz), p110 = P(hx, hy, -hz), p010 = P(-hx, hy, -hz);
    const p001 = P(-hx, -hy, hz), p101 = P(hx, -hy, hz), p111 = P(hx, hy, hz), p011 = P(-hx, hy, hz);
    this.quad(p001, p101, p111, p011, col, emi);   // +z
    this.quad(p100, p000, p010, p110, col, emi);   // -z
    this.quad(p101, p100, p110, p111, col, emi);   // +x
    this.quad(p000, p001, p011, p010, col, emi);   // -x
    this.quad(p010, p011, p111, p110, col, emi);   // +y
    if (!o.nobottom) this.quad(p000, p100, p101, p001, col, emi);   // -y
  }

  /** gable roof, ridge along local X */
  roof(cx, cy, cz, w, h, d, col, o = {}) {
    const ry = o.ry || 0, emi = o.emi || 0;
    const cs = Math.cos(ry), sn = Math.sin(ry);
    const P = (x, y, z) => [cx + x * cs + z * sn, cy + y, cz - x * sn + z * cs];
    const hw = w / 2, hd = d / 2;
    const b0 = P(-hw, 0, -hd), b1 = P(hw, 0, -hd), b2 = P(hw, 0, hd), b3 = P(-hw, 0, hd);
    const r0 = P(-hw, h, 0), r1 = P(hw, h, 0);
    this.quad(b3, b2, r1, r0, col, emi);
    this.quad(b1, b0, r0, r1, col, emi);
    this.tri(b1, r1, b2, col, emi);
    this.tri(b0, b3, r0, col, emi);
  }

  /** hip / pyramid roof */
  pyramid(cx, cy, cz, w, d, h, col, o = {}) {
    const ry = o.ry || 0;
    const cs = Math.cos(ry), sn = Math.sin(ry);
    const P = (x, y, z) => [cx + x * cs + z * sn, cy + y, cz - x * sn + z * cs];
    const hw = w / 2, hd = d / 2;
    const b0 = P(-hw, 0, -hd), b1 = P(hw, 0, -hd), b2 = P(hw, 0, hd), b3 = P(-hw, 0, hd);
    const a = P(0, h, 0);
    this.tri(b0, a, b1, col);
    this.tri(b1, a, b2, col);
    this.tri(b2, a, b3, col);
    this.tri(b3, a, b0, col);
  }

  cone(cx, cy, cz, r, h, seg, col, o = {}) {
    const ry = o.ry || 0, emi = o.emi || 0, rt = o.rt !== undefined ? o.rt : 0;
    const apex = [cx, cy + h, cz];
    const ring = [];
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * Math.PI * 2 + ry;
      ring.push([cx + Math.cos(a) * r, cy, cz + Math.sin(a) * r]);
    }
    for (let i = 0; i < seg; i++) {
      const p0 = ring[i], p1 = ring[(i + 1) % seg];
      if (rt > 0) {
        const b0 = [cx + (p0[0] - cx) * rt, cy + h, cz + (p0[2] - cz) * rt];
        const b1 = [cx + (p1[0] - cx) * rt, cy + h, cz + (p1[2] - cz) * rt];
        this.quad(p0, b0, b1, p1, col, emi);
      } else {
        this.tri(p0, apex, p1, col, emi);
      }
    }
    // bottom cap
    for (let i = 1; i < seg - 1; i++) {
      this.tri(ring[0], ring[i], ring[i + 1], col, emi);
    }
  }

  cyl(cx, cy, cz, r0, r1, h, seg, col, o = {}) {
    const ry = o.ry || 0, emi = o.emi || 0;
    const top = [], bot = [];
    for (let i = 0; i < seg; i++) {
      const a = (i / seg) * Math.PI * 2 + ry;
      top.push([cx + Math.cos(a) * r1, cy + h, cz + Math.sin(a) * r1]);
      bot.push([cx + Math.cos(a) * r0, cy, cz + Math.sin(a) * r0]);
    }
    for (let i = 0; i < seg; i++) {
      const j = (i + 1) % seg;
      this.quad(bot[i], top[i], top[j], bot[j], col, emi);
    }
    for (let i = 1; i < seg - 1; i++) {
      this.tri(top[0], top[i + 1], top[i], col, emi);
      this.tri(bot[0], bot[i], bot[i + 1], col, emi);
    }
  }

  sphere(cx, cy, cz, r, segW, segH, col, o = {}) {
    const sy = o.sy || 1, emi = o.emi || 0;
    const vert = (u, v) => {
      const th = (u / segW) * Math.PI * 2;
      const ph = (v / segH) * Math.PI;
      return [cx + Math.cos(th) * Math.sin(ph) * r,
              cy + Math.cos(ph) * r * sy,
              cz + Math.sin(th) * Math.sin(ph) * r];
    };
    for (let v = 0; v < segH; v++) {
      for (let u = 0; u < segW; u++) {
        const a = vert(u, v), b = vert(u + 1, v), c = vert(u + 1, v + 1), d = vert(u, v + 1);
        if (v === 0) this.tri(a, c, d, col, emi);
        else if (v === segH - 1) this.tri(a, b, c, col, emi);
        else this.quad(a, b, c, d, col, emi);
      }
    }
  }

  /* ---------------- build ---------------- */

  build(withOutline=true) {
    const pos = [], nor = [], colr = [], emi = [];
    const outPos = [], outNor = [];
    const acc = new Map();

    const faceN = (a, b, c) => {
      const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
      const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const l = Math.hypot(nx, ny, nz) || 1;
      return [nx / l, ny / l, nz / l];
    };

    // pass 1 — accumulate smooth normals for the outline hull
    if (withOutline) for (const t of this.tris) {
      const n = faceN(t.a, t.b, t.c);
      for (const p of [t.a, t.b, t.c]) {
        const k = key(p[0], p[1], p[2]);
        let e = acc.get(k);
        if (!e) { e = [0, 0, 0]; acc.set(k, e); }
        e[0] += n[0]; e[1] += n[1]; e[2] += n[2];
      }
    }

    // pass 2 — flat shading geometry + hull geometry
    for (const t of this.tris) {
      const n = faceN(t.a, t.b, t.c);
      for (const p of [t.a, t.b, t.c]) {
        pos.push(p[0], p[1], p[2]);
        nor.push(n[0], n[1], n[2]);
        colr.push(t.col[0], t.col[1], t.col[2]);
        emi.push(t.emi);
        if (!withOutline) continue;
        outPos.push(p[0], p[1], p[2]);
        const s = acc.get(key(p[0], p[1], p[2]));
        const l = Math.hypot(s[0], s[1], s[2]) || 1;
        outNor.push(s[0] / l, s[1] / l, s[2] / l);
      }
    }

    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute('aColor', new THREE.Float32BufferAttribute(colr, 3));
    g.setAttribute('aEmi', new THREE.Float32BufferAttribute(emi, 1));
    g.computeBoundingSphere();

    const og = new THREE.BufferGeometry();
    og.setAttribute('position', new THREE.Float32BufferAttribute(outPos, 3));
    og.setAttribute('normal', new THREE.Float32BufferAttribute(outNor, 3));
    if (withOutline) og.computeBoundingSphere();

    return { geometry: g, outline: og, triangles: this.tris.length };
  }
}
