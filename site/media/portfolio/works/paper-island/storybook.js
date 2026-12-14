(() => {
  "use strict";
  const T = THREE,
    A = PaperArt,
    P = StoryPages,
    chap = P.chapters;
  const $ = (s) => document.querySelector(s),
    stage = $("#stage"),
    world = $("#world"),
    hint = $("#hint"),
    unfold = $("#unfold");
  const paperW = 5.1,
    paperD = 6.55,
    PI = Math.PI,
    clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)),
    mix = (a, b, t) => a + (b - a) * t,
    ease = (t) => t * t * (3 - 2 * t);
  const reduced = window.matchMedia("(prefers-reduced-motion:reduce)");
  const scene = new T.Scene(),
    book = new T.Group(),
    rightBoard = new T.Group(),
    camera = new T.PerspectiveCamera();
  scene.add(book);
  book.add(rightBoard);
  let renderer = null;
  try {
    renderer = new T.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    renderer.outputColorSpace = T.SRGBColorSpace;
    world.append(renderer.domElement);
  } catch (err) {
    console.info("Using the canvas paper renderer.", err.message);
  }
  const fallback = renderer ? null : A.canvas(1),
    canvas = renderer ? renderer.domElement : fallback;
  if (fallback) world.append(fallback);
  canvas.setAttribute(
    "aria-label",
    "An open cream book with a layered paper theatre. Drag its pages to turn them or use the chapter index.",
  );
  canvas.setAttribute("role", "img");
  const light = new T.DirectionalLight(0xfff4dd, 1.72);
  light.position.set(-6, 10, 6);
  light.castShadow = true;
  light.shadow.mapSize.set(2048, 2048);
  Object.assign(light.shadow.camera, {
    left: -8,
    right: 8,
    top: 8,
    bottom: -8,
    near: 0.1,
    far: 35,
  });
  light.shadow.bias = -0.00045;
  light.shadow.normalBias = 0.014;
  light.shadow.radius = 3;
  scene.add(light, new T.AmbientLight(0xfffbef, 1.7));
  function tex(c) {
    let t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = Math.min(
      8,
      renderer ? renderer.capabilities.getMaxAnisotropy() : 1,
    );
    return t;
  }
  function basic(p) {
    return new T.MeshBasicMaterial({ side: T.DoubleSide, ...p });
  }
  function paper(p) {
    return new T.MeshLambertMaterial({ side: T.DoubleSide, ...p });
  }
  function mesh(g, m, parent = book) {
    const o = new T.Mesh(g, m);
    parent.add(o);
    return o;
  }
  const pages = chap.map((_, i) => FieldPlates.atlasSpread(i)),
    coverImage = P.cover(),
    maps = pages.map((pair) => pair.map(tex)),
    coverMap = tex(coverImage),
    atlasTex = tex(A.atlas);
  const noise = A.canvas(512),
    nc = noise.getContext("2d"),
    woodRandom = A.rng(218);
  nc.fillStyle = "#888";
  nc.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 220; i++) {
    let x = woodRandom() * 512,
      y = woodRandom() * 512,
      span = 8 + woodRandom() * 190;
    nc.beginPath();
    nc.moveTo(x, y);
    nc.bezierCurveTo(
      x + 2,
      y + span * 0.29,
      x - 3,
      y + span * 0.71,
      x - 4,
      y + span,
    );
    nc.strokeStyle = i % 2 ? "#58604f78" : "#a6ad9a59";
    nc.lineWidth = woodRandom() * 1.4 + 0.35;
    nc.stroke();
  }
  P.grain(nc, 512, 512, 983, 68);
  $(".table-grain").style.backgroundImage = "url(" + noise.toDataURL() + ")";
  const floorShadow = mesh(
    new T.PlaneGeometry(90, 90),
    new T.ShadowMaterial({ color: 0x15261a, opacity: 0.22 }),
    scene,
  );
  floorShadow.rotation.x = -PI / 2;
  floorShadow.position.y = -0.097;
  floorShadow.receiveShadow = true;
  function shadowTex() {
    const a = A.canvas(640, 440),
      c = a.getContext("2d");
    c.fillStyle = "#14261bd9";
    c.filter = "blur(16px)";
    c.beginPath();
    c.roundRect(59, 47, 522, 335, 18);
    c.fill();
    c.filter = "blur(5px)";
    c.fillStyle = "#14261b77";
    c.fillRect(79, 63, 492, 312);
    return tex(a);
  }
  const contact = mesh(
    new T.PlaneGeometry(13.2, 8.8),
    basic({
      map: shadowTex(),
      transparent: true,
      depthWrite: false,
      opacity: 0.77,
    }),
  );
  contact.rotation.x = -PI / 2;
  contact.position.set(0.1, -0.09, 0.35);
  let sheetBalance = 0,
    previousBalance = 0;
  function surf(side, u, v) {
    const k = Math.max(0, (Math.abs(v - 0.5) - 0.465) / 0.035),
      corner = 0.085 * k * k * Math.pow(u, 8);
    return [
      side * (u * paperW - corner),
      0.389 -
        side * sheetBalance * (0.25 + 0.75 * u) +
        0.206 * Math.sin(PI * Math.pow(u, 0.81)) -
        0.034 * Math.cos(2 * PI * u) +
        0.032 * Math.sin(PI * v) +
        0.026 * (v - 0.5) * u,
      (v - 0.5) * paperD + 0.033 * Math.sin(PI * u) * Math.cos(PI * v),
    ];
  }
  function geo(pos, uv, index) {
    let g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(index);
    g.computeVertexNormals();
    return g;
  }
  function grid(nx, ny, fn, uvfn, sign = 1) {
    let pos = [],
      uv = [],
      tri = [];
    for (let j = 0; j <= ny; j++)
      for (let i = 0; i <= nx; i++) {
        pos.push(...fn(i / nx, j / ny));
        uv.push(...uvfn(i / nx, j / ny));
        if (j < ny && i < nx) {
          let a = j * (nx + 1) + i,
            b = a + 1,
            d = a + nx + 1,
            e = d + 1;
          tri.push(...(sign === 1 ? [a, d, b, b, d, e] : [a, b, d, b, e, d]));
        }
      }
    return geo(pos, uv, tri);
  }
  const leafMat = maps[0].map((m) => paper({ map: m })),
    leaves = [-1, 1].map((s, i) => {
      let o = mesh(
        grid(
          16,
          6,
          (u, v) => surf(s, u, v),
          (u, v) => [s < 0 ? 1 - u : u, 1 - v],
          s,
        ),
        leafMat[i],
      );
      o.receiveShadow = true;
      o.castShadow = true;
      return o;
    });
  function bandTexture(isCover) {
    const a = A.canvas(256, 128),
      c = a.getContext("2d");
    c.fillStyle = isCover ? "#874a34" : "#dfcfab";
    c.fillRect(0, 0, 256, 128);
    const r = A.rng(31);
    for (let i = 0; i < (isCover ? 180 : 19); i++) {
      if (isCover) {
        c.strokeStyle = r() < 0.5 ? "#ae795a66" : "#5f3e2e66";
        c.beginPath();
        let x = r() * 256,
          y = r() * 128;
        c.moveTo(x, y);
        c.lineTo(x + 3, y + 1);
        c.stroke();
      } else {
        const y = i * 7 + r() * 2;
        c.lineWidth = 1.5;
        c.strokeStyle = i % 2 ? "#ac9979" : "#f7e8c8";
        c.beginPath();
        c.moveTo(0, y);
        c.bezierCurveTo(70, y - 1, 169, y + 1, 256, y - 0.2);
        c.stroke();
      }
    }
    if (isCover) {
      c.fillStyle = "#ba8054";
      c.fillRect(0, 14, 256, 6);
      c.fillStyle = "#603f31";
      c.fillRect(0, 98, 256, 8);
    }
    return tex(a);
  }
  const edgeMat = basic({ map: bandTexture(false) }),
    clothMat = basic({ map: bandTexture(true) });
  const edgeBlocks = [];
  function slab(s, isCover) {
    let pos = [],
      uv = [],
      ii = [];
    const n = 20,
      per = [];
    for (let k = 0; k <= n; k++) per.push([k / n, 0]);
    for (let k = 1; k <= 8; k++) per.push([1, k / 8]);
    for (let k = 1; k <= n; k++) per.push([1 - k / n, 1]);
    for (let k = 1; k <= 8; k++) per.push([0, 1 - k / 8]);
    function point(u, v, t) {
      let [x, y, z] = surf(s, u, v);
      if (isCover)
        return [
          x * 1.033,
          (t ? 0.068 : -0.065) + 0.026 * Math.sin(u * PI),
          z * 1.044,
        ];
      return [x, y * (t ? 0.998 : 0.13) + (!t ? 0.032 : 0), z];
    }
    for (let k = 0; k < per.length - 1; k++) {
      const [u, v] = per[k],
        [uu, vv] = per[k + 1],
        a = pos.length / 3;
      pos.push(
        ...point(u, v, 0),
        ...point(uu, vv, 0),
        ...point(uu, vv, 1),
        ...point(u, v, 1),
      );
      uv.push(0, 0, 1, 0, 1, 1, 0, 1);
      ii.push(a, a + 1, a + 2, a, a + 2, a + 3);
    }
    // A broad top and underside keep the cloth visible around the leaves and on closing.
    for (let t = 0; t < 2; t++) {
      const n = pos.length / 3;
      for (const [u, v] of [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 1],
      ]) {
        pos.push(...point(u, v, t));
        uv.push(u, v);
      }
      ii.push(n, n + 1, n + 2, n, n + 2, n + 3);
    }
    const o = mesh(
      geo(pos, uv, ii),
      isCover ? clothMat : edgeMat,
      s === 1 ? rightBoard : book,
    );
    o.castShadow = true;
    if (!isCover)
      edgeBlocks.push({
        o,
        s,
        rest: o.geometry.attributes.position.array.slice(),
      });
    return o;
  }
  for (const s of [-1, 1]) {
    slab(s, true);
    slab(s, false);
  }
  const spine = mesh(
    new T.CylinderGeometry(0.18, 0.18, paperD * 1.038, 10, 1),
    basic({ color: 0x96573e }),
  );
  spine.rotation.x = PI / 2;
  spine.position.y = 0.11;
  const ribbonCanvas = A.canvas(100, 350),
    rc = ribbonCanvas.getContext("2d");
  rc.fillStyle = "#9c4938";
  rc.beginPath();
  rc.moveTo(11, 0);
  rc.lineTo(89, 0);
  rc.lineTo(88, 343);
  rc.lineTo(50, 312);
  rc.lineTo(11, 348);
  rc.fill();
  rc.strokeStyle = "#d09b73";
  rc.lineWidth = 1.7;
  rc.setLineDash([4, 4]);
  for (let x of [18, 82]) {
    rc.beginPath();
    rc.moveTo(x, 0);
    rc.lineTo(x, 330);
    rc.stroke();
  }
  const rMat = basic({
    map: tex(ribbonCanvas),
    transparent: true,
    alphaTest: 0.4,
  });
  const ribbon = mesh(
    grid(
      2,
      12,
      (u, v) => [
        (u - 0.5) * 0.35 - 0.29 * v + 0.04 * Math.sin(v * PI),
        0.33 * (1 - ease(clamp(v * 3))) - 0.055 + 0.045 * Math.sin(v * PI),
        paperD * 0.48 + v * 1.23,
      ],
      (u, v) => [u, 1 - v],
    ),
    rMat,
  );
  ribbon.castShadow = true;
  function makeCast(i) {
    let ds = [];
    function add(id, x, z, width, height = width, opt = {}) {
      let p = {
        id,
        x,
        z,
        w: width,
        h: height,
        base: 0,
        yaw: 0,
        fold: 1,
        key: "",
        ...opt,
      };
      ds.push(p);
      if (!p.key) p.base -= (1 - A.bounds[id][3]) * height;
      return p;
    }
    // Hinge the sky props inside the back edge, behind every ridge.
    const skyZ = -paperD / 2 + 0.055;
    const field = i === 3 ? "wheat" : "posy";
    add("sign" + i, 4.1, 1.02, 1.4, 1.26, { yaw: -0.17 });
    if (i !== 4) {
      add("sun", i === 3 ? -2.02 : -1.08, skyZ, 3.58, 3.78, { flat: true });
      add("cloud", -2.95, -2.7, 1.45, 2.1);
      add("cloud", 2.95, -2.85, 1.47, 2.57);
    } else {
      add("moon", -1.37, skyZ, 3.56, 3.9, { flat: true });
      add("boat", -2.4, -0.53, 2.0, 1.53);
      add("boat", 3.25, -1.85, 1.48, 1.3);
    }
    if (i === 1) {
      add("mist", -1.59, -2.52, 3.1, 1.64);
      add("mist", 2.1, -2.57, 3.14, 1.65);
    }
    if (i === 2) {
      add("bamboo", -3.59, -1.12, 1.56, 2.23);
      add("bamboo", 3.88, -1.32, 1.64, 2.09);
    }
    if (i === 3) {
      add("wheat", -2.46, -0.86, 2.82, 1.35);
      add("wheat", 3.27, -0.55, 2.09, 1.19);
    }
    if (i !== 4) {
      add(field, -3.66, 0.32, 1.08, 0.95);
      add(field, 3.85, 0.36, 1.14, 0.97);
      add(field, -2.78, -0.34, 0.92, 0.76);
    }
    add("fox", i === 1 ? -2.68 : 0.16, i === 1 ? 0.88 : 1.04, 1.46, 1.61, {
      yaw: -0.06,
    });
    add(chap[i].companion, 3.21, 0.92, 1.4, 1.55, { yaw: 0.1 });
    return ds;
  }
  const casts = chap.map((_, i) => makeCast(i));
  const cutMaterial = paper({
    map: atlasTex,
    vertexColors: true,
    alphaTest: 0.48,
  });
  cutMaterial.shadowSide = T.DoubleSide;
  const gCast = new T.BufferGeometry(),
    MAX = 65 * 12;
  const pos = new Float32Array(MAX * 3),
    uv = new Float32Array(MAX * 2),
    colors = new Float32Array(MAX * 3),
    indices = new Uint16Array(MAX * 3);
  gCast.setAttribute(
    "position",
    new T.BufferAttribute(pos, 3).setUsage(T.DynamicDrawUsage),
  );
  gCast.setAttribute(
    "uv",
    new T.BufferAttribute(uv, 2).setUsage(T.DynamicDrawUsage),
  );
  gCast.setAttribute(
    "color",
    new T.BufferAttribute(colors, 3).setUsage(T.DynamicDrawUsage),
  );
  gCast.setIndex(new T.BufferAttribute(indices, 1));
  gCast.setDrawRange(0, 0);
  const players = mesh(gCast, cutMaterial);
  players.frustumCulled = false;
  players.castShadow = true;
  players.receiveShadow = true;
  const customDepth = new T.MeshDepthMaterial({
    depthPacking: T.RGBADepthPacking,
    map: atlasTex,
    alphaTest: 0.48,
    side: T.DoubleSide,
  });
  players.customDepthMaterial = customDepth;
  let current = 0,
    activeChapter = 0,
    cast = casts[0],
    fold = 1,
    gateOpen = 0,
    bridgeBuilt = 0,
    spinAngle = 0,
    velocity = 0,
    actAge = 99,
    bounce = 0,
    bookYaw = 0,
    ribbonYaw = 0,
    closing = 0,
    sound = false,
    ctx = null;
  let turn = null,
    gesture = null,
    last = performance.now(),
    width = 1,
    height = 1,
    dpr = 1,
    idle = 0,
    hitFaces = [];
  const done = Array(5).fill(false);
  // Sample the same triangles that the reader sees, including the gutter.
  // All architectural feet are inside the rounded outer corners of the page.
  function contactHeight(x, z) {
    const pos = leaves[x < 0 ? 0 : 1].geometry.attributes.position;
    const column = clamp((Math.abs(x) / paperW) * 16, 0, 16),
      i = Math.min(15, Math.floor(column)),
      u = column - i;
    const rowZ = (j) => mix(pos.getZ(j * 17 + i), pos.getZ(j * 17 + i + 1), u);
    let j = clamp(Math.floor((z / paperD + 0.5) * 6), 0, 5);
    if (j > 0 && z < rowZ(j)) j--;
    else if (j < 5 && z > rowZ(j + 1)) j++;
    const a = j * 17 + i,
      b = a + 1,
      d = a + 17,
      e = d + 1;
    // Along a column the diagonal divides the quad at a known z coordinate.
    const edgeZ = mix(pos.getZ(d), pos.getZ(b), u),
      edgeY = mix(pos.getY(d), pos.getY(b), u);
    if (z <= edgeZ) {
      const za = rowZ(j);
      return mix(
        mix(pos.getY(a), pos.getY(b), u),
        edgeY,
        clamp((z - za) / Math.max(1e-8, edgeZ - za)),
      );
    }
    return mix(
      edgeY,
      mix(pos.getY(d), pos.getY(e), u),
      clamp((z - edgeZ) / Math.max(1e-8, rowZ(j + 1) - edgeZ)),
    );
  }
  const theatre = createPaperTheatre(book, contactHeight);

  const ray = new T.Raycaster(),
    mouse = new T.Vector2(),
    viewPoint = (x, y, z) =>
      new T.Vector3(x, y, z).applyMatrix4(book.matrixWorld).project(camera);
  function toScreen(p) {
    return [(p.x + 1) * 0.5 * width, (1 - p.y) * 0.5 * height];
  }
  function panelPoint(d, u, v, flatten) {
    const x = (u - 0.5) * d.w,
      y = (1 - v) * d.h,
      z = 0,
      yaw = d.yaw,
      b = d.base;
    const ridge = d.flat ? 0 : (1 - Math.abs(u - 0.5) * 2) * 0.025 * d.w;
    const xx = x * Math.cos(yaw) + ridge * Math.sin(yaw),
      zz = -x * Math.sin(yaw) + ridge * Math.cos(yaw) + z;
    const xx0 = d.x + xx,
      ground = d.flat
        ? contactHeight(d.x, d.z)
        : surf(
            Math.sign(xx0) || 1,
            clamp(Math.abs(xx0) / paperW),
            d.z / paperD + 0.5,
          )[1] + 0.016;
    const fa = (1 - clamp(flatten)) * PI * 0.495,
      hy = y + b;
    return [
      xx0,
      ground + hy * Math.cos(fa) + zz * 0.01,
      d.z + zz - hy * Math.sin(fa) * 0.79,
    ];
  }
  function updateCast() {
    let vertex = 0,
      index = 0;
    hitFaces = [];
    for (const d of cast) {
      let [l, t, r, b] = A.bounds[d.id],
        a = A.uv[d.id];
      let steps = [l, mix(l, r, 0.5), r];
      for (let k = 0; k < 3; k++) {
        for (let v of [b, t]) {
          let pt = panelPoint(d, steps[k], v, fold);
          pos.set(pt, vertex * 3);
          uv.set([a.x + a.w * steps[k], 1 - a.y - a.h * v], vertex * 2);
          const tint = d.flat ? 1 : k === 0 ? 0.972 : k === 1 ? 1 : 0.955;
          colors.set([tint, tint, tint], vertex * 3);
          vertex++;
        }
      }
      let st = vertex - 6;
      indices.set(
        [
          st,
          st + 2,
          st + 1,
          st + 2,
          st + 3,
          st + 1,
          st + 2,
          st + 4,
          st + 3,
          st + 4,
          st + 5,
          st + 3,
        ],
        index,
      );
      index += 12;
      hitFaces.push(d, d, d, d);
    }
    for (const k of ["position", "uv", "color"])
      gCast.attributes[k].needsUpdate = true;
    gCast.index.needsUpdate = true;
    gCast.setDrawRange(0, index);
    gCast.computeVertexNormals();
    gCast.computeBoundingSphere();
  }
  // Each V-fold connects a paper panel to a glued foot on the leaf.
  const braceGeometry = new T.BufferGeometry(),
    bracePositions = new Float32Array(900),
    braceColors = new Float32Array(900);
  braceGeometry.setAttribute(
    "position",
    new T.BufferAttribute(bracePositions, 3),
  );
  braceGeometry.setAttribute("color", new T.BufferAttribute(braceColors, 3));
  const braces = mesh(braceGeometry, paper({ vertexColors: true }));
  braces.frustumCulled = false;
  braces.castShadow = true;
  braces.receiveShadow = true;
  const braceKinds = new Set([
    "gate",
    "bridge",
    "library",
    "mill",
    "lighthouse",
    "fox",
    "oakling",
    "wolf",
    "mouse",
    "hedgehog",
    "stag",
    "cottage",
    "pine",
    "fir",
  ]);
  function updateBraces() {
    let count = 0;
    const face = (a, b, c, d, col) => {
      for (const p of [a, b, c, a, c, d]) {
        bracePositions.set(p, count * 3);
        braceColors.set(col, count * 3);
        count++;
      }
    };
    for (const d of cast) {
      if (!braceKinds.has(d.id)) continue;
      const [l, t, r, b] = A.bounds[d.id],
        u = mix(l, r, 0.54),
        w = d.w * (r - l) * 0.115;
      let top = panelPoint(d, u, b - (b - t) * 0.27, fold),
        foot = panelPoint(d, u, b, fold);
      let rear = foot.slice();
      rear[2] -= 0.19 * d.h;
      rear[1] =
        surf(
          Math.sign(rear[0]) || 1,
          Math.abs(rear[0]) / paperW,
          rear[2] / paperD + 0.5,
        )[1] + 0.016;
      const mid = top.map((v, i) => mix(v, rear[i], 0.55));
      mid[1] += 0.043 * fold;
      mid[2] -= 0.08 * fold;
      const left = (p) => [p[0] - w, p[1], p[2] - 0.03],
        right = (p) => [p[0] + w, p[1], p[2] - 0.03];
      face(left(top), right(top), right(mid), left(mid), [0.72, 0.62, 0.43]);
      face(left(mid), right(mid), right(rear), left(rear), [0.83, 0.75, 0.56]);
    }
    braceGeometry.attributes.position.needsUpdate = true;
    braceGeometry.attributes.color.needsUpdate = true;
    braceGeometry.setDrawRange(0, count);
    braceGeometry.computeVertexNormals();
    braces.visible = fold > 0.05;
  }
  const shCv = A.canvas(900, 570),
    shCtx = shCv.getContext("2d"),
    shadowMap = tex(shCv);
  const stageShadow = mesh(
    grid(
      28,
      12,
      (u, v) => {
        let x = (u - 0.5) * paperW * 2;
        let p = surf(Math.sign(x) || 1, Math.abs(x) / paperW, v);
        p[1] += 0.009;
        return p;
      },
      (u, v) => [u, 1 - v],
    ),
    basic({
      map: shadowMap,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    }),
  );
  stageShadow.renderOrder = 1;
  function paintShadows() {
    shCtx.clearRect(0, 0, 900, 570);
    const sx = 900 / (2 * paperW),
      sz = 570 / paperD;
    for (const d of cast) {
      const [l, t, r, b] = A.bounds[d.id],
        ww = d.w * (r - l) * sx * 0.54,
        hh = d.h * (b - t) * sz * 0.21;
      let x = 450 + (d.x + (l + r - 1) * d.w * 0.5) * sx,
        y = (d.z + paperD / 2) * sz;
      shCtx.save();
      shCtx.translate(x + ww * 0.2, y - hh * 0.25);
      shCtx.rotate(-0.3);
      shCtx.scale(Math.max(1, ww * 1.25), Math.max(2, hh));
      let g = shCtx.createRadialGradient(0, 0, 0.04, 0, 0, 1);
      g.addColorStop(0, "#554c3295");
      g.addColorStop(0.51, "#62523651");
      g.addColorStop(1, "#67593b00");
      shCtx.fillStyle = g;
      shCtx.fillRect(-1, -1, 2, 2);
      shCtx.restore();
    }
    shadowMap.needsUpdate = true;
  }
  const nx = 36,
    ny = 12,
    turnGeo = grid(
      nx,
      ny,
      (u, v) => surf(1, u, v),
      (u, v) => [u, 1 - v],
    ),
    turnMat = paper({ map: maps[0][1] });
  let backMap = { value: maps[1][0] },
    frontMirrored = { value: 0 },
    backMirrored = { value: 1 };
  turnMat.onBeforeCompile = (shader) => {
    shader.uniforms.backPage = backMap;
    shader.uniforms.frontMirror = frontMirrored;
    shader.uniforms.backMirror = backMirrored;
    shader.fragmentShader =
      "uniform sampler2D backPage;uniform float frontMirror;uniform float backMirror;\n" +
      shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <map_fragment>",
      "vec2 pUv = vMapUv; bool face = gl_FrontFacing; float mirror = face ? frontMirror : backMirror; pUv.x = mix(pUv.x,1.0-pUv.x,mirror); vec4 paperColor = face ? texture2D(map,pUv) : texture2D(backPage,pUv); diffuseColor *= paperColor;",
    );
  };
  const turning = mesh(turnGeo, turnMat);
  turning.visible = false;
  turning.castShadow = true;
  turning.receiveShadow = true;
  function curlPoint(u, v, p, side) {
    const src = surf(side, u, v),
      dst = surf(-side, u, v);
    const sweep = p * PI;
    // Curl travels inward from the grabbed corner and untwists before landing.
    const edgeBias = (v - (turn?.corner ?? 0.9)) * 0.31;
    const local = sweep + Math.sin(sweep) * (0.72 * (u - 0.46) + edgeBias);
    const lift = Math.sin(sweep) * (0.22 + 0.25 * u) * Math.sin(PI * u);
    const radius = Math.abs(src[0]),
      closingLift =
        turn && (turn.to === 5 || turn.from === 5)
          ? (turn.to === 5 ? p : 1 - p) * 0.48
          : 0;
    return [
      side * radius * Math.cos(local),
      mix(src[1], dst[1], p) +
        radius * Math.sin(local) * 0.85 +
        lift +
        0.012 +
        closingLift,
      src[2] + Math.sin(sweep) * u * u * (v - 0.5) * 0.48,
    ];
  }
  function updateSheet() {
    if (!turn) {
      turning.visible = false;
      return;
    }
    turning.visible = true;
    let j = 0;
    for (let y = 0; y <= ny; y++)
      for (let x = 0; x <= nx; x++)
        turnGeo.attributes.position.setXYZ(
          j++,
          ...curlPoint(x / nx, y / ny, turn.p, turn.s),
        );
    turnGeo.attributes.position.needsUpdate = true;
    turnGeo.computeVertexNormals();
    turnGeo.computeBoundingSphere();
  }
  const beamCanvas = A.canvas(256, 64),
    bc = beamCanvas.getContext("2d"),
    bg = bc.createLinearGradient(0, 0, 256, 0);
  bg.addColorStop(0, "#f4ce75d0");
  bg.addColorStop(1, "#ffe7a500");
  bc.fillStyle = bg;
  bc.beginPath();
  bc.moveTo(0, 31);
  bc.lineTo(255, 2);
  bc.lineTo(255, 62);
  bc.closePath();
  bc.fill();
  const beam = mesh(
    new T.PlaneGeometry(3.7, 0.82).translate(1.85, 0, 0),
    basic({ map: tex(beamCanvas), transparent: true, depthWrite: false }),
  );
  beam.visible = false;
  let knotTimer;
  const knotReadout = document.createElement("output");
  knotReadout.className = "knot-readout";
  knotReadout.hidden = true;
  stage.append(knotReadout);
  function showKnot(x, y) {
    clearTimeout(knotTimer);
    knotReadout.textContent = "0.12";
    knotReadout.hidden = false;
    knotReadout.style.left = x + world.offsetLeft + "px";
    knotReadout.style.top = y - 15 + "px";
    knotTimer = setTimeout(() => {
      knotReadout.hidden = true;
    }, 1400);
  }
  const spiritNames = [
    "Pea",
    "Thorn",
    "Bell",
    "Wind",
    "Wolf",
    "Ant",
    "Pea",
    "Stag",
  ];
  spiritNames.forEach((name, i) => {
    const d = document.createElement("div");
    d.className = "spirit";
    const im = new Image();
    im.src = A.sources[name.toLowerCase()].toDataURL();
    im.alt = "";
    const no = document.createElement("small");
    no.textContent = "NO. 0" + (i + 1);
    const label = document.createElement("strong");
    label.textContent = name;
    d.append(no, im, label);
    $("#card-grid").append(d);
  });
  const chapterButtons = [],
    routeButtons = [];
  const storyLines = [
    "Under the oak, Flip finds a map. Somewhere beyond the gate, a bell answers.",
    "Three boards are missing. A wolf waits on the far bank, holding the rope.",
    "A mouse keeps the island’s oldest books under a roof that turns like a page.",
    "In the quiet wheat, the hedgehog waits for one good turn of the sails.",
    "A boat waits beyond Saltglass Point. Flip owes it two flashes of light.",
  ];
  const directions = [
    "Ring the brass bell",
    "Slide in the planks",
    "Lift the paper roof",
    "Drag a sail",
    "Lift the red lever",
  ];
  const contents = $("#contents"),
    reader = $("#reader");
  chap.forEach((ch, i) => {
    const b = document.createElement("button");
    b.className = "chapter";
    b.setAttribute("aria-label", ch.title);
    b.title = ch.title;
    b.onclick = () => navigate(i);
    $("#chapters").append(b);
    chapterButtons.push(b);
    const row = document.createElement("button");
    row.className = "route-row";
    row.innerHTML =
      '<span class="route-no">0' +
      (i + 1) +
      '</span><img alt=""><span><b>' +
      ch.title +
      "</b><i>" +
      ch.place +
      '</i></span><span aria-hidden="true">↗</span>';
    row.querySelector("img").src = A.thumbnail(i);
    row.onclick = () => {
      contents.close();
      navigate(i);
    };
    $("#route-list").append(row);
    routeButtons.push(row);
  });
  $("#contents-open").onclick = () => contents.showModal();
  $("#read-open").onclick = () => reader.showModal();
  document
    .querySelectorAll("[data-dismiss]")
    .forEach((b) => (b.onclick = () => b.closest("dialog").close()));
  for (const modal of [contents, reader])
    modal.addEventListener("click", (e) => {
      let r = modal.getBoundingClientRect();
      if (
        e.target === modal &&
        (e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom)
      )
        modal.close();
    });
  function renderUI() {
    const closed = current === 5,
      ch = chap[closed ? 4 : current],
      number = "0" + (Math.min(current, 4) + 1);
    document.body.dataset.plate = closed ? "end" : String(current + 1);
    $("#chapter-count").textContent = closed
      ? "FABLE STREET  /  COLOPHON"
      : "CHAPTER " + number + "  /  05";
    $("#chapter-title").textContent = closed ? "The End?" : ch.title;
    $("#place").textContent = closed ? "Fable Street" : ch.place;
    $("#accessible-verse").textContent = closed
      ? "The paper is light in the dark."
      : ch.verse.join(" ");
    $("#folio-count").textContent = closed ? "FIN" : number + " / 05";
    $("#excerpt").textContent = closed
      ? "The paper is light in the dark."
      : storyLines[current];
    $("#read-open").hidden = closed;
    $("#reader-title").textContent = ch.title;
    $("#reader-plate").textContent =
      "PLATE " + number + "  /  FLIP’S FIELD NOTES";
    $("#read-verse").textContent = ch.verse.join("\n");
    $("#read-place").textContent = ch.place;
    $("#read-character").src = A.sources[ch.companion].toDataURL();
    [...chapterButtons, ...routeButtons].forEach((b, i) =>
      b.setAttribute("aria-current", String(i % 5 === current)),
    );
    $("#prev").disabled = current === 0;
    $("#next").setAttribute(
      "aria-label",
      closed
        ? "Open the book again"
        : current === 4
          ? "Close the book"
          : "Next spread",
    );
    $("#next").title = $("#next").getAttribute("aria-label");
    $("#action-text").textContent = closed ? "Open again" : directions[current];
    unfold.setAttribute(
      "aria-label",
      closed ? "Open the book again" : ch.action,
    );
    unfold.title = unfold.getAttribute("aria-label");
    hint.textContent = closed
      ? "Open the book to read again"
      : "Drag a corner to turn";
  }
  function setChapter(i) {
    activeChapter = Math.min(4, i);
    cast = casts[activeChapter];
    gateOpen = done[0] ? 1 : 0;
    bridgeBuilt = done[1] ? 1 : 0;
    actAge = 99;
    velocity = 0;
    paintShadows();
  }
  function staticPages() {
    if (current < 5) {
      leafMat[0].map = maps[current][0];
      leafMat[1].map = maps[current][1];
      leaves[1].visible = true;
      leaves[0].visible = true;
      closedLid.visible = false;
    } else {
      leaves[1].visible = false;
      leaves[0].visible = true;
      closedLid.visible = true;
    }
    turning.visible = false;
  }
  const closedLid = mesh(
    grid(
      20,
      6,
      (u, v) => {
        let p = surf(-1, u, v);
        p[0] *= 1.028;
        p[2] *= 1.034;
        p[1] += 0.49;
        return p;
      },
      (u, v) => [1 - u, 1 - v],
      -1,
    ),
    basic({ map: coverMap }),
  );
  closedLid.visible = false;
  function startTurn(to, corner = 0.86) {
    if (turn || to < 0 || to > 5 || to === current) return false;
    const from = current,
      s = to > from ? 1 : -1,
      fromPages = maps[Math.min(4, from)],
      toPages = maps[Math.min(4, to)];
    turn = { from, to, s, p: 0, corner, anim: null, choice: from };
    bounce = 0;
    idle = 0;
    leafMat[0].map = (s === 1 ? fromPages : toPages)[0];
    leafMat[1].map = (s === 1 ? toPages : fromPages)[1];
    leaves[0].visible = true;
    leaves[1].visible = from !== 5 && to !== 5;
    turnMat.map = s === 1 ? fromPages[1] : toPages[1];
    backMap.value =
      from === 5 || to === 5 ? coverMap : s === 1 ? toPages[0] : fromPages[0];
    closedLid.visible = false;
    frontMirrored.value = 0;
    backMirrored.value = 1;
    turnMat.needsUpdate = true;
    turning.visible = true;
    unfold.hidden = true;
    audioPaper();
    return true;
  }
  function settle(target) {
    if (!turn) return;
    turn.anim = {
      from: turn.p,
      to: target,
      elapsed: 0,
      time: reduced.matches ? 0.1 : 0.24 + 0.52 * Math.abs(target - turn.p),
    };
  }
  function navigate(i) {
    if (turn) return;
    if (startTurn(i)) settle(1);
  }
  function endTurn(accepted) {
    let outcome = accepted ? turn.to : turn.from;
    turn = null;
    current = outcome;
    closing = current === 5 ? 1 : 0;
    fold = current === 5 ? 0 : 1;
    setChapter(current);
    staticPages();
    bounce = reduced.matches ? 0 : 1;
    unfold.hidden = false;
    hint.textContent = "Drag a corner to turn";
    renderUI();
    $("#aria-status").textContent =
      current === 5
        ? "The End? The book is closed."
        : chap[current].title + ". " + chap[current].verse.join(" ");
  }
  function updateTurn(dt) {
    if (!turn) return;
    if (turn.anim) {
      let a = turn.anim;
      a.elapsed += dt;
      let t = clamp(a.elapsed / a.time);
      turn.p = mix(a.from, a.to, ease(t));
      if (t === 1) {
        endTurn(a.to === 1);
        return;
      }
    }
    const p = turn.p,
      chosen = p < 0.51 ? turn.from : turn.to;
    if (turn.choice !== chosen) {
      setChapter(chosen);
      turn.choice = chosen;
    }
    fold =
      chosen === 5
        ? 0
        : p < 0.51
          ? 1 - ease(clamp(p / 0.36))
          : ease(clamp((p - 0.64) / 0.36));
    closing = turn.to === 5 ? p : turn.from === 5 ? 1 - p : 0;
    updateSheet();
  }
  function ensureAudio() {
    if (!sound) return false;
    try {
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      return true;
    } catch {
      return false;
    }
  }
  function tone(f, d, type = "sine", level = 0.1, delay = 0) {
    if (!ensureAudio()) return;
    let t = ctx.currentTime + delay,
      o = ctx.createOscillator(),
      g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(level, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + d + 0.05);
  }
  function audioPaper() {
    if (!ensureAudio()) return;
    let n = Math.floor(ctx.sampleRate * 0.36),
      b = ctx.createBuffer(1, n, ctx.sampleRate),
      samples = b.getChannelData(0);
    for (let i = 0; i < n; i++)
      samples[i] = (Math.random() - 0.5) * 0.1 * Math.sin((PI * i) / n) ** 2;
    let s = ctx.createBufferSource(),
      f = ctx.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = 1250;
    f.Q.value = 0.65;
    s.buffer = b;
    s.connect(f).connect(ctx.destination);
    s.start();
  }
  $("#audio").onclick = () => {
    sound = !sound;
    $("#audio").setAttribute("aria-pressed", String(sound));
    const label = sound ? "Turn sound off" : "Turn sound on";
    $("#audio").setAttribute("aria-label", label);
    $("#audio").title = label;
    $("#audio use").setAttribute("href", sound ? "#sound" : "#mute");
    if (sound) tone(620, 0.18, "sine", 0.04);
  };
  function activate() {
    if (turn) return;
    if (current === 5) {
      navigate(0);
      return;
    }
    actAge = 0;
    done[current] = true;
    idle = 0;
    if (current === 0) {
      gateOpen = 0;
      tone(760, 1.2, "sine", 0.14);
      tone(1524, 0.8, "sine", 0.038);
    }
    if (current === 1) {
      bridgeBuilt = 0;
      for (let n = 0; n < 3; n++)
        tone(130 + n * 17, 0.13, "triangle", 0.12, n * 0.22);
    }
    if (current === 2) audioPaper();
    if (current === 3) {
      velocity = 5.6;
      audioPaper();
    }
    if (current === 4) {
      tone(420, 0.56, "sine", 0.065);
      tone(420, 0.56, "sine", 0.065, 0.94);
    }
    renderUI();
    $("#aria-status").textContent = chap[current].done;
  }
  unfold.onclick = activate;
  $("#prev").onclick = () => navigate(current - 1);
  $("#next").onclick = () => navigate(current === 5 ? 0 : current + 1);
  const cabinet = $("#cabinet");
  $("#cards-open").onclick = () => cabinet.showModal();
  $("#cards-close").onclick = () => cabinet.close();
  cabinet.addEventListener("click", (e) => {
    if (e.target === cabinet) {
      let r = cabinet.getBoundingClientRect();
      if (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      )
        cabinet.close();
    }
  });
  window.addEventListener("keydown", (e) => {
    if (
      document.querySelector("dialog[open]") ||
      e.altKey ||
      e.metaKey ||
      e.ctrlKey
    )
      return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      navigate(current === 5 ? 0 : current + 1);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      navigate(current - 1);
    }
  });
  let wholeBook = false;
  const viewButton = $("#view-toggle");
  viewButton.onclick = () => {
    wholeBook = !wholeBook;
    viewButton.setAttribute("aria-pressed", String(wholeBook));
    viewButton.title = wholeBook
      ? "Return to close view"
      : "See the whole book";
    viewButton.setAttribute("aria-label", viewButton.title);
    size();
  };
  function size() {
    let rect = world.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    if (renderer) {
      renderer.setPixelRatio(dpr);
      renderer.setSize(width, height, false);
    } else {
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    }
    const mobile = width < 720,
      land = height < 390 && width > height;
    let px = Math.min(
      (width * (mobile ? 0.88 : 0.775)) / (paperW * 2.055),
      (height * (land ? 0.76 : 0.81)) / 6.4,
    );
    if (wholeBook) px *= mobile ? 0.82 : 0.8;
    const distance = 28;
    camera.fov = T.MathUtils.radToDeg(
      2 * Math.atan(height / (2 * distance * px)),
    );
    camera.aspect = width / height;
    camera.near = 0.1;
    camera.far = 115;
    camera.position.set(0, distance * 0.5, distance * 0.8660254);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[9] =
      mobile && width < height ? 0.09 : land ? 0.34 : wholeBook ? 0.23 : 0.35;
    camera.projectionMatrix.elements[8] = mobile ? 0 : -0.072;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    camera.updateMatrixWorld();
    idle = 0;
  }
  new ResizeObserver(size).observe(world);
  function getXY(e) {
    const r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  }
  function hit(x, y) {
    mouse.set((x / width) * 2 - 1, (-y / height) * 2 + 1);
    ray.setFromCamera(mouse, camera);
    let r = toScreen(viewPoint(-0.2, -0.04, paperD * 0.5 + 0.76));
    if (current < 5 && Math.hypot(x - r[0], y - r[1]) < (width < 700 ? 22 : 27))
      return { type: "ribbon" };
    if (current === 5) {
      if (ray.intersectObject(closedLid).length) return { type: "closed" };
      return {};
    }
    const object = ray.intersectObject(theatre.mesh)[0];
    if (object) {
      const tag = theatre.face(object.faceIndex).key;
      if (tag) return { type: tag === "sail" ? "sail" : "landmark" };
    }
    let found = ray.intersectObjects(leaves);
    if (found.length) {
      const h = found[0];
      const knot =
        h.object === leaves[1] &&
        Math.abs(h.uv.x - 0.626) < 0.046 &&
        Math.abs(1 - h.uv.y - 0.92) < 0.032;
      return {
        type: knot ? "knot" : "page",
        side: h.object === leaves[1] ? 1 : -1,
        u: h.uv.x,
        v: 1 - h.uv.y,
      };
    }
    return {};
  }
  let hoverSide = 0,
    hoverVal = 0,
    hoverAim = 0;
  canvas.addEventListener("pointerdown", (e) => {
    if (turn || gesture || e.button !== 0) return;
    let [x, y] = getXY(e),
      h = hit(x, y);
    if (!h.type) return;
    gesture = {
      id: e.pointerId,
      x,
      y,
      lx: x,
      ly: y,
      t: performance.now(),
      speed: 0,
      h,
      drag: false,
    };
    canvas.setPointerCapture(e.pointerId);
    idle = 0;
    if (h.type === "ribbon") {
      hint.textContent = "Drag the ribbon to rotate the book";
      canvas.style.cursor = "grabbing";
    }
    if (h.type === "sail") {
      velocity = 0;
      const center = toScreen(viewPoint(...theatre.sailCenter));
      gesture.center = center;
      gesture.angle = Math.atan2(y - center[1], x - center[0]);
    }
  });
  canvas.addEventListener("pointermove", (e) => {
    let [x, y] = getXY(e),
      g = gesture;
    if (!g) {
      if (turn || e.pointerType === "touch") return;
      let h = hit(x, y);
      let edge =
        h.type === "page" &&
        h.v > 0.6 &&
        (h.side === 1 ? h.u > 0.67 : h.u < 0.33) &&
        (h.side === 1 || current > 0);
      hoverAim = edge ? 1 : 0;
      if (edge) hoverSide = h.side;
      canvas.style.cursor =
        h.type === "ribbon" || h.type === "sail" || h.type === "page"
          ? "grab"
          : h.type
            ? "pointer"
            : "default";
      return;
    }
    if (g.id !== e.pointerId) return;
    let dx = x - g.x,
      dy = y - g.y,
      tm = performance.now(),
      dt = Math.max(8, tm - g.t);
    g.speed = (x - g.lx) / dt;
    if (Math.hypot(dx, dy) > 4) g.drag = true;
    if (g.h.type === "page") {
      let s = g.h.side;
      if (!turn && g.drag && dx * s < -3) {
        startTurn(current + s, clamp(g.h.v));
        hoverAim = 0;
      }
      if (turn) {
        let gap = Math.abs(
          toScreen(viewPoint(paperW, 0, 0))[0] -
            toScreen(viewPoint(-paperW, 0, 0))[0],
        );
        turn.p = clamp((-dx * s) / (gap * 0.77));
        idle = 0;
      }
    } else if (g.h.type === "ribbon") {
      ribbonYaw = clamp(dx / (width * 0.16), -1, 1) * T.MathUtils.degToRad(25);
      idle = 0;
    } else if (g.h.type === "sail" && g.drag) {
      let angle = Math.atan2(y - g.center[1], x - g.center[0]),
        delta = Math.atan2(
          Math.sin(angle - g.angle),
          Math.cos(angle - g.angle),
        );
      spinAngle -= delta;
      velocity = clamp(-delta / (dt / 1000), -13, 13);
      g.angle = angle;
      done[3] = true;
      idle = 0;
    }
    g.lx = x;
    g.ly = y;
    g.t = tm;
  });
  function release(e, cancel = false) {
    let g = gesture;
    if (!g || g.id !== e.pointerId) return;
    gesture = null;
    canvas.style.cursor = "grab";
    if (canvas.hasPointerCapture(e.pointerId))
      canvas.releasePointerCapture(e.pointerId);
    if (g.h.type === "page") {
      if (turn) {
        settle(
          !cancel &&
            (turn.p > 0.27 || (-g.speed * g.h.side > 0.45 && turn.p > 0.045))
            ? 1
            : 0,
        );
      } else if (
        !cancel &&
        !g.drag &&
        g.h.v > 0.7 &&
        (g.h.side === 1 ? g.h.u > 0.79 : g.h.u < 0.21)
      )
        navigate(current + g.h.side);
    } else if (g.h.type === "knot" && !cancel && !g.drag) {
      showKnot(g.x, g.y);
    } else if (g.h.type === "ribbon") {
      ribbonYaw = 0;
      hint.textContent = "Drag a corner to turn";
    } else if (
      !cancel &&
      !g.drag &&
      (g.h.type === "landmark" || g.h.type === "sail" || g.h.type === "closed")
    )
      activate();
    else if (g.h.type === "sail" && g.drag) {
      renderUI();
      $("#aria-status").textContent = chap[3].done;
    }
    idle = 0;
  }
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", (e) => release(e, true));
  canvas.addEventListener("lostpointercapture", (e) => {
    if (gesture) release(e, true);
  });
  canvas.addEventListener("pointerleave", () => {
    hoverAim = 0;
  });
  function updateHover(dt) {
    const balanceChanged = Math.abs(previousBalance - sheetBalance) > 0.00005;
    if (balanceChanged) {
      previousBalance = sheetBalance;
      for (const { o, s, rest } of edgeBlocks) {
        const attr = o.geometry.attributes.position;
        for (let i = 0; i < attr.count; i++) {
          const u = Math.abs(rest[i * 3]) / paperW;
          attr.setY(
            i,
            rest[i * 3 + 1] -
              (rest[i * 3 + 1] > 0.2 ? 1 : 0) *
                s *
                sheetBalance *
                (0.25 + 0.75 * u),
          );
        }
        attr.needsUpdate = true;
      }
      const sg = stageShadow.geometry;
      let k = 0;
      for (let j = 0; j <= 12; j++)
        for (let i = 0; i <= 28; i++) {
          const u = i / 28,
            x = (u - 0.5) * paperW * 2;
          let pt = surf(Math.sign(x) || 1, Math.abs(x) / paperW, j / 12);
          pt[1] += 0.009;
          sg.attributes.position.setXYZ(k++, ...pt);
        }
      sg.attributes.position.needsUpdate = true;
    }
    let next = mix(hoverVal, hoverAim, 1 - Math.exp(-dt * 16));
    if (turn) {
      next = 0;
      hoverAim = 0;
    }
    if (
      !balanceChanged &&
      Math.abs(next - hoverVal) < 0.0004 &&
      Math.abs(next - hoverAim) < 0.001
    )
      return;
    hoverVal = next;
    for (let s of [-1, 1]) {
      const g = leaves[s < 0 ? 0 : 1].geometry;
      let k = 0;
      for (let j = 0; j <= 6; j++)
        for (let i = 0; i <= 16; i++) {
          const u = i / 16,
            v = j / 6,
            p = surf(s, u, v),
            lift =
              (s === hoverSide ? hoverVal : 0) *
              Math.pow(clamp((u - 0.71) / 0.29), 2) *
              Math.pow(clamp((v - 0.52) / 0.48), 2);
          p[1] += 0.24 * lift;
          p[0] -= s * 0.06 * lift;
          g.attributes.position.setXYZ(k++, ...p);
        }
      g.attributes.position.needsUpdate = true;
      g.computeVertexNormals();
    }
  }
  function pose() {
    const f = closing;
    rightBoard.rotation.z = PI * f;
    rightBoard.position.y = f * 0.78;
    book.position.x = f * 2.54;
    book.rotation.y = -0.048 + bookYaw;
    book.rotation.x = -0.008 + bounce * Math.sin((1 - bounce) * PI * 3) * 0.024;
    book.updateMatrixWorld(true);
    players.visible = fold > 0.013;
    stageShadow.visible = fold > 0.013;
    stageShadow.material.opacity = fold * 0.77;
    contact.scale.x = 1 - 0.42 * f;
    contact.position.x = -2.2 * f;
    ribbon.visible = f < 0.85;
    theatre.update(activeChapter, fold, {
      gateOpen,
      bridgeBuilt,
      spinAngle,
      actAge,
      balance: sheetBalance,
    });
    beam.visible = !turn && current === 4 && actAge < 1.88;
    if (beam.visible) {
      const phase = (actAge % 0.94) / 0.94;
      beam.position.set(...theatre.lantern);
      beam.rotation.y = -1.15 + phase * 2.85;
      beam.material.opacity = Math.sin(phase * PI) ** 1.4 * 0.86;
    }
  }
  // The same projected triangles provide a local canvas reader on devices without WebGL.
  function paintCanvas() {
    const c = fallback.getContext("2d");
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, width, height);
    const q = [];
    c.imageSmoothingQuality = "high";
    // Canvas has no depth buffer. Paint the binding below the printed pages,
    // then sort each paper actor by its hinge on the spread.
    const layers = new Map([
      [contact, 0],
      [spine, 2.5],
      [leaves[0], 3],
      [leaves[1], 3],
      [stageShadow, 4],
      [ribbon, 5],
      [players, 6],
      [theatre.mesh, 6],
      [closedLid, 8],
      [turning, turn && turn.p > 0.7 ? 5.5 : 7],
      [beam, 7],
    ]);
    scene.traverse((o) => {
      if (!o.isMesh || !o.visible || o === floorShadow) return;
      const layer = layers.get(o) ?? (o.material === clothMat ? 1 : 2);
      let g = o.geometry,
        at = g.attributes.position,
        tc = g.attributes.uv,
        ind = g.index,
        mat = o.material,
        pts = [];
      if (!tc || !ind) return;
      const transform = new T.Matrix4()
        .multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
        .multiply(o.matrixWorld);
      for (let i = 0; i < at.count; i++) {
        let p = new T.Vector3()
          .fromBufferAttribute(at, i)
          .applyMatrix4(transform);
        pts.push([(1 + p.x) * width * 0.5, (1 - p.y) * height * 0.5, p.z]);
      }
      for (let k = 0; k < Math.min(g.drawRange.count, ind.count); k += 3) {
        let n = [ind.getX(k), ind.getX(k + 1), ind.getX(k + 2)],
          p = n.map((i) => pts[i]);
        let area =
          (p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) -
          (p[1][1] - p[0][1]) * (p[2][0] - p[0][0]);
        if (Math.abs(area) < 0.003) continue;
        let m = mat.map,
          mirror = false;
        if (o === turning && area > 0) {
          m = backMap.value;
          mirror = true;
        }
        let coords = n.map((i) => [
          mirror ? 1 - tc.getX(i) : tc.getX(i),
          1 - tc.getY(i),
        ]);
        if (o === players && A.bounds[hitFaces[k / 3]?.id] === undefined)
          continue;
        let z = p.reduce((sum, pt) => sum + pt[2], 0) / 3;
        if (o === players) z = -hitFaces[k / 3].z;
        if (o === theatre.mesh)
          z = -(at.getZ(n[0]) + at.getZ(n[1]) + at.getZ(n[2])) / 3;
        q.push({
          p,
          coords,
          layer,
          img: o === theatre.mesh ? null : m?.image,
          opacity: mat.opacity || 0,
          col:
            o === theatre.mesh
              ? theatre.face(k / 3).col
              : mat.color?.getStyle() || "#a38b64",
          z,
        });
      }
    });
    q.sort((a, b) => a.layer - b.layer || b.z - a.z);
    for (const { p, coords, img, opacity, col } of q) {
      c.save();
      c.globalAlpha = opacity;
      const mx = (p[0][0] + p[1][0] + p[2][0]) / 3,
        my = (p[0][1] + p[1][1] + p[2][1]) / 3;
      c.beginPath();
      for (let i = 0; i < 3; i++) {
        const dx = p[i][0] - mx,
          dy = p[i][1] - my,
          l = Math.max(1, Math.hypot(dx, dy));
        c[i ? "lineTo" : "moveTo"](
          p[i][0] + (dx / l) * 0.4,
          p[i][1] + (dy / l) * 0.4,
        );
      }
      c.closePath();
      if (!img) {
        c.fillStyle = col;
        c.fill();
        c.restore();
        continue;
      }
      c.clip();
      let [s0, s1, s2] = coords.map(([x, y]) => [
        x * img.width,
        y * img.height,
      ]);
      let x1 = s1[0] - s0[0],
        y1 = s1[1] - s0[1],
        x2 = s2[0] - s0[0],
        y2 = s2[1] - s0[1],
        det = x1 * y2 - x2 * y1;
      if (Math.abs(det) > 0.00001) {
        let dx1 = p[1][0] - p[0][0],
          dy1 = p[1][1] - p[0][1],
          dx2 = p[2][0] - p[0][0],
          dy2 = p[2][1] - p[0][1];
        let a = (dx1 * y2 - dx2 * y1) / det,
          b = (dy1 * y2 - dy2 * y1) / det,
          d = (dx2 * x1 - dx1 * x2) / det,
          e = (dy2 * x1 - dy1 * x2) / det;
        c.transform(
          a,
          b,
          d,
          e,
          p[0][0] - a * s0[0] - d * s0[1],
          p[0][1] - b * s0[0] - e * s0[1],
        );
        c.drawImage(img, 0, 0);
      }
      c.restore();
    }
  }
  function frame(t) {
    requestAnimationFrame(frame);
    if (document.hidden) return;
    if (t - last < 14) return;
    let dt = Math.min(0.045, (t - last) / 1000);
    last = t;
    idle += dt;
    const wasBusy = !!(
      turn ||
      gesture ||
      bounce > 0.001 ||
      Math.abs(bookYaw - ribbonYaw) > 0.0001 ||
      Math.abs(velocity) > 0.003 ||
      actAge < 3 ||
      Math.abs(hoverAim - hoverVal) > 0.001
    );
    if (idle > 2 && !wasBusy) return;
    updateTurn(dt);
    actAge += dt;
    if (activeChapter === 0 && done[0] && actAge < 3)
      gateOpen = ease(clamp(actAge / 0.85));
    if (activeChapter === 1 && done[1] && actAge < 3)
      bridgeBuilt = ease(clamp(actAge / 0.99));
    if (!gesture || gesture.h.type !== "sail") {
      spinAngle += velocity * dt;
      velocity *= Math.exp(-dt * 1.14);
      if (Math.abs(velocity) < 0.002) velocity = 0;
    }
    bookYaw = mix(bookYaw, ribbonYaw, 1 - Math.exp(-dt * 10));
    bounce *= Math.exp(-dt * 4.2);
    sheetBalance =
      (turn
        ? mix(Math.min(4, turn.from), Math.min(4, turn.to), turn.p)
        : Math.min(4, current)) *
        0.031 -
      0.062;
    updateHover(dt);
    updateCast();
    updateBraces();
    pose();
    scene.updateMatrixWorld(true);
    if (renderer) renderer.render(scene, camera);
    else paintCanvas();
  }
  document.addEventListener("visibilitychange", () => {
    idle = 0;
    last = performance.now();
  });
  setChapter(0);
  staticPages();
  size();
  renderUI();
  updateCast();
  pose();
  requestAnimationFrame(frame);
  // Read-only diagnostics also make it possible to verify the paper geometry budget.
  window.paperIsland = {
    get state() {
      return {
        chapter: current + 1,
        activeChapter: activeChapter + 1,
        turn: turn && turn.p,
        fold,
        gateOpen,
        bridgeBuilt,
        spinAngle,
        velocity,
        actAge,
        yaw: bookYaw,
        closing,
        renderer: renderer ? "three.js WebGL" : "three.js canvas projection",
        geometryCount: geometryCount(),
        done: done.slice(),
      };
    },
  };
  window.paperIsland.project = (x, y, z) => toScreen(viewPoint(x, y, z));
  if (
    "serviceWorker" in navigator &&
    window.isSecureContext &&
    /^https?:$/.test(location.protocol)
  ) {
    navigator.serviceWorker
      .register("./sw.js")
      .catch((error) =>
        console.info("Offline cache unavailable:", error.message),
      );
  }
  function geometryCount() {
    const seen = new Set();
    scene.traverse((o) => {
      if (o.isMesh) seen.add(o.geometry);
    });
    return seen.size;
  }
})();
