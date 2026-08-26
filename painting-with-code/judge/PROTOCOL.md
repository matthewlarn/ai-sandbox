# Pairwise judge protocol

Mirrors the post's reward design: no absolute 0–10 scores (they compress);
every rollout is judged *relative* to references.

## Reward per rollout

| component        | weight | signal                                              |
| ---------------- | ------ | --------------------------------------------------- |
| compile gate     | 0.05   | binary — renders without error AND uses brush.*     |
| length gate      | 0.05   | binary — sketch source ≤ 2,500 tokens               |
| pairwise judge   | 0.90   | fraction of pairwise comparisons won vs. references |

(The post also used HPSv3 at 0.30; we fold that headroom into the pairwise
term since no local human-preference model is available here.)

## Pairwise question

The judge sees the rollout PNG and two references sampled from
`refs/pool.json` (love tier preferred) and answers one question per pair:

> Which of these is the better <subject> watercolour?

Nothing else. No rubric of sub-qualities — the post showed five quality
judges correlate at ρ 0.85–0.95 and collapse into one signal anyway.

Tie-breakers, only when genuinely torn:
1. Does it read as *paint* (layered translucent washes, bled edges) rather
   than clip-art (flat fills, regular shapes)?
2. Does it read as the subject at arm's length?

## Reference pool

`refs/pool.json` — every entry: `{ "file", "prompt", "tier", "source" }`
with tier ∈ `love | okay | nope`. Winners of a round may be promoted into
the pool, so later rounds are judged against the best of earlier rounds —
the ratchet that replaces the GRPO update in this API-less setting.
