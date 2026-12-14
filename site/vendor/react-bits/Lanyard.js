// Lanyard-JS-CSS, adapted from React Bits. See ../room-components-LICENSE.txt.
import { createElement } from "../room-react.js";
import { useEffect, useRef } from "../room-react.js";
const THREE = window.THREE;
const CARD_SIZES = {
  portrait: [1.6, 2.25],
  landscape: [2.25, 1.6]
};
const ANCHORS = { left: 0.27, center: 0.5, right: 0.73 };
const THICKNESS = 0.018;
const BEVEL = 7e-3;
const JOINTS = 4;
const NODE_WEIGHT = 1 / 0.05;
const MAX_STEP = 1 / 960;
const CATCH_TIME = 0.23;
const MAX_THROW_SPEED = 22;
const ITERATIONS = 2;
const SAMPLES = 72;
const FOV = 24;
const STRAP_WIDTH = 0.36;
const RING_RADIUS = 0.095;
const RING_TUBE = 0.0135;
const EYELET_RADIUS = 0.036;
const CLAMP_BODY = 0.15;
const FACE_WIDTH = 1024;
const FINISHES = {
  glossy: { roughness: 0.42, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06, foil: 0, anisotropy: 0 },
  matte: { roughness: 0.85, metalness: 0, clearcoat: 0, clearcoatRoughness: 0.6, foil: 0, anisotropy: 0 },
  holographic: { roughness: 0.3, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.04, foil: 1, anisotropy: 0 },
  metallic: { roughness: 0.36, metalness: 0.75, clearcoat: 0.5, clearcoatRoughness: 0.18, foil: 0, anisotropy: 0.7 }
};
const BAND_COLUMNS = [0, 0.07, 0.93, 1];
const BAND_BEND = [-0.95, -0.28, 0.28, 0.95];
const METALS = {
  silver: { color: "#d9dce2", roughness: 0.16 },
  gold: { color: "#e4b965", roughness: 0.2 },
  graphite: { color: "#4d4f55", roughness: 0.28 }
};
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const mix = (a, b, t) => a + (b - a) * t;
const parseColor = (value, fallback) => {
  try {
    const ctx = document.createElement("canvas").getContext("2d");
    if (!ctx) return fallback;
    ctx.fillStyle = "#000000";
    ctx.fillStyle = value;
    const resolved = ctx.fillStyle;
    if (resolved.startsWith("#")) {
      const n = parseInt(resolved.slice(1), 16);
      return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255];
    }
    const parts = resolved.match(/[\d.]+/g);
    if (!parts || parts.length < 3) return fallback;
    return [Number(parts[0]) / 255, Number(parts[1]) / 255, Number(parts[2]) / 255];
  } catch {
    return fallback;
  }
};
const toCss = (rgb, alpha = 1) => `rgba(${Math.round(rgb[0] * 255)}, ${Math.round(rgb[1] * 255)}, ${Math.round(rgb[2] * 255)}, ${alpha})`;
const seeded = (start) => {
  let state = start >>> 0;
  return () => {
    state = state + 1831565813 >>> 0;
    let t = state;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
};
const traceRoundedRect = (path, x, y, width, height, radius) => {
  const r = Math.max(0, Math.min(radius, width / 2, height / 2));
  const k = r * 0.4477;
  path.moveTo(x + r, y);
  path.lineTo(x + width - r, y);
  path.bezierCurveTo(x + width - k, y, x + width, y + k, x + width, y + r);
  path.lineTo(x + width, y + height - r);
  path.bezierCurveTo(x + width, y + height - k, x + width - k, y + height, x + width - r, y + height);
  path.lineTo(x + r, y + height);
  path.bezierCurveTo(x + k, y + height, x, y + height - k, x, y + height - r);
  path.lineTo(x, y + r);
  path.bezierCurveTo(x, y + k, x + k, y, x + r, y);
};
const loadImage = (cache, url) => {
  if (!url) return Promise.resolve(null);
  const cached = cache.get(url);
  if (cached) return cached;
  const promise = new Promise((resolve) => {
    const image = new Image();
    image.crossOrigin = "anonymous";
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = url;
  });
  cache.set(url, promise);
  return promise;
};
const cardLayout = (orientation, cornerRadius) => {
  const [width, height] = CARD_SIZES[orientation] || CARD_SIZES.portrait;
  const radius = mix(0.03, Math.min(width, height) * 0.2, clamp(cornerRadius, 0, 1));
  const slot = { width: 0.34, height: 0.07, y: height / 2 - 0.13 };
  const ringY = height / 2 - 0.055;
  return { width, height, radius, slot, ringY, hangY: ringY + RING_RADIUS };
};
const buildCardGeometry = (layout) => {
  const { width, height, radius, slot } = layout;
  const outline = new THREE.Shape();
  traceRoundedRect(
    outline,
    -width / 2 + BEVEL,
    -height / 2 + BEVEL,
    width - BEVEL * 2,
    height - BEVEL * 2,
    Math.max(radius - BEVEL, 5e-3)
  );
  const hole = new THREE.Path();
  traceRoundedRect(
    hole,
    -slot.width / 2 - BEVEL,
    slot.y - slot.height / 2 - BEVEL,
    slot.width + BEVEL * 2,
    slot.height + BEVEL * 2,
    slot.height / 2 + BEVEL
  );
  outline.holes.push(hole);
  const body = new THREE.ExtrudeGeometry(outline, {
    depth: THICKNESS,
    bevelEnabled: true,
    bevelThickness: BEVEL,
    bevelSize: BEVEL,
    bevelSegments: 5,
    curveSegments: 24
  });
  body.translate(0, 0, -THICKNESS / 2);
  const face = new THREE.ShapeGeometry(outline, 24);
  const position = face.getAttribute("position");
  const uv = face.getAttribute("uv");
  for (let i = 0; i < position.count; i++) {
    uv.setXY(i, (position.getX(i) + width / 2) / width, (position.getY(i) + height / 2) / height);
  }
  uv.needsUpdate = true;
  return { body, face };
};
const buildClampGeometry = (width) => {
  const shape = new THREE.Shape();
  const w = width * 1.16;
  traceRoundedRect(shape, -w / 2 + 0.014, -CLAMP_BODY / 2 + 0.014, w - 0.028, CLAMP_BODY - 0.028, 0.024);
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.02,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.014,
    bevelSegments: 6,
    curveSegments: 10
  });
  geometry.translate(0, 0, -0.01);
  return geometry;
};
const buildBandGeometry = (count) => {
  const columns = BAND_COLUMNS.length;
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * columns * 3), 3));
  geometry.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(count * columns * 3), 3));
  geometry.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(count * columns * 2), 2));
  const index = [];
  for (let i = 0; i < count - 1; i++) {
    for (let c = 0; c < columns - 1; c++) {
      const a = i * columns + c;
      index.push(a, a + columns, a + 1, a + 1, a + columns, a + columns + 1);
    }
  }
  geometry.setIndex(index);
  return geometry;
};
const buildEnvironment = (renderer) => {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0.035, 0.035, 0.04);
  const geometry = new THREE.PlaneGeometry(1, 1);
  const materials = [];
  const panel = (intensity, position, scale, rotation = 0) => {
    const material = new THREE.MeshBasicMaterial({
      color: new THREE.Color(intensity, intensity, intensity),
      side: THREE.DoubleSide
    });
    materials.push(material);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...position);
    mesh.scale.set(scale[0], scale[1], 1);
    mesh.lookAt(0, 0, 0);
    mesh.rotateZ(rotation);
    scene.add(mesh);
  };
  panel(2.6, [0, 4.5, 8], [9, 4]);
  panel(6, [-5.5, 0.5, 7], [0.9, 14]);
  panel(4, [5, -0.5, 8], [0.6, 14]);
  panel(3.5, [0, -1, 9], [24, 0.35], Math.PI / 3);
  panel(2.5, [1, 2.5, 9], [24, 0.2], Math.PI / 3);
  panel(1.4, [0, 6, -6], [12, 4]);
  panel(0.5, [0, -7, 1], [16, 6]);
  panel(0.9, [8, 0, -2], [4, 10]);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(scene, 0.035);
  pmrem.dispose();
  geometry.dispose();
  materials.forEach((material) => material.dispose());
  return target;
};
const makeCanvasTexture = (canvas, anisotropy) => {
  const texture = new THREE.CanvasTexture(canvas);
  texture.encoding = THREE.sRGBEncoding;
  texture.anisotropy = anisotropy;
  return texture;
};
const buildGrainTexture = () => {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);
  const random = seeded(7);
  const field = Float32Array.from({ length: size * size }, () => random());
  const height = (x, y) => {
    let sum = 0;
    for (let j = -1; j <= 1; j++) {
      for (let i = -1; i <= 1; i++) sum += field[(y + j + size) % size * size + (x + i + size) % size];
    }
    return sum / 9 * 1.6;
  };
  const image = ctx.createImageData(size, size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = height((x - 1 + size) % size, y) - height((x + 1) % size, y);
      const ny = height(x, (y - 1 + size) % size) - height(x, (y + 1) % size);
      const length = Math.hypot(nx, ny, 1);
      const i = (y * size + x) * 4;
      image.data[i] = (nx / length * 0.5 + 0.5) * 255;
      image.data[i + 1] = (ny / length * 0.5 + 0.5) * 255;
      image.data[i + 2] = (1 / length * 0.5 + 0.5) * 255;
      image.data[i + 3] = 255;
    }
  }
  ctx.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(5, 7);
  return texture;
};
const buildWeaveTexture = () => {
  const size = 128;
  const threads = 8;
  const random = seeded(19);
  const fiber = Float32Array.from({ length: size * size }, () => random());
  const profile = (f) => Math.sqrt(Math.max(0, 1 - 4 * f * f));
  const height = (x, y) => {
    const px = (x % size + size) % size;
    const py = (y % size + size) % size;
    const u = px / size * threads;
    const v = py / size * threads;
    const cu = Math.floor(u);
    const cv = Math.floor(v);
    const fu = u - cu - 0.5;
    const fv = v - cv - 0.5;
    const lift = (cu + cv) % 2 === 0;
    const warp = profile(fu) * (0.55 + 0.45 * Math.cos(fv * Math.PI * (lift ? 1 : 0.6)));
    const weft = profile(fv) * (0.55 + 0.45 * Math.cos(fu * Math.PI * (lift ? 0.6 : 1)));
    return (lift ? Math.max(warp, weft * 0.7) : Math.max(weft, warp * 0.7)) + fiber[py * size + px] * 0.08;
  };
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const nx = (height(x - 1, y) - height(x + 1, y)) * 1.6;
      const ny = (height(x, y - 1) - height(x, y + 1)) * 1.6;
      const length = Math.hypot(nx, ny, 1);
      const i = (y * size + x) * 4;
      data[i] = (nx / length * 0.5 + 0.5) * 255;
      data[i + 1] = (ny / length * 0.5 + 0.5) * 255;
      data[i + 2] = (1 / length * 0.5 + 0.5) * 255;
      data[i + 3] = 255;
    }
  }
  const texture = new THREE.DataTexture(data, size, size);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  return texture;
};
// Source pixel bounds for the two supplied transparent portraits.
const frontCrop = { hat: 46, bottom: 1448 };
const backCrop = { hat: 10, bottom: 1396 };
const paintFace = (canvas, image, color, crop) => {
  const ctx = canvas.getContext("2d");
  const w = canvas.width, h = canvas.height;
  const paper = ctx.createLinearGradient(0, 0, w, h);
  paper.addColorStop(0, "#ffffff");
  paper.addColorStop(0.46, toCss(color));
  paper.addColorStop(1, "#eee9dd");
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, w, h);
  ctx.save();
  // A shallow ivory relief, lit from the top left on both prints.
  const logo = (offset, ink) => {
    ctx.fillStyle = ink;
    ctx.font = "italic 900 110px Arial, sans-serif";
    ctx.fillText("ayi", 78 + offset, 157 + offset);
    ctx.font = "bold 76px Arial, sans-serif";
    ctx.fillText("✦", 245 + offset, 149 + offset);
  };
  ctx.shadowColor = "rgba(99, 81, 53, .32)";
  ctx.shadowBlur = 7;
  ctx.shadowOffsetY = 3;
  logo(3, "#cbc6bb");
  ctx.shadowColor = "transparent";
  logo(-3, "#fff");
  logo(0, "#eae7df");
  ctx.fillStyle = "#504d47";
  ctx.font = "500 60px Arial, sans-serif";
  ctx.textAlign = "right";
  ctx.fillText("@ayi", w - 74, 148);
  ctx.restore();
  if (image) {
    // Print past the bevel. The rounded 3D face itself clips the portrait.
    const top = Math.round(h * 0.135);
    const scale = (h - top + 6) / (crop.bottom - crop.hat);
    const width = image.width * scale;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(image, (w - width) / 2, top - crop.hat * scale, width, image.height * scale);
  }
};
const paintStrap = (canvas, color) => {
  canvas.width = 192;
  canvas.height = 384;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = toCss(color);
  ctx.fillRect(0, 0, 192, 384);
  ctx.fillStyle = "#ffffff12";
  for (let y = 0; y < 384; y += 4) ctx.fillRect(0, y, 192, 1);
  ctx.fillStyle = "#ffffff30";
  for (let y = 0; y < 384; y += 12) {
    ctx.fillRect(10, y, 2, 6);
    ctx.fillRect(180, y, 2, 6);
  }
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.font = "italic 800 79px Arial, sans-serif";
  ctx.fillText("ayi", 96, 212);
  return 2;
};
const createSimulation = () => {
  const vectors = () => Array.from({ length: JOINTS + 1 }, () => new THREE.Vector3());
  return {
    nodes: vectors(),
    previous: vectors(),
    velocities: vectors(),
    lengths: new Float64Array(JOINTS),
    impulses: new Float64Array(JOINTS),
    rest: 1,
    releaseTime: 0,
    anchor: new THREE.Vector3(),
    body: {
      position: new THREE.Vector3(),
      previous: new THREE.Vector3(),
      velocity: new THREE.Vector3(),
      quaternion: new THREE.Quaternion(),
      previousQuaternion: new THREE.Quaternion(),
      angular: new THREE.Vector3(),
      mass: 1,
      inverseInertia: new THREE.Vector3(1, 1, 1),
      hang: new THREE.Vector3()
    },
    grab: null,
    turn: 0,
    flipAngle: 0,
    flipSpeed: 0,
    twist: 0,
    twistRaw: 0,
    calm: 0
  };
};
const scratch = {
  a: new THREE.Vector3(),
  b: new THREE.Vector3(),
  c: new THREE.Vector3(),
  d: new THREE.Vector3(),
  e: new THREE.Vector3(),
  f: new THREE.Vector3(),
  g: new THREE.Vector3(),
  pin: new THREE.Vector3(),
  q: new THREE.Quaternion(),
  r: new THREE.Quaternion()
};
const applyInverseInertia = (body, vector, out) => {
  scratch.r.copy(body.quaternion).invert();
  out.copy(vector).applyQuaternion(scratch.r);
  out.set(out.x * body.inverseInertia.x, out.y * body.inverseInertia.y, out.z * body.inverseInertia.z);
  return out.applyQuaternion(body.quaternion);
};
const rotateBody = (q, w) => {
  const { x: qx, y: qy, z: qz, w: qw } = q;
  q.x += 0.5 * (w.x * qw + w.y * qz - w.z * qy);
  q.y += 0.5 * (w.y * qw + w.z * qx - w.x * qz);
  q.z += 0.5 * (w.z * qw + w.x * qy - w.y * qx);
  q.w += 0.5 * (-w.x * qx - w.y * qy - w.z * qz);
  q.normalize();
};
const bodyWeight = (body, r, normal) => {
  const rn = scratch.c.crossVectors(r, normal);
  return 1 / body.mass + rn.dot(applyInverseInertia(body, rn, scratch.d));
};
const pushBody = (body, r, impulse) => {
  body.position.addScaledVector(impulse, 1 / body.mass);
  rotateBody(body.quaternion, applyInverseInertia(body, scratch.e.crossVectors(r, impulse), scratch.f));
};
const solveSegment = (sim, i, h, physics) => {
  const { nodes, body } = sim;
  const a = nodes[i];
  const wa = i === 0 ? 0 : NODE_WEIGHT;
  const last = i === JOINTS - 1;
  const r = scratch.g;
  let b = nodes[i + 1];
  if (last) {
    r.copy(body.hang).applyQuaternion(body.quaternion);
    b = scratch.b.copy(body.position).add(r);
  }
  const delta = scratch.a.subVectors(b, a);
  const length = delta.length();
  const stretch = length - sim.rest;
  if (stretch <= 0 || length < 1e-9) return;
  const normal = delta.divideScalar(length);
  const pinned = last && sim.grab;
  const wb = last ? (pinned ? 0 : bodyWeight(body, r, normal)) : NODE_WEIGHT;
  const rate = (length - sim.lengths[i]) / h;
  const tension = physics.hold * Math.tanh(physics.stiffness * stretch / physics.hold) + physics.spring * stretch + physics.bandDamping * Math.max(0, rate);
  // Gradually catch a thrown card instead of cancelling the flick on release.
  const force = last && sim.releaseTime > 0 ? Math.min(tension, physics.hold * (1 - sim.releaseTime / CATCH_TIME)) : tension;
  const room = force * h * h - sim.impulses[i];
  if (room <= 0) return;
  const lambda = Math.min(stretch / (wa + wb), room);
  sim.impulses[i] += lambda;
  if (wa) a.addScaledVector(normal, lambda * wa);
  if (pinned) return;
  if (last) pushBody(body, r, normal.multiplyScalar(-lambda));
  else b.addScaledVector(normal, -lambda * wb);
};
const placeHanging = (sim, layout, intro) => {
  const { nodes, previous, velocities, body, anchor } = sim;
  nodes[0].copy(anchor);
  for (let i = 1; i <= JOINTS; i++) {
    nodes[i].copy(nodes[i - 1]);
    const angle = intro ? 0.075 : 0;
    nodes[i].x += Math.sin(angle) * sim.rest;
    nodes[i].y -= Math.cos(angle) * sim.rest;
  }
  body.quaternion.identity();
  if (intro) body.quaternion.setFromAxisAngle(new THREE.Vector3(0, 0, 1), 0.042);
  body.hang.set(0, layout.hangY, 0);
  const offset = scratch.a.copy(body.hang).applyQuaternion(body.quaternion);
  body.position.copy(nodes[JOINTS]).sub(offset);
  body.previous.copy(body.position);
  body.previousQuaternion.copy(body.quaternion);
  body.velocity.set(0, 0, 0);
  body.angular.set(0, 0, 0);
  for (let i = 0; i <= JOINTS; i++) {
    previous[i].copy(nodes[i]);
    velocities[i].set(0, 0, 0);
  }
  sim.lengths.fill(sim.rest);
  sim.releaseTime = 0;
  sim.turn = 0;
  sim.flipAngle = 0;
  sim.flipSpeed = 0;
  sim.twist = 0;
  sim.twistRaw = 0;
  sim.calm = 0;
};
const configureSimulation = (sim, layout, length) => {
  sim.rest = length / JOINTS;
  const { width, height } = layout;
  const body = sim.body;
  const t = THICKNESS + BEVEL * 2;
  body.mass = 1;
  body.inverseInertia.set(
    12 / (height * height + t * t),
    12 / (width * width + t * t),
    12 / (width * width + height * height)
  );
  body.hang.set(0, layout.hangY, 0);
};
const stepSimulation = (sim, dt, physics, time) => {
  const steps = Math.max(1, Math.ceil(dt / MAX_STEP - 1e-6));
  const h = dt / steps;
  const { nodes, previous, velocities, body } = sim;
  const windX = physics.breeze * (Math.sin(time * 0.53) * 0.7 + Math.sin(time * 1.31 + 1.7) * 0.3) * 3;
  const windZ = physics.breeze * Math.sin(time * 0.37 + 0.6) * 2;
  const grab = sim.grab;
  const pin = scratch.pin;
  const nodeDrag = Math.exp(-physics.nodeDrag * h);
  const linearDrag = Math.exp(-physics.linearDrag * h);
  const angularDrag = Math.exp(-physics.angularDrag * h);
  for (let s = 0; s < steps; s++) {
    for (let i = 1; i < JOINTS; i++) {
      const v = velocities[i];
      v.y -= physics.gravity * h;
      v.x += windX * h;
      v.z += windZ * h;
      previous[i].copy(nodes[i]);
      nodes[i].addScaledVector(v, h);
    }
    body.previous.copy(body.position);
    body.previousQuaternion.copy(body.quaternion);
    const q = body.quaternion;
    // Split the local swivel from the limited swing so the pin stays on the same axis.
    const error = sim.turn - sim.flipAngle;
    sim.flipSpeed += (165 * error - 20 * sim.flipSpeed) * h;
    sim.flipAngle += sim.flipSpeed * h;
    sim.releaseTime = Math.max(0, sim.releaseTime - h);
    const up = scratch.a.set(0, 1, 0).applyQuaternion(q);
    const front = scratch.b.set(-up.x * up.z, -up.y * up.z, 1 - up.z * up.z);
    if (front.lengthSq() > 1e-3) {
      const facing = scratch.d.set(0, 0, 1).applyQuaternion(q);
      const raw = Math.atan2(scratch.e.crossVectors(front, facing).dot(up), front.dot(facing));
      let turned = raw - sim.twistRaw;
      if (turned > Math.PI) turned -= Math.PI * 2;
      else if (turned < -Math.PI) turned += Math.PI * 2;
      sim.twist += turned;
      sim.twistRaw = raw;
    }
    if (grab) {
      // Pin the actual point under the finger, even when pulling from a corner.
      q.slerp(grab.rotation, 1 - Math.exp(-32 * h));
      pin.lerpVectors(grab.from, grab.target, (s + 1) / steps);
      body.position.copy(pin).sub(scratch.g.copy(grab.local).applyQuaternion(q));
    } else {
      const spin = body.angular.dot(up);
      body.angular.addScaledVector(up, (-physics.twist * sim.twist - physics.twistDamping * spin) * h);
      body.velocity.y -= physics.gravity * h;
      body.velocity.x += windX * 0.35 * h;
      body.velocity.z += windZ * 0.35 * h;
      body.position.addScaledVector(body.velocity, h);
      rotateBody(q, scratch.f.copy(body.angular).multiplyScalar(h));
    }
    sim.impulses.fill(0);
    for (let iteration = 0; iteration < ITERATIONS; iteration++) {
      for (let i = 0; i < JOINTS; i++) solveSegment(sim, i, h, physics);
    }
    for (let i = 1; i < JOINTS; i++) {
      const v = velocities[i].subVectors(nodes[i], previous[i]).divideScalar(h).multiplyScalar(nodeDrag);
      v.multiplyScalar(1 / (1 + physics.nodeAir * v.length() * h));
    }
    body.velocity.subVectors(body.position, body.previous).divideScalar(h);
    const dq = scratch.q.copy(body.previousQuaternion).invert().premultiply(body.quaternion);
    body.angular.set(dq.x, dq.y, dq.z).multiplyScalar(2 / h * (dq.w < 0 ? -1 : 1));
    const normal = scratch.a.set(0, 0, 1).applyQuaternion(body.quaternion);
    const across = body.velocity.dot(normal);
    const along = scratch.b.copy(body.velocity).addScaledVector(normal, -across);
    along.multiplyScalar(1 / (1 + physics.air * along.length() * h));
    body.velocity.copy(along).addScaledVector(normal, across / (1 + physics.broadside * Math.abs(across) * h)).multiplyScalar(linearDrag);
    body.angular.multiplyScalar(angularDrag / (1 + physics.spinAir * body.angular.length() * h));
    if (body.velocity.lengthSq() > 3600) body.velocity.setLength(60);
    if (body.angular.lengthSq() > 1600) body.angular.setLength(40);
    nodes[JOINTS].copy(body.hang).applyQuaternion(body.quaternion).add(body.position);
    for (let i = 0; i < JOINTS; i++) sim.lengths[i] = nodes[i].distanceTo(nodes[i + 1]);
  }
  if (grab) grab.from.copy(grab.target);
  let energy = body.velocity.lengthSq() + body.angular.lengthSq() * 0.3 + sim.flipSpeed ** 2;
  for (let i = 1; i < JOINTS; i++) energy += velocities[i].lengthSq() * 0.05;
  sim.calm = energy < 2e-4 ? sim.calm + dt : 0;
};
const Lanyard = ({
  frontImage,
  backImage,
  imageFit = "cover",
  cardColor = "#ffffff",
  orientation = "portrait",
  finish = "glossy",
  cornerRadius = 0.3,
  size = 0.6,
  anchor = "center",
  strapLength = 0.5,
  strapImage,
  strapColor = "#111111",
  strapWidth = 0.65,
  metal = "silver",
  gravity = 1,
  damping = 0.5,
  elasticity = 0.5,
  breeze = 0.5,
  interactive = true,
  intro = true,
  className = "",
  style
}) => {
  const containerRef = useRef(null);
  const settingsRef = useRef(null);
  const applyRef = useRef(null);
  settingsRef.current = {
    frontImage,
    backImage,
    imageFit: imageFit === "contain" ? "contain" : "cover",
    cardColor,
    orientation: orientation === "landscape" ? "landscape" : "portrait",
    finish,
    cornerRadius,
    size,
    anchor,
    strapLength,
    strapImage,
    strapColor,
    strapWidth,
    metal,
    gravity,
    damping,
    elasticity,
    breeze,
    interactive,
    intro
  };
  useEffect(() => {
    applyRef.current?.();
  });
  useEffect(() => {
    const container = containerRef.current;
    const panel = container?.closest("#panel");
    const scroller = container?.closest("#pbody");
    if (!panel || !scroller) return;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      container.classList.add("lanyard-fallback");
      return void 0;
    }
    renderer.setClearColor(0, 0);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.toneMappingExposure = 1;
    const canvas = renderer.domElement;
    canvas.className = "lanyard-canvas";
    canvas.setAttribute("aria-hidden", "true");
    // The entire panel renders the band. Only the projected card captures input.
    const surface = document.createElement("div");
    surface.className = "badge-surface";
    const handle = document.createElement("div");
    handle.className = "badge-handle";
    surface.append(canvas, handle);
    panel.appendChild(surface);
    const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const scene = new THREE.Scene();
    const environment = buildEnvironment(renderer);
    scene.environment = environment.texture;
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 200);
    const keyLight = new THREE.DirectionalLight(16777215, 0.82);
    keyLight.position.set(-2.5, 4, 6);
    const fillLight = new THREE.DirectionalLight(16777215, 0.22);
    fillLight.position.set(3, -1, 4);
    scene.add(keyLight, fillLight);
    const imageCache = new Map();
    const images = { front: null, back: null, strap: null };
    const frontCanvas = document.createElement("canvas");
    const backCanvas = document.createElement("canvas");
    const strapCanvas = document.createElement("canvas");
    const frontTexture = makeCanvasTexture(frontCanvas, anisotropy);
    const backTexture = makeCanvasTexture(backCanvas, anisotropy);
    const strapTexture = makeCanvasTexture(strapCanvas, anisotropy);
    strapTexture.wrapS = THREE.ClampToEdgeWrapping;
    strapTexture.wrapT = THREE.RepeatWrapping;
    const grain = buildGrainTexture();
    const weave = buildWeaveTexture();
    const frontMaterial = new THREE.MeshBasicMaterial({ map: frontTexture });
    const backMaterial = new THREE.MeshBasicMaterial({ map: backTexture });
    const edgeMaterial = new THREE.MeshPhysicalMaterial({
      normalMap: grain,
      normalScale: new THREE.Vector2(0.06, 0.06)
    });
    const metalMaterial = new THREE.MeshStandardMaterial({ metalness: 1 });
    const bandMaterial = new THREE.MeshPhysicalMaterial({
      map: strapTexture,
      normalMap: weave,
      normalScale: new THREE.Vector2(0.7, 0.7),
      roughness: 0.68,
      sheen: 1,
      sheenRoughness: 0.42,
      sheenColor: new THREE.Color(0.32, 0.32, 0.34),
      side: THREE.DoubleSide
    });
    const cardGroup = new THREE.Group();
    const bodyMesh = new THREE.Mesh(void 0, edgeMaterial);
    const frontMesh = new THREE.Mesh(void 0, frontMaterial);
    const backMesh = new THREE.Mesh(void 0, backMaterial);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(RING_RADIUS, RING_TUBE, 18, 72), metalMaterial);
    ring.rotation.y = Math.PI / 2 - 0.7;
    cardGroup.add(bodyMesh, frontMesh, backMesh, ring);
    scene.add(cardGroup);
    const bandGeometry = buildBandGeometry(SAMPLES);
    const band = new THREE.Mesh(bandGeometry, bandMaterial);
    band.frustumCulled = false;
    scene.add(band);
    const clampGroup = new THREE.Group();
    const clampMesh = new THREE.Mesh(buildClampGeometry(STRAP_WIDTH), metalMaterial);
    clampMesh.position.y = EYELET_RADIUS + CLAMP_BODY / 2 - 4e-3;
    const eyelet = new THREE.Mesh(new THREE.TorusGeometry(EYELET_RADIUS, 0.0105, 14, 40), metalMaterial);
    clampGroup.add(clampMesh, eyelet);
    scene.add(clampGroup);
    const sim = createSimulation();
    const controls = [];
    const mouth = new THREE.Vector3();
    const tuck = new THREE.Vector3();
    const curve = new THREE.CatmullRomCurve3(controls, false, "centripetal");
    const view = { width: 1, height: 1 };
    let layout = cardLayout("portrait", 0.3);
    let applied = {};
    let strapScale = STRAP_WIDTH;
    let tileRatio = 2;
    let raf = 0;
    let last = performance.now();
    let time = 0;
    let visible = true;
    let alive = true;
    let placed = false;
    let flightEnd = 0;
    let activePointer = null;
    let imageToken = 0;
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const paintFaces = () => {
      const s = settingsRef.current;
      const color = parseColor(s.cardColor, [1, 1, 1]);
      const width = FACE_WIDTH;
      const height = Math.round(FACE_WIDTH * layout.height / layout.width);
      if (frontCanvas.width !== width || frontCanvas.height !== height) {
        frontCanvas.width = width;
        frontCanvas.height = height;
        backCanvas.width = width;
        backCanvas.height = height;
        frontTexture.dispose();
        backTexture.dispose();
      }
      paintFace(frontCanvas, images.front, color, frontCrop);
      paintFace(backCanvas, images.back || images.front, color, images.back ? backCrop : frontCrop);
      frontTexture.needsUpdate = true;
      backTexture.needsUpdate = true;
      start();
    };
    const repaintStrap = () => {
      const s = settingsRef.current;
      tileRatio = paintStrap(strapCanvas, parseColor(s.strapColor, [0.07, 0.07, 0.07]));
      weave.repeat.set(2, 2 * tileRatio);
      strapTexture.dispose();
      strapTexture.needsUpdate = true;
      start();
    };
    const frameView = () => {
      const s = settingsRef.current;
      const aspect = view.width / view.height;
      let viewHeight = layout.height / clamp(s.size, 0.15, 0.9);
      const minimumWidth = layout.width / 0.738;
      if (viewHeight * aspect < minimumWidth) viewHeight = minimumWidth / aspect;
      const viewWidth = viewHeight * aspect;
      camera.aspect = aspect;
      camera.position.set(0, 0, viewHeight / 2 / Math.tan(FOV * Math.PI / 360));
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      const anchorX = ((ANCHORS[s.anchor] ?? 0.5) - 0.5) * viewWidth;
      view.scale = view.height / viewHeight;
      const anchorY = viewHeight / 2 - 0.05;
      const cardTop = viewHeight / 2 - viewHeight * mix(0.12, 0.42, clamp(s.strapLength, 0, 1));
      const hangTop = cardTop + (layout.hangY - layout.height / 2);
      sim.anchor.set(anchorX, anchorY, 0);
      configureSimulation(sim, layout, anchorY - hangTop);
      sim.nodes[0].copy(sim.anchor);
      sim.previous[0].copy(sim.anchor);
    };
    const apply = () => {
      const s = settingsRef.current;
      const layoutKey = `${s.orientation}|${s.cornerRadius}`;
      if (layoutKey !== applied.layoutKey) {
        layout = cardLayout(s.orientation, s.cornerRadius);
        const geometry = buildCardGeometry(layout);
        bodyMesh.geometry.dispose();
        frontMesh.geometry.dispose();
        backMesh.geometry.dispose();
        bodyMesh.geometry = geometry.body;
        frontMesh.geometry = geometry.face;
        backMesh.geometry = geometry.face.clone();
        frontMesh.position.z = THICKNESS / 2 + BEVEL + 6e-4;
        backMesh.rotation.y = Math.PI;
        backMesh.position.z = -(THICKNESS / 2 + BEVEL + 6e-4);
        ring.position.set(0, layout.ringY, 0);
        applied.framingKey = "";
      }
      const framingKey = `${layoutKey}|${s.size}|${s.anchor}|${s.strapLength}|${view.width}|${view.height}`;
      if (framingKey !== applied.framingKey) {
        frameView();
        if (!placed) {
          placeHanging(sim, layout, s.intro && !reducedMotion);
          placed = true;
        } else if (layoutKey !== applied.layoutKey) {
          placeHanging(sim, layout, false);
        }
      }
      const imageKey = `${s.frontImage}|${s.backImage}|${s.strapImage}`;
      if (imageKey !== applied.imageKey) {
        const token = ++imageToken;
        Promise.all([
          loadImage(imageCache, s.frontImage),
          loadImage(imageCache, s.backImage),
          loadImage(imageCache, s.strapImage)
        ]).then(([front, back, strap]) => {
          if (!alive || token !== imageToken) return;
          images.front = front;
          images.back = back;
          images.strap = strap;
          paintFaces();
          repaintStrap();
        });
      }
      const faceKey = `${layoutKey}|${s.cardColor}|${s.imageFit}`;
      if (faceKey !== applied.faceKey) paintFaces();
      if (s.strapColor !== applied.strapColor) repaintStrap();
      const finish2 = FINISHES[s.finish] || FINISHES.glossy;
      const card = parseColor(s.cardColor, [1, 1, 1]);
      edgeMaterial.color.setRGB(card[0] * 0.83, card[1] * 0.82, card[2] * 0.8).convertSRGBToLinear();
      edgeMaterial.roughness = Math.min(finish2.roughness, 0.35);
      edgeMaterial.metalness = finish2.metalness;
      edgeMaterial.clearcoat = 1;
      edgeMaterial.clearcoatRoughness = 0.08;
      const metalLook = METALS[s.metal] || METALS.silver;
      metalMaterial.color.set(metalLook.color);
      metalMaterial.roughness = metalLook.roughness;
      strapScale = STRAP_WIDTH * clamp(s.strapWidth, 0.4, 2);
      if (strapScale !== applied.strapScale) {
        clampMesh.geometry.dispose();
        clampMesh.geometry = buildClampGeometry(strapScale);
      }
      applied = { layoutKey, framingKey, imageKey, faceKey, strapColor: s.strapColor, strapScale };
      start();
    };
    const points = Array.from({ length: SAMPLES }, () => new THREE.Vector3());
    const sides = Array.from({ length: SAMPLES }, () => new THREE.Vector3());
    const bends = BAND_BEND.map((angle) => [Math.cos(angle), Math.sin(angle)]);
    const work = {
      tangent: new THREE.Vector3(),
      toCamera: new THREE.Vector3(),
      basis: new THREE.Matrix4(),
      up: new THREE.Vector3(),
      across: new THREE.Vector3(),
      facing: new THREE.Vector3(),
      end: new THREE.Vector3()
    };
    const updateBand = () => {
      const hang = sim.nodes[JOINTS];
      const reach = EYELET_RADIUS + CLAMP_BODY + 0.05;
      let guide = JOINTS - 1;
      while (guide > 0 && sim.nodes[guide].distanceTo(hang) < reach * 1.1) guide--;
      const axis = work.up.subVectors(sim.nodes[guide], hang);
      if (axis.lengthSq() < 1e-8) axis.set(0, 1, 0).applyQuaternion(sim.body.quaternion);
      axis.normalize();
      mouth.copy(hang).addScaledVector(axis, reach);
      tuck.copy(hang).addScaledVector(axis, EYELET_RADIUS + CLAMP_BODY * 0.35);
      controls.length = 0;
      for (let i = 0; i <= guide; i++) controls.push(sim.nodes[i]);
      controls.push(mouth, tuck);
      curve.updateArcLengths();
      for (let i = 0; i < SAMPLES; i++) curve.getPointAt(i / (SAMPLES - 1), points[i]);
      const length = curve.getLength();
      const held = 1 - mouth.distanceTo(tuck) / Math.max(length, 1e-3);
      const position = bandGeometry.getAttribute("position");
      const normal = bandGeometry.getAttribute("normal");
      const uv = bandGeometry.getAttribute("uv");
      const columns = BAND_COLUMNS.length;
      const restLength = sim.rest * JOINTS;
      const swivel = 0.32 * Math.sin(sim.flipAngle) + 0.019 * sim.flipSpeed;
      const repeats = Math.max(1, length / (strapScale * tileRatio * 1.7));
      const width = strapScale / Math.pow(clamp(length / restLength, 1, 2), 0.22);
      const { tangent, toCamera, across, facing } = work;
      for (let i = 0; i < SAMPLES; i++) {
        tangent.subVectors(points[Math.min(SAMPLES - 1, i + 1)], points[Math.max(0, i - 1)]);
        if (tangent.lengthSq() < 1e-12) tangent.set(0, -1, 0);
        tangent.normalize();
        toCamera.subVectors(camera.position, points[i]).normalize();
        const side = sides[i].crossVectors(toCamera, tangent);
        if (side.lengthSq() < 1e-10) side.copy(i > 0 ? sides[i - 1] : scratch.a.set(1, 0, 0));
        side.normalize();
        if (i > 0 && side.dot(sides[i - 1]) < 0) side.negate();
        const angle = -(sim.twist + swivel) * Math.pow(Math.min(1, i / (SAMPLES - 1) / held), 1.3);
        facing.crossVectors(tangent, side);
        across.copy(side).multiplyScalar(Math.cos(angle)).addScaledVector(facing, Math.sin(angle));
        facing.crossVectors(tangent, across);
        const p = points[i];
        const v = (1 - i / (SAMPLES - 1)) * repeats;
        for (let c = 0; c < columns; c++) {
          const k = i * columns + c;
          const offset = (BAND_COLUMNS[c] - 0.5) * width;
          const [bendCos, bendSin] = bends[c];
          position.setXYZ(k, p.x + across.x * offset, p.y + across.y * offset, p.z + across.z * offset);
          normal.setXYZ(
            k,
            facing.x * bendCos + across.x * bendSin,
            facing.y * bendCos + across.y * bendSin,
            facing.z * bendCos + across.z * bendSin
          );
          uv.setXY(k, BAND_COLUMNS[c], v);
        }
      }
      work.end.copy(across);
      position.needsUpdate = true;
      normal.needsUpdate = true;
      uv.needsUpdate = true;
      across.copy(work.end).addScaledVector(axis, -work.end.dot(axis)).normalize();
      facing.crossVectors(across, axis).normalize();
      work.basis.makeBasis(across, axis, facing);
      clampGroup.quaternion.setFromRotationMatrix(work.basis);
      clampGroup.position.copy(hang);
    };
    const corners = Array.from({ length: 4 }, () => new THREE.Vector3());
    const corner = new THREE.Vector3();
    const flipAxis = new THREE.Vector3(0, 1, 0);
    const flipRotation = new THREE.Quaternion();
    const projectedRotation = new THREE.Quaternion();
    const cardRotation = swing => projectedRotation.copy(swing).multiply(
      flipRotation.setFromAxisAngle(flipAxis, sim.flipAngle)
    );
    const render = () => {
      cardGroup.position.copy(sim.body.position);
      cardGroup.quaternion.copy(cardRotation(sim.body.quaternion));
      updateBand();
      renderer.render(scene, camera);
      const face = Math.cos(sim.flipAngle) < 0 ? backMesh : frontMesh;
      const polygon = corners.map((v, i) => {
        const x = (i === 0 || i === 3 ? -1 : 1) * layout.width / 2;
        const y = (i < 2 ? 1 : -1) * layout.height / 2;
        v.set(x, y, 0).applyMatrix4(face.matrixWorld).project(camera);
        return `${(v.x + 1) * 50}% ${(1 - v.y) * 50}%`;
      });
      handle.style.clipPath = `polygon(${polygon.join(",")})`;
    };
    const physics = () => {
      const s = settingsRef.current;
      const gravity2 = 40 * clamp(s.gravity, 0, 3);
      const weight = Math.max(gravity2, 20);
      const springy = clamp(s.elasticity, 0, 1);
      const settle = clamp(s.damping, 0, 1);
      return {
        gravity: gravity2,
        hold: weight * mix(2.2, 5.5, springy),
        stiffness: weight * 10 * JOINTS,
        spring: weight * mix(0.1, 0.4, springy) * JOINTS,
        bandDamping: weight * mix(0.3, 0.08, springy) * JOINTS,
        linearDrag: 0.25 * Math.pow(16, settle),
        angularDrag: 0.5 * Math.pow(12, settle),
        air: 0.15,
        broadside: 0.5,
        spinAir: 0.03,
        nodeDrag: 2,
        nodeAir: 0.2,
        twist: 30,
        twistDamping: 3,
        breeze: reducedMotion ? 0 : clamp(s.breeze, 0, 1)
      };
    };
    const rotation = new THREE.Euler();
    const fitInsidePanel = (position, quaternion, velocity) => {
      // Project the corners of both faces to bounce at the visible paper edge.
      const orientation = cardRotation(quaternion);
      let left = -Infinity, right = Infinity, bottom = -Infinity, top = Infinity;
      for (const x of [-layout.width / 2, layout.width / 2]) {
        for (const y of [-layout.height / 2, layout.height / 2]) {
          for (const z of [-frontMesh.position.z, frontMesh.position.z]) {
            corner.set(x, y, z).applyQuaternion(orientation);
            const depth = 1 - (position.z + corner.z) / camera.position.z;
            left = Math.max(left, view.left * depth - corner.x);
            right = Math.min(right, view.right * depth - corner.x);
            bottom = Math.max(bottom, view.bottom * depth - corner.y);
            top = Math.min(top, view.top * depth - corner.y);
          }
        }
      }
      const x = left < right ? clamp(position.x, left, right) : (left + right) / 2;
      const y = bottom < top ? clamp(position.y, bottom, top) : (bottom + top) / 2;
      if (velocity && (position.x - x) * velocity.x > 0) velocity.x *= -0.4;
      if (velocity && (position.y - y) * velocity.y > 0) velocity.y *= -0.4;
      position.set(x, y, position.z);
    };
    const constrainCard = () => {
      const { body } = sim;
      const { position, velocity, angular } = body;
      rotation.setFromQuaternion(body.quaternion, "YXZ");
      rotation.x = clamp(rotation.x, -0.14, 0.14);
      rotation.y = clamp(rotation.y, -0.26, 0.26);
      rotation.z = clamp(rotation.z, -0.48, 0.48);
      body.quaternion.setFromEuler(rotation);
      position.z = clamp(position.z, -0.1, 0.1);
      if (time < flightEnd || sim.grab) fitInsidePanel(position, body.quaternion, velocity);
      velocity.clampLength(0, MAX_THROW_SPEED);
      angular.clampLength(0, 4);
      sim.nodes[JOINTS].copy(body.hang).applyQuaternion(body.quaternion).add(position);
    };
    const tick = (now) => {
      raf = 0;
      if (!alive) return;
      const dt = Math.min(1 / 30, Math.max(1 / 240, (now - last) / 1e3));
      last = now;
      time += dt;
      const current = physics();
      stepSimulation(sim, dt, current, time);
      const body = sim.body;
      if (!Number.isFinite(body.position.x + body.position.y + body.position.z + body.quaternion.w)) {
        sim.grab = null;
        placeHanging(sim, layout, false);
      }
      constrainCard();
      render();
      const resting = sim.calm > 1.2 && !sim.grab && current.breeze === 0;
      if (resting) flightEnd = 0;
      if (visible && !resting) raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (raf || !visible || !alive) return;
      sim.calm = 0;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const toPointer = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.set(
        (event.clientX - rect.left) / rect.width * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(pointer, camera);
    };
    const pickCard = () => {
      cardGroup.updateMatrixWorld();
      const hits = raycaster.intersectObjects([bodyMesh, frontMesh, backMesh], false);
      return hits[0] || null;
    };
    // React Bits' tap thresholds and angular impulse, applied to the local swivel.
    let press = null;
    const flip = (point) => {
      let direction = -Math.sign(sim.turn);
      if (!direction) {
        const up = scratch.a.copy(flipAxis).applyQuaternion(sim.body.quaternion);
        const away = scratch.c.subVectors(point, camera.position).normalize();
        direction = scratch.b.subVectors(point, sim.body.position).cross(away).dot(up) < 0 ? -1 : 1;
      }
      sim.turn = sim.turn === 0 ? Math.PI * direction : 0;
      sim.flipSpeed += 9 * direction;
      start();
    };
    const onPointerDown = (event) => {
      if (!settingsRef.current.interactive || activePointer !== null || event.button !== 0) return;
      toPointer(event);
      const hit = pickCard();
      if (!hit) return;
      // A tap during a throw must not pin the card or discard its momentum.
      press = {
        x: event.clientX, y: event.clientY, time: event.timeStamp, point: hit.point,
        local: hit.point.clone().sub(sim.body.position).applyQuaternion(sim.body.quaternion.clone().invert())
      };
      activePointer = event.pointerId;
      handle.setPointerCapture(event.pointerId);
      event.preventDefault();
    };
    const moved = event => Math.hypot(event.clientX - press.x, event.clientY - press.y) > 6;
    const pointerPoint = new THREE.Vector3();
    const motion = new THREE.Vector3();
    const gripOffset = new THREE.Vector3();
    const onPointerMove = (event) => {
      if (event.pointerId !== activePointer) return;
      if (press) {
        if (!moved(event)) return;
        sim.grab = {
          local: press.local,
          rotation: sim.body.quaternion.clone(),
          from: press.local.clone().applyQuaternion(sim.body.quaternion).add(sim.body.position),
          target: press.point.clone(),
          depth: press.point.z,
          velocity: new THREE.Vector3(),
          time: press.time
        };
        press = null;
        sim.releaseTime = 0;
        flightEnd = 0;
      }
      const grab = sim.grab;
      if (!grab) return;
      toPointer(event);
      const ray = raycaster.ray;
      ray.at((grab.depth - ray.origin.z) / ray.direction.z, pointerPoint);
      const pull = Math.tanh((pointerPoint.x - grab.local.x - sim.anchor.x) / layout.width);
      grab.rotation.setFromEuler(rotation.set(-0.04, pull * 0.12, pull * 0.29, "YXZ"));
      // Bound the grip before solving the band, including when the pointer leaves the panel.
      gripOffset.copy(grab.local).applyQuaternion(grab.rotation);
      pointerPoint.sub(gripOffset);
      fitInsidePanel(pointerPoint, grab.rotation);
      pointerPoint.add(gripOffset);
      const dt = Math.max(0.001, (event.timeStamp - grab.time) / 1000);
      motion.subVectors(pointerPoint, grab.target).divideScalar(dt);
      grab.velocity.lerp(motion, 1 - Math.exp(-dt / 0.042));
      grab.time = event.timeStamp;
      grab.target.copy(pointerPoint);
      start();
    };
    const onPointerUp = (event) => {
      if (event.pointerId !== activePointer) return;
      activePointer = null;
      if (handle.hasPointerCapture(event.pointerId)) handle.releasePointerCapture(event.pointerId);
      if (press) {
        if (event.type === "pointerup" && !moved(event) && event.timeStamp - press.time < 450) flip(press.point);
        press = null;
        return;
      }
      const { grab, body } = sim;
      if (!grab) return;
      // A held card drops gently. A quick release keeps the last direction and speed.
      const age = Math.max(0, event.timeStamp - grab.time);
      const flick = event.type === "pointerup" && !reducedMotion ? clamp((115 - age) / 80, 0, 1) : 0;
      body.position.copy(grab.target).sub(corner.copy(grab.local).applyQuaternion(body.quaternion));
      body.velocity.copy(grab.velocity).multiplyScalar(flick).clampLength(0, MAX_THROW_SPEED);
      body.angular.set(0, 0, clamp(body.velocity.x * 0.18, -3, 3));
      sim.releaseTime = Math.min(CATCH_TIME, body.velocity.length() * 0.025);
      sim.grab = null;
      // After the throw, allow the card to return to its mount even if partially scrolled away.
      flightEnd = time + 1.5;
      constrainCard();
      start();
    };
    handle.addEventListener("wheel", (event) => {
      if (event.ctrlKey) return;
      event.preventDefault();
      if (sim.grab) return;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? scroller.clientHeight : 1;
      scroller.scrollTop += event.deltaY * unit;
    }, { passive: false });
    handle.addEventListener("pointerdown", onPointerDown);
    handle.addEventListener("pointermove", onPointerMove);
    handle.addEventListener("pointerup", onPointerUp);
    handle.addEventListener("pointercancel", onPointerUp);
    handle.addEventListener("lostpointercapture", onPointerUp);
    const syncViewport = () => {
      // Preserve the left column's original lens and anchor as the content scrolls.
      let left = -scroller.scrollLeft, top = -scroller.scrollTop;
      for (let el = container; el && el !== panel; el = el.offsetParent) {
        left += el.offsetLeft;
        top += el.offsetTop;
      }
      const width = surface.clientWidth, height = surface.clientHeight;
      camera.setViewOffset(view.width, view.height, -left, -top, width, height);
      const cx = left + view.width / 2, cy = top + view.height / 2;
      const inset = 7;
      view.left = (inset - cx) / view.scale;
      view.right = (width - inset - cx) / view.scale;
      view.top = (cy - inset) / view.scale;
      view.bottom = (cy - height + inset) / view.scale;
      if (!sim.grab) flightEnd = 0;
      render();
    };
    const resize = () => {
      view.width = Math.max(1, container.clientWidth);
      view.height = Math.max(1, container.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(surface.clientWidth, surface.clientHeight, false);
      apply();
      syncViewport();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    resizeObserver.observe(panel);
    const heading = scroller.querySelector(".ptitle");
    if (heading) resizeObserver.observe(heading);
    scroller.addEventListener("scroll", syncViewport, { passive: true });
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    intersectionObserver.observe(panel);
    const onVisibility = () => {
      if (!document.hidden) start();
    };
    document.addEventListener("visibilitychange", onVisibility);
    applyRef.current = apply;
    resize();
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      applyRef.current = null;
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      scroller.removeEventListener("scroll", syncViewport);
      surface.remove();
      [bodyMesh, frontMesh, backMesh, ring, clampMesh, eyelet, band].forEach((mesh) => mesh.geometry?.dispose());
      [frontMaterial, backMaterial, edgeMaterial, metalMaterial, bandMaterial].forEach((material) => material.dispose());
      [frontTexture, backTexture, strapTexture, grain, weave].forEach((texture) => texture.dispose());
      environment.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, []);
  return createElement("div", { ref: containerRef, className: `lanyard ${className}`.trim(), style });
};
var stdin_default = Lanyard;
export {
  stdin_default as default
};
