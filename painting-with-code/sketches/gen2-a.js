// gen2-a: gen1-a's petal fan, pigment up ~60%, wet crimson throat, leaf mass
function setup() {
  createCanvas(window._SIZE || 512, window._SIZE || 512, WEBGL);
  angleMode(DEGREES);
  randomSeed(101);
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
  brush.seed(101);
  brush.noField();
  brush.noStroke();

  const cx = 235, cy = 240;
  const angles = [-90, -18, 54, 126, 198];

  for (const a0 of angles) {
    const a = a0 + random(-8, 8);
    brush.fill("#ffc898", 150);
    brush.fillBleed(0.32);
    brush.fillTexture(0.7, 0.5);
    brush.polygon(petal(cx, cy, a, 165, 62, 12));

    brush.fill("#ff8f55", 130);
    brush.fillBleed(0.25);
    brush.fillTexture(0.75, 0.55);
    brush.polygon(petal(cx, cy, a + random(-4, 4), 138, 46, 10));

    brush.fill("#e85a44", 100);
    brush.fillBleed(0.2);
    brush.fillTexture(0.8, 0.6);
    brush.polygon(petal(cx, cy, a + random(-3, 3), 92, 28, 8));
  }

  // crimson throat, wet, bleeding out into the petal bases
  brush.fill("#9e1638", 190);
  brush.fillBleed(0.4);
  brush.fillTexture(0.6, 0.6);
  brush.circle(cx, cy, 36);
  brush.fill("#7c0f2c", 170);
  brush.fillBleed(0.25);
  brush.fillTexture(0.6, 0.6);
  brush.circle(cx + 2, cy + 2, 20);

  // pistil: thin dark curve, gold anthers
  brush.noFill();
  brush.set("2B", "#6e1230", 1.3);
  brush.spline([[cx, cy, 1], [cx + 58, cy + 38, 0.8], [cx + 112, cy + 58, 0.6]], 0.6);
  brush.set("2B", "#cf9a1a", 1.1);
  for (let i = 0; i < 7; i++) {
    brush.circle(cx + 102 + random(-12, 20), cy + 52 + random(-14, 14), random(2.5, 4.5));
  }

  // petal veins: 3 per petal, radiating, subtle but present
  brush.set("cpencil", "#d1633f", 1.0);
  for (const a0 of angles) {
    for (let k = -1; k <= 1; k++) {
      const a = a0 + k * random(8, 15);
      brush.spline(
        [[cx + 26 * cos(a), cy + 26 * sin(a), 0.8],
         [cx + 70 * cos(a + 3), cy + 70 * sin(a + 3), 0.6],
         [cx + 118 * cos(a), cy + 118 * sin(a), 0.35]], 0.5);
    }
  }

  // one leaf lower-right, layered greens with a midrib
  brush.noStroke();
  brush.fill("#7da267", 130);
  brush.fillBleed(0.35);
  brush.fillTexture(0.75, 0.4);
  brush.polygon(petal(392, 392, 128, 105, 48, 10));
  brush.fill("#5b8449", 100);
  brush.fillBleed(0.25);
  brush.fillTexture(0.8, 0.5);
  brush.polygon(petal(392, 392, 130, 76, 30, 8));
  brush.noFill();
  brush.set("HB", "#4a6d3b", 1);
  brush.spline([[392, 392, 0.8], [355, 435, 0.6], [318, 468, 0.4]], 0.55);
}
