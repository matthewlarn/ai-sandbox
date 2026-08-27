// gen3-a: gen2-a anatomy × gen2-b spray anthers; ruffled overlapping petals,
// hue drift within each petal, off-centre with leaf + bud
function setup() {
  createCanvas(window._SIZE || 512, window._SIZE || 512, WEBGL);
  angleMode(DEGREES);
  randomSeed(777);
}

function ruffledPetal(cx, cy, angle, len, wide) {
  const pts = [[cx + random(-4, 4), cy + random(-4, 4)]];
  const steps = 12;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = angle - wide / 2 + wide * t;
    const ruffle = sin(t * 540 + angle * 2.4) * len * 0.045;
    const r = len * (0.42 + 0.62 * sin(180 * t)) + ruffle + random(-7, 7);
    pts.push([cx + r * cos(a), cy + r * sin(a)]);
  }
  return pts;
}

function draw() {
  background("#fffcf5");
  translate(-width / 2, -height / 2);
  brush.seed(777);
  brush.noField();
  brush.noStroke();

  const cx = 222, cy = 250;
  const petals = [
    { a: -90, hue: ["#ffcf9e", "#ff9a5c", "#ef6440"] },
    { a: -18, hue: ["#ffc898", "#ff8f55", "#e85a44"] },
    { a: 54,  hue: ["#ffd4a8", "#ffa268", "#f26e4a"] },
    { a: 126, hue: ["#ffc190", "#fc8850", "#e05540"] },
    { a: 198, hue: ["#ffd0a0", "#ff955a", "#ea6045"] },
  ];

  for (const p of petals) {
    const a = p.a + random(-7, 7);
    brush.fill(p.hue[0], 155);
    brush.fillBleed(0.32);
    brush.fillTexture(0.75, 0.5);
    brush.polygon(ruffledPetal(cx, cy, a, 170, 63));

    brush.fill(p.hue[1], 125);
    brush.fillBleed(0.24);
    brush.fillTexture(0.8, 0.55);
    brush.polygon(ruffledPetal(cx, cy, a + random(-4, 4), 132, 45));

    brush.fill(p.hue[2], 95);
    brush.fillBleed(0.18);
    brush.fillTexture(0.85, 0.6);
    brush.polygon(ruffledPetal(cx, cy, a + random(-3, 3), 88, 27));
  }

  // throat: wet crimson ring, dark core
  brush.fill("#9e1638", 195);
  brush.fillBleed(0.4);
  brush.fillTexture(0.6, 0.6);
  brush.circle(cx, cy, 36);
  brush.fill("#560c22", 180);
  brush.fillBleed(0.2);
  brush.fillTexture(0.55, 0.6);
  brush.circle(cx + 1, cy + 2, 15);

  // pistil out to the upper right, spray anther cluster + gold dots
  brush.noFill();
  brush.set("2B", "#5c0f28", 1.4);
  brush.spline([[cx, cy, 1], [cx + 64, cy - 40, 0.8], [cx + 124, cy - 66, 0.55]], 0.6);
  brush.set("spray", "#d9a021", 1.4);
  brush.flowLine(cx + 122, cy - 68, 16, -25);
  brush.set("2B", "#b8860b", 1);
  for (let i = 0; i < 6; i++) {
    brush.circle(cx + 120 + random(-10, 14), cy - 66 + random(-10, 10), random(2, 4));
  }

  // centre-line vein per petal only, fading pressure
  brush.set("cpencil", "#c65a39", 0.9);
  for (const p of petals) {
    brush.spline(
      [[cx + 32 * cos(p.a), cy + 32 * sin(p.a), 0.75],
       [cx + 92 * cos(p.a + 2), cy + 92 * sin(p.a + 2), 0.5],
       [cx + 138 * cos(p.a - 2), cy + 138 * sin(p.a - 2), 0.3]], 0.5);
  }

  // leaf lower-right + small bud upper-right for composition
  brush.noStroke();
  brush.fill("#7da267", 135);
  brush.fillBleed(0.34);
  brush.fillTexture(0.78, 0.4);
  brush.polygon(ruffledPetal(400, 398, 126, 100, 44));
  brush.fill("#587f46", 105);
  brush.fillBleed(0.24);
  brush.fillTexture(0.8, 0.5);
  brush.polygon(ruffledPetal(402, 400, 128, 70, 27));
  brush.noFill();
  brush.set("HB", "#48693a", 1);
  brush.spline([[400, 396, 0.8], [366, 436, 0.6], [330, 470, 0.4]], 0.55);

  brush.noStroke();
  brush.fill("#ffb88a", 150);
  brush.fillBleed(0.3);
  brush.fillTexture(0.8, 0.5);
  brush.polygon(ruffledPetal(420, 118, -70, 56, 33));
  brush.fill("#ef7550", 110);
  brush.fillBleed(0.22);
  brush.fillTexture(0.8, 0.5);
  brush.polygon(ruffledPetal(423, 122, -64, 40, 24));
  brush.fill("#74a05e", 120);
  brush.fillBleed(0.26);
  brush.fillTexture(0.8, 0.4);
  brush.polygon(ruffledPetal(420, 152, 100, 36, 27));
}
