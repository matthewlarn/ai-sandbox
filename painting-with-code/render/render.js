#!/usr/bin/env node
// Render a p5.brush sketch to a PNG in headless Chromium.
//
// Usage: node render/render.js <sketch.js> <out.png> [--size 512] [--timeout 30000]
//
// The sketch must define global setup()/draw() p5 functions. The harness stops
// the loop after the first completed draw() frame and screenshots the canvas.
// Exit code 0 = rendered, 1 = compile/runtime error (the "compile gate" fails).

const fs = require("fs");
const path = require("path");

// Prefer the full playwright package (brings its own Chromium via
// `npx playwright install chromium`); fall back to playwright-core plus an
// explicit binary — CHROMIUM_PATH env var, or this repo's container path.
let chromium, hasBundledBrowser;
try {
  ({ chromium } = require("playwright"));
  hasBundledBrowser = true;
} catch {
  ({ chromium } = require("playwright-core"));
  hasBundledBrowser = false;
}

function resolveExecutable() {
  if (process.env.CHROMIUM_PATH) return process.env.CHROMIUM_PATH;
  if (hasBundledBrowser) return undefined; // playwright resolves its own
  const containerPath = "/opt/pw-browsers/chromium";
  if (fs.existsSync(containerPath)) return containerPath;
  console.error(
    "No Chromium found. Either `npm install playwright && npx playwright install chromium`,\n" +
      "or set CHROMIUM_PATH to a Chrome/Chromium binary."
  );
  process.exit(2);
}

async function main() {
  const [sketchPath, outPath] = process.argv.slice(2);
  if (!sketchPath || !outPath) {
    console.error("usage: node render/render.js <sketch.js> <out.png>");
    process.exit(2);
  }
  const args = process.argv.slice(4);
  const size = Number(argOf(args, "--size")) || 512;
  const timeout = Number(argOf(args, "--timeout")) || 30000;

  const sketch = fs.readFileSync(sketchPath, "utf8");
  const harness = fs
    .readFileSync(path.join(__dirname, "harness.html"), "utf8")
    .replace(
      "<!-- SKETCH is injected by render.js before this comment executes -->",
      `<script>window._SIZE = ${size};<\/script>\n` +
        `<script>\n${sketch}\n<\/script>\n` +
        `<script>\n${runner()}\n<\/script>`
    );

  const tmpHtml = path.join(__dirname, `.harness-${process.pid}.html`);
  fs.writeFileSync(tmpHtml, harness);

  const executablePath = resolveExecutable();
  const browser = await chromium.launch({
    ...(executablePath ? { executablePath } : {}),
    // WEBGL in headless needs GL; SwiftShader provides a software rasterizer.
    args: [
      "--no-sandbox",
      "--use-gl=angle",
      "--use-angle=swiftshader",
      "--enable-unsafe-swiftshader",
    ],
  });
  try {
    const page = await browser.newPage({
      viewport: { width: size + 40, height: size + 40 },
    });
    const consoleErrors = [];
    page.on("pageerror", (e) => consoleErrors.push(String(e)));
    await page.goto("file://" + tmpHtml, {
      waitUntil: "domcontentloaded",
      timeout,
    });
    await page.waitForFunction(
      () => window._done || window._errors.length > 0,
      null,
      { timeout }
    );
    const errors = await page.evaluate(() => window._errors);
    if (errors.length > 0 || consoleErrors.length > 0) {
      console.error("SKETCH_ERROR:", [...errors, ...consoleErrors].join(" | "));
      process.exit(1);
    }
    const canvas = page.locator("canvas").first();
    await canvas.screenshot({ path: outPath });
    console.log("rendered:", outPath);
  } finally {
    await browser.close();
    fs.unlinkSync(tmpHtml);
  }
}

// Runs inside the page after the sketch. Wraps draw() so we stop after one
// full frame (p5.brush paints progressively; one draw pass is one painting).
function runner() {
  return `
    window.addEventListener("load", () => {
      if (typeof window.setup !== "function") {
        window._errors.push("sketch does not define setup()");
        return;
      }
      const userDraw = window.draw;
      let frames = 0;
      window.draw = function () {
        try {
          if (typeof userDraw === "function") userDraw();
        } catch (e) {
          window._errors.push(String(e));
          noLoop();
          return;
        }
        frames++;
        // One frame is the painting; stop and signal completion.
        noLoop();
        setTimeout(() => { window._done = true; }, 100);
      };
      // If the sketch draws everything in setup() and defines no draw().
      if (typeof userDraw !== "function") {
        setTimeout(() => { window._done = true; }, 500);
      }
    });
  `;
}

function argOf(args, name) {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
}

main().catch((e) => {
  console.error("RENDERER_ERROR:", e);
  process.exit(2);
});
