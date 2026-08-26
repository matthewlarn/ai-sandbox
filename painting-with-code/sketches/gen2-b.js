// gen2-b: gen1-d's elegance + strong pigment; side-view hibiscus with bud
function setup() {
  createCanvas(window._SIZE || 512, window._SIZE || 512, WEBGL);
  angleMode(DEGREES);
  randomSeed(202);
}

function petalShape(cx, cy, angle, len, wide) {
  const pts = [[cx + random(-4, 4), cy + random(-4, 4)]];
  const steps = 9;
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
  brush.seed(202);
  brush.noField();
  brush.noStroke();

  const cx = 300, cy = 205;
  // side view: petals fan upward-right, trumpet opens to upper right
  const angles = [-150, -105, -60, -15, 25];

  for (let i = 0; i < angles.length; i++) {
    const a = angles[i] + random(-6, 6);
    const len = 150 + random(-12, 12);
    brush.fill(i % 2 ? "#ffb479" : "#ffcb9c", 155);
    brush.fillBleed(0.33);
    brush.fillTexture(0.8, 0.45);
    brush.polygon(petalShape(cx, cy, a, len, 56));

    brush.fill("#f2734b", 110);
    brush.fillBleed(0.22);
    brush.fillTexture(0.85, 0.55);
    brush.polygon(petalShape(cx, cy, a + random(-3, 3), len * 0.62, 38));
  }

  // deep throat where petals meet
  brush.fill("#8f1233", 200);
  brush.fillBleed(0.38);
  brush.fillTexture(0.6, 0.55);
  brush.circle(cx + 4, cy + 6, 26);

  // pistil emerges down-left, long and curved, gold spray anthers
  brush.noFill();
  brush.set("HB", "#701a38", 1.4);
  brush.spline([[cx, cy, 1], [cx - 42, cy + 66, 0.7], [cx - 60, cy + 128, 0.5]], 0.6);
  brush.set("spray", "#d9a021", 1.3);
  brush.noStroke();
  brush.noFill();
  brush.set("spray", "#d9a021", 1.3);
  brush.flowLine(cx - 64, cy + 128, 14, 240);
  brush.set("2B", "#b8860b", 1);
  for (let i = 0; i < 6; i++) {
    brush.circle(cx - 60 + random(-10, 12), cy + 126 + random(-10, 10), random(2, 4));
  }

  // stem and two leaves
  brush.set("2B", "#587a47", 1.7);
  brush.spline([[cx - 4, cy + 150, 0.8], [cx - 22, cy + 235, 0.7], [cx - 14, cy + 320, 0.6]], 0.5);
  brush.noStroke();
  brush.fill("#7ba465", 130);
  brush.fillBleed(0.34);
  brush.fillTexture(0.8, 0.4);
  brush.polygon(petalShape(cx - 78, cy + 245, 165, 88, 42));
  brush.fill("#69955a", 115);
  brush.fillBleed(0.3);
  brush.fillTexture(0.8, 0.45);
  brush.polygon(petalShape(cx + 42, cy + 285, 30, 74, 38));

  // closed bud upper-left: two small overlapping petal shapes
  brush.fill("#ffb88a", 150);
  brush.fillBleed(0.3);
  brush.fillTexture(0.8, 0.5);
  brush.polygon(petalShape(150, 130, -80, 62, 34));
  brush.fill("#ef7550", 110);
  brush.fillBleed(0.24);
  brush.fillTexture(0.8, 0.5);
  brush.polygon(petalShape(154, 134, -74, 46, 26));
  brush.fill("#74a05e", 120);
  brush.fillBleed(0.28);
  brush.fillTexture(0.8, 0.4);
  brush.polygon(petalShape(150, 168, 95, 40, 30));
}
