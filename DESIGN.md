# Saturn Down — Design System

Extracted from `saturn-down-jmacks-journey.html`. Use this for any new Saturn Down game/page so everything feels like one universe: **dive-bar gig poster meets neon arcade cabinet.**

## Vibe

- Dirtbag glam rock, self-aware, comedic peril, "one night only" energy.
- Chunky pixel-art-adjacent canvas primitives, not smooth vector polish.
- Everything looks slightly cheap and handmade on purpose — that's the charm.

## Color palette

**Backgrounds (near-black purple/wine, never pure black except canvas):**
| Token | Hex | Use |
|---|---|---|
| bg-void | `#0b0710` | page/body base |
| bg-plum | `#17081f` → `#0d0512` | HUD gradient, panels |
| bg-wall | `#3a2c3f` | room backgrounds |
| bg-floor | `#5c4a33` | ground/floor fills |

**Accent gradients (radial, moody stage-light glow):**
- Purple bloom: `radial-gradient(1200px 600px at 50% -10%, #2a0f3a 0%, transparent 60%)`
- Red/amber bloom: `radial-gradient(900px 500px at 50% 115%, #3a0f14 0%, transparent 55%)`

**Signal colors (pick from this set only — each color has one job):**
| Color | Hex | Meaning |
|---|---|---|
| Gold | `#ffd24a` | score, primary title glow, warnings |
| Hot pink | `#ff5aa0` | title fill, danger accents, stage lighting |
| Violet | `#b78be0` | secondary UI text, level names |
| Cyan | `#8fe3ff` | tips, HUD extras, informational |
| Green | `#7dffa1` | success, pickups, health-positive, "go" prompts |
| Red | `#ff5a5a` | damage popups, death text |
| Cream | `#e8ddc8` | body/base text on dark |
| Muted lavender-gray | `#8a7aa0` | footer, deemphasized captions |

Rule: **one accent color per semantic meaning**, reused everywhere (gold=score/reward, green=safe/success, red=damage, pink=brand/stage, cyan=info, violet=secondary label).

## Typography

- **Display/headline:** `Impact, "Arial Black", sans-serif` — bold, condensed, poster-style. Used for titles, HUD numbers, big call-outs. Often doubled with a 3px offset shadow-copy in a second color (see `drawMenu`'s "SATURN DOWN" title stacking pink over gold).
- **Body/UI/monospace:** `"Courier New", monospace` — used for marquee text, tips, flavor lines, subtitles. Gives it a ticket-stub/typewriter feel.
- Letter-spacing `.15em`–`.35em` + uppercase on small marquee/footer text for that gig-poster ticker look.
- Text is drawn centered by default (`textAlign: center`, `textBaseline: middle`) via a shared `txt()` helper — keep new UI consistent with that helper's signature: `txt(str, x, y, size, color, align, font)`.

## Chrome / page framing

- Page background: solid void color + two radial gradient blooms (see above), flex-centered content, `overflow: hidden`.
- Canvas/game surface: black background, `3px solid #46265e` border, drop shadow `0 0 60px rgba(160,60,255,.25)` plus an inset warm glow `0 0 12px rgba(255,80,40,.25) inset`. `image-rendering: pixelated`.
- Marquee line above the game: small, uppercase, wide-tracked, violet, framed with `★` bullets and ALL-CAPS gag copy ("one night only", "doors at 8", "no refunds").
- Footer/controls line below: `<kbd>` chips (`#221533` bg, `1px solid #5a3b7d` border, `3px` radius, cream text) joined with `·` separators.

## HUD conventions

- Fixed top strip (`HUD_H`), linear-gradient plum background, single `#5a3b7d` divider line at the bottom edge.
- Score: gold, left-aligned, size ~20.
- Health: heart icons (custom path, not emoji), filled `#ff4d6d` / empty `#3a2a3a`.
- Level name: violet, right-aligned.
- Contextual "extra" info (timer, objective): cyan, centered-ish.

## Motion & feedback language

- **Popup text** floats up and fades (`y -= 34*dt`, alpha fades over ~1.3s) for all hit/score/pickup feedback — never a static toast.
- **Hit flash:** invulnerability blinks the sprite alpha between 1 and 0.35 at ~12 flashes/sec.
- **Screen shake** on hit: small random translate scaled by a decaying `G.shake` value.
- **Throb/pulse:** title and win/lose banners scale in/out via `1 + sin(t*k)*amount` — cheap, constant "alive" feeling on big text.
- **Blinking prompts:** "PRESS ENTER" style CTAs blink via `(time*2|0)%2` — never solid-static call-to-action text.
- **Doubled title text:** draw the same string twice, offset by ~3px, in two accent colors (pink over gold) for a cheap chromatic-aberration/poster-print look.

## Sound design language

- Distorted power-chord riff (sawtooth + square oscillator stacked root+fifth) through a waveshaper distortion + lowpass — the sonic signature. Reuse this synthesis approach for any new music, don't switch to samples.
- Two intensity tiers (`intense` bool): tempo and layering step up for climax moments (boss/finale), not just volume.
- One-shot sfx are synthesized, not sampled: noise bursts (buffer of random values through a filter) for hits/snare/hats, simple oscillator sweeps for pickups/special events.
- Mute is a single global toggle (`M` key), always available.

## Content/copy voice

- Fake tour-poster gag copy: "one night only", "doors at 8", "no refunds", "dignity optional".
- Character/enemy names in ALL CAPS labels above sprites.
- Damage/death messages are punchy exclamations ("TENDERIZED!", "STYLED ON!", "AUTOPILOTED!") — comedic, specific to the hazard, never generic ("You died").
- Section framing follows a poster/zine structure: eyebrow subtitle → big title → one-line goal → control tips, monospace throughout intro screens.

## Sprites / art style

- Everything is drawn from canvas primitives (rects, arcs, rounded-rect helper `rr()`) — no image assets, no external fonts. Keep new characters/props in this primitive style for visual consistency.
- Characters are simple stacked shapes (silhouette blocks for torso/legs, arc for head, flat color fills, minimal shading via a second darker/lighter fill on top).
- Reuse the existing helpers when extending the game: `rr()` for rounded rects, `txt()` for all text, `aabb()` for collision, `rnd()`/`pick()`/`clamp()` for randomness and bounds.

## Applying this system to new pages (landing page, itch.io page, etc.)

- Same body background treatment (void + two radial blooms), same border/glow treatment on any "framed" media element (screenshots, embeds).
- Impact for headlines with the doubled-offset color trick; Courier New for supporting copy and any "meta"/ticket-stub text.
- Stick to the 8-color signal palette above — don't introduce new brand colors without updating this doc.
- Keep the tone: overconfident, self-deprecating, comedic-stakes. No corporate copy.
