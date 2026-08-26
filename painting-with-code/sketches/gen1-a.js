// peach hibiscus — layered petal fan, three washes per petal
function setup() {
  createCanvas(window._SIZE || 512, window._SIZE || 512, WEBGL);
  angleMode(DEGREES);
  randomSeed(7);
}

function petal(cx, cy, angle, len, wide, jag) {
  const pts = [];
  const steps = 10;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = angle - wide / 2 + wide * t;
    const r = len * (0.35 + 0.75 * sin(180 * t)) + random(-jag, jag);
    pts.push([cx + r * cos(a), cy + r * sin(a)]);
  }
  pts.push([cx + random(-6, 6), cy + random(-6, 6)]);
  return pts;
}

function draw() {
  background("#fffcf5");
  translate(-width / 2, -height / 2);
  brush.seed(7);
  brush.noField();
  brush.noStroke();

  const cx = 240, cy = 250;

  // pale ground wash behind the flower
  brush.fill("#ffeeda", 55);
  brush.fillBleed(0.4);
  brush.fillTexture(0.5, 0.3);
  brush.circle(cx + 15, cy + 10, 185);

  // five petals, three translucent passes each
  const angles = [-90, -18, 54, 126, 198];
  for (const a0 of angles) {
    const a = a0 + random(-8, 8);
    brush.fill("#ffd3ac", 75);
    brush.fillBleed(0.32);
    brush.fillTexture(0.7, 0.5);
    brush.polygon(petal(cx, cy, a, 165, 62, 12));

    brush.fill("#ff9e6e", 70);
    brush.fillBleed(0.25);
    brush.fillTexture(0.7, 0.5);
    brush.polygon(petal(cx, cy, a + random(-4, 4), 140, 48, 10));

    brush.fill("#ef6f57", 45);
    brush.fillBleed(0.18);
    brush.fillTexture(0.8, 0.6);
    brush.polygon(petal(cx, cy, a + random(-3, 3), 95, 30, 8));
  }

  // crimson throat
  brush.fill("#b3244a", 95);
  brush.fillBleed(0.28);
  brush.fillTexture(0.6, 0.5);
  brush.circle(cx, cy, 34);

  // pistil column reaching down-right, hibiscus-style
  brush.noFill();
  brush.set("2B", "#8f1d3c", 1.2);
  brush.spline([[cx, cy, 1], [cx + 55, cy + 40, 0.8], [cx + 110, cy + 62, 0.6]], 0.6);
  brush.set("2B", "#d9a521", 1);
  for (let i = 0; i < 7; i++) {
    brush.circle(cx + 100 + random(-14, 18), cy + 56 + random(-14, 14), random(2.5, 4.5));
  }

  // two pencil vein accents per petal, sparse
  brush.set("cpencil", "#c4543f", 0.7);
  for (const a0 of angles) {
    for (let k = -1; k <= 1; k += 2) {
      const a = a0 + k * random(6, 14);
      brush.spline(
        [[cx + 20 * cos(a), cy + 20 * sin(a), 0.7],
         [cx + 95 * cos(a), cy + 95 * sin(a), 0.4]], 0.4);
    }
  }
}
