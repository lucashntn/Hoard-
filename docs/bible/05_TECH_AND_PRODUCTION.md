# HOARD — 05 Technical Architecture & Production Plan

Owner: Technical Director & Producer. Status: draft v2, Jan 1 2027 (CT), aligned with `01_MECHANICS.md` and `02_ART_DIRECTION.md`. Follows \`00_CORE_BRIEF.md\` and \`PLATFORM_STRATEGY.md\`.
Names come from \`GLOSSARY.md\`: Core Hoard, Loose Gold, Sack Gold, Gilded Statue, Ember Core, Reclaim Window, the Size Tiers, the moveset, the adventurer roster, the bosses, the artifact tags, and the areas (The Gullet, Hoard Chamber, Maw Gate, The Throat, Pickpocket Crawl, Sunken Gallery, Bone Gallery, Coinfall, Treasure Vaults, Dragonslayer's Breach, Siege Terrace).

> Platform rule used throughout: desktop browser is the authoritative, full-ambition target. iPhone Safari is the secondary platform and Lucas's testing device. Every budget below has a desktop column and a mobile column. When mobile can't match desktop, we lower quality on mobile or document the limitation. We never cut the feature.

---

## 0. Verified facts (checked Jan 1 2027)

| Fact | Finding | Source / method |
|---|---|---|
| Three.js version | \`three\` **0.188.0** (r188, released Dec 21 2026) is latest on npm. | npm registry |
| WebGPURenderer fallback | The r188 source says: "By default, the renderer tries to use a WebGPU backend if the browser supports WebGPU. If not, \`WebGPURenderer\` falls back to a WebGL 2 backend." \`forceWebGL: true\` forces WebGL2. Initialization is async (\`await renderer.init()\`). | \`three/src/renderers/webgpu/WebGPURenderer.js\` in 0.188.0 |
| WebGL2 compute | The WebGL2 backend implements compute through transform feedback, with limits: no workgroup grids and no indirect dispatch. So simple GPU particles can run on both backends, but heavy compute should be treated as WebGPU-only eye candy. | \`three/src/renderers/webgl-fallback/WebGLBackend.js\` |
| TSL post nodes in r188 | Bloom, GTAO, SSAO, SSR, SSGI, TRAA/TAAU, SMAA, FXAA, DoF, Godrays, MotionBlur, LUT3D, Film, Outline, FSR1 upscaler, and more ship in \`examples/jsm/tsl/display\`. | package listing |
| iOS Safari WebGPU | On by default since **Safari 26 / iOS 26**. Every iOS browser uses WebKit, so Chrome on iOS follows Safari. Devices that can't update to iOS 26 never get WebGPU. Mobile GPUs report tighter limits. | threejsresources.com WebGPU browser support (updated Dec 2026) |
| Desktop WebGPU | On by default in Chrome/Edge (113+), Firefox Windows (141+), Safari 26 on macOS. Firefox on Linux falls back to WebGL2. | same |
| Rapier JS | \`@dimforge/rapier3d\` **0.21.0**. Its WASM file is **3.08 MB raw, 1.17 MB gzip**. The \`-compat\` build inlines the WASM as base64, so its JS is 4.34 MB. Use the non-compat build with Vite, which emits the WASM as a separate file. Init took about 66 ms on the box. | downloaded npm tarballs and measured |
| Rapier performance | Box benchmark (Node 24, single thread), coin-like dynamic cylinders with CCD: **300 bodies 0.66 ms/step, 800 bodies 1.94 ms/step, 2,000 bodies 7.9 ms/step**. An iPhone is plausibly 2–4× slower per core (estimate, not measured). | local benchmark |
| itch.io HTML5 ZIP | Must contain \`index.html\`. **≤ 1,000 files**, **≤ 500 MB extracted**, **≤ 200 MB per file**, paths ≤ 240 chars, case-sensitive UTF-8 names, relative paths. "Mobile Friendly" embed option exists. | itch.io/docs/creators/html5 |
| Jam ZIP rules | One free standalone ZIP on a public itch.io page. **≤ 512 MiB compressed, ≤ 2 GiB unpacked, ≤ 10,000 entries, ≤ 512 MiB per file**, stored or Deflate only, no nested archives or passwords. Browser games must include the playable export. The ZIP must stay unchanged after submission because it's fingerprinted. Trailer ≥ 60 s with ≥ 30 s unedited gameplay. Keep dated proof of work. Disclose all AI tools and third-party assets. | jam site rules text saved in /workspace/agji (info.txt, faq.txt) |
| Consequence | The **itch.io HTML5 limits are the binding ones** (1,000 files, 500 MB extracted). Build to those. | — |
| Other versions | Vite 8.4.6, Vitest 5.1.2, @playwright/test 1.66.1, TypeScript 7.1.2 (native compiler), @gltf-transform/cli 4.5.1. Blender is installed on the box. | npm registry, box |

---

## 1. Architecture

### 1.1 Stack (pinned exact versions in package-lock)

| Layer | Choice | Notes |
|---|---|---|
| Language | TypeScript 7.1.x, \`strict: true\` | If TS 7 breaks a tool in week 1, fall back to the latest 5.x/6.x line. That's a dev-only change. |
| Renderer | Three.js 0.188 \`three/webgpu\` + TSL node materials | One codebase for WebGPU and WebGL2. Write all custom shading in TSL, never raw GLSL, so both backends work. |
| Physics | \`@dimforge/rapier3d\` 0.21.0 | Loaded lazily/async during the loading screen. |
| Build | Vite 8 | \`base: './'\` so the build works from itch.io's iframe path and any preview subpath. |
| UI/HUD | DOM + CSS overlay (HTML/CSS), not canvas UI | Responsive by nature, crisp text on Retina, easy touch targets, easy to restyle per platform. |
| Audio | Custom Web Audio engine (see §6) | Howler is optional and not needed. |
| Tests | Vitest 5 (unit/sim), Playwright 1.66 (browser, desktop + WebKit mobile emulation) | |
| Assets | Blender (installed on box) → GLB → gltf-transform (meshopt + KTX2) | |
| VCS/CI | Git + GitHub (\`lucashntn\`), GitHub Actions | |

### 1.2 Project structure

\`\`\`
hoard/
  index.html
  public/                 # decoders (basis/, meshopt), fonts, manifest
  src/
    main.ts               # boot, capability detection, loading
    core/                 # loop, fixed-step clock, events, RNG (seeded), pools, ids
    game/                 # run state machine, day/night flow, save
    sim/                  # pure gameplay simulation (no Three.js imports)
      dragon/  enemies/  gold/  artifacts/  lair/  waves/  ai/
    physics/              # Rapier world wrapper, collision groups, queries
    render/               # renderer bootstrap, quality tiers, camera rig, lighting, post
      coins/              # mound instancing, physics-coin rendering, dragon gold shell
      vfx/                # particles, decals, molten breath, gild shader
    anim/                 # mixers, dragon procedural layers, retarget maps
    audio/                # engine, buses, music director, coin synth/sampler
    input/                # action map, keyboard/mouse, gamepad, touch
    ui/                   # HUD, menus, day screen, responsive layouts
    platform/             # device detection, storage, fullscreen, visibility
    debug/                # dev panel, perf overlay, capture hooks (?capture=1)
    data/                 # JSON/TS data: enemies, waves, artifacts, upgrades, tuning
  assets-src/             # Blender .blend, raw textures/audio (Git LFS or kept out of the build)
  tools/                  # asset pipeline scripts, screenshot runner, zip packager, validators
  tests/unit/  tests/e2e/  tests/screens/
\`\`\`

Rule: \`sim/\` never imports Three.js or the DOM. That keeps gameplay deterministic, unit-testable in Vitest, and replayable from an input log, which matters for balance and for reproducing bugs Lucas reports from his phone.

### 1.3 Game loop and fixed-step physics

- **Fixed simulation step: 60 Hz** (\`dt = 1/60\`), with an accumulator. Cap at 5 steps per frame to avoid the spiral of death after a tab stall. Rendering interpolates between the previous and current sim state (alpha), so 120 Hz desktop displays and uneven mobile frame pacing still look smooth.
- Order per sim step: input sampling → player intent → AI decisions (staggered: expensive path/target updates for 1/4 of enemies per step) → movement → Rapier \`world.step()\` → contact/sensor events → combat resolution → gold economy (Core/Loose/Sack transfers) → coin lifecycle (spawn, settle, merge, reclaim expiry) → animation state → events to audio/VFX/UI.
- Rapier runs at the same 60 Hz. CCD is on for fast coins and projectiles only.
- Rendering: \`renderer.setAnimationLoop\`. On 120 Hz screens, render every frame with interpolation. Simulation stays at 60 Hz.
- Pause on \`visibilitychange\` (phone lock, tab switch). Resume the audio context on the next user gesture.
- **Seeded RNG** for waves, artifact offers and AI quirks, so a run can be replayed and daily seeds are possible later.

### 1.4 Entity pattern

Use a **lightweight data-oriented entity store**, not a framework: typed arrays / arrays of structs per component (Transform, Velocity, Health-as-gold, AI state, Anim state, Render handle), entities as integer ids with a free list, and systems as plain functions. Reasons: a few hundred entities at most (≤ 60 adventurers on screen even in the Night 7 siege, plus coins handled separately), no dependency risk, and easy pooling.
- Rendering objects (Three.js \`Object3D\`, mixers) live in a parallel table keyed by entity id.
- Rapier bodies are referenced by handle.
- Adventurers of the same archetype share one skeleton asset and are cloned with \`SkeletonUtils.clone\`. Use per-instance tint/material variants for readability.

### 1.5 Scene and level management

- One persistent **Lair scene** (The Gullet) built from modular GLB kits. Areas unlock by night: Pickpocket Crawl (Night 2), Sunken Gallery (Night 3), Bone Gallery and Treasure Vaults (Night 4+), Dragonslayer's Breach (Night 7). Locked areas are present but sealed, so unlocking is a state change (remove gate, enable nav, swap lighting), not a load.
- Static geometry is merged per material and per area chunk. Repeated props (pillars, braziers, bones, rubble) use \`InstancedMesh\`.
- Navigation: a grid/flow-field over the walkable floor (built offline from the level, stored as a small binary). Adventurers follow flow fields toward the Central Mound, the dragon, or a Cave Mouth. This is cheaper and more predictable than per-agent pathfinding, and it handles many agents.
- Camera (per `02_ART_DIRECTION.md` §9): perspective camera, FOV 44° desktop / 48° mobile, fixed 52° downward pitch, critically damped follow with a 15% pull toward the Central Mound and 10% look-ahead toward the aim cursor (desktop) or movement vector (mobile). Camera distance grows with Size Tier. During the Day Phase the camera eases to a 38° pitch orbit around the Central Mound and Mound Pedestals. Trauma-based screen shake with the art caps, plus hit-stop per the mechanics timings. Trauma-based screen shake, hit-stop on big impacts (Bullion Slam, statue shatters).
- Cinematics (wake-up intro, night transitions, finale) are camera splines plus scripted events on the same scene, not separate levels.

### 1.6 Game state machine

\`\`\`
Boot → Loading → Title ─┬→ New Run → Intro (dragon wakes)
                       ├→ Continue (save)
                       └→ Settings / Credits / Bounty Rank select
Intro → Day(0 tutorial-lite) → Night 1 → Dawn Tally → Day 1 → Night 2 → … → Night 7 (Dragonslayer King, 3 phases)
Night → Defeat (The Hoard Falls) → Recap → Credits → Title
Night 7 cleared → Victory → "Claim Victory" or "Stay Greedy (Night 8+ Endless)" → Recap → Credits → Title (unlock Bounty Ranks, variants, Dragon Scales meta-currency)
Any gameplay state ⇄ Paused (overlay: resume, settings, quit to title)
\`\`\`
- Implemented as a hierarchical state machine with explicit enter/exit hooks. Transitions run day/night lighting blends, music changes and autosave.
- Sub-states inside Night: Wave Intro → Combat → Wave Clear → (boss intro) → Night End.
- Day sub-states: Tally → Artifact offer/shop → Pedestal placement → Lair Upgrades → Scout Report → Start Night.

### 1.7 Save data

- \`localStorage\` for small data (settings, meta-progression: unlocked Bounty Ranks, dragon variants, stats). \`IndexedDB\` if saves grow past ~1 MB. Both work in iOS Safari. Note that Safari can evict storage for sites not used for 7 days, which is fine for a jam.
- Save format: JSON with \`version\` and a migration chain. Contents: run seed, night index, Core Hoard, artifacts and pedestal slots, lair upgrades, variant, Bounty Rank, day/night phase.
- Autosave at every phase boundary (dawn, night start) and on pause. Mid-night resume is optional (cut line: resume from the start of the current night).
- Settings saved separately: quality tier/override, volumes, screen shake, control layout, handedness for touch.

### 1.8 Input abstraction

- **Actions, not keys.** Gameplay reads an action state: \`move\` (vec2), \`aim\` (vec2 or world point), \`claw\`, \`tailSweep\`, \`moltenBreath\`, \`hoardDive\`, \`bullionSlam\`, \`dragonsGreed\`, \`interact/confirm\`, \`pause\`, \`cameraZoom\`. Bindings live in a remappable table.
- **Keyboard/mouse (primary desktop), per `01_MECHANICS.md` §3.2:** WASD move (camera-relative). Mouse cursor raycast on the cavern floor aims. LMB Claw Rend (hold for combo), RMB Tail Sweep, Q or Shift Molten Breath (hold, toggle option), Space Hoard Dive (toward cursor; double-tap on the mound to ambush), E Bullion Slam, F or R Dragon's Greed (hold), Esc pause, Tab quick artifact inspect. `02_ART_DIRECTION.md` §8 lists a different desktop hotbar mapping; flagged in OPEN_QUESTIONS. The input layer is data-driven, so either mapping is a config change.
- **Gamepad (per mechanics §3.2):** left stick move, right stick aim (falls back to left stick direction), X/Square or RB Claw Rend, B/Circle Tail Sweep, RT Molten Breath, A/Cross Hoard Dive, Y/Triangle Bullion Slam, LT Dragon's Greed, Start/Select pause. Detected through the Gamepad API, with prompts switching automatically.
- **Touch (per mechanics §3.2 and art §8):** floating virtual stick in the left 40% zone (appears where the thumb lands), six ability buttons in a right-thumb arc (large Claw, Slam, plus Breath, Sweep, Dive, Greed) with gold-cost pills and radial cooldowns. Aim assist picks the best target in the facing cone (nearest threat, then fleeing Pilferer), with a drag-to-aim option on hold for directional moves. Buttons show gold cost and cooldown. Minimum touch target 44 pt (art asks for ≥ 56 px buttons). Respect safe-area insets (notch, Dynamic Island) in landscape. Multi-touch via Pointer Events. Prevent Safari gestures: \`touch-action: none\`, no double-tap zoom, no pull-to-refresh.
- Input device is detected live, and the HUD swaps prompts (key glyphs ↔ touch buttons ↔ gamepad glyphs).
- Portrait phones get a "rotate to landscape" prompt for gameplay. Menus work in both orientations.

---

## 2. Rendering

### 2.1 WebGPU / WebGL2 path

- Create \`new THREE.WebGPURenderer({ antialias: tierAllowsMSAA })\`, \`await renderer.init()\`. It picks WebGPU when available and falls back to WebGL2 automatically. \`?gl=1\` forces WebGL2 for testing the fallback.
- All materials are TSL node materials (\`MeshStandardNodeMaterial\`/\`MeshPhysicalNodeMaterial\`), so gold, gilding, molten breath and mound shaders compile to WGSL or GLSL from one source.
- Detect and log the backend, and show it in the debug overlay. QA runs every screenshot scene on both backends.
- `02_ART_DIRECTION.md` §10 assumes iPhone Safari runs WebGL2. On iOS 26 the iPhone 14 Pro has WebGPU on by default, so it will usually run the WebGPU backend; older iOS falls back to WebGL2. Tiers are chosen by measured performance, not by backend.
- Feature parity rule: gameplay-relevant visuals must work on WebGL2. WebGPU-only extras (large compute particle counts, SSGI) are additive fidelity on top, never required to read the game.

### 2.2 Instancing and batching

- Coins: instanced (see §3). Repeated props: \`InstancedMesh\`. Static chunks merged.
- Adventurers: \`SkinnedMesh\` per character. Target ≤ 60 skinned characters visible. Share geometry and skeleton data, and use animation LOD (update distant mixers at 30 Hz or 15 Hz).
- Particles: instanced quads / mesh particles, GPU-updated where supported.

### 2.3 LOD

- Three LOD levels for environment props and the dragon. Use r188's LOD crossfade (\`lodDither\`) to avoid popping.
- Coin LOD: full coin mesh near the camera, simplified disc further out, and the mound's base shell carries the look at distance (see §3).
- Dragon Size Tiers change scale continuously with Core Hoard. LODs are authored once and scaled.

### 2.4 Lighting and shadows

- The look from the concept art: dark blue-black cavern, warm torch/brazier pools, the gold pile as the brightest warm source, cool moonlight from the Maw Gate, glowing gems and artifacts in the pile, molten orange veins.
- Static cave lighting is **baked in Blender** to lightmaps (KTX2) or vertex colors, plus an environment/irradiance setup. The gold uses art's custom studio-cavern IBL (`PMREMGenerator`) so metal never renders black.
- Rig follows `02_ART_DIRECTION.md` §4: cool directional key (moonlight, warm amber by day), hero point light above the Central Mound whose intensity and radius scale with Core Hoard, pooled torch lights, dragon chest light (crimson at Ember Core), Cave Mouth rim lights, hemisphere fill. Molten Veins use `MoltenGoldMat` emissive plus bounce.
- Per-night color script (art §2) is driven by grading and light colors per night and boss phase, including the Phase 3 dawn shaft through the cracked ceiling. That gives rich lighting almost for free on every platform.
- Dynamic lights are budgeted: the dragon's gold glow, Molten Breath, explosions, the boss's weapon glow, and a few flickering braziers. Desktop Ultra allows more simultaneous dynamic lights; lower tiers keep the most important ones and fake the rest with emissive sprites.
- Shadows: one shadow-casting directional/spot "key" (moonlight or cavern key) plus the dragon contact shadow. Torch shadows are baked. Desktop Ultra: 4096 shadow map with soft filtering (PCSS-like). High: 2048. Medium: 1024. Low: blob/contact shadows only.
- Gold rendering: physical material with high metalness, low roughness variation, a detail normal for coin relief, and environment reflections. Bake a cave cubemap (plus a gold-tinted variant) for reflections. Optional SSR on desktop Ultra.

### 2.5 Post-processing (TSL \`PostProcessing\`)

| Effect | Ultra (desktop) | High (desktop default) | Medium | Low (mobile fallback) |
|---|---|---|---|---|
| HDR bloom (gold, breath, gems) | yes, high quality | yes | yes, half-res | yes, quarter-res |
| Ambient occlusion (GTAO) | yes | yes, half-res | SSAO low | off |
| Anti-aliasing | TRAA or MSAA 4x + SMAA | SMAA | FXAA | FXAA |
| Screen-space reflections | optional | off | off | off |
| Godrays from Maw Gate | yes | yes | cheap | off |
| Color grading LUT, vignette, film grain | yes | yes | yes | LUT only |
| Depth of field (cinematics, day screen) | yes | yes | off | off |
| Heat distortion for molten breath | yes | yes | yes | simplified |
| Motion blur (slams, avalanches) | optional | off | off | off |

Hit flashes, gild shimmer and damage vignettes are cheap full-screen passes kept on all tiers. Tone mapping is ACES Filmic (exposure 1.08) with selective bloom (threshold 1.05) per art §4. Per-night mood uses lift/gamma/gain grading. The vignette tightens and pulses crimson below 150 Core Hoard or when a Pilferer nears a Cave Mouth.

### 2.6 Adaptive quality tiers and runtime scaling

- **Tiers:** Ultra, High, Medium, Low. Each tier sets resolution scale, shadow size, coin budgets (§3), particle caps, dynamic light count, post stack, texture size variant and animation LOD distances.
- **Initial tier selection:** backend (WebGPU/WebGL2), GPU adapter info where exposed, \`deviceMemory\`/\`hardwareConcurrency\` where exposed, touch capability, and screen DPR. Desktop defaults to High (Ultra if the benchmark passes). iPhone defaults to Medium. The player can override in Settings, and the override is saved.
- **Startup benchmark:** render a 2-second scripted flyover of the Hoard Chamber behind the loading screen and measure frame time. Pick the tier from the result.
- **Runtime dynamic resolution:** track a rolling median frame time. If it's above target for 1.5 s, drop resolution scale by 0.05–0.1 (floor 0.6 on desktop, 0.5 on mobile). If there's headroom for 5 s, step back up. Only after resolution hits the floor does the scaler reduce particle caps and shadow size within the tier. It never changes gameplay values (coin gold amounts, enemy counts, timings).
- Target frame rates: desktop 60 fps (120 Hz displays render interpolated frames). iPhone 14 Pro 60 fps at Medium, with 30 fps accepted only as a documented fallback on Low.
- Upscaling: render at the scaled resolution and upscale with the TSL FSR1 node on tiers that use dynamic resolution.

---

## 3. The coin system

Three representations of gold, all driven by one authoritative economy in \`sim/gold\`:

1. **Core Hoard** (the mound and the gold on the dragon's scales): rendered as an instanced mound plus a dragon gold shell. No physics bodies.
2. **Loose Gold**: individual physics coins (Rapier dynamic bodies), pooled and capped. Includes coins sprayed by attacks, knocked off by hits, and erupted from shattered Gilded Statues.
3. **Sack Gold**: carried by Pilferers and Vault Carts. Rendered as a bulging sack that grows with its contents, with a few coins spilling from the top. No loose bodies until the sack bursts.

Gold value is never tied to the number of rendered coins. Each physics coin carries a value, and the mound's look is derived from Core Hoard. So lowering visual budgets on mobile changes density, not the economy.

### 3.1 Instanced mound

- **Base shape:** a dome/cone heightfield mesh (the "shell") whose radius and height are functions of Core Hoard, fitted to the Size Tier curve (Hatchling small heap → Calamity mountain that the dragon is half-buried in, as in the hoard chamber concept).
- **Surface coins:** instanced coins (art: 8-sided beveled cylinders, 16 tris, plus chalices, crowns, ingots and gems mixed in) placed on the shell by a precomputed blue-noise distribution in shell UV space. Each instance stores its shell coordinate and a random rotation. A vertex-stage TSL function maps shell coordinates to world position using the current mound profile, so growth and shrink are uniform updates, with no per-coin CPU work.
- **Coin mesh:** low-poly cylinder with a ridged rim (about 24–40 tris), 2–3 shape variants (coin, goblet/gem as rare instances mixed in for richness, matching the concept art's goblets and gems).
- **Embedded treasures:** artifacts placed on Mound Pedestals and gems half-buried in the pile are separate props anchored to shell coordinates, so they ride the mound as it grows.
- **Deformation:** a small set of deformation "events" (≤ 16) stored in a uniform array: scoop dents where Pilferers or the Vault Cart dig, the crater of a Hoard Dive, the impact ring of a Bullion Slam, the shove path of the Iron Quartermaster's Siege Plow, and slump toward The Coinfall. Each event has position, radius, depth and age. The shell and surface coins are displaced in the vertex shader, and dents heal over time as gold settles. Growth/shrink is smoothed (critically damped spring) so spending gold visibly drains the pile.
- **Coinfall:** coins knocked into the chasm become physics coins that fall out of play. The upgrade that recovers them is a gameplay rule, and visually a glint trail back up.
- **Dragon gold shell:** the concept art shows gold coins fused to the dragon's scales and wings. Implement this as instanced coins attached to dragon bones (skinning-aware attachment points) or a shader layer of coin shapes on the scales. Density follows Core Hoard and drops to bare scales in the Hatchling / Naked Lizard state, exposing the Ember Core glow.

### 3.2 Physics coins (Loose Gold)

- **Pool:** pre-created Rapier bodies and render instances. Inactive coins are disabled (sleeping, collider disabled) rather than destroyed.
- **Denominations (from `01_MECHANICS.md` §2.1):** Loose Gold bundles into Small Coin (1g), Gold Sovereign (5g), Heavy Ingot (25g) and Bullion Bar (100g). Each physics body carries its denomination's value, so large gold amounts need few bodies and the economy is identical on every tier. Lower tiers bundle more aggressively (bigger denominations) instead of dropping value.
- **Damage scatter:** a hit knocks `GoldLost` off the dragon; 70% becomes Loose Gold arcing 3–7 m away and 30% is vaporized (sparks). 0.30 s i-frames against chip damage.
- **Spawn:** attacks, hits, statue shatters and sack bursts request N coins with launch velocities. If the pool is full, the request converts the overflow into value directly credited or into a shader-only burst of non-physics "sparkle coins" (instanced, ballistic on the GPU/CPU without collisions), so the spectacle stays big while the simulation stays bounded.
- **Collision groups:** coins collide with the floor, walls, props, the mound shell collider and each other. Coins do **not** physically push characters. Adventurers react to coins through gameplay triggers (Pitchfork Peasants tripping over coin piles is a trigger volume check, not rigid-body contact).
- **Mound collider:** a simplified cone/dome collider updated only when the mound size changes meaningfully.
- **Settling and merging:** a coin merges back when it is sleeping or slow for ~0.5 s **and** it's on or near the mound, or when the dragon walks over it, or when Dragon's Greed vacuums it. On merge: play a small sink-and-glint animation (shader), credit its value to Core Hoard, and return it to the pool.
- **Reclaim Window (14 s):** Loose Gold on the floor stays collectable for 14 s, then cools and sinks (shader fade plus a wisp), and its value is lost unless design decides otherwise. The timer is shown by the coin's glow cooling from bright gold to dull.
- **Pickup:** the dragon passively absorbs Loose Gold within `1.35 × hitbox radius`. Dragon's Greed pulls from up to 11 m (16.5 m upgraded). In the last 3 s of the Reclaim Window, coins flicker dull bronze before sinking.
- **Pilferer pickup:** Loose Gold inside a Pilferer's reach is removed from the floor and added to Sack Gold (15 g/s, sack capacity 60/90/130 g by night). Sack Pop returns 110% of stolen gold as Loose Gold.
- **Rendering physics coins:** one \`InstancedMesh\` for all active physics coins, matrices written from Rapier each frame (interpolated).

### 3.3 Budgets per quality tier

| Budget | Ultra (desktop) | High (desktop default) | Medium (iPhone default) | Low |
|---|---|---|---|---|
| Surface instanced coins on mound | 40,000 | 24,000 | 8,000 | 3,000 |
| Dragon gold-shell coins / props | 6,000 | 4,000 | 1,500 | 600 |
| Physics Loose Gold bodies (cap) | 1,200 | 800 | 350 | 150 |
| Sparkle (non-physics) coins in bursts | 4,000 | 2,500 | 1,000 | 400 |
| Coin mesh tris (near LOD) | 40 | 40 | 24 | 16 |
| Rapier step estimate for physics coins (box benchmark, desktop-class CPU) | ~3 ms (interpolated) | 1.9 ms | ~0.7 ms | ~0.5 ms |

Measured on the box: 300 bodies 0.66 ms, 800 bodies 1.94 ms, 2,000 bodies 7.9 ms per step. These are starting values to tune on real hardware in week 1.

Comparison with teammates: `01_MECHANICS.md` cites illustrative caps of 350 desktop / 120 mobile, and `02_ART_DIRECTION.md` §10 lists 5,000–6,000 mound instances on desktop and physics caps of 300 / 150 / 75. The art mound counts would look sparse next to the concept art, where the pile reads as tens of thousands of coins. Instanced 16-tri coins are cheap (40,000 coins ≈ 640k triangles, one draw call), so desktop can afford far more. Proposal: treat art's numbers as floors, use the table above, and confirm by screenshot comparison in week 1. Denominations keep the economy identical regardless of caps.

### 3.4 Coin Avalanche and Bullion Slam

The avalanche in the concept art (a wave of gold pouring off the mound and sweeping adventurers away) is a hero moment. Build it as: a mound deformation wave (vertex shader) + a burst of physics coins at the front (within the cap) + a dense sparkle-coin layer for volume + a shockwave gameplay effect (knockback, damage, statue shatter) + dust and gold-glitter particles + camera shake and hit-stop + the audio avalanche cue. Mobile lowers the physics and sparkle counts but keeps the wave, the shockwave and the sound, so the moment reads the same.

---

## 4. Asset pipeline

### 4.1 Flow

\`\`\`
Blender (.blend)  →  export glTF/GLB (apply transforms, +Y up, meters)
   →  tools/assets: gltf-transform
        dedup, prune, weld, resample animations,
        meshopt compression (EXT_meshopt_compression) for geometry and animation,
        texture resize per variant, KTX2 encode (UASTC for normals, ETC1S for color/ORM),
        LODs generated with meshoptimizer simplifier where useful
   →  public/assets/{desktop|mobile}/ + manifest.json (hashes for cache busting)
\`\`\`

- **meshopt over Draco** as the default: fast decode, good for animation data, small decoder. Draco stays an option for large static meshes if it wins on size in testing.
- **KTX2/Basis** textures are transcoded at load to the GPU's native compressed format (ASTC on Apple GPUs, BC7 on desktop), which cuts GPU memory a lot compared with PNG/JPEG. The basis transcoder ships in \`public/\`.
- Two texture variants: desktop (up to 2048, some 4096 for the dragon and mound detail) and mobile (1024–2048). Chosen by tier at load.
- Audio: source WAV → Opus in WebM/Ogg plus AAC in MP4 fallback for Safari if needed (Safari supports Opus in newer versions; verify on the iPhone in week 1). Music as streamed tracks, SFX as decoded buffers.

### 4.2 Characters and animation

- **Adventurers:** KayKit (CC0) rigged and animated characters as the base, customized in Blender: proportions, armor, helmets, palette, and added props (tower shield, keg, banner, harpoon, sacks, loot cart) to match the roster concept art. KayKit's shared rig means one animation set can drive all humanoids.
- **Retargeting:** do it **offline in Blender** (bone-name mapping + constraints, bake to the target rig), and export baked clips in the GLB. Avoid runtime retargeting. Three's \`SkeletonUtils.retargetClip\` exists if a runtime fallback is ever needed. Keep one canonical humanoid bone naming scheme.
- **Animation set per adventurer:** idle, walk, run, attack variations, block, hit react, flee (comic, panicked), steal/stuff sack, trip, gilded freeze, death/knockback, personality idles (show-off pose for the Sunblade Champion, Banner Marshal planting).
- **Dragon:** the riskiest asset. Plan A: a licensed rigged and animated dragon with commercial rights, customized (horns, spines, gold-fused scales). Plan B: AI-generated mesh (Meshy/Tripo) cleaned and rigged in Blender with a spine chain, neck, jaw, four legs, wings and tail. Either way the dragon needs: idle breathing, walk, run, claw combo (3 hits), bite, tail sweep, breath (jaw open loop), dive (submerge/emerge), slam (leap/land), roar/inhale, hurt, death, sleep/wake.
- **Procedural layers on the dragon:** look-at for head and neck toward aim, tail sway, wing fold by tier, banking into turns, and size scaling. These add life cheaply and hide limited clip counts.
- **Gilded Statue:** reuse the enemy's current pose, freeze the mixer, and blend the material to gold (TSL), with a crack overlay as it nears shattering.
- **Size Tiers:** one dragon model scaled continuously, with tier-based changes (gold shell density, glow, camera zoom). No separate meshes per tier unless art decides the silhouette must change (for example bigger horns). If so, use blend shapes or swapped parts.

### 4.3 Loading and bundle-size budgets

| Item | Budget (compressed transfer) |
|---|---|
| JS (three WebGPU build + game code), gzip | ≤ 1.0 MB |
| Rapier WASM, gzip | ~1.2 MB (measured 1.17 MB) |
| Decoders (basis, meshopt) | ≤ 0.3 MB |
| First playable load (Night 1 assets: lair core, dragon, 3–4 enemy types, core SFX) | ≤ 15 MB desktop, ≤ 10 MB mobile |
| Full game assets | ≤ 120 MB desktop variant, ≤ 60 MB mobile variant. Art targets a < 45 MB compressed ZIP overall; aim for that. |
| File count in ZIP | ≤ 600 (itch HTML5 limit is 1,000) |

- Loading strategy: boot shell + loading screen first. Load Rapier and the renderer in parallel. Load Night 1 content, then stream later-night content (new enemy types, bosses, unlocked areas) in the background during Day phases.
- Use content-hashed filenames and let the host cache. Show real progress.
- Mobile load target: first interaction within ~8 s on LTE, faster on Wi-Fi.

---

## 6. Audio engine

- **Core:** Web Audio API, one \`AudioContext\`, unlocked on the first tap/click (required on iOS). Handle \`interrupted\` state on iOS (calls, Siri) by resuming on the next gesture.
- **Bus graph:** Master → { Music, SFX, Ambience, UI, Voice/Barks }, each with gain and optional compressor. Master limiter to prevent clipping during avalanches. Settings sliders per bus.
- **SFX pooling and voice limits:** per-sound concurrency caps and priority stealing, so 200 coin hits don't blow out the mix. Distance attenuation and stereo panning by screen position (top-down), full 3D panner only where it helps.
- **Coins must sound perfect:** a coin sound bank with many variations (drops, scatters, slides, piles settling), pitch and volume randomized, and **rate limiting plus aggregation**: many coin events in a short window merge into layered "cascade" and "avalanche" beds whose intensity follows the event rate. Big merges get a satisfying shimmer.
- **Adaptive music:** layered stems (base, percussion, danger, boss) mixed by game state: day (calm, greedy), night (combat intensity driven by enemies alive and Core Hoard level), thief chase, low hoard (Naked Lizard tension), boss phases, victory/defeat. Crossfades on bar boundaries.
- **Ducking:** sidechain-like ducking of music under big impacts, roars and the Dragonslayer King's entrance.
- **Barks:** adventurer barks (ElevenLabs voices, no real people) with cooldowns and per-archetype personality lines, spatialized lightly.
- **Single `AudioListener` placement (`DECISIONS.md` #11):** Create one `THREE.AudioListener` owning the single `AudioContext`. Position it near the dragon (oriented to camera horizontal forward + world up) rather than on the high camera, so Size-Tier camera zoom (`16m -> 31m`) never changes combat loudness.
- **Decoded music stem memory (`DECISIONS.md` #11):** Six full 38.4 s stereo night stems require ~88 MB decoded (48 kHz float32). Desktop (`Ultra`/`High`) decodes full synchronized stems into RAM. Mobile (`Medium`/`Low`, iPhone Safari) uses **chunk-scheduled synchronized stem segments** (capped at `<= 25 MB` decoded audio RAM) to prevent iOS Safari memory-pressure kills; gapless looping and codec support on iPhone Safari are verified in Week 1.
- **Mobile:** same engine. Respect the hardware mute switch behavior as best the platform allows, and always offer in-game volume.
- Audio content direction belongs to the audio section (04). This section defines the runtime only.

---

## 7. Performance budgets

| Metric | Desktop (authoritative, 1080p High) | Desktop Ultra (1440p/4K capable) | iPhone 14 Pro Safari (landscape, Medium) |
|---|---|---|---|
| Frame rate | 60 fps, 1% low ≥ 50 | 60 fps | 60 fps, 1% low ≥ 45 (30 fps only on Low, documented) |
| Frame time budget | 16.6 ms | 16.6 ms | 16.6 ms |
| CPU sim + physics | ≤ 5 ms | ≤ 6 ms | ≤ 6 ms |
| Draw calls | ≤ 600 | ≤ 900 | ≤ 300 |
| Triangles per frame | ≤ 4 M | ≤ 8 M | ≤ 1.2 M |
| Shadow maps | 2048–4096 | 4096 | 1024–2048 |
| Dynamic lights | ≤ 12 | ≤ 20 | ≤ 6 |
| GPU memory (textures + buffers) | ≤ 1.5 GB | ≤ 2.5 GB | ≤ 600 MB |
| JS heap | ≤ 700 MB | ≤ 1 GB | ≤ 400 MB |
| Physics coins | 800 (High) / 1,200 (Ultra) | 1,200 | 350 |
| Skinned characters visible | ≤ 60 | ≤ 80 | ≤ 40 (same waves; distant ones use cheaper animation LOD, not fewer enemies) |
| Load to first interaction | ≤ 6 s broadband | ≤ 6 s | ≤ 8 s LTE |

Enemy counts and gameplay are identical across platforms. Mobile budgets reduce rendering cost, not content. If a wave would exceed the mobile character budget visually, use animation LOD and simpler distant shading rather than removing enemies.

Measurement: built-in perf overlay (FPS, frame time graph, draw calls, triangles, physics ms, active coins, tier, backend), plus Playwright traces on desktop Chromium. Real iPhone numbers come from Lucas's device using the overlay, since emulation can't measure GPU performance.

---

## 8. Testing

### 8.1 Unit and simulation tests (Vitest)
- Gold economy: Core/Loose/Sack transfers conserve value except documented losses (Reclaim expiry, escapes, Coinfall).
- Size Tier thresholds and transitions.
- Ability costs and cooldowns; Ember Core defeat condition.
- Artifact effects and tag synergies, data-driven from \`src/data\`.
- Wave definitions for Nights 1–7, including boss phases.
- Coin pool: never exceeds cap; overflow converts correctly; merge rules.
- Save/load round trip and migrations.
- State machine transitions (no illegal jumps).
- Determinism: same seed + same input log → same end state.

### 8.2 Browser tests (Playwright)
- **Desktop projects:** Chromium (WebGPU where the CI GPU/flags allow, otherwise WebGL2), Firefox (WebGL2 or WebGPU), WebKit desktop. Force \`?gl=1\` in one project so the fallback path is always tested.
- **Mobile projects:** WebKit with the iPhone 14 Pro device descriptor, landscape (852×393 CSS px, DPR 3) and portrait (393×852), \`hasTouch: true\`, \`isMobile: true\`. Also a Chromium mobile emulation pass.
- Flows: boot and load, start run, move and attack with keyboard, touch stick and buttons via touchscreen taps, pause, day screen artifact placement, save and reload, rotate prompt in portrait.
- Assert no console errors, no unhandled rejections, WebGL context not lost, and load time under budget.
- Note: Playwright's WebKit is not iOS Safari. Real-device checks by Lucas on the preview URL remain required for mobile validation.

### 8.3 Automated screenshots for the visual-critique loop
- Deterministic **capture scenes** selected by URL: \`?capture=1&scene=<name>&seed=<n>&tier=<tier>&gl=0|1\`. Capture mode freezes time at a scripted moment, fixes the seed, hides the debug overlay and waits for assets.
- Scenes (minimum): title; intro wake; Hoard Chamber day with pedestals; Night 1 raid; Pilferer fleeing with sack; Molten Breath + Gilded Statues; Bullion Slam Coin Avalanche; each Size Tier; The Throat entrance; Coinfall; Night 7 siege; victory recap; defeat; pause/settings; day shop.
- Viewports per scene: **desktop 1920×1080**, **iPhone 14 Pro landscape 852×393 @3x**, **iPhone 14 Pro portrait 393×852 @3x** (menus and rotate prompt).
- Output: \`tests/screens/<date>/<commit>/<scene>__<viewport>__<tier>__<backend>.png\`, plus a contact sheet HTML for quick review.
- Loop: capture → review screenshots against the concept art and a checklist (composition, readability, gold look, lighting, UI overlap, touch target size, text size, clipping, placeholder art) → write critique notes → fix → recapture. Run at least once per working day during the slice and every 1–2 days after.
- Optional regression: pixel diff against approved baselines to catch accidental visual breaks.

---

## 9. CI, preview deploys and release packaging

### 9.1 GitHub Actions on every push
1. Install (npm ci), typecheck, lint.
2. Vitest.
3. Production build (\`vite build\`, \`base: './'\`).
4. Playwright e2e on desktop + mobile emulation, plus screenshot capture (uploaded as workflow artifacts).
5. Size report: JS/WASM gzip sizes, asset totals, file count. Fail if over budget.
6. Deploy preview.

### 9.2 Preview hosting recommendation
**Recommended: Cloudflare Pages connected to the GitHub repo.** Every push to any branch gets a unique preview URL, and \`main\` gets a stable URL. It works with a **private** repo, needs no login to view, serves HTTPS, and handles WASM MIME types correctly. Lucas can open the stable URL on his iPhone after each push.

Alternatives:
- **GitHub Pages:** simplest if the repo is **public**. For a **private** repo, Pages requires a paid plan (Pro/Team), and the published site is still public. Fine technically, but it adds a plan dependency.
- **itch.io draft page:** useful as a final rehearsal of the real submission embed (iframe, click-to-play, mobile friendly flag), but draft pages are only visible to the logged-in owner and itch takes time to process uploads, so it's slower for frequent checks.

Keep previews unlisted. Don't share jam footage in ways the jam rules restrict.

Creating the repo, the host project and any accounts needs Lucas's go-ahead.

### 9.3 Final itch.io ZIP packaging checklist
- [ ] \`npm run build\` produces \`dist/\` with \`index.html\` at the **root** of the ZIP (not inside a folder).
- [ ] All paths relative (\`base: './'\`). No absolute \`/assets/...\` paths.
- [ ] Filenames case-consistent (itch is case-sensitive), UTF-8, paths < 240 chars.
- [ ] Standard ZIP, Deflate/stored, no nested archives, no passwords.
- [ ] ≤ 1,000 files (target ≤ 600), ≤ 500 MB extracted (itch HTML5), ≤ 512 MiB compressed (jam).
- [ ] Include both desktop and mobile asset variants only if needed; otherwise one set with tier-based texture sizes.
- [ ] Decoders (basis, meshopt) included and loading from relative paths.
- [ ] Works offline from the ZIP: no CDN calls, no analytics, no external fonts.
- [ ] Test the uploaded build on the itch page itself: desktop Chrome/Firefox/Edge, iPhone Safari landscape, plus the itch iframe and fullscreen launch.
- [ ] itch embed settings: "Click to launch in fullscreen" or a large embed, **Mobile Friendly** enabled, fullscreen button enabled.
- [ ] Page includes controls for keyboard/mouse, gamepad and touch, estimated playtime, credits, third-party asset licenses (KayKit/Kenney CC0 etc.), and the AI tool disclosure.
- [ ] Upload early (Jan 26–27) because the jam scans uploads and any change triggers a rescan. Record the ZIP's SHA-256.
- [ ] Keep the reviewed ZIP unchanged after submission.

---

## 10. Proof of work and AI disclosure

- All work lives in Git with real commit timestamps from Jan 1 2027 onward. Commit small and often, with meaningful messages. Tag milestones (\`slice-v1\`, \`alpha\`, \`beta\`, \`rc1\`, \`submission\`).
- Keep dated screenshots/exports per milestone (the screenshot loop output doubles as evidence).
- Don't rewrite history or backdate commits.
- **README sections:**
  - Project start: "Development began Jan 1 2027, after the jam opened at 00:00 CT."
  - **AI tools used**, each with what it was used for: code, concept art, 3D generation, textures, sound effects, music, voice barks, writing. Update whenever a new tool is used.
  - **Third-party assets and libraries:** Three.js (MIT), Rapier (Apache-2.0), KayKit/Kenney (CC0), fonts, sound libraries (Sonniss GDC bundle license), dragon model license.
  - Controls, build instructions, known platform limitations.

---

## 11. Risk register

| # | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| 1 | Dragon asset: no good rigged, licensed dragon; AI mesh rigs poorly | High | High | Decide Plan A/B by Day 3. Prototype dragon movement and one attack by Day 4. Stylized look hides rig flaws. Procedural layers add life. |
| 2 | Gold doesn't look like gold (flat, plastic, noisy) | Medium | High | Early material study Day 2–3: environment reflections, bloom threshold, detail normals, coin rim highlights. Compare against concept art in screenshots. |
| 3 | Coin performance on iPhone or weak laptops | Medium | Medium | Instanced mound, pooled capped physics coins, sparkle overflow, tier budgets. Measure on real devices in week 1. |
| 4 | WebGPU vs WebGL2 visual differences | Medium | Medium | TSL only, screenshot both backends, avoid compute-dependent gameplay visuals. |
| 5 | iOS Safari quirks (audio unlock, memory reloads, viewport/safe areas, gesture zoom) | Medium | Medium | Test on Lucas's iPhone from the first preview. Handle audio resume, memory budgets, safe-area CSS. |
| 6 | Scope: 7 nights, 10 archetypes, 3 bosses, 36 artifacts in 28 days | High | High | Vertical slice first. Cut lines (§12). Data-driven content so adding enemies/artifacts is cheap. |
| 7 | 30+ minute requirement not met or pacing drags | Medium | High | Track run length from the first full run (week 2). Tune night length and day decisions. |
| 8 | Trailer underdelivers ($90k of prizes decided on trailers) | Medium | High | Build trailer moments deliberately (avalanche, gilding, mound reveal, king). Capture footage from week 3. |
| 9 | Adventurer AI looks dumb or unreadable | Medium | High | Simple, readable behaviors with strong animation and barks. Flow fields. Playtest weekly. |
| 10 | Asset licensing / IP mistakes | Low | High | Only CC0 or properly licensed assets, license log in README, no existing IP names. |
| 11 | itch.io HTML5 limits (1,000 files / 500 MB) | Low | Medium | Asset manifest keeps file count low; size report in CI. |
| 12 | Preview hosting not set up or private | Medium | Medium | Cloudflare Pages from the repo; fallback public GitHub Pages. Needs Lucas's approval to create. |
| 13 | Toolchain breakage (TS 7, Vite 8 major versions) | Low | Low | Pin exact versions; fall back one major if needed. |
| 14 | Loss of work | Low | High | GitHub remote, frequent pushes. |

---

## 12. 28-day production plan

### Week 1: day by day, ending in the vertical slice (Jan 1–7)

| Day | Date | Goals | Exit check |
|---|---|---|---|
| 1 | Fri Jan 1 | Game bible finished and reconciled. Repo + Vite + TS + Three WebGPURenderer with fallback + Rapier init. Fixed-step loop. Preview deploy pipeline. Placeholder lair floor and angled camera. | Preview URL opens on desktop and iPhone; backend logged. |
| 2 | Sat Jan 2 | Input abstraction (KB/M, gamepad, touch stick + buttons). Dragon placeholder moves. Instanced mound v1 that grows/shrinks with Core Hoard. | Dragon moves on all three input types; mound scales with gold. |
| 3 | Sun Jan 3 | Physics Loose Gold pool, spawn/settle/merge, Reclaim Window. Core Hoard spending on attacks. Dragon asset decision (Plan A/B). Gold material study. | Spend → shrink, reclaim → grow works and feels responsive. |
| 4 | Mon Jan 4 | Enemies: Pitchfork Peasant, Pilferer (steal, sack, flee to Cave Mouth, off-screen arrow, Sack Pop), Shieldbearer, Longbowman. Flow-field navigation. Claw Rend, Tail Sweep. | A thief can steal and escape; chasing and tackling works. |
| 5 | Tue Jan 5 | Molten Breath + Gilded Statues + shatter profit. Dragon's Greed vacuum. Stretch: Hoard Dive, Bullion Slam + Coin Avalanche v1. Hit feedback, screen shake, hit-stop. First audio pass (coins, breath, hits). | Hero moments exist in rough form. |
| 6 | Wed Jan 6 | Night 1 and Night 2 wave scripts, dawn tally, Day screen v1 (starter draft + shop + pedestal placement, 6 artifacts, 1 per tag). HUD desktop + mobile layouts. Quality tiers + dynamic resolution. | Full Night 1 → Day loop playable. |
| 7 | Thu Jan 7 | **Vertical slice**: polish pass, lighting/post, audio mix, screenshot critique loop on all viewports, real iPhone test by Lucas, slice review. | Slice acceptance criteria (§13) met or gaps listed. |

### Weeks 2–4: milestones

| Week | Dates | Milestone | Contents |
|---|---|---|---|
| 2 | Jan 8–14 | **Alpha: full run skeleton** | Nights 1–5 playable with escalating parties; Pickpocket Crawl, Sunken Gallery, Bone Gallery, Treasure Vaults; Iron Quartermaster (Night 3); most of the roster; ~20 artifacts; lair upgrades; intro; save system; first full-run timing check. Trailer moment list drafted. |
| 3 | Jan 15–21 | **Beta: content complete** | Nights 6–7, High Inquisitor Vaelen (Night 5), King Aldric 3-phase finale, victory/defeat, recap, credits; 36 artifacts if feasible; variants/Bounty Ranks if on schedule; audio and music complete; balance passes; **feature freeze Jan 21**. First trailer footage capture Jan 19–21. |
| 4 | Jan 22–28 | **Polish, trailer, submission** | Bug fixing, performance, juice, UI polish, accessibility options. Trailer capture Jan 22–24, edit Jan 24–26. Release candidate Jan 26, itch upload and page setup Jan 26–27, final checks Jan 27, submit by Jan 28 (aim for afternoon CT, not 11:59 PM). |

### Cut lines (aligned with `01_MECHANICS.md` §12.2 and `02_ART_DIRECTION.md` §12)
1. Endless Greed Mode; Dragon Variants from 4 to 2 (Gilded Wyrm + Obsidian Juggernaut). Art keeps all 4 variants as shader/palette swaps, which is cheap, so prefer that before removing variants.
2. Artifacts from 36 to 24 (4 per tag). Bounty Ranks from 5 to 3. Art's fallback of 6 relic meshes with 36 icons instead of 36 unique models.
3. Night 5 mini-boss High Inquisitor Vaelen becomes an empowered dual Sunblade Champion wave. Keep the Iron Quartermaster and the 3-phase King Aldric.
4. Roster from 10 to 8 (cut Tax Alchemist and Banner Marshal). Lair Upgrades from 5 to 3 (Pedestals, Stalactites, Echoing Vault).
5. Mid-night save resume; desktop Ultra extras (SSR, motion blur, gameplay DoF); Calamity floating-coin halo; impact chromatic aberration.
Never cut: gold-as-health/size, Gilded Statues and shatter profit, Pilferer steal-and-chase with Sack Pop, Coin Avalanche Bullion Slam, 7-night run with clear beginning and 3-phase Dragonslayer King ending, 30+ min gameplay, trailer-grade juice, audio and lighting, the gold shaders.

### Trailer capture schedule
- Jan 7: slice capture for internal reference.
- Jan 19–21: first selects of hero moments (mound reveal, avalanche, gild + shatter, thief chase, King entrance).
- Jan 22–24: final capture sessions at desktop Ultra, 1080p60 or 4K, clean HUD options, debug overlays off. Record at least one continuous unedited gameplay take of 30+ seconds (aim for 40–45 s).
- Jan 24–26: edit to ≥ 60 s. No URLs, QR codes or download prompts.
- Jan 27: review trailer on phone and desktop.

---

## 13. Vertical slice: technical definition and acceptance criteria

**Definition (aligned with `01_MECHANICS.md` §12.1):** a ~5 minute playable session covering Night 1 → Day 1 → Night 2, built on the final architecture (not throwaway code), at representative visual and audio quality, on desktop browser and iPhone Safari.

**Contents**
- Intro beat: dragon wakes on the Central Mound (short).
- Night 1 raid in the Hoard Chamber with 2 Cave Mouths, then Night 2: Pitchfork Peasants, Pilferers (steal-and-chase, off-screen arrow, Sack Pop), Shieldbearers, Longbowmen.
- MUST moves: Claw Rend, Tail Sweep, Molten Breath with Gild → Gilded Statue → Shatter, Dragon's Greed vacuum. SHOULD: Hoard Dive and Bullion Slam with Coin Avalanche, Torch Sapper, Vault Cart Crew, hit-stop, directional shake, floating gold numbers, Tier-Up Roar Pulse.
- Core Hoard as health/size/fuel across Hatchling → Sovereign, 70/30 scatter, Loose Gold with 14 s Reclaim Window, denominations, Sack Gold theft and escape, Ember Core death state.
- Dawn tally and Day screen: free starter draft (pick 1 of 3) plus shop, 6 starter artifacts (1 per tag) on visible Mound Pedestals, spending gold visibly shrinks the dragon.
- HUD for desktop and mobile; pause and settings with quality selection.
- Audio: coin bank, breath, hits, dragon, music for night and day.

**Acceptance criteria**
1. Runs from the preview URL on desktop Chrome/Edge/Firefox and on iPhone Safari, with no console errors.
2. Desktop 1080p High holds 60 fps in the Night 1 fight and during a Coin Avalanche.
3. iPhone 14 Pro holds ~60 fps at Medium in the same scenes, or the limitation is documented.
4. Keyboard/mouse, gamepad and touch all complete the loop. Touch targets ≥ 44 pt; HUD readable in landscape; safe areas respected.
5. WebGL2 fallback (\`?gl=1\`) renders correctly and is screenshotted.
6. Gold visibly grows and shrinks the mound and the dragon; spending and reclaiming read clearly without text.
7. Screenshot critique loop done at least twice, with fixes recorded.
8. Vitest suite covers the economy and state machine; Playwright smoke test passes on desktop and mobile emulation.
9. A new player understands the goal within 60 seconds (Lucas's judgment).
10. Slice build tagged in Git, with dated screenshots kept as proof of work.

---

## 14. Alignment notes and open items

Checked against `01_MECHANICS.md`, `02_ART_DIRECTION.md`, `GLOSSARY.md` and the concept art (including map_04 Night 5 evolved lair with Molten Veins, map_05 siege arena, map_06 outside approach). `03_WORLD_MAPS.md` and `04_AUDIO.md` were not present when this revision was written.

Adopted from teammates: mechanics control scheme (§1.8), denominations (§3.2), slice scope Night 1 → Day 1 → Night 2 (§13), cut-line order (§12), art camera spec (§1.5), art lighting rig and shaders (§2), art bundle target (§4.3).

All cross-discipline items from `OPEN_QUESTIONS.md` are **resolved** in `DECISIONS.md` (Jan 1, 2027):
1. **Coin budgets:** Tech §3.3 table is canonical (40k/24k/8k/3k mound instances; 1,200/800/350/150 physics coins); Art §10 numbers act as floors.
2. **Desktop hotbar:** Mechanics §3.2 mapping is canonical (`LMB` Claw, `RMB` Tail Sweep, `Q`/`Shift` Breath, `Space` Dive, `E` Slam, `F`/`R` Greed).
3. **Dragon scale:** Mechanics §2.2 table is canonical (`0.60x / 0.75x / 1.00x / 1.35x / 1.75x / 2.20x`).
4. **Camera distance:** Unified compromise (`16 / 17 / 19 / 22 / 26 / 31 m`) across Mechanics, Art, and Tech.
5. **iPhone renderer:** `WebGPURenderer` (WebGPU on iOS 26+, automatic WebGL2 fallback); quality tiers chosen by measured performance.
6. **King Aldric's blade:** Frost-Forged Runeblade (`#38D9FF` cyan frost-fire).
7. **Audio memory & listener:** Folded into §6 above (single dragon-anchored `AudioListener` + chunk-scheduled stems on mobile).
