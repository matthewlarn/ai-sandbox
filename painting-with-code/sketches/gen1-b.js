// peach hibiscus — wet-in-wet, heavy bleed, loose masses
function setup() {
  createCanvas(window._SIZE || 512, window._SIZE || 512, WEBGL);
  angleMode(DEGREES);
  randomSeed(21);
}

function blob(cx, cy, r, n, wob) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (360 / n) * i + random(-10, 10);
    const rr = r * random(1 - wob, 1 + wob);
    pts.push([cx + rr * cos(a), cy + rr * sin(a)]);
  }
  return pts;
}

function draw() {
  background("#fffcf5");
  translate(-width / 2, -height / 2);
  brush.seed(21);
  brush.field("hand");
  brush.noStroke();

  const cx = 270, cy = 225;

  // big soft peach mass, wet
  brush.fill("#ffcfa3", 85);
  brush.fillBleed(0.45);
  brush.fillTexture(0.85, 0.3);
  brush.polygon(blob(cx, cy, 150, 9, 0.28));

  // second wet pass, pinker, offset
  brush.fill("#ff9d7a", 75);
  brush.fillBleed(0.4);
  brush.fillTexture(0.85, 0.4);
  brush.polygon(blob(cx - 12, cy + 8, 112, 8, 0.32));

  // petal hints: five darker lobes bleeding into the mass
  for (let i = 0; i < 5; i++) {
    const a = -90 + i * 72 + random(-10, 10);
    const px = cx + 88 * cos(a), py = cy + 88 * sin(a);
    brush.fill(i % 2 ? "#f77e5e" : "#fca77f", 60);
    brush.fillBleed(0.38);
    brush.fillTexture(0.9, 0.5);
    brush.polygon(blob(px, py, 55, 7, 0.35));
  }

  // deep rose throat, wettest of all
  brush.fill("#a91e4e", 100);
  brush.fillBleed(0.42);
  brush.fillTexture(0.7, 0.6);
  brush.polygon(blob(cx, cy, 30, 7, 0.3));

  // pistil
  brush.noField();
  brush.set("2B", "#7c1837", 1.3);
  brush.spline([[cx, cy, 1], [cx + 40, cy + 55, 0.7], [cx + 70, cy + 105, 0.5]], 0.55);
  brush.set("marker", "#e8b02e", 0.6);
  for (let i = 0; i < 6; i++) {
    brush.circle(cx + 64 + random(-12, 14), cy + 100 + random(-12, 12), random(3, 5));
  }

  // a leaf ghost lower-left
  brush.field("hand");
  brush.fill("#7fa06b", 55);
  brush.fillBleed(0.4);
  brush.fillTexture(0.8, 0.4);
  brush.polygon(blob(150, 380, 62, 8, 0.4));
}
