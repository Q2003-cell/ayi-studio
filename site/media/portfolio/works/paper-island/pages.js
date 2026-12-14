window.StoryPages = (() => {
  const A = PaperArt;
  const chapters = [
    {
      title: "The Bell Gate",
      short: "Bell Gate",
      place: "Bellflower Meadow",
      companion: "oakling",
      season: "OAK & BELLFLOWER",
      verse: [
        "Flip found a map beneath the oak.",
        "A little bell above her spoke.",
        "Beyond the gate, a path of gold",
        "ran through the meadow, fold by fold.",
      ],
      action: "Ring the bell",
      done: "The gate is open.",
    },
    {
      title: "The Rope Bridge",
      short: "Rope Bridge",
      place: "The Mistwater River",
      companion: "wolf",
      season: "RIVER & FOG",
      verse: [
        "The river kept a silver thread.",
        "Three boards had slipped their narrow bed.",
        "A wolf held fast the farther shore.",
        "Flip laid a little timber more.",
      ],
      action: "Mend the bridge",
      done: "The missing planks are in place.",
    },
    {
      title: "The Book House",
      short: "Book House",
      place: "Bamboo Wood",
      companion: "mouse",
      season: "BAMBOO & INK",
      verse: [
        "Where bamboo brushed a paper eave,",
        "a mouse turned back one golden leaf.",
        "Between two lines, in fading blue,",
        "the island showed a passage through.",
      ],
      action: "Flutter the roof",
      done: "The paper roof flutters.",
    },
    {
      title: "The Windmill",
      short: "Windmill",
      place: "Honeywheat Field",
      companion: "hedgehog",
      season: "WHEAT & WIND",
      verse: [
        "The hedgehog heard the sleeping sails",
        "stir softly over harvest trails.",
        "Flip lent one paw. The mill turned round",
        "and sifted sunlight on the ground.",
      ],
      action: "Spin the sails",
      done: "The sails are spinning.",
    },
    {
      title: "The Lighthouse",
      short: "Lighthouse",
      place: "Saltglass Point",
      companion: "stag",
      season: "SALT & STARLIGHT",
      verse: [
        "The stag held up a scarlet light.",
        "It swept the salt and stitched the night.",
        "Two crimson threads ran out to sea.",
        "The island folded, quietly.",
      ],
      action: "Light the lantern",
      done: "The lamp flashes and sweeps twice.",
    },
  ];
  const W = 750,
    H = 1000;
  function text(
    c,
    s,
    x,
    y,
    size,
    color = "#5a5840",
    font = "Georgia",
    align = "left",
  ) {
    c.fillStyle = color;
    c.font = size + " " + font;
    c.textAlign = align;
    c.fillText(s, x, y);
  }
  function grain(c, w, h, seed, strength = 12) {
    let im = c.getImageData(0, 0, w, h),
      r = A.rng(seed);
    for (let i = 0; i < im.data.length; i += 4) {
      let n = (r() - 0.48) * strength;
      im.data[i] += n;
      im.data[i + 1] += n;
      im.data[i + 2] += n * 0.92;
    }
    c.putImageData(im, 0, 0);
  }
  function cover() {
    const a = A.canvas(W, H),
      c = a.getContext("2d", { willReadFrequently: true });
    c.fillStyle = "#885338";
    c.fillRect(0, 0, W, H);
    for (let i = 0; i < 3; i++) {
      const pad = 36 + i * 8;
      c.strokeStyle = i === 1 ? "#ac8a53" : "#d0ac71";
      c.lineWidth = i === 1 ? 1 : 2;
      c.strokeRect(pad, pad, W - 2 * pad, H - 2 * pad);
    }
    c.textAlign = "center";
    text(
      c,
      "THE PAPER ISLAND",
      W / 2,
      315,
      "34px",
      "#ead5a4",
      "Georgia",
      "center",
    );
    text(
      c,
      "THE END?",
      W / 2,
      502,
      "italic bold 81px",
      "#e4ca93",
      "Georgia",
      "center",
    );
    text(c, "✧", W / 2, 572, "44px", "#dcc38b", "Georgia", "center");
    text(
      c,
      "Fable Street",
      W / 2,
      804,
      "italic 28px",
      "#e4cf9d",
      "Georgia",
      "center",
    );
    grain(c, W, H, 168, 19);
    return a;
  }
  return { chapters, cover, grain };
})();
