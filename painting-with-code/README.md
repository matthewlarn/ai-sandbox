# Painting with code

A working rebuild of the pipeline from Surya Narreddi's
[*Training AI to Paint with Code*](https://surya.website/rling-qwen-to-paint-with-code):
a model writes a [p5.brush](https://github.com/acamposuribe/p5.brush)
JavaScript sketch, a sandboxed headless Chromium renders it to a PNG, and a
pairwise judge scores it against a hand-rated reference pool. The code is the
artefact — when a painting is *almost* right, you edit the sketch instead of
re-prompting (see `gen3-b.js` → `gen3-b2.js`).

The original project closes the loop with GRPO updates on Qwen. This repo
implements everything around that update step and substitutes a
**selection ratchet**: winners of each generation are promoted into the
reference pool, so the next generation is judged against the best of the
last. Plug in an RL trainer (or just an API model in a loop) and the same
harness becomes the reward function.

## Layout

```
render/render.js       sketch.js → PNG in headless Chromium (the "compile gate")
render/harness.html    page shell; collects errors, stops after one draw frame
vendor/                pinned p5 2.x + p5.brush 1.1.4 — no network at render time
prompts/system-prompt.md  strict allowlist prompt (see "Findings" below)
judge/PROTOCOL.md      pairwise judging rules + reward weights
refs/pool.json         hand-rated pool: love / okay / nope + notes
sketches/              every rollout, by generation
out/                   rendered PNGs
```

## Run it locally

```
cd painting-with-code
npm install --legacy-peer-deps
npm install playwright && npx playwright install chromium   # once, ~150MB
node render/render.js sketches/gen3-b2.js out/painting.png
```

Alternatively skip the playwright install and point at any Chrome/Chromium
you already have: `CHROMIUM_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" node render/render.js ...`

Renders use SwiftShader (software GL) and take 30s–2min each in a container;
on real hardware with a GPU they're much faster. Run them serially —
parallel Chromiums starve the CPU and everything times out.

## The loop (as run here)

1. **Generate** — write N sketches against `prompts/system-prompt.md`.
2. **Render** — `render/render.js`; a throw or missing brush.* fails the
   compile gate (reward 0).
3. **Judge** — pairwise per `judge/PROTOCOL.md`: "which is the better
   <subject> watercolour?" against two pool references. No 0–10 scores.
4. **Update** — promote winners to `refs/pool.json` (tier + notes), fold
   the judge's notes into the next generation's sketches, and put any
   durable lesson into the system prompt. Repeat.

## Findings (three generations in)

Mirroring the post's findings, independently reproduced:

- **The allowlist matters.** p5.brush 1.1.4's real API differs from its own
  docs (`bleed` is `fillBleed`; p5 2.x required, not 1.x). A short verified
  allowlist beats API documentation — we hit the exact hallucination trap
  the post describes, on the first sketch.
- **Judge notes must be concrete to be usable.** "Too pale" → "raise fill
  opacity 60%" moved gen2 past gen1 in one step.
- **Progress is non-monotonic.** gen3-a re-introduced pale petals while
  chasing ruffles — the pool ratchet is what stops the drift.
- **Editability pays.** gen3-b's floating stem was fixed with a 15-line
  code edit (`gen3-b2`), not a re-roll. That's the thesis of the project.
- Library gotcha worth knowing: an active `brush.fill` also fills every
  subsequent `spline`/`flowLine` plot — and crashes on 2-point splines.
  `brush.noFill()` before stroke passes.

## Wiring in a real model

Replace step 1 with an API call (system prompt = `prompts/system-prompt.md`,
user prompt = the subject) and step 3 with a vision-model call showing the
rollout PNG plus two pool references. The reward per rollout is
`0.05·compiles + 0.05·(length ≤ 2500 tokens) + 0.90·(pairwise win rate)` —
see `judge/PROTOCOL.md`. For actual RL, that scalar is what GRPO consumes;
for API-only self-improvement, the ratchet above already works.
