// Each terrain plate is printed across a spread before the sheet is cut at the spine.
window.FieldPlates = (() => {
  const palettes = [
    { land: "#b4bc83", hill: "#99ac7c", bank: "#cfca95", water: "#93b6aa" },
    { land: "#a5b9a0", hill: "#8da68f", bank: "#d8c99c", water: "#76a6a3" },
    { land: "#b9ba91", hill: "#96a885", bank: "#d5cdab", water: "#9bb7a8" },
    { land: "#d4bd87", hill: "#c3ac74", bank: "#e5ce93", water: "#9ab3a0" },
    { land: "#88ada6", hill: "#7d9e96", bank: "#d3c698", water: "#679898" },
  ];
  function stroke(c, d, col, width = 1) {
    c.strokeStyle = col;
    c.lineWidth = width;
    c.stroke(new Path2D(d));
  }
  function fill(c, d, col) {
    c.fillStyle = col;
    c.fill(new Path2D(d));
  }
  function label(c, s, x, y, font, col, align = "left") {
    c.font = font;
    c.fillStyle = col;
    c.textAlign = align;
    c.fillText(s, x, y);
  }
  const ground =
    "M48 79 Q44 50 94 56 L392 62 Q527 46 677 66 L770 58 Q962 46 1105 64 L1426 55 Q1460 54 1456 88 L1445 446 Q1469 583 1444 722 L1451 814 Q1449 866 1400 873 L1257 855 Q1170 850 1049 875 L805 895 Q752 890 706 878 Q581 858 476 878 L198 851 Q128 838 65 852 L45 802 Q64 614 48 482Z";
  const road =
    "M715 918 C615 819 891 787 755 671 S456 556 637 461 S998 445 1000 275 S866 192 1056 73";
  const river =
    "M512 11 C933 182 567 246 576 372 S972 516 860 615 S562 728 745 989";
  function atlasSpread(i) {
    const A = PaperArt,
      P = StoryPages,
      ch = P.chapters[i],
      p = palettes[i],
      cvs = A.canvas(1500, 1000),
      c = cvs.getContext("2d", { willReadFrequently: true }),
      r = A.rng(350 + i);
    const pageColor = c.createLinearGradient(0, 0, 1500, 1000);
    pageColor.addColorStop(0, "#efe2bc");
    pageColor.addColorStop(0.52, "#f5eedd");
    pageColor.addColorStop(1, "#e9d9b4");
    c.fillStyle = pageColor;
    c.fillRect(0, 0, 1500, 1000);
    c.save();
    c.shadowColor = "#8a7b5555";
    c.shadowOffsetY = 4;
    c.shadowBlur = 2;
    fill(c, ground, "#cabd96");
    c.restore();
    fill(c, ground, p.land);
    c.save();
    c.clip(new Path2D(ground));
    const fields = [
      "M-45 34 Q225 52 356 193T537 335Q550 393 430 415T176 500Q63 518-45 423Z",
      "M874 32Q971 194 1103 214T1521 271V32Z",
      "M1052 901Q1015 795 1142 710T1324 609Q1407 568 1511 599V910Z",
    ];
    for (const d of fields) {
      fill(c, d, p.hill);
      stroke(c, d, "#e6d9ac78", 2);
    }
    c.save();
    c.globalAlpha = 0.4;
    for (let j = 0; j < 7; j++) {
      c.translate(6, 8);
      stroke(c, fields[0], p.bank, 1.4);
      stroke(c, fields[2], p.bank, 1.1);
    }
    c.restore();
    if (i === 1 || i === 4) {
      const d =
        i === 1 ? river : "M-106 870C149 659 595 708 733 509S1018 255 1509 267";
      stroke(c, d, p.bank, i === 1 ? 243 : 455);
      stroke(c, d, p.water, i === 1 ? 233 : 439);
      stroke(c, d, "#c4d2b5", 1);
      for (let n = 0; n < 320; n++) {
        let x = r() * 1500,
          y = r() * 867 + 32;
        if (c.isPointInStroke(new Path2D(d), x, y)) continue;
        if (i === 1 && Math.abs(x - 730) > 105) continue;
        if (i === 4 && Math.abs(y - (770 - x * 0.32)) > 135) continue;
        stroke(c, "M" + x + " " + y + "q8 3 16 -1t15 0", "#dfe1ba88", 1.7);
      }
    } else {
      stroke(c, road, p.hill, 56);
      stroke(c, road, "#e6cf9f", 48);
      stroke(c, road, "#efdcb2", 34);
    }
    c.setLineDash([9, 10]);
    stroke(c, road, i === 4 ? "#ead2a0" : "#916f4b", 3.2);
    c.setLineDash([]);
    for (let j = 0; j < 410; j++) {
      let x = r() * 1500,
        y = r() * 840 + 34;
      stroke(
        c,
        "M" + x + " " + y + "l" + (2 + r() * 8) + " -1.8",
        r() > 0.45 ? "#586f5740" : "#f2e2b771",
        1.2,
      );
    }
    for (let j = 0; j < 6; j++) {
      let x = 135 + 237 * j,
        y = 254 + r() * 154;
      stroke(c, "M" + x + " 54l-9 " + y + " 12 242-6 388", "#f5edd338", 2.8);
      stroke(
        c,
        "M" + (x + 2) + " 54l-9 " + y + " 12 242-6 388",
        "#60745d26",
        1.4,
      );
    }
    c.restore();
    // A small block of letterpress stays legible at the reader's edge.
    const tag = "M66 667Q172 651 335 665L498 674 491 885 70 870Z";
    fill(c, tag, "#eee2be");
    stroke(c, tag, "#b6aa82", 1.4);
    label(c, ch.season, 91, 708, "bold 13px Arial", "#8c7049");
    for (let j = 0; j < 4; j++)
      label(c, ch.verse[j], 91, 750 + j * 29, "italic 22px Georgia", "#4b5743");
    label(c, ch.place, 1114, 801, "italic 34px Georgia", "#4e675a", "center");
    const cc = 1301,
      cy = 716;
    c.save();
    c.translate(cc, cy);
    stroke(c, "M0 -37V37M-37 0H37", "#777f5f", 1);
    for (let n = 0; n < 4; n++) {
      c.rotate(Math.PI / 2);
      fill(c, "M0 -30 5 0 0 6-5 0Z", n % 2 ? "#c6b483" : "#637b66");
      fill(c, "M0 -30V0L-5 0Z", "#f3dfb1");
    }
    label(c, "N", 0, -44, "13px Georgia", "#607460", "center");
    c.restore();
    c.save();
    c.translate(1376, 767);
    c.rotate(0.07);
    c.fillStyle = "#f0e5c7";
    c.fillRect(-45, 0, 88, 76);
    c.strokeStyle = "#a8a081";
    c.strokeRect(-41, 4, 80, 68);
    c.drawImage(
      A.sources[["gate", "bridge", "bookRoof", "sails", "lighthouse"][i]],
      -37,
      5,
      70,
      65,
    );
    c.restore();
    c.strokeStyle = "#baaa81";
    c.lineWidth = 1;
    c.strokeRect(25, 25, 1450, 949);
    stroke(
      c,
      "M66 908Q354 901 682 917M810 916Q1097 890 1432 914",
      "#ac9b76",
      1,
    );
    label(
      c,
      "PLATE 0" + (i + 1) + "  —  " + ch.title.toUpperCase() + ".",
      67,
      948,
      "15px Georgia",
      "#766b50",
    );
    label(c, String(2 * i + 1), 691, 951, "italic 23px Georgia", "#7d745c");
    label(c, "PLATE ON", 798, 82, "bold 13px Arial", "#72806b");
    label(
      c,
      "The paper is light in the dark",
      801,
      946,
      "italic 20px Georgia",
      "#6e755b",
    );
    stroke(
      c,
      "M1188 925q27 17 38-5 8-15-3-12-13 2-6 15 8 14 13 4 2-6-9-11-9-6-3-12 11-6 7 10-7 20 19 10",
      "#63837b",
      2.2,
    );
    label(
      c,
      String(2 * i + 2),
      1433,
      949,
      "italic 23px Georgia",
      "#7d745c",
      "right",
    );
    if (i === 4)
      label(c, "THE END?  ✧", 1110, 866, "italic 24px Georgia", "#625f46");
    const gl = c.createLinearGradient(714, 0, 789, 0);
    gl.addColorStop(0, "#74694a00");
    gl.addColorStop(0.42, "#87745133");
    gl.addColorStop(0.5, "#80694d70");
    gl.addColorStop(0.55, "#f6e5ba80");
    gl.addColorStop(1, "#f6e5ba00");
    c.fillStyle = gl;
    c.fillRect(714, 20, 75, 959);
    for (let y = 126; y < 865; y += 80) {
      stroke(c, "M743 " + y + "q7 8 15 -2", "#8a6d48", 3);
      stroke(c, "M743 " + (y - 1) + "q8 5 15 -2", "#d2b580", 1);
    }
    P.grain(c, 1500, 1000, 251 + i, 13);
    return [0, 1].map((s) => {
      const a = A.canvas(750, 1000);
      a.getContext("2d").drawImage(cvs, s * 750, 0, 750, 1000, 0, 0, 750, 1000);
      return a;
    });
  }
  return { atlasSpread };
})();
