// peach hibiscus — ruffled petals, graphic charcoal accents
function setup() {
  createCanvas(window._SIZE || 512, window._SIZE || 512, WEBGL);
  angleMode(DEGREES);
  randomSeed(33);
}

function ruffledPetal(cx, cy, angle, len, wide) {
  const pts = [[cx, cy]];
  const steps = 14;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = angle - wide / 2 + wide * t;
    // ruffle: high-frequency wobble on the rim only
    const ruffle = sin(t * 900 + angle * 3) * len * 0.07;
    const r = len * (0.5 + 0.5 * sin(180 * t)) + ruffle + random(-5, 5);
    pts.push([cx + r * cos(a), cy + r * sin(a)]);
  }
  return pts;
}

function draw() {
  background("#fffcf5");
  translate(-width / 2, -height / 2);
  brush.seed(33);
  brush.noField();
  brush.noStroke();

  const cx = 225, cy = 265;
  const angles = [-108, -36, 36, 108, 180];

  // under-wash of the whole head, pale yellow-peach
  brush.fill("#ffe6c2", 65);
  brush.fillBleed(0.38);
  brush.fillTexture(0.6, 0.3);
  brush.circle(cx + 10, cy - 8, 175);

  for (const a0 of angles) {
    const a = a0 + random(-6, 6);
    brush.fill("#ffc39a", 80);
    brush.fillBleed(0.3);
    brush.fillTexture(0.75, 0.5);
    brush.polygon(ruffledPetal(cx, cy, a, 168, 66));

    brush.fill("#f8865f", 62);
    brush.fillBleed(0.22);
    brush.fillTexture(0.8, 0.55);
    brush.polygon(ruffledPetal(cx, cy, a + random(-3, 3), 120, 44));
  }

  // magenta throat starburst
  for (const a0 of angles) {
    brush.fill("#c22553", 55);
    brush.fillBleed(0.3);
    brush.fillTexture(0.7, 0.5);
    brush.polygon([
      [cx, cy],
      [cx + 55 * cos(a0 - 8), cy + 55 * sin(a0 - 8)],
      [cx + 70 * cos(a0), cy + 70 * sin(a0)],
      [cx + 55 * cos(a0 + 8), cy + 55 * sin(a0 + 8)],
    ]);
  }
  brush.fill("#8e1440", 110);
  brush.fillBleed(0.3);
  brush.fillTexture(0.6, 0.5);
  brush.circle(cx, cy, 22);

  // charcoal pistil, bold accent
  brush.set("charcoal", "#5e1029", 0.9);
  brush.spline([[cx, cy, 1], [cx + 62, cy - 48, 0.7], [cx + 118, cy - 78, 0.5]], 0.5);
  brush.set("2B", "#e2a41f", 1.1);
  for (let i = 0; i < 8; i++) {
    const t = random(360);
    brush.circle(cx + 112 + 12 * cos(t), cy - 74 + 12 * sin(t), random(2, 4));
  }

  // rotring rim ticks on two petals only
  brush.set("rotring", "#b8503a", 0.5);
  for (const a0 of [angles[0], angles[2]]) {
    for (let i = 0; i < 4; i++) {
      const a = a0 + random(-24, 24);
      const r0 = random(120, 150);
      brush.flowLine(cx + r0 * cos(a), cy + r0 * sin(a), random(14, 26), a + 90 + random(-15, 15));
    }
  }
}
