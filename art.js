// Draw on a small integer grid, then let the browser scale the pixels.
function paint(canvas, seed = 5) {
  const c = canvas.getContext("2d"),
    rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function box(x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(Math.floor(x), Math.floor(y), Math.ceil(w), Math.ceil(h));
  }
  function disk(x, y, r, col) {
    for (let i = -r; i <= r; i++) {
      let dx = Math.round(Math.sqrt(r * r - i * i));
      box(x - dx, y + i, dx * 2 + 1, 1, col);
    }
  }
  function gradient(y, h, ...colors) {
    let g = c.createLinearGradient(0, y, 0, y + h);
    colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
    box(0, y, 480, h, g);
  }
  gradient(0, 110, "#515697", "#ac79b1", "#ff9993", "#ffcb86", "#fff3af");
  for (let i = 0; i < 70; i++) box(rnd() * 480, rnd() * 44, 1, 1, "#ffe7ce95");
  for (let i = 0; i < 32; i++) {
    let x = rnd() * 500 - 20,
      y = 8 + rnd() * 64,
      w = 10 + rnd() * 50;
    for (let j = 0; j < 14; j++) {
      let d = rnd(),
        h = Math.sin(d * 3.14) * rnd() * w * 0.2;
      box(x + w * d, y - h, w * 0.32, h + 1, y < 34 ? "#895f99" : "#ed8494");
      box(x + w * d, y, w * 0.34, 1, "#ffb292");
    }
    box(x - 8, y + 2, w * 0.72, 1, "#ffcca68c");
  }
  for (let i = 45; i > 13; i -= 4) disk(300, 71, i, "#ffca6014");
  disk(300, 71, 14, "#fff8bd");
  for (let i = 0; i < 3; i++) {
    let h = 0;
    for (let x = 0; x < 480; x += 2) {
      h = h * 0.92 + rnd() * 2 - 1;
      let y =
        78 +
        i * 9 +
        Math.sin(x / 27 + i) * 5 +
        Math.sin(x / 10) * 2 +
        h -
        19 * Math.exp(-(((x - 125) / 30) ** 2));
      box(x, y, 2, 114 - y, ["#dc8294", "#a26790", "#795886"][i]);
    }
  }
  let ink = "#3a3660";
  box(124, 29, 2, 38, ink);
  box(121, 39, 8, 6, ink);
  box(120, 39, 10, 2, ink);
  box(122, 42, 6, 1, "#ff9984");
  box(125, 20, 1, 16, ink);
  box(125, 20, 1, 2, "#ffd2a1");
  for (let k = 0; k < 3; k++)
    for (let x = 0; x < 480; ) {
      let w = 4 + Math.floor(rnd() * 11),
        y =
          104 -
          rnd() * (18 + k * 6) * (0.25 + Math.min(1, Math.abs(x - 300) / 85)) +
          k * 4,
        col = ["#a96183", "#754e79", "#493e6a"][k];
      box(x, y, w, 114 - y, col);
      box(x + 1, y - 2, w * 0.5, 3, col);
      box(x, y, 2, 113 - y, "#ffc28750");
      for (let a = x + 2; a < x + w - 1; a += 3)
        for (let b = y + 2; b < 111; b += 3)
          if (rnd() < 0.45)
            box(a, b, 1, 1, rnd() < 0.6 ? "#ffbd80" : "#ff8d72");
      x += w + 1;
    }
  gradient(111, 59, "#fc9c86", "#93659a", "#484680");
  for (let i = 0; i < 1200; i++) {
    let x = rnd() * 480,
      y = rnd() * 54;
    box(
      x,
      111 + y,
      rnd() * 11,
      1,
      Math.abs(x - 297) < rnd() * (14 + y * 0.5) ? "#fff6af" : "#ffc49c66",
    );
  }
  box(0, 122, 480, 3, ink);
  for (let x = 0; x < 480; x += 28) {
    box(x, 124, 4, 8, ink);
    box(x - 2, 124, 8, 3, ink);
    box(x, 118, 1, 5, ink);
    box(x, 118, 2, 1, "#ffe59c");
  }
  for (let x of [236, 334]) {
    box(x, 99, 3, 25, ink);
    for (let i = -28; i < 29; i++)
      box(x + i, 100 + Math.abs(i) * 0.78, 2, 1, ink);
  }
  for (let i = 0; i < 12; i++) {
    let x = 155 + rnd() * 116,
      y = 30 + rnd() * 31;
    box(x, y, 2, 1, ink);
    box(x + 2, y + 1, 1, 1, ink);
    box(x + 3, y, 2, 1, ink);
  }
  let dark = "#191b38";
  box(0, 148, 480, 4, dark);
  box(0, 148, 480, 1, "#ff9978");
  box(0, 167, 480, 13, dark);
  for (let i = 0; i < 480; i += 21) box(i, 151, 3, 17, dark);
  for (let side of [0, 480]) {
    for (let i = 0; i < 53; i++) {
      let x = side + (side ? -1 : 1) * rnd() * 86,
        y = 174 - rnd() * 40 * (1 - Math.abs(x - side) / 100);
      disk(x, y, 8, "#302346");
      disk(x, y + 4, 8, dark);
    }
    for (let i = 0; i < 110; i++) {
      let x = rnd() * (side ? 117 : 71),
        y = rnd() * (side ? 67 : 46) * (1 - x / 130) - 12;
      x = side + (side ? -1 : 1) * x;
      disk(x, y, 9, "#fa8e95");
      disk(x, y - 3, 9, "#bd547a");
      disk(x, y - 7, 10, "#673660");
    }
  }
  for (let i = 0; i < 150; i++) {
    box(450 - i * 0.34, i, 14 + i * 0.04, 1, dark);
    if (i < 76) box(382 + i, i * 0.66, 5, 4, dark);
  }
  for (let i = 0; i < 72; i++) box(rnd() * 480, rnd() * 149, 2, 1, "#ffb1a9");
  // Traveller at the overlook
  c.save();
  c.translate(356, 89);
  for (let i = 0; i < 2; i++) {
    box(i * 13 - 12, 59, 11, 30, dark);
    box(i * 13 - 14, 86, 14, 4, "#100f27");
  }
  box(-10, 18, 20, 16, "#b3615c");
  for (let i = 0; i < 40; i++) {
    let w = 16 + Math.min(6, i / 2) - i * 0.11;
    box(-w, 28 + i, w * 2, 1, dark);
    box(-w + 2, 28 + i, w * 2 - 5, 1, "#555589");
    box(-w + 2, 28 + i, 2, 1, "#ffac76");
  }
  box(-15, 36, 3, 28, ink);
  box(13, 35, 4, 32, ink);
  box(-14, 27, 27, 10, "#303356");
  box(-12, 28, 23, 5, "#7770a0");
  box(-10, 35, 25, 32, dark);
  box(-8, 37, 20, 26, "#734453");
  box(-8, 38, 18, 5, "#ac6358");
  box(-7, 49, 18, 13, dark);
  box(-6, 51, 16, 10, "#9c5954");
  box(-1, 44, 6, 3, "#ffbf80");
  disk(-3, 12, 14, "#ffa579");
  disk(-1, 11, 14, dark);
  for (let i = 0; i < 35; i++) {
    let x = rnd() * 27 - 15;
    box(x, Math.abs(x) * 0.44 - rnd() * 6, 4, 8, dark);
    box(x, 14 + rnd() * 7, 3, 5, dark);
  }
  box(-16, 8, 2, 9, "#f59171");
  box(-14, 3, 2, 5, "#ee826a");
  box(-12, 1, 5, 2, "#f89b78");
  c.restore();
}
function avatar(id) {
  const colors = [
    "#9eabdb",
    "#f7aa84",
    "#98d7cc",
    "#ed9caf",
    "#acc4ff",
    "#ffcd81",
  ];
  let hair = ["#282137", "#55404a", "#38283d", "#814040", "#423157", "#593d31"][
    id
  ];
  const rows = [
    "     hhhhh     ",
    "   hhbbbbbhh   ",
    "  hbbbhbbbbbh  ",
    "  hbhbbbbbbbh  ",
    " hbbbbhbbbbbbh ",
    " hbbhhshhbbhbh ",
    " hbhssssshhshh ",
    " hhssesssesshh ",
    "  hssesssessh  ",
    "  hsrsssssrsh  ",
    "   hssmmmssh   ",
    "    hhssshh    ",
    "   hhwssswhh   ",
    "  hccwwwwwcch  ",
    " hccccwwwcccch ",
    " hcccccwccccch ",
  ];
  let pal = {
    h: "#1a172b",
    b: hair,
    s: "#ffcfaa",
    r: "#f59f87",
    e: "#302034",
    m: "#ac5954",
    w: "#fff4dd",
    c: colors[id],
  };
  return (
    '<svg viewBox="0 0 15 16" shape-rendering="crispEdges" style="background:' +
    colors[id] +
    '55">' +
    rows
      .map((r, y) =>
        [...r]
          .map((v, x) =>
            pal[v]
              ? '<rect x="' +
                x +
                '" y="' +
                y +
                '" width="1" height="1" fill="' +
                pal[v] +
                '"/>'
              : "",
          )
          .join(""),
      )
      .join("") +
    "</svg>"
  );
}
