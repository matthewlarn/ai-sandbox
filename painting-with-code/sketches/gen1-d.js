// peach hibiscus — minimal: few washes, much white paper, spray pollen
function setup() {
  createCanvas(window._SIZE || 512, window._SIZE || 512, WEBGL);
  angleMode(DEGREES);
  randomSeed(55);
}

function petalShape(cx, cy, angle, len, wide) {
  const pts = [[cx + random(-4, 4), cy + random(-4, 4)]];
  const steps = 8;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = angle - wide / 2 + wide * t;
    const r = len * (0.4 + 0.68 * sin(180 * t)) + random(-9, 9);
    pts.push([cx + r * cos(a), cy + r * sin(a)]);
  }
  return pts;
}

function draw() {
  background("#fffcf5");
  translate(-width / 2, -height / 2);
  brush.seed(55);
  brush.noField();
  brush.noStroke();

  const cx = 300, cy = 210;
  const angles = [-100, -28, 44, 116, 188];

  // single translucent pass per petal — let the paper do the work
  for (const a0 of angles) {
    const a = a0 + random(-7, 7);
    brush.fill(random() < 0.4 ? "#ffb98c" : "#ffd0a8", 88);
    brush.fillBleed(0.34);
    brush.fillTexture(0.8, 0.45);
    brush.polygon(petalShape(cx, cy, a, 150, 58));
  }
  // one darker petal for depth, front-left
  brush.fill("#f4795a", 70);
  brush.fillBleed(0.26);
  brush.fillTexture(0.85, 0.55);
  brush.polygon(petalShape(cx, cy, 150, 120, 46));

  // throat
  brush.fill("#ad2050", 100);
  brush.fillBleed(0.32);
  brush.fillTexture(0.65, 0.5);
  brush.circle(cx, cy, 24);

  // long elegant pistil down-left with spray pollen
  brush.set("HB", "#87203f", 1.1);
  brush.spline([[cx, cy, 1], [cx - 48, cy + 70, 0.7], [cx - 72, cy + 132, 0.5]], 0.6);
  brush.set("spray", "#e0a62b", 1.4);
  brush.circle(cx - 70, cy + 128, 9);
  brush.circle(cx - 62, cy + 118, 6);

  // stem + one leaf, quick
  brush.set("2B", "#5f7d4e", 1.6);
  brush.spline([[cx - 10, cy + 145, 0.8], [cx - 26, cy + 230, 0.7], [cx - 20, cy + 310, 0.6]], 0.5);
  brush.fill("#82a468", 60);
  brush.fillBleed(0.36);
  brush.fillTexture(0.8, 0.4);
  brush.polygon(petalShape(cx - 60, cy + 250, 160, 85, 44));
}
