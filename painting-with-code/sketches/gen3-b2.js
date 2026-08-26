// gen3-b2: hand-edit of gen3-b — the point of code-as-artefact: the stem
// now grows out of the flower base and the leaves attach to it
function setup() {
  createCanvas(window._SIZE || 512, window._SIZE || 512, WEBGL);
  angleMode(DEGREES);
  randomSeed(888);
}

function petalShape(cx, cy, angle, len, wide) {
  const pts = [[cx + random(-4, 4), cy + random(-4, 4)]];
  const steps = 10;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = angle - wide / 2 + wide * t;
    const ruffle = sin(t * 600 + angle * 2) * len * 0.04;
    const r = len * (0.42 + 0.66 * sin(180 * t)) + ruffle + random(-8, 8);
    pts.push([cx + r * cos(a), cy + r * sin(a)]);
  }
  return pts;
}

function draw() {
  background("#fffcf5");
  translate(-width / 2, -height / 2);
  brush.seed(888);
  brush.noField();
  brush.noStroke();

  // flower head upper-left, opening toward lower-right
  const cx = 195, cy = 185;
  const back = [-160, -118, -76];   // petals reflexed behind
  const front = [-34, 4];           // petals toward the viewer

  for (const a0 of back) {
    const a = a0 + random(-6, 6);
    brush.fill("#ffcb9c", 160);
    brush.fillBleed(0.34);
    brush.fillTexture(0.78, 0.45);
    brush.polygon(petalShape(cx, cy, a, 158, 54));
    brush.fill("#f8874f", 105);
    brush.fillBleed(0.22);
    brush.fillTexture(0.85, 0.55);
    brush.polygon(petalShape(cx, cy, a + random(-3, 3), 104, 36));
  }
  for (const a0 of front) {
    const a = a0 + random(-6, 6);
    brush.fill("#ffb479", 165);
    brush.fillBleed(0.3);
    brush.fillTexture(0.78, 0.5);
    brush.polygon(petalShape(cx, cy, a, 172, 60));
    brush.fill("#ef6a45", 115);
    brush.fillBleed(0.2);
    brush.fillTexture(0.85, 0.55);
    brush.polygon(petalShape(cx, cy, a + random(-3, 3), 116, 40));
  }

  // throat
  brush.fill("#8f1233", 205);
  brush.fillBleed(0.38);
  brush.fillTexture(0.6, 0.55);
  brush.circle(cx + 8, cy + 8, 27);
  brush.fill("#4d0a1d", 175);
  brush.fillBleed(0.18);
  brush.fillTexture(0.55, 0.6);
  brush.circle(cx + 10, cy + 10, 12);

  // signature hibiscus pistil: long, nearly straight, reaching lower-right
  brush.noFill();
  brush.set("HB", "#701a38", 1.5);
  brush.spline([[cx + 10, cy + 10, 1], [cx + 92, cy + 78, 0.75], [cx + 168, cy + 132, 0.55]], 0.4);
  // red filament tips just before the anthers
  brush.set("rotring", "#a12246", 0.8);
  for (let i = 0; i < 5; i++) {
    brush.flowLine(cx + 148 + random(-8, 8), cy + 118 + random(-8, 8), random(10, 18), random(-80, -10));
  }
  // gold spray anther cloud + dots
  brush.set("spray", "#d9a021", 1.5);
  brush.flowLine(cx + 168, cy + 130, 18, 40);
  brush.set("2B", "#b8860b", 1);
  for (let i = 0; i < 7; i++) {
    brush.circle(cx + 166 + random(-12, 16), cy + 130 + random(-12, 12), random(2, 4));
  }

  // stem grows from the base of the throat, arcing down-left
  brush.set("2B", "#587a47", 1.8);
  brush.spline(
    [[cx + 4, cy + 26, 0.9], [cx - 30, cy + 120, 0.75],
     [cx - 52, cy + 215, 0.65], [cx - 38, cy + 310, 0.55]], 0.55);

  // leaves attach at nodes on the stem
  brush.noStroke();
  brush.fill("#7ba465", 140);
  brush.fillBleed(0.32);
  brush.fillTexture(0.8, 0.4);
  brush.polygon(petalShape(cx - 44, cy + 190, 168, 100, 44));
  brush.fill("#547c44", 105);
  brush.fillBleed(0.22);
  brush.fillTexture(0.82, 0.5);
  brush.polygon(petalShape(cx - 46, cy + 192, 170, 68, 27));
  brush.fill("#69955a", 125);
  brush.fillBleed(0.3);
  brush.fillTexture(0.8, 0.45);
  brush.polygon(petalShape(cx - 40, cy + 265, 18, 82, 38));
  brush.noFill();
  brush.set("HB", "#48693a", 1);
  brush.spline(
    [[cx - 44, cy + 190, 0.8], [cx - 92, cy + 214, 0.6], [cx - 132, cy + 232, 0.4]], 0.55);
}
