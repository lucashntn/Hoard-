# HOARD

You are a dragon. Your gold hoard is your health, your size, and your power. Adventurers keep trying to steal it.

Development began **Jan 1, 2027**, after the Asmongold AI Game Jam opened at 00:00 CT. Producer: Lucas Hinton.

This repository is the first playable vertical slice: Night 1, Day 1, then Night 2.

## Play

Desktop browser is the primary target. iPhone Safari landscape is the secondary target.

```bash
npm ci
npm run dev
```

Production build (relative paths, works from an itch.io ZIP or from GitHub Pages under `/Hoard-/`):

```bash
npm run build
npm run preview
```

Preview deploy: GitHub Actions builds `dist/` and publishes it to GitHub Pages.

Query flags:

- `?gl=1` forces the WebGL2 fallback
- `?tier=high|medium|low|ultra` overrides quality
- `?capture=1&scene=night1` freezes a screenshot scene

## Controls

| Action | Desktop | Touch |
| --- | --- | --- |
| Move | WASD | Left stick |
| Claw Rend | Left mouse | CLAW |
| Tail Sweep | Right mouse | SWEEP |
| Molten Breath | Q or Shift | BREATH |
| Hoard Dive | Space | DIVE |
| Bullion Slam | E | SLAM |
| Dragon's Greed | F or R | GREED |
| Pause | Esc | Pause button |

Portrait phones ask you to rotate to landscape.

## Slice contents

Implemented: angled cavern, instanced coin mound, Rapier loose gold, dragon movement and the six moves, gold as health and size, peasants, pilferers, shieldbearers, longbowmen, torch sappers, gild and shatter, thief chase, dawn tally, six starter artifacts, desktop and touch HUD, quality tiers, WebGPU with WebGL2 fallback.

Deferred: Nights 3–7, bosses, the full artifact set, vault carts, lair upgrades, authored music and voice, and the full opening cinematic.

## AI tools used

- **Grok 4.7 (Cursor Cloud Agent):** gameplay code, shaders integration, UI, tests, Blender dragon build script, and documentation assembly.
- Concept art in `docs/concept-art/` was produced earlier in the HOARD design pass with AI image tools and is reference only. It is not shipped inside the game build.
- No ElevenLabs, Suno, or paid asset generation was used in this slice. Placeholder music is synthesized in the Web Audio engine. Sound effects are CC0 Kenney recordings.

## Third-party assets

See [CREDITS.md](CREDITS.md).

## Docs

The game bible lives in [`docs/`](docs/). `docs/bible/DECISIONS.md` overrides conflicting sections.
