// gen2-c: gen1-a structure but overlapping petals with shadow sides,
// ruffled rims from gen1-c (kept), scratch ticks (dropped)
function setup() {
  createCanvas(window._SIZE || 512, window._SIZE || 512, WEBGL);
  angleMode(DEGREES);
  randomSeed(303);
}

function ruffledPetal(cx, cy, angle, len, wide) {
  const pts = [[cx, cy]];
  const steps = 12;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = angle - wide / 2 + wide * t;
    const ruffle = sin(t * 720 + angle * 3) * len * 0.05;
    const r = len * (0.5 + 0.5 * sin(180 * t)) + ruffle + random(-5, 5);
    pts.push([cx + r * cos(a), cy + r * sin(a)]);
  }
  return pts;
}

function halfPetal(cx, cy, angle, len, wide, side) {
  // one half of a petal, used as a shadow layer
  const pts = [[cx, cy]];
  const steps = 7;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = angle + side * wide * 0.5 * t;
    const r = len * (0.45 + 0.55 * sin(160 * t)) + random(-6, 6);
    pts.push([cx + r * cos(a), cy + r * sin(a)]);
  }
  return pts;
}

function draw() {
  background("#fffcf5");
  translate(-width / 2, -height / 2);
  brush.seed(303);
  brush.noField();
  brush.noStroke();

  const cx = 250, cy = 258;
  const angles = [-90, -18, 54, 126, 198];

  // petals drawn back-to-front so overlaps read
  for (const a0 of angles) {
    const a = a0 + random(-7, 7);
    brush.fill("#ffc493", 160);
    brush.fillBleed(0.3);
    brush.fillTexture(0.75, 0.5);
    brush.polygon(ruffledPetal(cx, cy, a, 172, 64));

    // shadow half — gives each petal a lit and a shaded side
    brush.fill("#e8734d", 90);
    brush.fillBleed(0.22);
    brush.fillTexture(0.85, 0.55);
    brush.polygon(halfPetal(cx, cy, a - 4, 150, 58, -1));

    brush.fill("#ff9257", 120);
    brush.fillBleed(0.24);
    brush.fillTexture(0.8, 0.55);
    brush.polygon(ruffledPetal(cx, cy, a + random(-3, 3), 118, 42));
  }

  // throat: crimson wash then a nearly-black core
  brush.fill("#a51a3d", 200);
  brush.fillBleed(0.42);
  brush.fillTexture(0.6, 0.6);
  brush.circle(cx, cy, 40);
  brush.fill("#4f0a1e", 180);
  brush.fillBleed(0.2);
  brush.fillTexture(0.55, 0.6);
  brush.circle(cx + 1, cy + 2, 16);

  // pistil up-right against petal flow
  brush.noFill();
  brush.set("2B", "#5c0f28", 1.4);
  brush.spline([[cx, cy, 1], [cx + 56, cy - 44, 0.8], [cx + 106, cy - 72, 0.55]], 0.6);
  brush.set("2B", "#cf9a1a", 1.1);
  for (let i = 0; i < 8; i++) {
    const t = random(360);
    brush.circle(cx + 102 + 11 * cos(t), cy - 70 + 11 * sin(t), random(2, 4));
  }

  // veins along each petal's centre line only
  brush.set("cpencil", "#c65a39", 0.9);
  for (const a0 of angles) {
    brush.spline(
      [[cx + 30 * cos(a0), cy + 30 * sin(a0), 0.8],
       [cx + 90 * cos(a0 + 2), cy + 90 * sin(a0 + 2), 0.55],
       [cx + 140 * cos(a0 - 2), cy + 140 * sin(a0 - 2), 0.3]], 0.5);
  }
}
