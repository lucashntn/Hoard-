# HOARD — Core Brief (shared anchor for every bible agent)
Started Jan 1 2027 00:01 CT (Asmongold AI Game Jam). Producer: Lucas Hinton.

## Pitch
You are a dragon. Your gold hoard IS your health, your size and your power. Adventurers keep trying to steal it. They are making a terrible mistake.

## Pillars
1. Greed vs power: every attack spends gold and shrinks you; reclaiming gold grows you. Constant risk/reward tension (Balatro-like "one more").
2. Aura: badass, epic, spectacular dragon fantasy. Big physics moments (coin avalanches, molten-gold breath, gilded statues).
3. Readable comedy: adventurers with personalities (greedy thieves, cowards, show-offs) create funny, streamable moments — readable visually, no text needed.
4. Surprising polish: juice, sound, lighting, feel far beyond a jam game.

## Known structure (can be refined, with justification)
- Top-down angled 3D camera. Single lair that evolves, plus possible expansions.
- Night = raid (adventurer parties invade, fight, thieves flee with coins you must chase). Day = hoard management: place cursed artifacts in your pile that combine into builds (joker-like synergies), upgrade lair.
- Run = 7 nights, escalating parties, ending with the Dragonslayer King siege. Clear beginning (dragon wakes) and ending (victory or defeat, recap, credits). First clear 30–60 min. Replayability: artifact builds, dragon variants/mutations, harder modes.
- Tech: instanced-coin mound; only flying coins are physics bodies (pooled, capped).

## Hard constraints
- Jam rules: free browser ZIP on itch.io; 30+ min gameplay with clear beginning and ending; trailer 60s+ with 30s+ unedited gameplay; disclose every AI tool; stream-safe; no real people/likeness (incl. Asmongold), no existing IP, no copying WoW/D&D-specific names. Due Jan 28 11:59 PM CT.
- Platform: follow /workspace/hoard-docs/PLATFORM_STRATEGY.md (desktop browser primary at full ambition; iPhone Safari secondary/testing; adaptive quality, never silently downgrade).
- Stack: TypeScript, Three.js (WebGPURenderer w/ WebGL2 fallback), Rapier 3D, Vite, Vitest+Playwright; Blender/GLB; KayKit/Kenney CC0 packs customized; licensed or AI-generated rigged dragon; ElevenLabs + Sonniss SFX, Suno music.
- Scope: 28 days, AI-assisted small team. Every section must include cut lines.

## Collaboration protocol
Each specialist writes their section to /workspace/hoard-docs/bible/<NN>_<section>.md and concept art to /workspace/hoard-docs/concept-art/. Read the other sections in that folder periodically (they appear as others write) and align: reuse the same names for enemies, artifacts, areas, and mechanics. If you invent a shared name (enemy type, artifact, area), add it to /workspace/hoard-docs/bible/GLOSSARY.md (append; don't delete others' entries). Flag conflicts in /workspace/hoard-docs/bible/OPEN_QUESTIONS.md rather than silently diverging.
