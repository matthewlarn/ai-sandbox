function setup() {
  createCanvas(window._SIZE || 512, window._SIZE || 512, WEBGL);
  angleMode(DEGREES);
}

function draw() {
  background("#fffcf5");
  translate(-width / 2, -height / 2);

  brush.noField();
  brush.seed(42);

  // watercolour-style fill
  brush.fill("#7a3b8f", 90);
  brush.fillBleed(0.3);
  brush.fillTexture(0.6, 0.4);
  brush.noStroke();
  brush.circle(256, 256, 120);

  // brush stroke
  brush.set("2B", "#2b6045", 1);
  brush.flowLine(100, 400, 300, 30);
}
