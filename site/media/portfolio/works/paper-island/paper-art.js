/* The cut-paper workshop. Each illustration lives in a 256-unit cutting frame. */
window.PaperArt = (() => {
  const ink = "#534c36",
    dark = "#354b3b",
    ivory = "#f8edcc",
    gold = "#d7a74e",
    red = "#b95136",
    brick = "#893b2a",
    leaf = "#71814f",
    blue = "#789d9c";
  const sources = {},
    bounds = {};
  let c;
  const cv = (w, h = w) =>
    Object.assign(document.createElement("canvas"), { width: w, height: h });
  function path(d, fill, stroke = ink, width = 2) {
    const p = new Path2D(d);
    if (fill) {
      c.fillStyle = fill;
      c.fill(p);
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.stroke(p);
    }
  }
  function poly(pts, fill, stroke = ink, w = 2) {
    path("M" + pts.map((p) => p.join(" ")).join("L") + "Z", fill, stroke, w);
  }
  function line(d, col = ink, w = 2) {
    path(d, null, col, w);
  }
  function ellipse(x, y, rx, ry, f, s = ink, w = 2, angle = 0) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
    if (f) {
      c.fillStyle = f;
      c.fill();
    }
    if (s) {
      c.strokeStyle = s;
      c.lineWidth = w;
      c.stroke();
    }
  }
  function rect(x, y, w, h, f, s = null, sw = 2) {
    c.fillStyle = f;
    c.fillRect(x, y, w, h);
    if (s) {
      c.strokeStyle = s;
      c.lineWidth = sw;
      c.strokeRect(x, y, w, h);
    }
  }
  function rng(seed) {
    return () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }
  function hatches(x, y, w, h, seed = 12, color = "#54482e60", count = 24) {
    const r = rng(seed);
    for (let i = 0; i < count; i++) {
      let a = x + r() * w,
        b = y + r() * h;
      line("M" + a + " " + b + "l" + (2 + r() * 4) + " -1.4", color, 0.9);
    }
  }
  function cut(id, draw, border = 2.4) {
    const size = 320,
      k = size / 256,
      src = cv(size);
    c = src.getContext("2d", { willReadFrequently: true });
    c.scale(k, k);
    c.lineJoin = "round";
    c.lineCap = "round";
    draw();
    const a = c.getImageData(0, 0, size, size);
    const r = rng(99);
    for (let i = 0; i < a.data.length; i += 4) {
      if (!a.data[i + 3]) continue;
      const n = (r() - 0.48) * 18;
      for (let j = 0; j < 3; j++) a.data[i + j] += n;
    }
    c.putImageData(a, 0, 0);
    const mask = cv(size),
      m = mask.getContext("2d");
    m.drawImage(src, 0, 0);
    m.globalCompositeOperation = "source-in";
    m.fillStyle = ivory;
    m.fillRect(0, 0, size, size);
    const out = cv(size),
      o = out.getContext("2d", { willReadFrequently: true });
    if (border) {
      for (let n = 0; n < 16; n++) {
        const t = (n * Math.PI) / 8;
        o.drawImage(mask, Math.cos(t) * border * k, Math.sin(t) * border * k);
      }
    }
    o.drawImage(src, 0, 0);
    const pixels = o.getImageData(0, 0, size, size).data;
    let l = size,
      b = 0,
      t = size,
      e = 0;
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        if (pixels[(y * size + x) * 4 + 3] > 20) {
          l = Math.min(l, x);
          e = Math.max(e, x);
          t = Math.min(t, y);
          b = Math.max(b, y);
        }
      }
    bounds[id] = [
      Math.max(0, (l - 1) / size),
      Math.max(0, (t - 1) / size),
      Math.min(1, (e + 2) / size),
      Math.min(1, (b + 2) / size),
    ];
    sources[id] = out;
  }
  function sprig(x, y, h, col, tilt = 0) {
    c.save();
    c.translate(x, y);
    c.rotate(tilt);
    line("M0 0Q-2 " + -h * 0.5 + " 0 " + -h, col, 1.6);
    for (let j = 1; j < 5; j++) {
      const yy = (-j * h) / 5;
      ellipse(-3.2, yy + 1, 2.2, 5, col, null, 0, -0.8);
      ellipse(3.4, yy - 3, 2.1, 4.5, col, null, 0, 0.65);
    }
    c.restore();
  }
  function star(x, y, s, col) {
    poly(
      [
        [x, y - s],
        [x + s * 0.22, y - s * 0.23],
        [x + s, y],
        [x + s * 0.22, y + s * 0.22],
        [x, y + s],
        [x - s * 0.22, y + s * 0.22],
        [x - s, y],
        [x - s * 0.22, y - s * 0.23],
      ],
      col,
      null,
    );
  }
  function flower(x, y, r, col) {
    for (let j = 0; j < 5; j++) {
      let t = j * 1.257;
      ellipse(
        x + Math.cos(t) * r * 0.72,
        y + Math.sin(t) * r * 0.72,
        r * 0.58,
        r * 0.5,
        col,
        null,
      );
    }
    ellipse(x, y, r * 0.38, r * 0.38, gold, null);
  }
  function flag(x, y, w, h) {
    line("M" + x + " " + (y + h * 2.7) + "V" + (y - 2), "#604f33", 3);
    ellipse(x, y - 3, 2.8, 2.8, gold);
    path(
      "M" +
        x +
        " " +
        y +
        "q" +
        w * 0.38 +
        " " +
        -h * 0.4 +
        " " +
        w * 0.66 +
        " 0l" +
        w * 0.34 +
        " -2 -6 " +
        h * 0.48 +
        " 5 " +
        h * 0.38 +
        "q-" +
        w * 0.4 +
        " " +
        h * 0.23 +
        " -" +
        w * 0.65 +
        " 0L" +
        x +
        " " +
        (y + h) +
        "Z",
      red,
      brick,
      1.4,
    );
  }
  function tiles(d, x, y, w, h, step = 11) {
    c.save();
    c.clip(new Path2D(d));
    for (let row = 0; row < h / step + 2; row++) {
      let yy = y + row * step;
      line(
        "M" + x + " " + yy + "q" + w * 0.5 + " 4 " + w + " 2",
        "#793f2e",
        1.8,
      );
      for (let xx = x + (row % 2) * 6; xx < x + w; xx += 14) {
        line("M" + xx + " " + yy + "l-3 6 1 2", "#713a298a", 1.2);
        line("M" + (xx + 2) + " " + (yy + 2) + "l5 1", "#ecaa796b", 1);
      }
    }
    c.restore();
  }
  function stones(d, x, y, w, h) {
    c.save();
    c.clip(new Path2D(d));
    let r = rng(191);
    for (let j = 0; j < h / 10; j++) {
      let yy = y + j * 10;
      for (let xx = x - 15 + (j % 2) * 9; xx < x + w; xx += 18) {
        if (r() < 0.35) continue;
        path(
          "M" + xx + " " + yy + "l" + (10 + r() * 6) + " 0 1 5 -12 1z",
          r() < 0.5 ? "#b3a487" : "#e8d9b3",
          null,
        );
        line("M" + xx + " " + (yy + 7) + "l10 0", "#8c816345", 0.8);
      }
    }
    c.restore();
  }
  function windowArch(x, y, w, h) {
    path(
      "M" +
        x +
        " " +
        (y + h) +
        "v-" +
        (h - w / 2) +
        "q0 -" +
        w * 0.42 +
        " " +
        w / 2 +
        " -" +
        w * 0.52 +
        "q" +
        w / 2 +
        " " +
        w * 0.1 +
        " " +
        w / 2 +
        " " +
        w * 0.52 +
        "v" +
        (h - w / 2) +
        "Z",
      "#405747",
      "#796c4a",
      2.3,
    );
    line(
      "M" +
        (x + w / 2) +
        " " +
        (y + 3) +
        "v" +
        (h - 3) +
        "m-" +
        w / 2 +
        " -" +
        h * 0.42 +
        "h" +
        w,
      "#b9b99a",
      1.8,
    );
  }
  function roof(d, x, y, w, h) {
    path(d, red, ink, 2.4);
    tiles(d, x, y, w, h);
    line("M" + (x + 2) + " " + (y + h + 1) + "l" + (w - 4) + " 1", brick, 2);
  }
  function gate() {
    const side = "M163 111L201 99 199 225 160 242Z",
      front =
        "M56 112L167 118 166 240 151 240 151 198Q149 169 125 161Q103 165 98 191L97 239 51 236Z";
    path(side, "#af9673");
    stones(side, 161, 99, 45, 150);
    path(front, "#e0cda5");
    stones(front, 50, 118, 125, 128);
    // The arch is cut all the way through the panel.
    path(
      "M87 236L88 190Q92 157 124 149Q160 157 162 192L162 239 151 239 151 195Q149 169 125 161Q103 167 98 192L97 239Z",
      "#c3ac83",
    );
    for (const d of [
      "M90 202l8 0",
      "M91 186l8 3",
      "M96 171l8 6",
      "M107 158l6 8",
      "M123 150l1 11",
      "M141 156l-4 9",
      "M154 170l-7 6",
      "M161 190l-10 1",
    ])
      line(d, "#7e7157", 1.4);
    path("M44 109L165 115 206 99 204 109 166 126 44 119Z", "#69543e");
    // A timber gallery separates the two tiled roofs.
    path("M61 63L158 68 190 52 187 94 159 107 60 100Z", "#ecd5a2");
    path("M158 68L190 52 187 94 159 107Z", "#ad9470");
    for (const x of [66, 84, 129, 151])
      line("M" + x + " 69v31", "#705238", 3.6);
    line("M67 73l15 21m48-19 19 22m12-25 22 14m-23 9 23-32", "#73543a", 3);
    path("M92 97V77Q95 65 107 63Q119 66 122 78V99Z", "#405044", "#766749", 2.2);
    const rd = "M36 110L60 94 158 100 188 85 211 95 168 117Z";
    roof(rd, 36, 94, 175, 23);
    const top = "M43 61L80 30 152 29 176 19 200 46 159 67Z";
    roof(top, 43, 28, 157, 38);
    path("M44 61L159 67 200 46 200 52 159 73 43 67Z", "#744c36");
    path("M80 30L152 29 176 19 111 22Z", "#d98a60", brick, 1.4);
    flag(143, 10, 35, 10);
    windowArch(68, 137, 15, 25);
    windowArch(174, 130, 12, 22);
    // The blue enamel shield is fixed to the right-hand pier.
    path("M152 133l13-2v13q-4 7-8 9-6-5-6-11Z", "#577d79", "#6b6244", 1.1);
    star(158, 140, 4, ivory);
    line("M49 227l36 3m81-8 31-12", "#8f7f60", 2);
    sprig(57, 236, 28, "#66764d", -0.42);
    sprig(66, 236, 20, "#788650", 0.35);
    sprig(178, 234, 24, "#737e4e", 0.55);
  }
  function gateDoor() {
    path("M7 247V111Q18 55 106 13L107 247Z", "#9a6e43");
    for (let x = 21; x < 106; x += 19)
      line("M" + x + " " + (92 - x * 0.55) + "V245", "#634c34", 3);
    line("M12 136h88M11 213h87", "#555541", 9);
    for (const y of [136, 213])
      for (const x of [22, 90]) ellipse(x, y, 3, 3, "#d3b47f", null);
  }
  function bell() {
    path(
      "M70 181Q90 169 91 135L95 96Q97 61 125 56Q155 59 158 94L163 139Q166 168 186 178L189 190Q128 211 66 191Z",
      "#cea255",
      ink,
      4,
    );
    ellipse(128, 193, 60, 10, "#856a3c", ink, 3);
    ellipse(129, 202, 10, 11, "#815a33");
    path("M100 156Q99 111 111 85Q117 75 120 78L110 156Z", "#efca7c", null);
    line("M82 176q44 15 92-1", "#9c783e", 4);
    ellipse(126, 47, 8, 11, null, ink, 4);
  }
  function bridge() {
    const tower = (x, y, scale) => {
      c.save();
      c.translate(x, y);
      c.scale(scale, scale);
      for (let i = 0; i < 2; i++) {
        let xx = i * 44;
        path("M" + xx + " 0l9 -3 2 102 -13 1Z", "#966d43");
        line("M" + (xx + 3) + " 10l-1 84", "#c09b65", 1.7);
        for (let j = 0; j < 3; j++)
          line("M" + (xx - 1) + " " + (18 + j * 3) + "l11 -1", "#594e34", 1.5);
      }
      path("M-7 4L1 -6 55 -8 60 1 51 8Z", "#ae8451");
      line("M4 90 48 39M4 39 48 89", "#82633e", 5);
      c.restore();
    };
    tower(27, 90, 0.88);
    tower(171, 92, 1.08);
    path("M19 174l41 2 23 39-66 5Z", "#889279");
    path("M181 193l47-8 20 32-76 10Z", "#8b927b");
    line("M34 116Q112 182 185 120M69 113Q146 164 226 111", "#675235", 3.7);
    line("M33 119Q112 184 185 123", "#d9ba82", 1.4);
    for (let i = 0; i < 11; i++) {
      let f = i / 10,
        x = 35 + 150 * f,
        yy = 118 + 44 * Math.sin(Math.PI * f);
      line("M" + x + " " + yy + "l2 28", "#8b7750", 1.8);
    }
    line("M30 153Q108 209 189 151M68 143Q143 196 229 141", "#6b5237", 4);
    for (let i = 0; i < 12; i++) {
      if (i >= 5 && i <= 7) continue;
      plank(i);
    }
    flag(215, 60, 30, 11);
    sprig(39, 213, 24, leaf);
    sprig(217, 212, 26, leaf, 0.3);
  }
  function plank(i) {
    let t = i / 12,
      x = 29 + t * 161,
      y = 153 + 28 * Math.sin(t * Math.PI);
    poly(
      [
        [x, y],
        [x + 36, y - 12],
        [x + 46, y - 11],
        [x + 10, y + 3],
      ],
      i % 2 ? "#c19a63" : "#d2ad72",
      ink,
      1.6,
    );
  }
  function books() {
    path("M46 125L154 111 210 138 205 220 151 238 45 214Z", "#d7c89f");
    path("M151 142L209 125 205 220 151 238Z", "#aaa67b");
    path("M44 141 150 153 151 234 44 217Z", "#e2d4ad");
    for (const x of [52, 99, 145])
      line("M" + x + " " + (142 + (x - 52) * 0.12) + "v76", "#806647", 5);
    for (let j = 0; j < 2; j++) {
      rect(58 + j * 45, 163 + j * 5, 33, 42, "#536454", ink, 2);
      for (let n = 0; n < 7; n++) {
        const hh = 10 + ((n * 7) % 8);
        rect(
          60 + j * 45 + n * 4.2,
          182 + j * 5 - hh,
          3.2,
          hh,
          ["#ba7950", "#9ca487", "#d2b16a", "#a45337"][n % 4],
        );
        rect(
          60 + j * 45 + n * 4.2,
          201 + j * 5 - hh,
          3.2,
          hh,
          ["#c5b783", "#887855", "#b4704c"][n % 3],
        );
      }
      line("M" + (58 + j * 45) + " " + (184 + j * 5) + "h33", "#b69b71", 3);
    }
    windowArch(166, 160, 25, 48);
    sprig(44, 218, 29, leaf, -0.3);
    sprig(203, 224, 24, leaf, 0.2);
  }
  function bookRoof() {
    path(
      "M23 124L58 81Q98 69 131 95Q166 69 206 78L237 115 155 156 125 150 109 154Z",
      "#93553c",
    );
    path("M27 118L62 73Q99 66 130 91L125 143Q89 117 27 123Z", "#f0dbac");
    path("M125 143L130 91Q167 65 202 72L230 111Q175 113 125 143Z", "#faebc4");
    path(
      "M26 123Q82 116 125 143Q178 114 230 111L232 117Q182 121 126 150Q80 127 24 129Z",
      "#cbb890",
    );
    for (let j = 0; j < 5; j++) {
      line(
        "M" + (54 + j * 2) + " " + (108 - j * 5) + "q34 -3 62 17",
        "#b19a75",
        1.2,
      );
      line("M141 " + (123 - j * 5) + "q27 -15 61 -18", "#b19a75", 1.2);
    }
    path("M152 83l8-3 7 35-6 7-3-6Z", "#ac4e39", null);
  }
  function mill() {
    const body = "M95 108L155 103 184 229Q138 248 74 230Z";
    path(body, "#dac7a1");
    stones(body, 72, 110, 122, 128);
    path("M145 110L155 103 184 229Q166 235 151 236Z", "#b2a181", null);
    path("M77 118L126 47 173 107 162 117Q119 130 77 118Z", red);
    for (let j = 0; j < 5; j++)
      line(
        "M" +
          (89 + j * 6) +
          " " +
          (105 - j * 10) +
          "q33 4 " +
          (71 - j * 11) +
          " -7",
        "#8d4732",
        1.6,
      );
    ellipse(127, 45, 4, 6, "#9b7649");
    windowArch(104, 157, 14, 19);
    windowArch(145, 185, 10, 14);
    path("M113 238v-23q9-20 22-3l3 27Z", "#786449");
    sprig(165, 229, 24, leaf, 0.5);
  }
  function sails() {
    for (let n = 0; n < 4; n++) {
      c.save();
      c.translate(128, 128);
      c.rotate((n * Math.PI) / 2 + 0.27);
      path("M-3 2L-5 -101 1 -111 4 -4Z", "#93734b");
      path("M-4 -40L-34 -46 -35 -104 -4 -108Z", "#e1c998", "#705b3b", 2.5);
      for (let j = 0; j < 5; j++)
        line("M-33 " + (-50 - j * 11) + "l29 -2", "#7b6541", 2);
      line("M-24 -104l1 59m8-60 1 62", "#7b6541", 2);
      c.restore();
    }
    ellipse(128, 128, 12, 12, "#9b613f");
    ellipse(125, 125, 5, 5, "#e0bd7d");
  }
  function lighthouse() {
    path("M50 224l28-17 39 6 28-9 51 14 24 19-162 2Z", "#8c9588");
    path("M78 216L97 86 145 87 166 221Q121 234 78 216Z", "#e9d9b3");
    path("M91 132l63 6 4 33-72-11Z", red);
    path("M80 201l83 7 3 14-88-5Z", red);
    path("M137 89l9-3 21 136-15 4Z", "#806c5055", null);
    path("M86 90L87 52 149 51 153 88Z", "#637a70");
    for (const x of [90, 104, 119, 134])
      path("M" + x + " 56l10-1 1 24-10 1Z", "#e6ca84", "#665c41", 1.6);
    path("M77 53l39-31 10-5 32 31-4 7Z", red);
    line("M121 24V11", "#6d573e", 2);
    ellipse(121, 10, 3, 3, gold);
    path("M78 84l79-2 2 8-79 5Z", "#795f44");
    windowArch(108, 108, 13, 19);
    windowArch(110, 174, 12, 18);
    line("M77 81v-10m8 12V71m60 10V70m12 11V69m-81 3 82-2", "#625b46", 2);
    sprig(76, 230, 15, leaf, -0.3);
  }
  function fox() {
    path(
      "M155 194Q172 167 193 152Q224 131 228 107Q249 135 234 172Q216 210 168 219Z",
      "#c76b38",
    );
    path(
      "M217 136Q226 124 228 107Q242 127 239 147L230 143 229 151 222 145 218 150Z",
      "#f5e3b7",
    );
    path("M91 211L112 212 108 241 88 241Q81 237 91 230Z", "#805137");
    path("M132 211l21-4 13 29q-1 7-21 5l-9-15Z", "#7d5135");
    path(
      "M95 134Q130 121 151 139Q164 169 169 213Q130 231 89 212Q88 177 95 134Z",
      "#ce7743",
    );
    path(
      "M109 148l11 5 9-4 2 10 7-3q5 25-5 47l-25 4q-5-37 1-59Z",
      "#ead5a6",
      null,
    );
    path(
      "M73 84L68 25Q70 19 78 25L106 58Q127 52 144 57L166 20Q171 15 174 25L169 78Q175 91 168 110Q162 135 131 144Q94 149 69 124L43 102Q41 96 48 96L68 93Z",
      "#cf7541",
    );
    path("M75 37l6 37 15-12Z", "#594837");
    path("M165 34l-16 30 14 9Z", "#554537");
    path(
      "M46 99Q60 107 76 103L90 92Q89 106 100 109Q115 105 119 94Q137 110 164 100Q161 125 132 140Q105 145 88 132Z",
      "#f1ddb4",
      null,
    );
    ellipse(87, 88, 4.6, 6, "#383b2d", null);
    ellipse(131, 84, 4.8, 6.4, "#383b2d", null);
    ellipse(85.8, 86, 1.5, 1.6, "#faf0d2", null);
    ellipse(130, 82, 1.4, 1.5, "#faf0d2", null);
    path("M41 98q6-8 14-2l-1 6-7 3Z", "#3e4030");
    line("M58 110q9 8 18 2", ink, 2);
    line("M82 78q4-4 10-3m32-3q5-4 11 0", ink, 2.4);
    for (const d of [
      "M69 113l-16 1",
      "M72 117l-14 4",
      "M145 104l15-3",
      "M146 109l16 1",
    ])
      line(d, "#73553b", 1.2);
    path("M96 131Q128 143 154 122L161 135Q138 151 111 148L95 145Z", "#b84932");
    path(
      "M108 143Q97 150 78 152L60 149 65 160 55 167Q84 173 116 149Z",
      "#b64f36",
    );
    line("M68 161q19 1 31-7", "#e39060", 2);
    path("M107 146L114 146 153 202 145 208Z", "#706443");
    path("M139 181q16-8 34-3l2 30q-13 9-32 5Z", "#657651");
    path("M138 181q17-7 34-4l2 13q-14 7-34 6Z", "#879664");
    rect(153, 190, 5, 7, "#d0ad67", ink, 1);
    path("M150 153q8 0 13 11l-10 16q-12 3-15-6Z", "#c6743e");
    line("M97 190l-6 10m67-53 5 7", "#8d5737", 1.3);
  }
  function oakling() {
    path("M90 200l23 1-4 32-18 3q-17-2-9-9l9-5Z", "#82704b");
    path("M136 202h19l7 24q15 9 4 12l-21-3Z", "#82704b");
    path("M84 149Q121 128 150 144L171 202Q127 218 84 204Z", "#758458");
    path("M83 161q-16-4-32-20l-5 6q5 25 36 35Z", "#c2a46b");
    path("M151 155q13-6 22-15l7 6q-7 20-26 30Z", "#c2a46b");
    path(
      "M77 92Q83 64 125 61Q164 63 173 98Q177 132 149 151L128 164 103 151Q74 137 77 92Z",
      "#d7b477",
    );
    path(
      "M67 99Q64 78 80 69Q78 49 98 49Q110 29 131 43Q155 33 164 56Q187 60 178 82L183 94Q155 110 138 101Q125 113 108 100Q86 110 67 99Z",
      "#7d8b56",
    );
    path("M113 61Q121 42 142 27Q141 9 159 8Q166 24 148 31L130 60Z", "#897447");
    for (let i = 0; i < 7; i++) {
      const x = 82 + i * 12;
      line("M" + x + " " + (79 - (i % 3) * 6) + "q3-7 9-8", "#536842", 2);
    }
    ellipse(100, 116, 4, 5, dark, null);
    ellipse(143, 113, 4, 5, dark, null);
    line("M113 130q8 7 16-1", ink, 2.5);
    ellipse(88, 124, 7, 3, "#ba8d5b", null);
    ellipse(154, 121, 7, 3, "#ba8d5b", null);
    path("M84 154Q110 169 141 153Q132 181 111 191Q107 168 84 154Z", "#a6a767");
    line("M111 182l19-23", "#71804a", 2);
    ellipse(139, 161, 4, 4, gold);
    line("M90 201q26 6 51 2", "#506745", 2);
    sprig(178, 148, 57, "#687a46", 0.13);
  }
  function creature(kind) {
    if (kind === "oak") {
      oakling();
      return;
    }
    const mouse = kind === "mouse",
      hog = kind === "hedgehog",
      wolf = kind === "wolf",
      stag = kind === "stag";
    let fur = mouse
      ? "#a29d86"
      : hog
        ? "#a98355"
        : wolf
          ? "#8a9a94"
          : "#ba8857";
    if (stag) {
      for (let dir of [-1, 1]) {
        c.save();
        c.translate(dir === 1 ? 151 : 112, 73);
        c.scale(dir, 1);
        line("M0 0q12-22 8-47m1 31 16-13 1-16M8 36l-9-12", ink, 5);
        c.restore();
      }
    }
    path("M91 200l21 1-3 34q-13 6-26 0l8-9Z", "#6f6248");
    path("M139 200l17 1 9 28q13 11-14 10Z", "#6f6248");
    if (hog) {
      let pts = [[81, 178]];
      for (let i = 0; i < 31; i++) {
        let a = 3.15 + (i * 3.98) / 30,
          r = i % 2 ? 60 : 72;
        pts.push([131 + Math.cos(a) * r, 131 + Math.sin(a) * r * 1.12]);
      }
      pts.push([150, 199]);
      poly(pts, "#825e40");
      hatches(120, 88, 51, 93, 24, "#d3b179", 35);
    }
    path(
      "M93 143Q129 123 152 148L168 209Q129 222 84 204Z",
      mouse ? "#7c9490" : stag ? "#788679" : "#a69261",
    );
    if (mouse) {
      ellipse(99, 86, 29, 31, fur);
      ellipse(99, 86, 20, 22, "#caad94");
      ellipse(152, 81, 29, 32, fur);
      ellipse(152, 82, 19, 21, "#cab096");
    }
    if (wolf || stag) {
      path("M92 93l-9-42 31 24m27-4 27-28-4 45Z", fur);
      path("M91 60l5 21 9-7m48 0 9-17-4 23Z", "#7e6d58", null);
    }
    path(
      "M83 99Q92 69 129 71Q161 73 166 101Q165 128 149 140Q125 159 101 145L66 127 49 115Q44 110 52 109Z",
      fur,
    );
    path("M52 112q21 7 36 0 15 25 59 14-15 32-45 18Z", "#e0cfac", null);
    ellipse(53, 111, 6, 4, ink);
    ellipse(100, 103, 4, 5, ink, null);
    ellipse(136, 99, 4, 5, ink, null);
    line("M68 123q9 5 15-1", ink, 1.8);
    path("M89 146q27 10 61-7l5 12q-38 17-64 7Z", mouse ? "#aa5942" : "#648682");
    if (mouse) {
      path("M86 172l47 7 6 30-51-7Z", "#ab6548");
      line("M91 178l39 6m-37 1 38 6", "#e6cda1", 2);
    }
    if (wolf) {
      path("M97 156l11 1 41 49-8 4Z", "#8c6b44");
      sprig(164, 201, 36, leaf);
    }
    if (stag) {
      line("M158 175l20-3v-13", "#755e3c", 3);
      path("M171 178l15-1 3 21-19 1Z", gold);
      line("M175 179l1 18m7-19v19", ink, 1.5);
    }
    if (hog) {
      sprig(151, 188, 46, "#9e864c", 0.35);
    }
  }
  function pine(tone) {
    const base = tone ? "#5d867c" : "#446e5c",
      lit = tone ? "#92ad93" : "#7A9E7E";
    path("M116 183l19-3 6 62-27 1Z", "#96794e");
    line("M122 200l-2 36", "#665b3d", 2);
    const d =
      "M126 16L95 70 107 68 78 112 93 109 59 156 81 151 48 191Q83 189 99 178L87 192Q123 204 145 190L164 199 158 184 204 191 171 151 188 154 155 111 171 115 144 71 155 74Z";
    path(d, base);
    path(
      "M126 17L97 69 109 66 81 111 97 107 63 154 84 150 52 188 92 170 104 176 128 149 112 154 129 119 115 125 131 89 119 95 130 60 122 67Z",
      lit,
      null,
    );
    for (let i = 0; i < 21; i++) {
      let r = rng(871 + i * 900),
        y = 63 + r() * 119,
        x = 125 + (r() - 0.5) * (y / 2);
      line("M" + x + " " + y + "l-4 6 7-3", tone ? "#597765" : "#435f4e", 1.6);
    }
  }
  function oak(autumn) {
    const top = autumn ? "#be9e5c" : "#95a06a",
      shade = autumn ? "#9d834b" : "#778751";
    path("M110 150l25-5 9 91 13 8-52-1 12-12Z", "#90744b");
    line("M125 186l6 42m-1-32 6 27", "#635b3e", 2);
    const d =
      "M69 170Q46 168 48 147Q29 138 46 116Q39 95 65 90Q60 66 86 63Q87 39 110 43Q125 22 143 42Q169 37 176 60Q203 60 198 85Q224 101 207 122Q224 146 200 158Q194 180 170 171Q155 192 133 175Q112 190 96 173Q80 183 69 170Z";
    path(d, top);
    path(
      "M49 145Q65 156 77 141Q92 163 110 146Q122 161 142 143Q163 149 171 128Q192 137 202 116L209 109Q213 121 206 125Q219 146 200 158Q194 180 170 171Q155 192 133 175Q111 190 96 173Q76 184 65 168Q47 166 49 145Z",
      shade,
      null,
    );
    for (const seg of [
      "M121 194l-9-52-20-23m26 52 31-46m-21 28 2-37m19 9 13-7",
    ])
      line(seg, "#746a43", 2.8);
    let r = rng(35);
    for (let i = 0; i < 46; i++) {
      let x = 125 + (r() - 0.5) * 130,
        y = 99 + (r() - 0.5) * 83;
      if (((x - 125) / 68) ** 2 + ((y - 100) / 50) ** 2 > 1) continue;
      line(
        "M" + x + " " + y + "q3-6 6-3m-2 4 4-3",
        autumn ? "#897640" : "#6f8152",
        1.5,
      );
    }
  }
  function mountain() {
    const d =
      "M6 215L26 164 38 172 69 113 86 130 114 61 127 71 140 44 174 126 184 104 211 156 224 147 249 215Z";
    path(d, "#91a79b", ink, 1.4);
    path(
      "M7 213 69 114 59 159 72 150 51 199 92 151 114 63 104 126 116 111 100 178 140 45 147 110 143 109 164 173 141 152 153 211Z",
      "#b7c1a5",
      null,
    );
    path("M140 45l-23 65 15-13 8 7 6-12 13 8Z", "#e8dec1", null);
    path("M114 62l-16 44 12-11 6 5 12-23Z", "#f0e5c7", null);
    path("M69 114l-14 28 11-4 4 5 7-11Z", "#e6dfc3", null);
    path("M184 105l-10 24 10-6 8 3Z", "#dbdbc0", null);
    for (let i = 0; i < 30; i++) {
      const r = rng(i * 1997),
        x = 75 + r() * 115,
        y = 147 + r() * 44;
      line("M" + x + " " + y + "l-3 9m6-13-2 7", "#6e897c", 1.4);
    }
    path(
      "M9 212q26-35 48-23 22-39 45-15 28-23 53 2 31-20 51 3 23-5 42 35Z",
      "#91a187",
      null,
    );
  }
  function cottage() {
    path("M45 126l101-24 54 27-2 75-63 22-91-20Z", "#e5cda2");
    path("M134 145l66-15-2 74-63 22Z", "#c3b48c");
    path("M57 135l44-61 52 57Z", "#ecdbb2");
    path("M43 140l-8-7 63-76 84-11 42 71-75 19-47-65Z", "#ac6242");
    tiles("M102 59l80-13 42 71-75 19Z", 100, 52, 126, 88, 12);
    path("M151 60l-1-36 15-3 5 38Z", "#aa8c66");
    windowArch(67, 148, 20, 28);
    windowArch(154, 149, 19, 28);
    path("M101 214v-46q12-19 26-3v51Z", "#826a48");
    line("M44 195l87 16", "#aa9169", 3);
    sprig(47, 206, 25, leaf);
  }
  // A single cutout carries the backing strip and its face through the page fold.
  // Colour the strip first, so the join is hidden beneath the coloured paper.
  function skyPrint(night) {
    const x = 128,
      y = 69,
      r = night ? 46 : 43;
    const joinX = night ? x + 3 : x,
      joinY = y + r - 8;
    poly(
      [
        [joinX - 2.3, joinY],
        [joinX + 2.3, joinY],
        [joinX + 10, 246],
        [joinX + 5.6, 246],
      ],
      night ? "#ad9d79" : "#c5a879",
      null,
    );
    poly(
      [
        [joinX + 1.1, joinY],
        [joinX + 2.3, joinY],
        [joinX + 10, 246],
        [joinX + 8.8, 246],
      ],
      night ? "#8e846c" : "#a48a68",
      null,
    );
    c.beginPath();
    if (night) {
      // The outer and inner arcs use the same two intersection points.
      const dx = 0.63 * r,
        dy = -0.055 * r,
        ri = 0.88 * r,
        d = Math.hypot(dx, dy);
      const bearing = Math.atan2(dy, dx),
        spread = Math.acos((r * r + d * d - ri * ri) / (2 * r * d));
      const upper = bearing - spread,
        lower = bearing + spread;
      const innerAngle = (a) =>
        Math.atan2(r * Math.sin(a) - dy, r * Math.cos(a) - dx);
      c.arc(x, y, r, upper, lower, true);
      c.arc(x + dx, y + dy, ri, innerAngle(lower), innerAngle(upper), false);
    } else {
      c.arc(x, y, r, 0, 2 * Math.PI);
    }
    c.closePath();
    c.fillStyle = night ? "#e5c691" : "#f4b65b";
    c.fill();
    if (night) {
      for (const [sx, sy, h] of [
        [x - 1.52 * r, y + 0.34 * r, 6.5],
        [x + 1.12 * r, y - 0.41 * r, 9.0],
        [x + 1.57 * r, y + 0.17 * r, 5.4],
      ]) {
        c.save();
        c.translate(sx, sy);
        c.scale(0.85, 1.1);
        star(0, 0, h, "#e9c282");
        c.restore();
      }
    } else {
      for (let j = 0; j < 14; j++) {
        const a = ((j + 0.28) * 2 * Math.PI) / 14;
        // The two lowest rays flank the support.
        if (Math.abs(Math.cos(a)) < 0.12 && Math.sin(a) > 0) continue;
        c.save();
        c.translate(x, y);
        c.rotate(a);
        c.fillStyle = "#e1a95c";
        c.fillRect(r + 7, -1.4, 8 + (j % 3) * 1.4, 2.8);
        c.restore();
      }
    }
    // Mottling at two scales remains legible once the atlas is minified.
    const size = c.canvas.width,
      im = c.getImageData(0, 0, size, size),
      seed = rng(night ? 179 : 327);
    const grainLayer = (step) => {
      const side = Math.ceil(size / step) + 1,
        values = Float32Array.from({ length: side * side }, () => seed() - 0.5);
      return (px, py) => {
        const u = px / step,
          v = py / step,
          i = Math.floor(u),
          j = Math.floor(v),
          a = u - i,
          b = v - j,
          k = j * side + i;
        return (
          (values[k] * (1 - a) + values[k + 1] * a) * (1 - b) +
          (values[k + side] * (1 - a) + values[k + side + 1] * a) * b
        );
      };
    };
    const fine = grainLayer(2.6),
      coarse = grainLayer(9);
    for (let py = 0; py < size; py++)
      for (let px = 0; px < size; px++) {
        const k = (py * size + px) * 4;
        if (!im.data[k + 3]) continue;
        const speckle = 32 * fine(px, py) + 21 * coarse(px, py);
        im.data[k] += speckle;
        im.data[k + 1] += 0.82 * speckle;
        im.data[k + 2] += 0.5 * speckle;
      }
    c.putImageData(im, 0, 0);
  }
  function cloud() {
    line("M131 95l-2 145", "#a38b60", 3);
    path(
      "M55 99q-10-20 12-26 0-23 28-18 10-31 34-19 21-13 34 11 27-1 26 22 26-2 21 21-9 12-28 11Z",
      "#ece2c3",
      "#8f9278",
      2,
    );
    line("M73 91q42 4 71-1m13 0 25-1", "#c5c5a9", 2);
  }
  function posy(wheat = false) {
    const r = rng(wheat ? 69 : 88);
    for (let i = 0; i < 14; i++) {
      let x = 26 + r() * 201,
        y = 225 - r() * 8,
        h = 16 + r() * 53,
        tilt = (r() - 0.5) * 1.15;
      sprig(
        x,
        y,
        h,
        wheat ? "#a49254" : ["#77894c", "#577548", "#8a985a"][i % 3],
        tilt,
      );
      if (i % 3 === 0 || i === 10)
        flower(
          x + Math.sin(tilt) * h,
          y - Math.cos(tilt) * h,
          6 + (i % 4),
          wheat ? "#ceac59" : ["#f4e9c9", "#bc6b4c", "#dfb74f"][i % 3],
        );
    }
  }
  function bamboo() {
    for (let i = 0; i < 4; i++) {
      const x = 67 + i * 31,
        yy = 28 + (i % 3) * 17;
      path("M" + x + " 239l7-1 4-" + (239 - yy) + " -6 0Z", "#8e9d67");
      for (let j = 0; j < 7; j++) {
        const y = yy + j * 27;
        line("M" + (x + 4) + " " + y + "l9 1", "#626e47", 2);
        if (j % 2 === 0) {
          const dir = j % 4 ? -1 : 1;
          for (let k = 0; k < 3; k++)
            ellipse(
              x + dir * (8 + k * 5),
              y - 8 - k * 3,
              3,
              13,
              "#708554",
              null,
              0,
              dir * 0.85,
            );
        }
      }
    }
  }
  function boat() {
    path("M36 178q82 18 178-10l-25 27q-72 17-138 1Z", "#916a46");
    line("M134 174V46", ink, 4);
    path("M126 54 119 158 59 165Z", red);
    path("M139 62l46 85-46 6Z", "#e7d7b1");
    line("M77 140l36-52m27 11 30 46", "#a85e44", 1.6);
  }
  function spirit(type) {
    if (type === "pea") {
      path("M38 167Q53 65 200 54Q193 76 210 79Q166 193 66 189Z", "#778c55");
      path("M49 168Q96 102 194 68Q151 155 62 180Z", "#c6c38a");
      for (let i = 0; i < 3; i++) {
        let x = 81 + i * 37,
          y = 153 - i * 24;
        ellipse(x, y, 20, 20, "#9fae6d");
        ellipse(x - 5, y - 4, 3, 4, dark, null);
        line("M" + (x + 2) + " " + (y + 4) + "q5 4 8-2", ink, 2);
      }
    } else if (type === "thorn") {
      sprig(112, 216, 153, leaf, 0.27);
      sprig(111, 215, 106, leaf, -0.5);
      for (let i = 0; i < 4; i++)
        flower(95 + i * 14, 119 - i * 21, 11, "#c77960");
    } else if (type === "wind") {
      for (let i = 0; i < 3; i++) {
        const y = 130 + i * 24;
        line(
          "M41 " + y + "q35-27 73-8 34 15 63-8 31-30 5-43-17-9-22 11",
          i % 2 ? blue : "#769188",
          6,
        );
        sprig(83 + i * 23, y - 19, 15, leaf, 0.8);
      }
    } else if (type === "ant") {
      for (let i = 0; i < 3; i++) {
        ellipse(
          74 + i * 45,
          151 - i * 11,
          i === 0 ? 33 : 22,
          i === 0 ? 25 : 19,
          "#9d6447",
        );
        for (let k = 0; k < 2; k++)
          line(
            "M" + (72 + i * 42) + " 156l" + (-12 + k * 18) + " 23 -15 12",
            ink,
            4,
          );
      }
      line("M166 114l13-35 17-4m-39 35-3-27 9-9", ink, 3);
      ellipse(170, 124, 4, 5, dark, null);
    }
  }
  function water() {
    const d =
      "M6 148Q28 139 40 116Q41 134 59 133Q85 134 98 106Q100 128 118 127Q147 127 159 99Q161 119 178 120Q205 124 221 103Q222 123 249 124L249 213 6 213Z";
    path(d, "#81a6a0", "#63857e", 1.8);
    path(
      "M7 160Q27 153 40 140Q55 154 72 146Q91 141 99 131Q120 147 141 134Q152 129 162 120Q180 139 201 128Q212 121 224 117Q236 133 249 128V142Q232 145 226 136Q198 163 165 141Q137 171 102 153Q69 181 43 162Q28 174 7 177Z",
      "#b9c9b3",
      null,
    );
    const r = rng(680);
    for (let j = 0; j < 37; j++) {
      let x = 9 + r() * 224,
        y = 164 + r() * 40;
      line("M" + x + " " + y + "q4 2 9-1", j % 3 ? "#527f79" : "#e4ddbb", 1.35);
    }
  }
  function mist() {
    path(
      "M9 139Q23 118 45 123Q60 102 91 115Q117 88 145 105Q171 86 191 105Q215 98 225 116Q239 114 248 131Q211 128 183 133Q137 144 98 136Q55 129 9 139Z",
      "#d8dec9",
      "#a1b2a2",
      1.1,
    );
    line("M43 129q38-7 68-1m17 0q25 0 51-7", "#b7c4af", 1.3);
  }
  function stalks() {
    const r = rng(456);
    for (let i = 0; i < 22; i++) {
      let x = 16 + r() * 217,
        y = 227 - r() * 12,
        h = 58 + r() * 76;
      c.save();
      c.translate(x, y);
      c.rotate(-0.35 + r() * 0.66);
      line("M0 0q-5-" + h * 0.5 + " 0-" + h, "#9d8047", 1.8);
      path(
        "M-2 -19q-14-13-17-32 14 11 17 32m1-14q14-16 17-33-13 9-17 33",
        "#a79a61",
        null,
      );
      for (let j = 0; j < 5; j++) {
        let yy = -h + j * 5;
        ellipse(-2.3, yy, 2.2, 5.7, "#c7a457", "#9e824a", 0.8, -0.55);
        ellipse(2.4, yy - 2, 2.2, 5.7, "#dec17c", "#a88b51", 0.8, 0.55);
        line("M-4 " + (yy - 3) + "l-2 -6m10 4 2-6", "#af955b", 0.8);
      }
      c.restore();
    }
  }
  function islandPin() {
    line("M108 241V75", "#896d40", 4);
    path("M111 79q24-12 46-1l20-6-7 17 9 8q-25 7-43-1l-25 6Z", "#ac5540");
    star(134, 87, 5, ivory);
  }
  function roofLeaf() {
    path(
      "M127 142L132 92Q163 67 201 72L228 109Q173 106 127 142Z",
      "#f7eac6",
      "#bfa879",
      1.4,
    );
    for (let i = 0; i < 4; i++)
      line("M142 " + (121 - i * 5) + "q25-15 57-17", "#bda479", 1.3);
  }
  cut("mountains", mountain, 2);
  cut("pine", () => pine(false));
  cut("fir", () => pine(true));
  cut("oak", () => oak(false));
  cut("ochre", () => oak(true));
  cut("bamboo", bamboo);
  cut("cottage", cottage);
  cut("sun", () => skyPrint(false), 0);
  cut("moon", () => skyPrint(true), 0);
  cut("cloud", cloud, 2);
  cut("posy", () => posy(false), 1.6);
  cut("wheat", stalks, 1.4);
  cut("boat", boat);
  cut("gate", gate, 3.2);
  cut("gateDoor", gateDoor, 0.7);
  cut("bell", bell, 2);
  cut("bridge", bridge, 2.8);
  for (let n = 5; n <= 7; n++) cut("plank" + n, () => plank(n), 1);
  cut("library", books);
  cut("bookRoof", bookRoof);
  cut("mill", mill);
  cut("sails", sails, 1.5);
  cut("lighthouse", lighthouse, 2.8);
  cut("lever", () => {
    line("M93 181l49-67", "#5a5743", 12);
    ellipse(143, 112, 14, 14, red);
    ellipse(90, 186, 13, 13, "#bca06c");
  });
  cut("fox", fox, 3.3);
  cut("oakling", oakling, 3.3);
  for (const k of ["mouse", "wolf", "hedgehog", "stag"])
    cut(k, () => creature(k), 3);
  for (const k of ["pea", "thorn", "wind", "ant"]) cut(k, () => spirit(k));
  cut(
    "rocks",
    () => {
      poly(
        [
          [28, 217],
          [60, 172],
          [92, 163],
          [125, 193],
          [155, 178],
          [179, 148],
          [202, 158],
          [232, 213],
          [187, 230],
          [100, 221],
        ],
        "#8c9a8b",
      );
      poly(
        [
          [28, 217],
          [60, 172],
          [92, 163],
          [72, 211],
        ],
        "#a6b1a1",
        null,
      );
      poly(
        [
          [155, 178],
          [179, 148],
          [202, 158],
          [185, 194],
        ],
        "#b5b9a5",
        null,
      );
    },
    2,
  );
  cut("waves", water, 2);
  cut("mist", mist, 1.4);
  cut("pin", islandPin, 1.4);
  cut("roofLeaf", roofLeaf, 0.5);
  // Keep scenery, mechanisms and characters in three contiguous strips on the atlas.
  const families = [
    [
      "mountains",
      "pine",
      "fir",
      "oak",
      "ochre",
      "bamboo",
      "cottage",
      "sun",
      "cloud",
      "posy",
      "wheat",
      "boat",
      "moon",
      "rocks",
      "waves",
      "mist",
      "pin",
    ],
    [
      "gate",
      "gateDoor",
      "bell",
      "bridge",
      "plank5",
      "plank6",
      "plank7",
      "library",
      "bookRoof",
      "roofLeaf",
      "mill",
      "sails",
      "lighthouse",
      "lever",
    ],
    [
      "fox",
      "oakling",
      "mouse",
      "wolf",
      "hedgehog",
      "stag",
      "pea",
      "thorn",
      "wind",
      "ant",
    ],
  ];
  const waystations = [
    "BELL POST",
    "FERRY",
    "ARCHIVE",
    "MILL YARD",
    "SALT POINT",
  ];
  waystations.forEach((label, i) => {
    cut(
      "sign" + i,
      () => {
        path("M123 228l10-1-1-100-8 0Z", "#966f44", "#765936", 1.4);
        path(
          "M47 122l9-13 140-1 14 14-7 37-150 2-8-8Z",
          "#526f5e",
          "#465c4d",
          1.6,
        );
        path("M52 122l8-9 132-1 12 12-5 29-143 3Z", null, "#daca96", 1.25);
        c.textAlign = "center";
        c.fillStyle = "#f4e4b7";
        c.font = "bold 18px Georgia";
        c.fillText(label, 128, 141);
        ellipse(58, 130, 1.6, 1.6, "#ddbb78", null);
        ellipse(197, 127, 1.6, 1.6, "#ddbb78", null);
      },
      1.4,
    );
    families[0].push("sign" + i);
  });
  const ids = families.flat(),
    columns = 8,
    cell = 324,
    atlas = cv(columns * cell, Math.ceil(ids.length / columns) * cell),
    a = atlas.getContext("2d"),
    uv = {};
  ids.forEach((id, i) => {
    let x = (i % columns) * cell + 2,
      y = Math.floor(i / columns) * cell + 2;
    a.drawImage(sources[id], x, y);
    uv[id] = {
      x: x / atlas.width,
      y: y / atlas.height,
      w: 320 / atlas.width,
      h: 320 / atlas.height,
    };
  });
  const landmarkKeys = [
    ["gate"],
    ["bridge", "plank5", "plank6", "plank7"],
    ["library", "bookRoof"],
    ["mill", "sails"],
    ["lighthouse"],
  ];
  function thumbnail(i) {
    const t = cv(160),
      g = t.getContext("2d");
    for (const key of landmarkKeys[i]) {
      if (key === "sails") {
        g.drawImage(sources[key], 12, 0, 131, 131);
      } else g.drawImage(sources[key], 0, 0, 160, 160);
    }
    return t.toDataURL();
  }
  return { canvas: cv, atlas, uv, bounds, sources, thumbnail, rng };
})();
