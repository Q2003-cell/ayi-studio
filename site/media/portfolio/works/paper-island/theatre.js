// Folded cardstock construction. One reusable mesh contains the current set.
// Coordinates are in book units, with +z at the reader's edge.
window.createPaperTheatre = function (book, surface) {
  const T = THREE,
    PI = Math.PI,
    tau = 2 * PI;
  const grain = PaperArt.canvas(128),
    ctx = grain.getContext("2d");
  ctx.fillStyle = "#fbf7e9";
  ctx.fillRect(0, 0, 128, 128);
  const random = PaperArt.rng(414);
  for (let i = 0; i < 2300; i++) {
    ctx.fillStyle = i % 3 ? "#7e755c19" : "#ffffff62";
    ctx.fillRect(random() * 128, random() * 128, random() * 2 + 0.3, 0.7);
  }
  const texture = new T.CanvasTexture(grain);
  texture.colorSpace = T.SRGBColorSpace;
  texture.wrapS = texture.wrapT = T.RepeatWrapping;
  const mat = new T.MeshLambertMaterial({
    map: texture,
    vertexColors: true,
    side: T.DoubleSide,
    flatShading: true,
  });
  const geometry = new T.BufferGeometry(),
    mesh = new T.Mesh(geometry, mat);
  mesh.frustumCulled = false;
  mesh.castShadow = mesh.receiveShadow = true;
  book.add(mesh);
  let raw = [],
    colors = [],
    uv = [],
    faces = [],
    motions = [],
    mounts = [],
    mount = null,
    shoe = false,
    feet = [],
    anchors = {},
    key = "",
    motion = null,
    offset = [0, 0, 0],
    angle = 0,
    rest,
    chapter = -1,
    previous = "";
  const C = {
    cream: "#efdbaf",
    creamEdge: "#ffedc6",
    gold: "#ddaa4e",
    honey: "#c89958",
    oak: "#965c38",
    dark: "#584832",
    roof: "#ba4933",
    red: "#a63e2d",
    teal: "#40756e",
    jade: "#6d9581",
    stone: "#c9ad81",
    shadow: "#967c59",
    ink: "#465340",
  };
  const palette = new Map();
  const signalColor = new T.Color("#ff4c32"),
    glassColor = new T.Color();
  let lensStart = 0,
    lensEnd = 0;

  function vertex(p) {
    let [x, y, z] = p;
    return [
      offset[0] + x * Math.cos(angle) + z * Math.sin(angle),
      offset[1] + y,
      offset[2] + z * Math.cos(angle) - x * Math.sin(angle),
    ];
  }
  function tri(a, b, c, col) {
    const pts = [a, b, c].map(vertex);
    if (!palette.has(col)) palette.set(col, new T.Color(col).toArray());
    for (let i = 0; i < 3; i++) {
      raw.push(...pts[i]);
      colors.push(...palette.get(col));
      const [x, y, z] = pts[i];
      uv.push(x * 1.3 + z * 0.39, y * 1.3 + z * 0.92);
      motions.push(motion);
      mounts.push(mount);
      feet.push(shoe && y < 0.00001);
    }
    faces.push({ key, col });
  }
  function quad(a, b, c, d, color) {
    tri(a, b, c, color);
    tri(a, c, d, color);
  }
  function inSet(x, y, z, yaw, fn) {
    const o = offset,
      r = angle;
    offset = vertex([x, y, z]);
    angle += yaw;
    fn();
    offset = o;
    angle = r;
  }
  // A building stands on one level datum. Only its glued support feet conform
  // to the printed sheet. Sample both lips of the binding for wide buildings.
  function building(x, z, yaw, halfWidth, halfDepth, draw) {
    inSet(x, 0, z, yaw, () => {
      const old = mount,
        samples = [];
      for (let i = 0; i <= 12; i++)
        for (let j = 0; j <= 4; j++) {
          const [sx, , sz] = vertex([
            (i / 6 - 1) * halfWidth,
            0,
            (j / 2 - 1) * halfDepth,
          ]);
          samples.push([sx, sz]);
        }
      mount = { samples, level: 0 };
      draw();
      mount = old;
    });
  }
  function footing(draw) {
    const old = shoe;
    shoe = true;
    draw();
    shoe = old;
  }
  function anchor(name, p) {
    anchors[name] = { position: vertex(p), mount };
  }
  function placedAnchor(name) {
    const a = anchors[name];
    return [a.position[0], a.position[1] + a.mount.level, a.position[2]];
  }
  function frontPanel(x, y, w, h, depthAt, color, relief = 0.004) {
    const l = x - w / 2,
      r = x + w / 2;
    quad(
      [l, y, depthAt(y) + relief],
      [r, y, depthAt(y) + relief],
      [r, y + h, depthAt(y + h) + relief],
      [l, y + h, depthAt(y + h) + relief],
      color,
    );
  }
  function tagged(name, fn) {
    const old = key;
    key = name;
    fn();
    key = old;
  }
  function hinged(name, p, fn) {
    const old = motion;
    motion = { name, p: vertex(p), c: Math.cos(angle), s: Math.sin(angle) };
    fn();
    motion = old;
  }
  function box(x, y, z, w, h, d, col) {
    const l = x - w / 2,
      r = x + w / 2,
      b = y,
      t = y + h,
      f = z + d / 2,
      k = z - d / 2;
    quad([l, b, f], [r, b, f], [r, t, f], [l, t, f], col);
    quad([r, b, f], [r, b, k], [r, t, k], [r, t, f], col);
    quad([l, b, k], [l, b, f], [l, t, f], [l, t, k], col);
    quad([r, b, k], [l, b, k], [l, t, k], [r, t, k], col);
    quad([l, t, f], [r, t, f], [r, t, k], [l, t, k], col);
    quad([l, b, k], [r, b, k], [r, b, f], [l, b, f], col);
  }
  function frustum(x, y, z, rb, rt, h, n, col, rot = 0, zScale = 1) {
    let lo = [],
      hi = [];
    for (let i = 0; i < n; i++) {
      let t = rot + (i * tau) / n;
      lo.push([x + Math.cos(t) * rb, y, z + Math.sin(t) * rb * zScale]);
      hi.push([x + Math.cos(t) * rt, y + h, z + Math.sin(t) * rt * zScale]);
    }
    for (let i = 0; i < n; i++) {
      let j = (i + 1) % n;
      const cc = Array.isArray(col) ? col[i % col.length] : col;
      if (rt === 0) tri(lo[j], lo[i], hi[i], cc);
      else quad(lo[j], lo[i], hi[i], hi[j], cc);
      if (rt)
        tri([x, y + h, z], hi[j], hi[i], Array.isArray(col) ? col[0] : col);
    }
  }
  function rod(a, b, r, color, n = 5) {
    const pa = new T.Vector3(...a),
      pb = new T.Vector3(...b),
      v = pb.clone().sub(pa).normalize(),
      u = new T.Vector3()
        .crossVectors(
          v,
          Math.abs(v.y) < 0.91
            ? new T.Vector3(0, 1, 0)
            : new T.Vector3(1, 0, 0),
        )
        .normalize()
        .multiplyScalar(r),
      w = new T.Vector3().crossVectors(v, u);
    let ring = [];
    for (let i = 0; i < n; i++) {
      const t = (i * tau) / n;
      ring.push(
        u.clone().multiplyScalar(Math.cos(t)).addScaledVector(w, Math.sin(t)),
      );
    }
    for (let i = 0; i < n; i++) {
      let j = (i + 1) % n;
      quad(
        pa.clone().add(ring[i]).toArray(),
        pa.clone().add(ring[j]).toArray(),
        pb.clone().add(ring[j]).toArray(),
        pb.clone().add(ring[i]).toArray(),
        color,
      );
    }
  }
  function badge(x, y, z, r, col, points = 8) {
    const verts = [];
    for (let i = 0; i < points; i++) {
      let a = (tau * i) / points;
      verts.push([x + r * Math.sin(a), y + r * Math.cos(a), z]);
    }
    for (let i = 1; i < points - 1; i++)
      tri(verts[0], verts[i + 1], verts[i], col);
  }
  function star(x, y, z, r, c) {
    for (let i = 0; i < 4; i++) {
      let a = (i * PI) / 2;
      tri(
        [
          x + Math.sin(a - 0.59) * r * 0.23,
          y + Math.cos(a - 0.59) * r * 0.23,
          z,
        ],
        [
          x + Math.sin(a + 0.59) * r * 0.23,
          y + Math.cos(a + 0.59) * r * 0.23,
          z,
        ],
        [x + Math.sin(a) * r, y + Math.cos(a) * r, z],
        c,
      );
    }
  }
  function pennant(x, y, z, h, color) {
    rod([x, y, z], [x, y + h, z], 0.018, C.honey);
    frustum(x, y + h, z, 0.038, 0.012, 0.06, 5, C.gold);
    let top = y + h - 0.07;
    quad(
      [x, top, z],
      [x + 0.27, top + 0.03, z + 0.04],
      [x + 0.26, top - 0.19, z + 0.05],
      [x, top - 0.22, z],
      color,
    );
    tri(
      [x + 0.26, top - 0.19, z + 0.05],
      [x + 0.59, top - 0.13, z - 0.05],
      [x + 0.27, top + 0.03, z + 0.04],
      color,
    );
  }
  function roof(x, y, z, w, d, h) {
    const l = x - w / 2,
      r = x + w / 2,
      b = z - d / 2,
      f = z + d / 2,
      end = y + h;
    quad([l, y, b], [r, y, b], [r, y, f], [l, y, f], C.oak);
    tri([l, y, f], [r, y, f], [x, end, f], C.honey);
    tri([r, y, b], [l, y, b], [x, end, b], C.oak);
    quad([l, y, f], [x, end, f], [x, end, b], [l, y, b], C.roof);
    quad([x, end, f], [r, y, f], [r, y, b], [x, end, b], C.red);
    for (let i = 0; i < 7; i++) {
      const zz = b + 0.05 + (i * (d - 0.1)) / 6;
      rod([l, y + 0.012, zz], [x, end + 0.012, zz], 0.018, "#d77b4f", 4);
      rod([x, end + 0.014, zz], [r, y + 0.014, zz], 0.018, "#bf6448", 4);
    }
    for (let zz of [f + 0.01, b - 0.01]) {
      rod([l, y, zz], [x, end, zz], 0.037, C.creamEdge, 4);
      rod([x, end, zz], [r, y, zz], 0.037, C.creamEdge, 4);
    }
    rod(
      [x, end + 0.017, b - 0.03],
      [x, end + 0.017, f + 0.03],
      0.036,
      "#de9563",
      5,
    );
  }
  function arch(x, y, z, r, depth, thick) {
    const n = 9;
    for (let i = 0; i < n; i++) {
      const a = (i * PI) / n + (i === 0 ? 0 : 0.008),
        b = ((i + 1) * PI) / n - (i === n - 1 ? 0 : 0.008);
      const p = (t, rad, zz) => [
        x + Math.cos(t) * rad,
        y + Math.sin(t) * rad,
        zz,
      ];
      quad(
        p(a, r, z - depth),
        p(b, r, z - depth),
        p(b, r + thick, z - depth),
        p(a, r + thick, z - depth),
        C.stone,
      );
      for (const t of [a, b])
        quad(
          p(t, r, z),
          p(t, r, z - depth),
          p(t, r + thick, z - depth),
          p(t, r + thick, z),
          C.shadow,
        );
      quad(
        p(a, r, z),
        p(a, r + thick, z),
        p(b, r + thick, z),
        p(b, r, z),
        [C.cream, "#dbc291", "#cbb18a"][i % 3],
      );
      quad(
        p(a, r, z - depth),
        p(a, r, z),
        p(b, r, z),
        p(b, r, z - depth),
        C.shadow,
      );
      quad(
        p(a, r + thick, z),
        p(a, r + thick, z - depth),
        p(b, r + thick, z - depth),
        p(b, r + thick, z),
        C.stone,
      );
    }
  }
  function gate() {
    building(1.28, -0.97, -0.115, 1.3, 0.64, () =>
      tagged("landmark", () => {
        for (const side of [-1, 1]) {
          let x = side * 0.97;
          box(x, 0.17, 0, 0.52, 1.23, 1.07, C.stone);
          footing(() => box(x, 0, 0, 0.64, 0.17, 1.17, C.shadow));
          box(x, 1.4, 0, 0.6, 0.07, 1.15, C.cream);
          for (let j = 0; j < 5; j++) {
            box(
              x + ((j % 2) - 0.5) * 0.09,
              0.28 + j * 0.24,
              0.54,
              0.23,
              0.047,
              0.018,
              j % 2 ? C.cream : "#b59b76",
            );
          }
          box(x, 1.16, 0.56, 0.22, 0.29, 0.045, C.teal);
          star(x, 1.3, 0.593, 0.085, C.creamEdge);
        }
        arch(0, 1.47, 0.54, 0.72, 1.1, 0.32);
        const crown = 1.47 + 1.04 * Math.sin((4 * PI) / 9 + 0.008);
        box(0, crown, -0.02, 2.46, 0.12, 1.16, C.oak);
        // The end stiles carry the gallery at either side of the masonry arch.
        for (const side of [-1, 1])
          for (const z of [-0.45, 0.43])
            box(side * 1.126, 1.47, z, 0.095, crown - 1.47, 0.115, C.oak);
        for (let x of [-1.01, 1.01])
          for (let z of [-0.42, 0.43])
            box(x, crown + 0.12, z, 0.11, 2.89 - crown - 0.12, 0.115, C.dark);
        for (const side of [-1, 1])
          for (const y of [0.405, 1.135]) {
            box(side * 0.738, y, 0.609, 0.18, 0.055, 0.15, C.dark);
            frustum(
              side * 0.685,
              y - 0.013,
              0.67,
              0.031,
              0.031,
              0.083,
              8,
              C.gold,
            );
          }
        for (let side of [-1, 1])
          hinged(
            side < 0 ? "leftDoor" : "rightDoor",
            [side * 0.685, 0, 0.67],
            () => {
              let x = side * 0.345;
              box(x, 0.04, 0.655, 0.67, 1.4, 0.06, "#966442");
              for (let i = 0; i < 4; i++) {
                let px = side * (0.093 + i * 0.168);
                const h = Math.sqrt(
                  Math.max(0, 0.706 ** 2 - (Math.abs(px) + 0.08) ** 2),
                );
                box(
                  px,
                  0.05,
                  0.701,
                  0.16,
                  1.4 + h,
                  0.088,
                  i % 2 ? "#a86e45" : "#bc8758",
                );
              }
              for (let y of [0.4, 1.13]) {
                box(x, y, 0.755, 0.6, 0.058, 0.035, C.dark);
                for (let xx of [x - 0.22, x + 0.22])
                  badge(xx, y + 0.027, 0.774, 0.03, C.gold);
              }
            },
          );
        roof(0, 2.89, 0, 2.82, 1.6, 0.85);
        badge(0, 3.16, 0.813, 0.19, C.teal);
        badge(0, 3.16, 0.823, 0.15, "#5c8678");
        star(0, 3.16, 0.836, 0.123, C.gold);
        for (let side of [-1, 1]) {
          rod(
            [side * 0.3, 3.11, 0.817],
            [side * 0.79, 3.11, 0.817],
            0.012,
            "#bd8c50",
            4,
          );
          rod(
            [side * 0.38, 3.17, 0.818],
            [side * 0.68, 3.17, 0.818],
            0.008,
            "#ebc592",
            4,
          );
          for (let x of [0.53, 0.67, 0.81])
            badge(side * x, 2.99, 0.818, 0.017, "#e5c18b", 5);
        }
        box(0, 2.68, 0.575, 0.115, 0.105, 0.58, C.oak);
        box(0, crown + 0.12, 0.4, 0.12, 2.68 - crown - 0.12, 0.23, C.oak);
        hinged("bell", [0, 2.68, 0.82], () => {
          rod([0, 2.68, 0.82], [0, 2.57, 0.82], 0.023, C.dark);
          frustum(0, 2.34, 0.82, 0.18, 0.085, 0.23, 9, C.gold);
          frustum(0, 2.295, 0.82, 0.216, 0.18, 0.045, 9, "#ecbb60");
          frustum(0, 2.235, 0.82, 0.042, 0.055, 0.06, 7, C.oak);
        });
        pennant(-0.35, 2.89 + 0.85 * (1 - 0.35 / 1.41), -0.12, 0.68, C.roof);
      }),
    );
  }
  function bridge() {
    building(0.45, -0.43, -0.12, 2.42, 0.68, () =>
      tagged("landmark", () => {
        const span = 4.55,
          deck = (x) => 0.59 + 0.28 * (x / (span / 2)) ** 2;
        for (let side of [-1, 1])
          for (let z of [-0.56, 0.56]) {
            let x = (side * span) / 2;
            box(x, 0.2, z, 0.19, 1.67, 0.21, C.oak);
            footing(() => box(x, 0, z, 0.28, 0.2, 0.28, C.shadow));
            box(x, 1.6, z, 0.23, 0.07, 0.24, C.gold);
            frustum(x, 1.87, z, 0.2, 0.03, 0.22, 4, C.honey, PI / 4);
            for (let j = 0; j < 3; j++)
              box(x, 1.13 + j * 0.046, z, 0.204, 0.022, 0.224, C.cream);
          }
        const pitch = (span - 0.24) / 17,
          half = (pitch - 0.014) / 2,
          deckDepth = 0.96;
        for (const side of [-1, 1])
          box(
            side * (span / 2 - 0.07),
            deck(span / 2 - 0.12) - 0.13,
            0,
            0.19,
            0.13,
            1.1,
            C.dark,
          );
        for (let n = 0; n < 17; n++) {
          const x = (n - 8) * pitch,
            xa = x - half,
            xb = x + half;
          const za = -deckDepth / 2,
            zb = deckDepth / 2;
          const draw = () => {
            const h = 0.095,
              y0 = deck(xa),
              y1 = deck(xb);
            const lo = [
              [xa, y0, zb],
              [xb, y1, zb],
              [xb, y1, za],
              [xa, y0, za],
            ];
            const hi = lo.map(([x, y, z]) => [x, y + h, z]);
            const col = n % 3 === 0 ? "#c48d53" : "#d6a766";
            quad(...hi, col);
            quad(...lo.slice().reverse(), col);
            for (let j = 0; j < 4; j++) {
              const k = (j + 1) % 4;
              quad(lo[j], lo[k], hi[k], hi[j], col);
            }
            const grainY = (t) =>
              y0 + ((y1 - y0) * (t - xa)) / (xb - xa) + h + 0.001;
            quad(
              [x - 0.06, grainY(x - 0.06), 0.16],
              [x + 0.06, grainY(x + 0.06), 0.16],
              [x + 0.06, grainY(x + 0.06), 0.171],
              [x - 0.06, grainY(x - 0.06), 0.171],
              "#9a7751",
            );
          };
          if (n >= 7 && n <= 9) {
            // Two narrow, glued shoes carry the loose plank before the lift.
            for (const z of [0.99, 1.54])
              footing(() => {
                const bottom = [
                  [xa, 0, z - 0.038],
                  [xb, 0, z - 0.038],
                  [xb, 0, z + 0.038],
                  [xa, 0, z + 0.038],
                ];
                const top = bottom.map(([px, , pz]) => [
                  px,
                  0.068 + deck(px) - deck(x),
                  pz,
                ]);
                quad(...top, "#839077");
                for (let j = 0; j < 4; j++) {
                  let k = (j + 1) % 4;
                  quad(bottom[j], bottom[k], top[k], top[j], "#839077");
                }
              });
            hinged("plank" + (n - 7), [x, deck(x), 0], draw);
          } else draw();
        }
        for (const side of [-1, 1]) {
          const railZ = side * 0.56,
            carryZ = side * 0.453;
          for (let i = 0; i < 16; i++) {
            const a = -span / 2 + (span * i) / 16,
              b = a + span / 16;
            rod(
              [a, deck(a) + 0.88, railZ],
              [b, deck(b) + 0.88, railZ],
              0.037,
              C.oak,
            );
            rod(
              [a, deck(a) - 0.04, carryZ],
              [b, deck(b) - 0.04, carryZ],
              0.042,
              C.dark,
            );
            if (i > 0 && i % 2 === 0) {
              rod(
                [a, deck(a) + 0.88, railZ],
                [a, deck(a) + 0.04, railZ],
                0.016,
                C.honey,
              );
              rod(
                [a, deck(a) + 0.04, railZ],
                [a, deck(a) - 0.04, carryZ],
                0.016,
                C.honey,
              );
            }
          }
        }
        const flagY = (t) => 2.32 - 0.44 * Math.sin(t * PI);
        for (let i = 0; i < 14; i++) {
          let t = i / 14,
            u = (i + 1) / 14;
          rod(
            [(t - 0.5) * span, flagY(t), -0.56],
            [(u - 0.5) * span, flagY(u), -0.56],
            0.009,
            C.dark,
          );
          if (i > 0)
            tri(
              [(t - 0.5) * span, flagY(t), -0.56],
              [(t - 0.5) * span + 0.18, flagY(t + 0.18 / span), -0.56],
              [(t - 0.5) * span + 0.1, flagY(t) - 0.22, -0.515],
              [C.roof, C.gold, C.teal, "#e3c68f"][i % 4],
            );
        }
        for (let side of [-1, 1])
          rod(
            [(side * span) / 2, 1.83, -0.56],
            [(side * span) / 2, 2.38, -0.56],
            0.023,
            C.honey,
          );
      }),
    );
  }
  function library() {
    building(1.28, -0.84, -0.14, 1.25, 0.78, () =>
      tagged("landmark", () => {
        footing(() => box(0, 0, 0.04, 2.46, 0.12, 1.46, C.shadow));
        box(0, 0.12, 0, 2.42, 2.18, 1.3, C.honey);
        // Gables and side rails follow the under-cover plane.
        for (const z of [-0.65, 0.65])
          for (const side of [-1, 1]) {
            const x = side * 1.21,
              top = 2.3 + (0.4 * 1.21) / 1.59;
            tri([0, 2.3, z], [x, 2.3, z], [x, top, z], C.honey);
          }
        for (const side of [-1, 1])
          box(side * 1.185, 2.3, 0, 0.05, (0.4 * 1.185) / 1.59, 1.3, C.oak);
        box(0, 0.12, 0.675, 2.28, 2.08, 0.05, C.dark);
        for (let x of [-1.13, 0.03, 1.13])
          box(x, 0.12, 0.71, 0.12, 2.18, 0.12, C.oak);
        const shelfY = [0.14, 0.78, 1.44, 2.06],
          shelfT = 0.09;
        for (const y of shelfY)
          box(0.58, y, 0.815, 0.98, shelfT, 0.23, C.cream);
        const cols = ["#63897e", "#b85238", "#d6af67", "#8e9a61", "#b87e54"];
        for (let row = 0; row < 3; row++)
          for (let j = 0; j < 6; j++) {
            let x = 0.183 + j * 0.156,
              y = shelfY[row] + shelfT,
              h = 0.32 + ((j * 7 + row) % 5) * 0.045;
            box(x, y, 0.78, 0.13, h, 0.17, cols[(j + row) % 5]);
            box(x, y + 0.07, 0.871, 0.11, 0.028, 0.012, C.cream);
          }
        box(-0.55, 0.12, 0.735, 0.83, 1.57, 0.07, C.teal);
        box(-0.54, 0.16, 0.783, 0.67, 1.42, 0.026, "#537a6d");
        badge(-0.26, 0.84, 0.798, 0.052, C.gold);
        star(-0.57, 1.24, 0.798, 0.1, C.gold);
        function leaf(s, y0, col, spread = 1.52) {
          const z = 0.96,
            tip = 2.82 + y0;
          quad(
            [0, 2.42 + y0, z],
            [s * spread, tip, z],
            [s * spread, tip, -z],
            [0, 2.42 + y0, -z],
            col,
          );
          quad(
            [0, 2.42 + y0, z],
            [s * spread, tip, z],
            [s * spread, tip - 0.047, z],
            [0, 2.38 + y0, z],
            C.honey,
          );
        }
        for (let s of [-1, 1]) {
          leaf(s, -0.12, C.roof, 1.59);
          leaf(s, -0.08, C.cream);
          leaf(s, -0.04, C.creamEdge);
          hinged(s < 0 ? "leafLeft" : "leafRight", [0, 2.426, 0], () => {
            leaf(s, 0.006, C.creamEdge);
            for (let j = 0; j < 6; j++) {
              let z = 0.62 - j * 0.225;
              rod(
                [s * 0.24, 2.426 + (0.4 * 0.24) / 1.52 + 0.009, z],
                [
                  s * (1.29 - (j % 3) * 0.1),
                  2.426 + ((1.29 - (j % 3) * 0.1) * 0.4) / 1.52 + 0.009,
                  z,
                ],
                0.012,
                "#ac986b",
                4,
              );
            }
          });
        }
        hinged("leafRight", [0, 2.426, 0], () => {
          const top = (x) => 2.426 + (0.4 * x) / 1.52 + 0.012;
          quad(
            [0.83, top(0.83), 0.77],
            [1.01, top(1.01), 0.77],
            [1.01, top(1.01), 0.99],
            [0.83, top(0.83), 0.99],
            C.roof,
          );
          quad(
            [0.83, top(0.83), 0.99],
            [1.01, top(1.01), 0.99],
            [1.01, 2.16, 1.02],
            [0.83, 2.21, 1.02],
            C.red,
          );
        });
        footing(() => box(-1.61, 0, 0.47, 0.62, 0.11, 0.72, "#677e65"));
        box(-1.62, 0.11, 0.45, 0.57, 0.14, 0.64, C.cream);
        box(-1.61, 0.25, 0.46, 0.65, 0.085, 0.72, C.red);
        box(-1.05, 1.89, -0.9, 0.12, 0.075, 0.5, C.oak);
        pennant(-1.05, 1.965, -1.11, 1.46, C.teal);
      }),
    );
  }
  function mill() {
    building(1.32, -1.05, -0.1, 0.9, 0.91, () =>
      tagged("landmark", () => {
        const twist = PI / 2 - PI / 9,
          wallZ = (y) => (0.88 + ((0.59 - 0.88) * y) / 2.59) * Math.cos(PI / 9);
        frustum(
          0,
          0.16,
          0,
          0.88 + ((0.59 - 0.88) * 0.16) / 2.59,
          0.59,
          2.43,
          9,
          C.stone,
          twist,
        );
        footing(() => frustum(0, 0, 0, 0.92, 0.895, 0.16, 9, C.shadow, twist));
        frustum(
          0,
          2.59,
          0,
          0.8,
          0.055,
          0.7,
          9,
          [C.red, C.roof, "#ce6448"],
          twist,
        );
        for (let y of [0.85, 1.55]) {
          frontPanel(-0.04, y, 0.26, 0.33, wallZ, C.teal);
          frontPanel(-0.04, y + 0.13, 0.26, 0.025, wallZ, C.cream, 0.006);
        }
        box(0, 0.05, 0.811, 0.41, 0.43, 0.12, C.oak);
        arch(0, 0.45, 0.9, 0.22, 0.12, 0.1);
        pennant(0, 3.29, 0, 0.47, C.roof);
        const hub = [0, 2.12, 1.07];
        anchor("rotor", hub);
        rod([0, 2.12, wallZ(2.12) - 0.012], hub, 0.072, C.oak, 8);
        hinged("sails", hub, () =>
          tagged("sail", () => {
            function arm(u, v, z, a) {
              return [
                hub[0] + u * Math.cos(a) - v * Math.sin(a),
                hub[1] + u * Math.sin(a) + v * Math.cos(a),
                hub[2] + z,
              ];
            }
            for (let i = 0; i < 4; i++) {
              let a = 0.56 + (i * PI) / 2;
              rod(arm(0, 0, 0, a), arm(0, 1.72, 0, a), 0.039, C.oak);
              quad(
                arm(-0.37, 0.55, 0, a),
                arm(0, 0.48, 0, a),
                arm(0, 1.72, 0, a),
                arm(-0.37, 1.65, 0, a),
                "#e9d3a0",
              );
              rod(
                arm(-0.37, 0.55, 0.02, a),
                arm(-0.37, 1.66, 0.02, a),
                0.021,
                C.honey,
              );
              for (let j = 0; j < 5; j++) {
                let v = 0.59 + j * 0.25;
                rod(
                  arm(-0.37, v, 0.025, a),
                  arm(0.015, v + 0.04, 0.025, a),
                  0.021,
                  C.oak,
                );
              }
              rod(
                arm(-0.18, 0.53, 0.028, a),
                arm(-0.18, 1.68, 0.028, a),
                0.012,
                "#ae8b5a",
              );
            }
            badge(0, hub[1], hub[2] + 0.075, 0.14, C.oak, 8);
            badge(0, hub[1], hub[2] + 0.09, 0.07, C.gold, 6);
          }),
        );
      }),
    );
  }
  function lighthouse() {
    building(1.34, -1.07, -0.09, 0.66, 0.66, () =>
      tagged("landmark", () => {
        const levels = [0, 0.19, 0.84, 1.45, 2.06, 2.63, 2.89],
          colors = [
            C.shadow,
            C.creamEdge,
            C.roof,
            C.cream,
            C.roof,
            C.creamEdge,
          ];
        const rad = (y) => 0.9 - 0.12 * y;
        for (let j = 0; j < levels.length - 1; j++) {
          let a = levels[j],
            b = levels[j + 1];
          const band = () =>
            frustum(0, a, 0, rad(a), rad(b), b - a, 4, colors[j], PI / 4);
          if (!j) footing(band);
          else band();
        }
        const facade = (y) => rad(y) * Math.SQRT1_2;
        frontPanel(-0.16, 1.7, 0.18, 0.25, facade, C.teal);
        frontPanel(-0.08, 0.19, 0.38, 0.51, facade, C.oak);
        frustum(0, 2.89, 0, 0.7, 0.76, 0.12, 8, C.oak, PI / 8);
        frustum(0, 3.01, 0, 0.6, 0.6, 0.07, 8, C.gold);
        for (let j = 0; j < 6; j++) {
          let a = (j * tau) / 6;
          box(
            Math.cos(a) * 0.45,
            3.08,
            Math.sin(a) * 0.45,
            0.047,
            0.54,
            0.047,
            C.teal,
          );
        }
        anchor("lamp", [0, 3.33, 0]);
        lensStart = faces.length;
        frustum(0, 3.08, 0, 0.12, 0.26, 0.25, 8, "#e4ab50");
        frustum(0, 3.33, 0, 0.26, 0.13, 0.2, 8, "#f8d577");
        lensEnd = faces.length;
        frustum(0, 3.62, 0, 0.69, 0.06, 0.48, 8, [C.red, C.roof, "#cc6246"]);
        pennant(0, 4.07, 0, 0.33, C.roof);
        box(0.28, 0.7, 0.584, 0.34, 0.31, 0.082, C.shadow);
        hinged("lever", [0.25, 0.87, 0.626], () => {
          rod([0.25, 0.87, 0.626], [0.32, 0.66, 0.88], 0.039, C.gold);
          badge(0.32, 0.66, 0.9, 0.115, C.red, 8);
        });
      }),
    );
  }
  function pine(x, z, h, salt) {
    building(x, z, salt * 0.51, h * 0.05, h * 0.05, () => {
      footing(() => box(0, 0, 0, h * 0.08, h * 0.38, h * 0.08, C.oak));
      const greens = ["#476f5f", "#57826a", "#699174", "#396254"];
      for (let j = 0; j < 3; j++) {
        const bottom = h * (0.2 + j * 0.195),
          radius = h * (0.31 - j * 0.06);
        frustum(
          0,
          bottom,
          0,
          radius,
          0,
          h * (0.46 - j * 0.025),
          4,
          [greens[0], greens[1], greens[2], greens[3]],
          0.29 + salt * 0.1,
        );
      }
    });
  }
  function canopy(x, z, h, gold) {
    building(x, z, 0.19 * x, 0.05, 0.06, () => {
      footing(() => box(0, 0, 0, 0.1, h * 0.63, 0.12, C.oak));
      for (let s of [-1, 1]) {
        rod([0, h * 0.4, 0], [s * 0.27, h * 0.65, 0.03], 0.046, C.oak);
      }
      let cols = gold
        ? ["#ab874e", "#c6a45c", "#d6b675", "#b89156"]
        : ["#7f925d", "#97a66a", "#b2b778", "#84965b"];
      for (const [cx, cy, cz, r] of [
        [0, h * 0.82, 0, h * 0.3],
        [-0.26, h * 0.66, 0.08, h * 0.22],
        [0.28, h * 0.7, -0.08, h * 0.23],
      ]) {
        frustum(cx, cy - r * 0.69, cz, r * 0.34, r, r * 0.71, 5, cols, 0.21);
        frustum(cx, cy + 0.01, cz, r, r * 0.27, r * 0.87, 5, cols, 0.21);
      }
    });
  }
  function peak(x, z, w, h, tint) {
    const f = [x - 0.15, 0.03, z + 0.39],
      top = [x + w * 0.11, h, z],
      left = [x - w / 2, 0, z + 0.12],
      right = [x + w / 2, 0, z + 0.1],
      bk = [x + 0.25, 0.05, z - 0.3];
    tri(left, f, top, tint[0]);
    tri(f, right, top, tint[1]);
    tri(right, bk, top, tint[2]);
    tri(bk, left, top, tint[1]);
    if (h > 1.22) {
      const p = (a) => a.map((v, i) => v * 0.23 + top[i] * 0.77);
      tri(p(left), p(f), [top[0], top[1] + 0.003, top[2] + 0.006], C.creamEdge);
      tri(p(f), p(right), [top[0], top[1] + 0.003, top[2] + 0.006], "#d1d1b0");
    }
  }
  function cottage() {
    building(-2.75, -1.72, -0.23, 0.55, 0.39, () => {
      footing(() => box(0, 0, 0, 0.93, 0.08, 0.65, C.shadow));
      box(0, 0.08, 0, 0.89, 0.54, 0.62, "#d8b989");
      roof(0, 0.62, 0, 1.06, 0.84, 0.39);
      box(-0.13, 0, 0.32, 0.22, 0.4, 0.03, C.oak);
      box(0.23, 0.28, 0.33, 0.18, 0.17, 0.022, C.teal);
      box(0.25, 0.79, -0.1, 0.1, 0.32, 0.12, C.shadow);
    });
  }
  function rock(x, z, s, c) {
    inSet(x, 0, z, x * 0.97, () => {
      frustum(0, 0.015, 0, s * 0.62, s, s * 0.38, 5, c, 0.28, 0.69);
      frustum(0, s * 0.395, 0, s, s * 0.32, s * 0.54, 5, c, 0.28, 0.69);
    });
  }
  function grass(x, z, s, seed) {
    const r = PaperArt.rng(seed);
    for (let j = 0; j < 5; j++) {
      let dx = (r() - 0.5) * s * 0.5,
        dz = (r() - 0.5) * s * 0.17,
        h = (0.24 + 0.7 * r()) * s;
      tri(
        [x + dx - 0.034, 0, z + dz],
        [x + dx + 0.033, 0, z + dz],
        [x + dx + (r() - 0.53) * s * 0.63, h, z + dz - 0.05],
        ["#6f895c", "#92a46c", "#486f56"][j % 3],
      );
    }
  }
  function grove(i) {
    const tones = [
      ["#7c9d8b", "#a3b69b", "#5e877b"],
      ["#88a6a0", "#b1c0ae", "#648a85"],
      ["#9f9e78", "#bbbd96", "#889778"],
      ["#b5a372", "#cfbc86", "#a69d73"],
      ["#688c8b", "#89a39b", "#567b78"],
    ][i];
    for (const [x, z, w, h] of [
      [-2.99, -2.61, 2.6, 1.5],
      [-1.57, -2.75, 3.1, 2.35],
      [0.1, -2.86, 2.3, 1.55],
      [2.7, -2.65, 2.8, 1.8],
      [3.75, -2.54, 1.8, 1.29],
    ])
      peak(x, z, w, i === 4 ? h * 0.36 : i === 1 ? h * 0.56 : h, tones);
    for (const [j, [x, z, h]] of [
      [-4.13, -1.83, 1.66],
      [-3.48, -2.13, 2.05],
      [-3.8, -0.52, 1.18],
      [-0.52, -2.06, 1.36],
      [3.62, -2.18, 1.78],
      [4.1, -1.45, 1.47],
      [4.42, -0.62, 1.1],
    ].entries()) {
      if (i === 4 && j !== 0 && j !== 5) continue;
      if (
        (i === 0 && j === 1) ||
        (i === 3 && j % 2 === 0) ||
        (i === 2 && j % 2 === 0)
      )
        canopy(x, z, h, i === 3);
      else pine(x, z, h, j);
    }
    cottage();
    const bird = (x, y, z, s, col) =>
      inSet(x, y, z, -0.24, () => {
        tri(
          [-s * 0.7, 0, 0],
          [s * 0.18, 0, 0.03],
          [s * 0.51, s * 0.38, -0.05],
          col,
        );
        tri(
          [-s * 0.21, s * 0.025, 0],
          [s * 0.15, s * 0.02, 0],
          [-s * 0.35, s * 0.54, -0.15],
          i === 4 ? "#e7dbb4" : "#8dab93",
        );
        tri(
          [s * 0.1, 0, 0.03],
          [s * 0.43, s * 0.19, 0.01],
          [s * 0.64, s * 0.14, 0.01],
          C.gold,
        );
        tri(
          [-s * 0.67, 0, 0],
          [-s * 0.36, s * 0.15, -0.02],
          [-s * 0.93, s * 0.27, -0.06],
          col,
        );
      });
    if (i === 4) {
      bird(-2.16, 2.19, -2.05, 0.56, "#f0e4bf");
      bird(-2.69, 2.01, -2.17, 0.34, "#c6cdaf");
    }
    if (i === 0 || i === 3) bird(-0.55, 2.68, -2.17, 0.45, "#658b79");
    for (const [j, [x, z, s]] of [
      [-4.02, 0.22, 0.4],
      [-3.23, 0.49, 0.28],
      [-2.41, -0.42, 0.35],
      [-1.31, -0.78, 0.3],
      [-0.26, 0.12, 0.27],
      [2.44, 0.72, 0.34],
      [3.2, 1.55, 0.29],
      [4.06, 0.11, 0.45],
      [-4.3, 0.83, 0.31],
    ].entries())
      grass(x, z, s, 271 + j * 23);
    if (i === 3) {
      building(-2.58, -0.18, 0, 0.92, 0.27, () => {
        for (const z of [-0.26, 0.26]) {
          for (let j = 0; j < 4; j++)
            footing(() => box(-0.9 + j * 0.6, 0, z, 0.055, 0.49, 0.06, C.oak));
          for (const h of [0.18, 0.36])
            box(0, h, z + 0.05, 1.85, 0.045, 0.04, C.honey);
        }
      });
    }
    if (i === 4) {
      for (const [x, z, s] of [
        [-3.6, -0.4, 0.55],
        [-3.04, 0.54, 0.34],
        [-2.66, 0.76, 0.24],
        [3.74, -0.52, 0.61],
        [3.99, 1.09, 0.43],
        [2.64, 1.44, 0.25],
        [-0.65, -1.49, 0.4],
      ])
        rock(x, z, s, tones);
    }
  }
  let allMounts = [],
    lastBalance = NaN;
  function build(i) {
    if (chapter !== -1) {
      geometry.dispose();
      geometry.deleteAttribute("normal");
    }
    mounts = [];
    feet = [];
    anchors = {};
    raw = [];
    colors = [];
    uv = [];
    faces = [];
    motions = [];
    offset = [0, 0, 0];
    angle = 0;
    key = "";
    motion = null;
    grove(i);
    [gate, bridge, library, mill, lighthouse][i]();
    rest = new Float32Array(raw);
    allMounts = [...new Set(mounts.filter(Boolean))];
    lastBalance = NaN;
    let n = rest.length / 3;
    geometry.setAttribute(
      "position",
      new T.BufferAttribute(rest.slice(), 3).setUsage(T.DynamicDrawUsage),
    );
    geometry.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    geometry.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    geometry.setIndex(Array.from({ length: n }, (_, i) => i));
    geometry.setDrawRange(0, n);
    chapter = i;
    previous = "";
  }
  function update(i, fold, state) {
    if (i !== chapter) build(i);
    mesh.visible = fold > 0.015;
    if (!mesh.visible) return;
    const { gateOpen, bridgeBuilt, spinAngle, actAge, balance } = state;
    let stamp = [
      fold.toFixed(4),
      gateOpen.toFixed(3),
      bridgeBuilt.toFixed(3),
      spinAngle.toFixed(3),
      Math.min(3, actAge).toFixed(3),
      balance.toFixed(4),
    ].join("/");
    if (stamp === previous) return;
    previous = stamp;
    let pos = geometry.attributes.position,
      angle = (1 - fold) * 1.55,
      cos = Math.cos(angle),
      sin = Math.sin(angle);
    if (balance !== lastBalance) {
      for (const m of allMounts)
        m.level = Math.max(...m.samples.map(([x, z]) => surface(x, z))) + 0.008;
      lastBalance = balance;
    }
    const leaf =
      Math.sin(Math.min(actAge, 2.25) * 7.5) ** 2 *
      Math.max(0, Math.min(1, (2.25 - actAge) * 2.7));
    const bell = Math.sin(actAge * 12) * Math.exp(-actAge * 1.45) * 0.68;
    for (let i = 0; i < pos.count; i++) {
      let x = rest[i * 3],
        y = rest[i * 3 + 1],
        z = rest[i * 3 + 2];
      let m = motions[i];
      if (m) {
        const [px, py, pz] = m.p,
          xx = x - px,
          yy = y - py,
          zz = z - pz;
        if (m.name === "leftDoor" || m.name === "rightDoor") {
          let t = (m.name === "leftDoor" ? -1 : 1) * gateOpen * 1.27;
          x = px + xx * Math.cos(t) + zz * Math.sin(t);
          z = pz - xx * Math.sin(t) + zz * Math.cos(t);
        } else if (m.name.startsWith("plank")) {
          let k = Number(m.name.slice(-1));
          let f = 1 - Math.min(1, Math.max(0, bridgeBuilt * 1.55 - k * 0.236));
          // Lift outside the guardrail, cross above it, then seat in the slot.
          const smooth = (v) => {
            const u = Math.min(1, Math.max(0, v));
            return u * u * (3 - 2 * u);
          };
          const u = 1 - f,
            slide = smooth((u - 0.29) / 0.43);
          const dz = 1.28 * (1 - slide),
            park = 0.068 - py;
          const dy =
            park +
            (1.07 - park) * smooth(u / 0.29) -
            1.07 * smooth((u - 0.72) / 0.28);
          x += dz * m.s;
          z += dz * m.c;
          y += dy;
        } else {
          let t =
            m.name === "sails"
              ? spinAngle
              : m.name === "bell"
                ? bell
                : m.name === "leafLeft"
                  ? -leaf * 0.5
                  : m.name === "leafRight"
                    ? leaf * 1.88
                    : 0.46 * Math.sin(Math.min(1, actAge / 0.58) * PI);
          const localX = m.c * xx - m.s * zz,
            localZ = m.s * xx + m.c * zz;
          const ct = Math.cos(t),
            st = Math.sin(t);
          let vx = localX,
            vy = yy,
            vz = localZ;
          if (m.name === "lever") {
            vy = yy * ct - localZ * st;
            vz = yy * st + localZ * ct;
          } else {
            vx = localX * ct - yy * st;
            vy = localX * st + yy * ct;
          }
          x = px + m.c * vx + m.s * vz;
          y = py + vy;
          z = pz - m.s * vx + m.c * vz;
        }
      }
      const base = mounts[i];
      // The shoe has an uneven lower edge and a level top. During closing,
      // its lower edge follows the fold back toward the same paper plane.
      const sheet = surface(x, z);
      const baseline =
        base && !feet[i] ? sheet + (base.level - sheet) * fold : sheet;
      pos.setXYZ(i, x, baseline + y * cos, z - y * sin * 0.55);
    }
    if (chapter === 4) {
      const intensity =
        fold === 1 && actAge < 1.88
          ? Math.pow(Math.sin(((actAge % 0.94) / 0.94) * PI), 1.8)
          : 0;
      const paint = geometry.attributes.color;
      for (let j = lensStart; j < lensEnd; j++) {
        glassColor.fromArray(colors, j * 9).lerp(signalColor, intensity);
        faces[j].col = glassColor.getStyle();
        for (let k = j * 3; k < j * 3 + 3; k++)
          paint.setXYZ(k, glassColor.r, glassColor.g, glassColor.b);
      }
      paint.needsUpdate = true;
    }
    pos.needsUpdate = true;
    geometry.computeVertexNormals();
    geometry.computeBoundingSphere();
  }
  return {
    mesh,
    update,
    face: (index) => faces[index],
    get sailCenter() {
      return placedAnchor("rotor");
    },
    get lantern() {
      return placedAnchor("lamp");
    },
  };
};
