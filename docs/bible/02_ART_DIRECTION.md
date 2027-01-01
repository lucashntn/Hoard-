# HOARD — Art Direction & Visual Bible

**Owner:** Art Director  
**Status:** Canonical Draft v1.0 (Aligned to `GLOSSARY.md` & `PLATFORM_STRATEGY.md`)  
**Target Stack:** TypeScript, Three.js (`WebGPURenderer` with automatic `WebGL2` fallback), TSL (Three Shading Language) node materials, Blender/GLB pipeline, customized KayKit/Kenney CC0 stylized packs, licensed/AI-assisted rigged dragon.

---

## 1. Visual Pillars & Style Identity

HOARD is built to stop a trailer voter mid-scroll in **under 3 seconds** and hold up as a shockingly polished indie game across a 30–60 minute run. Every visual decision obeys four pillars:

1. **Velvet Obsidian vs. Blazing Gold (Chiaroscuro Hierarchy)**  
   The cavern is deep, moody volcanic slate-indigo (`#0D101B` – `#1F283D`), never muddy brown. Against that cool dark velvet, **Gold** (`#FFC837`, `#FFF2B2`, `#FF7B00`) acts as the undisputed hero light source. Even at 320px thumbnail size, the viewer instantly reads *colossal dark dragon + incandescent mountain of gold*.
2. **Tactile Miniature Chunkiness (Readable Silhouettes at Speed)**  
   Characters and props use bold, slightly exaggerated proportions, beveled edges, and hand-painted stylized PBR gradients—never noisy photorealism. At 50° top-down camera pitch, every adventurer archetype and dragon telegraph reads in <150 ms on both a 1440p desktop monitor and an iPhone screen.
3. **Physicalized Greed (Diegetic Spectacle)**  
   Your **Core Hoard** is not just a number in a corner—it is the physical height of the **Central Mound**, the metallic gold plates fused onto the dragon's scales, and the intensity of the warm bounce light flooding the cavern. When you spend gold or get robbed, the world visibly loses brilliance; when you shatter a **Gilded Statue** or unleash a **Coin Avalanche**, the screen erupts in metallic glints.
4. **Readable Comedy Without Text**  
   Adventurer personalities read purely through silhouette, pose, and VFX: **Pilferers** hunch under bulging glowing sacks leaving coin trails; **Pitchfork Peasants** trip and flail; **Gilded Statues** freeze mid-scream in mirror-bright 24k gold before shattering into profit.

### Reference Games & Why We Emulate Them
| Reference Game | What We Steal | Why It Fits HOARD (28-Day Jam Scope) |
|---|---|---|
| **Hades** | High-contrast dark arenas, razor-sharp silhouette separation, punchy hit-flash & telegraphs, rich jewel-tone UI framing. | Keeps frantic top-down combat 100% readable when 20+ raiders and hundreds of coins are flying. |
| **Death's Door / Tunic** | Tactile, diorama-like stylized 3D proportions, clean baked-feeling ambient occlusion, moody atmospheric fog & selective bloom. | Achievable with low-to-mid poly stylized meshes (KayKit base) elevated by great lighting and shaders rather than expensive high-poly sculpting. |
| **Diablo IV / Torchlight II** | Chiaroscuro dungeon lighting: flickering warm torch pools, cool moonlit cave entrances, glowing floor fissures (**Molten Veins**). | Gives the lair authentic dark-fantasy "aura" and weight without looking generic or flat. |
| **Sea of Thieves** | Lush, chunky stylized gold, hand-painted roughness variation on metal, buoyant comic character silhouettes. | Makes gold feel heavy, tactile, and irresistibly shiny—essential when gold is the star of the game. |

### Concept Art Anchor
- **Hero Key Art:** `/workspace/hoard-docs/concept-art/01_key_art_dragon_hoard.jpg` — Defines our exact tonal contrast: obsidian-and-crimson volcanic scales encrusted with gleaming gold, cool indigo moonlight at the **Cave Mouth**, and tiny torch-bearing raiders dwarfed by the **Central Mound**.

---

## 2. Color Script (Per Night, Phase & Boss)

Gold is always the **Hero Color** (`#FFC837` base, `#FFF4BD` specular peak, `#E08A00` deep shadow crease). Everything else shifts around it to build emotional escalation across the 7-night siege.

### Master Palette Anchors
- **Hero Gold:** `#FFC837` (burnished) / `#FFF6C8` (specular glint) / `#FF6E00` (molten core)
- **Cavern Basalt:** `#0C0F1A` (deep void) / `#1A2133` (mid stone) / `#2E3A52` (cool moonlight catch)
- **Torch & Ember:** `#FF8C24` (flame body) / `#D9381E` (deep lava crack / **Ember Core**)
- **Arcane / Frost Threat (Anti-Gold Contrast):** `#38D9FF` (frost runes, **Tax Alchemist** flasks, **King Aldric**'s greatsword) — cold cyan sits opposite warm gold on the color wheel, instantly telegraphing danger to the dragon.
- **Thief / Greed Alert:** `#2EE66B` (**Pilferer** emerald hood/cloak) + `#FF3B30` (fleeing thief HUD alert & **Cave Mouth** escape pulse).

### Night-by-Night & Phase Color Script
| Phase / Night | Ambient & Cave Mouth | Lighting Mood | Hoard & Lava Accent | Narrative Feel |
|---|---|---|---|---|
| **Day Phase (Hoard Management)** | Warm amber dust shafts (`#5E4934` light haze) slanting through ceiling fissures; soft slate fill (`#242C42`). | Calm, intimate, museum-vault warmth. **Mound Pedestals** glow with each slotted **Cursed Artifact**'s synergy hue. | Soft breathing gold shimmer; slow-pulsing **Molten Veins**. | "Counting the loot, admiring your monstrous wealth, scheming." |
| **Night 1 — The First Rumors** | Crisp pale moonlight (`#4C6B9E`) at **Cave Mouth**; deep navy shadows (`#0E1322`). | Clean, classic dungeon chiaroscuro. High readability while learning controls. | Warm torchlight + modest Whelp-tier mound glow. | Playful dark fantasy; peasants & Pilferers look out of their depth. |
| **Night 2 — The Guild Contract** | Cooler steel-blue cave mouth (`#3B5B8C`); slightly denser low floor mist. | Sharper rim lights as **Shieldbearers** and **Longbowmen** enter with glinting steel. | Brighter gold reflections off armored raiders. | Escalating professionalism; steel vs. gold. |
| **Night 3 — The Iron Quartermaster** *(Mini-Boss)* | Smoky industrial orange-brown haze (`#3D261C`) mixed with cold slate. | Heavy furnace sparks & headlight lantern beams from the **Siege Plow**. | Blazing molten contrast against soot-black iron. | Heavy siege warfare; clashing metal and fire. |
| **Night 4 — The Arcane Audit** | Deep indigo-violet ambient (`#1B1536`); eerie cyan mist from **Tax Alchemist** flasks. | High-contrast violet/cyan spell flashes slicing across warm gold. | Gold feels threatened by cold magic; **Gilded Statues** pop wildly against purple shadows. | Chaotic magical heist. |
| **Night 5 — High Inquisitor Vaelen** *(Mini-Boss)* | Harsh bleached ivory-white shafts (`#D8E8FF`) + holy pale-gold **Purifying Beams** (`#FFFCE0`). | Stark, blinding cathedral-in-a-cave lighting; high-contrast hard shadows. | Vaelen's pale white-silver fire visually clashes with the dragon's rich dirty-orange **Molten Breath**. | Fanatical purge; high stakes when statues turn to ash. |
| **Night 6 — The Grand Armada** | Blood-red sunset/eclipse spill at **Cave Mouth** (`#4A1820`) + roaring cavern torches. | Intense crimson-and-gold warzone; heavy floating ash embers. | **Molten Veins** glow white-orange; mound radiates massive warm bounce light. | Apocalyptic siege before the final king. |
| **Night 7 — King Aldric the Undefeated** *(Final Boss)* | **Phase 1 (Royal Vanguard):** Stormy royal blue-silver + crimson banners.<br>**Phase 2 (Shattered Crown):** Freezing cyan frost-mist (`#24B8FF`) sweeps the floor as Aldric's greatsword awakens.<br>**Phase 3 (The Gilded Duel):** Cave mouth seals in frost; pure blistering **Ice-Cyan vs. Blazing Molten-Gold** duel. | Maximum cinematic drama; dynamic color-grading shifts per boss phase. | Hoard blazes at peak intensity (or flickers desperately at **Ember Core**). | Unforgettable final-boss spectacle built for stream clips. |

---

## 3. Signature Materials & Shaders (Three.js Implementation)

HOARD's gold, molten gold, and gilding must look **liquid, heavy, and alive**. We author them using **Three.js TSL (Three Shading Language)** on `MeshStandardNodeMaterial` (compiles natively to WGSL on `WebGPURenderer` and GLSL on `WebGL2` fallback with zero dual-code maintenance).

### 3.1 The Instanced Gold Hoard & Micro-Glint Sparkle Shader (`HoardGoldMat`)
- **Geometry Architecture:**
  1. **Base Mound Mesh:** A displaced low-poly conical/terraced dome whose vertex height scales dynamically with **Core Hoard** gold count, textured with a tiling hand-painted coin-bed albedo + packed ORM (AO/Roughness/Metalness) + crisp normal map.
  2. **Instanced Surface Coins & Relics (`InstancedMesh`):** 2,500–6,000 instanced low-poly coins (8-sided beveled cylinders, 16 tris each), chalices, crowns, and ingots scattered across the mound surface via a deterministic height-aware distribution. Only **Loose Gold** (flying/collectable coins) spawns Rapier 3D rigid bodies (pooled, capped by quality tier).
- **TSL Shader Magic:**
  - **Base PBR:** `color = #F5B82E`, `metalness = 0.94`, `roughness = 0.22–0.38` (varied per instance via an instance attribute so individual coins catch light differently).
  - **View-Dependent Micro-Glint Sparkle:** A procedural hash over world-space coin normal + view vector (`pow(max(dot(reflect(-V, jitteredN), L), 0.0), 64.0)`) injects crisp, twinkling `#FFFBE0` specular pops as the camera or torchlight moves—making the hoard *shimmer* even when idle, without noisy texture aliasing.
  - **Warm Emissive Floor-Bounce:** Subtle view-angle-independent core warmth (`emissive = #5A2800 * hoardIntensity`) so the center of the pile glows like hot embers even in dark corners.
  - **Custom Studio-Cavern IBL (`PMREMGenerator`):** A custom procedural HDR environment map with 3 warm gold-amber softboxes and 1 cool slate-blue sky dome ensures metallic gold ALWAYS has rich bright and dark reflections (metallic PBR looks black without a tailored envMap!).

### 3.2 Molten-Gold Breath & Veins Shader (`MoltenGoldMat`)
- **Used For:** **Molten Breath** fluid ribbons/metaball droplets, **Molten Veins** floor fissures, dragon throat/chest seams, and fresh liquid slag puddles.
- **TSL Implementation:**
  - **Dual-Scrolling Worley + Simplex Noise:** Two UV layers scrolling at different speeds distort a blackbody temperature ramp:
    - `0.0–0.35`: Cooled dark slag crust (`#241612`, roughness `0.75`)
    - `0.35–0.70`: Liquid molten gold (`#FF7A00` -> `#FFC42E`, metalness `0.85`, emissive `1.8`)
    - `0.70–1.00`: Incandescent white-gold core (`#FFF8D6`, emissive `4.0` — triggers selective HDR Bloom!)
  - **Vertex Wobble:** Subtle sine-wave normal displacement on breath meshes gives a thick, syrupy, heavy-metal viscosity (distinct from generic thin fire).

### 3.3 The Gilding & Gilded Statue Shader (`GildedStatueMat`)
- **Used For:** Any adventurer taking **Molten Breath** or **Midas** buildup (0% -> 100% **Gild Meter**), culminating in a frozen **Gilded Statue**.
- **TSL Implementation:**
  - Driven by a per-enemy uniform/instance float `uGildProgress` (`0.0` to `1.0`):
  - **0.01 -> 0.99 (Buildup):** A tri-planar dripping noise mask creeps upward from the feet and outward from impact zones, smoothly blending the enemy's cloth/steel PBR into mirror-bright 24k gold (`metalness = 1.0`, `roughness = 0.14`, Fresnel rim `#FFF3B0`) with a glowing `#FF9900` leading molten edge.
  - **1.0 (Gilded Statue State):** Enemy skeletal animation freezes instantaneously on the exact frame of petrification (capturing hilarious panicked poses!). A subtle pulsing emissive crackle mask (`uShatterPulse`) appears when the statue is below 2s remaining or targeted by melee, signaling *"SMASH ME FOR PROFIT!"*
  - **Shatter Burst:** On melee/slam hit, hide statue mesh and spawn 12–24 gold shard meshes + 8–20 pooled **Loose Gold** physics coins + radial white-gold flash.

---

## 4. Lighting & Post-Processing Pipeline

### Lighting Rig
1. **Key Light (Directional — Moonlit Cavern Shaft):** Soft cool steel-blue (`#6B8EC9`, intensity `0.9` at night; shifts to warm amber `#FFD494` intensity `1.1` during Day Phase). Casts primary soft shadows (`PCFSoftShadowMap`, 2048×2048 desktop / 1024×1024 mobile).
2. **Hero Point Light (The Central Mound):** Positioned just above the **Central Mound** apex (`#FFB830`, dynamic intensity `1.8 -> 4.5` and radius `10m -> 24m` scaling directly with **Core Hoard** gold). Never casts expensive omnidirectional shadows—uses vertex/baked cavern occlusion + floor bounce for buttery framerate.
3. **Wall Torches & Braziers (4–6 Pooled Point Lights on Desktop / Emissive + Fake Light Decals on Mobile):** Warm flickering `#FF7B24` with gentle per-torch Perlin intensity/position jitter.
4. **Dragon Dynamic Point Light:** Attached to the dragon's chest/jaws. Normally subtle warm ember (`#FF8C1A`, intensity `0.8`); flares intensely (`3.5+`) during **Molten Breath**, **Bullion Slam**, or **Calamity** tier; shifts to desperate pulsing crimson (`#FF2200`) at **Ember Core** (0 Core Hoard).
5. **Cave Mouth Rim Light:** Cool cyan-blue spot/point accent at each active **Cave Mouth** so invading waves and fleeing **Pilferers** pop against the dark exit tunnel.
6. **Hemisphere Fill:** Sky `#283452` / Ground `#3B2612` (intensity `0.55`) to keep shadows rich indigo-warm instead of pitch-black crush.

### Post-Processing Stack (Three.js `PostProcessing` Node Graph)
- **Selective HDR Bloom (Mipmap / UnrealBloom):** Threshold `1.05`, Strength `0.45` (desktop) / `0.30` (mobile), Radius `0.55`. Only emissive values > 1.0 bloom—so molten gold, coin micro-glints, frost runes, and torch cores glow luxuriously without washing out the stone floor or UI.
- **Tone Mapping:** `ACESFilmicToneMapping` (exposure `1.08`) for rich filmic roll-off on bright molten highlights while preserving saturated gold midtones.
- **Color Grading & Per-Night Mood:** Lightweight 3-way lift/gamma/gain uniform tinting in the final pass (zero texture lookup overhead) to shift seamlessly between Day Phase warmth, Night 5 harsh holy light, and Night 7 frost duel.
- **Dynamic Vignette:** Subtle dark slate vignette (`0.28` resting) that tightens and pulses crimson when Core Hoard drops below 150 (**Hatchling** warning) or when a **Pilferer** is within 4m of escaping a **Cave Mouth**.
- **Impact Juice (Desktop High):** Micro-chromatic aberration pulse (3 frames, `0.004` offset) on **Bullion Slam** impacts, **Gilded Statue** shatters, and boss phase transitions.

---

## 5. Dragon Design: Silhouette, Size Tiers & Animation

**Concept Art References:**
- `/workspace/hoard-docs/concept-art/01_key_art_dragon_hoard.jpg` (Hero dragon anatomy & scale encrustation)
- `/workspace/hoard-docs/concept-art/02_dragon_size_tiers.jpg` (5-tier side-by-side evolution)

### Core Silhouette & Anatomy
- **Top-Down Readability First:** Broad, angular shoulders, swept-back jagged crown-horns, thick muscular tail (used for **Tail Sweep**), and folded-back bat-like wings that fan wide during roars, **Bullion Slam**, and **Dragon's Greed** without blocking the camera's view of the dragon's body or nearby thieves.
- **Base Material:** Volcanic obsidian scales (`#161922`, matte-satin roughness `0.55`) with deep crimson-amber wing membranes (`#6B1814`) and glowing molten-amber eyes (`#FFB000`).
- **Gold-Encrusted Scales System:** A procedural shader mask (`uGoldCrust`, driven smoothly from `0.0` to `1.0` by Core Hoard) fills the crevices and chest/forearm plates with fused 24k gold, while modular bone-attached **Hoard Armor Props** (gold chains, embedded crowns, shoulder bullion plates) toggle on at each tier threshold with a satisfying metallic clank + burst of sparks!

### Visual Progression Across the 5 Canonical Size Tiers (`Draconic Scale`)
| Tier | Canonical Name | Core Hoard | Uniform Scale | Visual & Shader Transformation |
|---|---|---|---|---|
| **0 (Critical)** | **Ember Core** (*Naked Lizard*) | `0 Gold` | `0.60x` | All gold armor stripped; scales dull charcoal; chest cavity exposes a fragile, frantically pulsing crimson-orange **Ember Core** crystal. Limping idle posture. |
| **1** | **Hatchling** (*Naked Little Lizard*) | `1–199 Gold` | `0.75x` | Scrawny, twitchy, bare dark slate scales; faint throat ember; tiny splash of coins underfoot. |
| **2** | **Whelp** (*Young Drake*) | `200–599 Gold` | `1.00x` | Lean, athletic predator (Night 1 start at 350 Gold); first shimmering gold coins wedged along chest & jawline; confident prowling stride. |
| **3** | **Wyrm** (*Gilded Terror*) | `600–1,499 Gold` | `1.35x` | Broad-shouldered horned beast; full golden breastplate crust, thicker sweeping horns, molten seams glowing between ribs. |
| **4** | **Sovereign** (*Walking Vault*) | `1,500–3,499 Gold` | `1.75x` | Massive colossus; heavy gold chains draped across shoulders and horns, jewel-encrusted crest, heavy footstep dust & coin tremors on every stride. |
| **5** | **Calamity** (*Mountain That Breathes*) | `3,500+ Gold` | `2.20x` | Apocalyptic titan; scales fused into radiant obsidian-and-gold armor, incandescent golden belly, orbital halo of floating levitating coins & molten heat shimmer. |

*Scale Smoothing Rule:* Size changes interpolate smoothly over 0.45s with an elastic overshoot curve on tier-up (plus a celebratory gold ring shockwave) so spending gold feels tactile, never janky.

### Unlockable Dragon Variants (Palette & Accent Swaps — Zero New Rigs Required)
1. **Gilded Wyrm (Default):** Obsidian slate scales, crimson wing webs, burnished 24k gold crust.
2. **Magma Drake (Inferno):** Cracked basalt-charcoal scales with bright white-orange lava veins, scorched ash wings, superheated copper-gold crust.
3. **Obsidian Juggernaut (Colossus):** Heavy gunmetal-black angular armor plates, deep violet-indigo rim glint, thick hammered-bullion gold bands.
4. **Covetous Basilisk (Avarice/Terror):** Sleek emerald-tinted dark jade scales, eerie cursed-ruby eye glow, pale-antique cursed gold crust with spectral green shimmer.

### Key Animation List & Game Feel
All animations prioritize **snappy anticipation (2–4 frames), explosive active frames, hit-stop (40–70ms on heavy hits), and weighted recovery**:
1. `Idle_Prowl` (plus `Idle_Mound_Coil` for Day Phase & title screen; `Idle_EmberCore` desperate pant at 0 gold).
2. `Run_Quadruped` (weight/stride cadence slows slightly and grows heavier from Hatchling to Calamity; procedural spine bend toward turn direction).
3. `Claw_Rend_1` (Left wide horizontal slash), `Claw_Rend_2` (Right cross-slash), `Claw_Rend_3` (Heavy forward lunging bite with jaw snap).
4. `Tail_Sweep` (Fast coiled windup -> 270° whipping spin with coin-spray arc & wing counterbalance).
5. `Molten_Breath_Start` -> `Molten_Breath_Loop` (neck reared back, jaw wide, torso recoiling slightly while sweeping toward aim cursor) -> `Molten_Breath_End`.
6. `Hoard_Dive_Submerge` (nose-first plunge into gold mound with coin geyser) & `Hoard_Dive_Erupt` (explosive upward breach bursting coins outward).
7. `Bullion_Slam` (powerful wing-assisted leap -> brief hang-time apex -> meteoric belly/claw slam causing camera thump and **Coin Avalanche**).
8. `Dragons_Greed` (deep chest-expanding inhale pulling coins inward -> deafening wing-flared **Terror** roar).
9. `Hit_Flinch` (additive upper-body flinch so hits never interrupt player movement responsiveness) & `Tier_Up_Roar` (short non-blocking celebratory chest flare).
10. `Victory_Hoard_Throne` (coils atop gleaming mountain, wings spread wide) & `Defeat_Ember_Shatter` (collapses as Ember Core extinguishes).

---

## 6. Adventurer Roster, Bosses & KayKit Customization Pipeline

**Concept Art References:**
- `/workspace/hoard-docs/concept-art/04_adventurer_roster_lineup.jpg` (Role silhouette & color-coding anchor)
- `/workspace/hoard-docs/concept-art/09_dragonslayer_king.jpg` (**King Aldric the Undefeated** final boss)

### Silhouette & Color-Coding Matrix (All 10 Canonical Archetypes)
Every enemy has an **unmistakable primary color + signature silhouette prop** so players never confuse a **Pilferer** with a **Longbowman** in a 25-unit brawl:

| # | Archetype | Primary Color | Signature Silhouette & Prop | Visual Comedy / Tell |
|---|---|---|---|---|
| 1 | **Pitchfork Peasant** | Warm Straw/Burlap (`#B89B6A`) | Wide straw hat or messy hair + oversized 3-prong pitchfork. | Wide-eyed panic decal; trips forward when sprinting through **Loose Gold**. |
| 2 | **Pilferer** | Vivid Emerald (`#22C55E`) | Hunched posture, pointed hood, **giant glowing burlap sack** on back that physically inflates as **Sack Gold** grows. | Greedily rubs hands; sprints knees-high toward **Cave Mouth** spilling glittering coin trail. |
| 3 | **Shieldbearer** | Cobalt Steel (`#2563EB`) | Broadest shoulder silhouette + massive rectangular **Tower Shield** with gold boss trim. | Hunkers behind shield with bracing sparks when blocking frontal **Molten Breath**. |
| 4 | **Longbowman** | Forest Teal (`#0D9488`) | Tall hooded cloak + large curved longbow + quiver. | Distinct bright white-gold **Glint-Shot** lens flare + thin laser sightline 0.8s before firing. |
| 5 | **Torch Sapper** | Danger Crimson (`#DC2626`) | Horned iron helm + huge wooden **Powder Keg** carried overhead with sizzling sputtering fuse spark. | Waddles fast; fuse intensifies to white-hot before detonation; spins comically if batted by **Tail Sweep**. |
| 6 | **Banner Marshal** | Ivory & Sun-Gold (`#F8FAFC` / `#FACC15`) | Tallest vertical silhouette: plumed helm + **towering Sun Rally Banner** projecting a golden ground aura ring. | Struts pompously; plants banner with dramatic flourish; aura shatters visibly when killed. |
| 7 | **Harpoon Trapper** | Rusty Ochre & Iron (`#B45309`) | Heavy fur-trimmed hunter coat + chunky **Anchor Harpoon** launcher with glowing iron chain tether. | Comically water-skis / gets dragged off his feet behind **Sovereign** & **Calamity** dragons! |
| 8 | **Tax Alchemist** | Royal Violet (`#7C3AED`) | Pointed wizard hood + glowing **cyan Frost Flask** & **emerald Avarice Tonic** glass backpack tank. | Backpack bubbles violently and glows orange when hit by **Molten Breath** right before chain-exploding. |
| 9 | **Vault Cart Crew** | Slate & Brass (`#64748B` / `#D97706`) | Wide 2-person silhouette pushing a chunky iron-rimmed **Loot Cart** with scooping plow front. | Cart visibly fills with a mound of gold when scooping 150 Gold; wheels wobble when fleeing. |
| 10 | **Sunblade Champion** *(Elite)* | Polished White-Gold & Scarlet (`#FFFBEB` / `#E11D48`) | 1.35x scale hero knight, flowing scarlet cape, oversized radiant greatsword, subtle overhead spotlight beam. | Strikes dramatic heroic boast poses; drops a glowing floating **Cursed Artifact** chest on death. |

### Mini-Bosses & Final Boss Visual Specs
- **The Iron Quartermaster (Night 3 Mini-Boss):** Chunky dwarven/siege-engineer proportions piloting a 2.5x scale soot-black iron **Siege Plow** with glowing furnace grille, rotating toothed scoop, twin exhaust chimneys belching orange sparks, and rear hatch that pops open to deploy **Pilferers**.
- **High Inquisitor Vaelen, the Gildbreaker (Night 5 Mini-Boss):** Tall, gaunt inquisitor in stark white-and-black cathedral vestments with gilded iron mask, swinging a massive blazing **Censer Flail** trailing pale holy fire; **Purifying Beams** telegraph as crisp white-silver cathedral runes on the floor before slamming down.
- **King Aldric the Undefeated — Dragonslayer King (Night 7 Final Boss):** See `09_dragonslayer_king.jpg`. 1.8x human scale sovereign in battle-scarred **ivory dragonbone & tarnished silver** full plate, jagged iron crown welded over a greathelm, tattered royal crimson cape, and a colossal **frost-silver runic greatsword**:
  - *Phase 1 (Royal Vanguard):* Armor intact, sword glows cool steel-blue, flanked by royal guard.
  - *Phase 2 (Shattered Crown):* Crown fractures, frost mist erupts across the cavern floor, sword blazes blinding **Arcane Cyan** (`#38D9FF`), leaving freezing frost-shockwave fissures.
  - *Phase 3 (The Gilded Duel):* Cape burns away, armor shows molten battle scars from the dragon's attacks, every clash sends both frost sparks and gold coins exploding across the arena. Drops the gleaming **Sovereign's Trophy**.

### How to Customize KayKit / Kenney CC0 Packs So They Look 100% Original
We never drop raw KayKit meshes straight into the scene. Every character goes through a fast, repeatable **5-step Blender + Three.js Upgrade Pipeline** (15–20 min per archetype):
1. **Palette & Material Remap:** Replace KayKit's flat pastel vertex/atlas textures with HOARD's moody dark-fantasy palette (deep saturated cobalt, emerald, violet, tarnished iron, worn leather) + painted AO darkening toward the boots so characters feel grounded in a dark cavern.
2. **PBR Roughness/Metalness Upgrade:** Generate a clean 512×512 ORM map per archetype (metallic armor plates `M=0.85, R=0.30`; matte cloth `M=0.0, R=0.85`; glossy gold trim `M=0.95, R=0.22`) so torchlight and hoard bounce glint realistically off helmets and shields.
3. **Silhouette Kitbashing:** Scale up hero props by 15–25% (tower shields, powder kegs, overflowing sacks, rally banners, harpoon guns) and add custom chunky Blender accessories (glowing alchemist backpack tank, loot cart, dragonbone pauldrons) so silhouettes look bespoke.
4. **Unified Rim-Light Shader Hook:** Inject a subtle cool-blue/warm-gold Fresnel rim term (`pow(1.0 - NdotV, 3.0) * 0.35`) into the shared character node material so every raider pops cleanly off the dark basalt floor.
5. **Expressive Face & Status Decals:** Swap simple 2D face-plane textures (determined -> terrified wide-eyed -> gilded freeze) for instant comedic readability during **Terror** and **Coin Avalanches**.

---

## 7. VFX Specification (Juice & Combat Readability)

**Concept Art References:**
- `/workspace/hoard-docs/concept-art/05_coin_avalanche.jpg` (Coin Avalanche impact & physics wave)
- `/workspace/hoard-docs/concept-art/06_molten_breath_gilded_statues.jpg` (Molten Breath & Gilded Statue shatter)

| VFX System | Visual Design | Technical Implementation (Three.js) |
|---|---|---|
| **Coin Sprays (Damage & Spend)** | Arcing bursts of spinning gleaming gold coins + subtle golden spark trail. | Pooled Rapier rigid bodies (instanced coin mesh) + additive spark particles. |
| **Coin Avalanche (Bullion Slam)** | Massive radial shockwave ring on floor + cascading tidal wave of 80–200 tumbling physics coins, goblets, and golden dust clouds. | Expanding decal/torus shockwave + directional impulse burst on pooled physics coins + screen shake + 60ms hit-stop. |
| **Molten Breath** | Thick, roiling torrent of liquid white-gold/amber fire with dripping molten droplets, ember sparks, and sizzling ground slag decals. | 3-layer scrolling TSL ribbon/cone mesh + GPU/instanced droplet particles + dynamic floor point light + glowing ground decal trail (fades over 2.5s). |
| **Gilded Statues & Shatter** | Solid 24k reflective gold petrification -> warning crackle -> blinding white-gold flash + flying golden shards + coin fountain. | `GildedStatueMat` shader transition + burst of 16 instanced angular gold shard particles + pooled profit coins. |
| **Hit Flashes** | Crisp 2-frame pure white-gold emissive flash on struck enemies; brief red-gold flash + coin scatter when dragon takes damage. | Per-instance `uHitFlash` uniform decaying over 80ms in character node shader. |
| **Stolen-Coin Trails (Sack Gold)** | Fleeing **Pilferers** and **Vault Carts** leave a bright, pulsing breadcrumb trail of tiny shimmering coins and golden dust pointing directly back to them, plus a pulsing red warning chevron at their target **Cave Mouth**. | Ribbon trail / lightweight breadcrumb sprite pool along thief path; high-priority visual beacon. |
| **Dragon's Greed (Vacuum & Terror)** | Swirling golden wind-vortex lines pulling all **Loose Gold** along curved bezier streams into the dragon's chest; **Terrified** enemies get a bobbing jagged purple-white panic icon + sweat/spark burst above their heads. | Procedural curved trail lines + spring-damper coin magnetism + billboard panic icon. |
| **Hoard Dive** | Submerge: swirling gold sinkhole vortex + coin splash. Target telegraph: glowing molten ring on floor. Erupt: towering fountain of gold coins and ember smoke. | Ring decal + vertical velocity cone coin burst. |
| **Enemy Telegraphs** | **Longbowman:** bright glint-star + thin gold aim line. **Torch Sapper:** pulsing red blast radius ring. **Harpoon Trapper:** taut glowing iron chain mesh. **Tax Alchemist:** cyan frost arc + freezing ground puddle. **Inquisitor Vaelen:** stark white floor rune before **Purifying Beam**. **King Aldric:** wide cyan frost-arc telegraph. | Ground projection decals (rendered on floor layer, zero z-fighting via polygonOffset). |

---

## 8. UI / HUD Art Direction (Desktop & Mobile)

**Concept Art References:**
- `/workspace/hoard-docs/concept-art/07_hud_mockup_desktop.jpg` (Desktop 16:9 HUD layout)
- `/workspace/hoard-docs/concept-art/08_hud_mockup_mobile.jpg` (Mobile landscape iPhone Safari HUD layout)

### Visual Language & Styling
- **Frame Aesthetic:** Hammered obsidian-iron borders (`#121622` fill at 85% opacity) edged with fine beveled burnished-gold filigree (`#D4A037`) and subtle jewel accents—inspired by *Hades* and *Balatro*'s tactile card/relic feel.
- **Typography (100% Free / OFL Google Fonts):**
  - **Display / Headers / Boss Titles:** `Cinzel` (SemiBold / Bold) — regal, sharp dark-fantasy serifs without sacrificing legibility.
  - **Live Numbers / Gold Counters / Costs / Tooltips:** `Space Grotesk` or `Inter` with `font-variant-numeric: tabular-nums` so rapidly ticking gold counts never jitter horizontally.
- **Diegetic Hoard Meter (In-World + HUD Harmony):**
  - *In-World:* The **Central Mound** physically grows/shrinks, the dragon scales up/down across 5 tiers, **Mound Pedestals** pulse when artifact synergies trigger, and at 0 Core Hoard the dragon's chest exposes the pulsing red **Ember Core** while the screen edge vignettes crimson.
  - *HUD Overlay:* Top-center **Hoard Bar** displays exact **Core Hoard** count (e.g., `1,240 GOLD`), liquid-gold fill bar marked with Size Tier notches (`200 / 600 / 1,500 / 3,500`), current tier badge (`TIER 3: WYRM`), and `NIGHT X / 7`. When gold is spent or stolen, a trailing red-orange "ghost bar" briefly shows the drop before snapping—classic arcade readability.

> **Data-Driven Alignment Note:** `07_hud_mockup_desktop.jpg` and `08_hud_mockup_mobile.jpg` are visual layout, framing, and style references (the desktop mockup displays placeholder numbers). In production, all tier names/thresholds (`Hatchling` 1–199, `Whelp` 200–599, `Wyrm` 600–1,499, `Sovereign` 1,500–3,499, `Calamity` 3,500+), ability names, and gold costs are strictly data-driven from `GLOSSARY.md` / `01_MECHANICS`. Key lair sightlines align with canonical areas (`Hoard Chamber`, `Maw Gate`, `The Throat`, `Siege Terrace`).

### Responsive Layouts (Per `PLATFORM_STRATEGY.md`)
- **Desktop Layout (Primary — Mouse + Keyboard):**
  - **Top-Center:** Ornate **Hoard Meter** + Tier Emblem + Night/Wave progress.
  - **Top-Right:** High-contrast crimson **Thief Escape Alert** (`2 PILFERERS FLEEING!`) with directional edge arrows pointing toward threatened **Cave Mouths**, plus Pause/Settings icon.
  - **Bottom-Center:** Compact 6-slot ability bar (`LMB` Claw Rend, `RMB` Tail Sweep, `Q`/`SHIFT` Molten Breath, `SPACE` Hoard Dive, `E` Bullion Slam, `F`/`R` Dragon's Greed) showing crisp icons, cooldown sweeps, and explicit gold-cost badges (`FREE`, `-40`, `-120`).
  - **Bottom-Left:** Compact horizontal **Cursed Artifact** medallion strip (up to 7 slots) that briefly pulses & pops a mini-sparkle whenever its synergy triggers mid-combat.
- **Mobile Landscape Layout (iPhone Safari Secondary/Testing):**
  - Respects iOS `env(safe-area-inset-*)` margins so Dynamic Island / home indicator never clip HUD elements.
  - **Top-Center:** Streamlined single-pill **Hoard Bar** (`1,240 GOLD | N4/7`) with tier color-ring.
  - **Top-Right:** Pause & expandable **Artifact Drawer** button (taps open a clean overlay instead of cluttering the bottom-left thumb zone).
  - **Bottom-Left:** Translucent concentric gold-ringed **Virtual Analog Thumbstick** (floating origin on touch-down within the left 40% zone).
  - **Bottom-Right:** Right-thumb arc of generous touch buttons (`>= 56px` hit targets): large primary `CLAW` / `SLAM` buttons surrounded by `BREATH`, `SWEEP`, `DIVE`, and `GREED` with clear gold-cost pills and radial cooldowns. *(Note: Concept image `08_hud_mockup_mobile.jpg` establishes the visual hierarchy and thumb-arc geometry; production UI uses exact canonical labels from `GLOSSARY.md`.)*
- **Day Phase (Hoard Management) UI:**
  - Camera smoothly orbits closer to the **Central Mound** and **Mound Pedestals**.
  - Clean 3-card **Cursed Artifact** draft / shop tray along the bottom with Synergy Tag pills (`MIDAS`, `AVALANCHE`, `AVARICE`, `INFERNO`, `TERROR`, `COLOSSUS`) and hover/tap comparison tooltips, plus a **Lair Upgrades** tab and next-night **Scout Report** banner.

---

## 9. Camera Framing & Dynamic Feel

**Concept Art Reference:** `/workspace/hoard-docs/concept-art/03_gameplay_night_raid.jpg`

- **Core Projection:** Perspective Camera, **FOV 44°** (desktop) / **48°** (mobile slightly wider to compensate for narrower vertical aspect ratio while keeping sightlines fair).
- **Angle & Pitch:** Fixed **52° downward pitch** (angled top-down 3D, classic *Hades* / *Diablo* diorama sweet spot—steep enough for effortless spatial aiming, shallow enough to showcase the dragon's height, horns, gold mountain elevation, and epic silhouette).
- **Dynamic Size-Tier Zoom:** Camera distance smoothly pulls back as the dragon grows so **Calamity** feels genuinely titanic without cramping the viewport:
  - *Ember Core:* `16m` distance
  - *Hatchling:* `17m` distance
  - *Whelp:* `19m` distance
  - *Wyrm:* `22m` distance
  - *Sovereign:* `26m` distance
  - *Calamity:* `31m` distance
- **Soft Tracking & Look-Ahead:** Smooth critically-damped follow on the dragon with subtle **15% pull toward the Central Mound** (keeping the hoard visible whenever near center) and **10% look-ahead toward the aim cursor** (desktop) or movement vector (mobile).
- **Screen Shake (Trauma-Based):** Smooth Perlin rotational + translational trauma shake with strict caps (toggleable/reducible in Settings for accessibility):
  - *Claw Rend / Statue Shatter:* subtle crisp punch (`0.15`)
  - *Torch Sapper / Bullion Slam:* heavy bassy thud (`0.55`)
  - *King Aldric Phase Shift:* dramatic rumble (`0.75`)
- **Day Phase Camera:** Smoothly eases to a lower **38° pitch** orbiting gently around the **Central Mound** and **Mound Pedestals**, showcasing your growing treasure mountain and slotted artifacts like a playable trophy room.

---

## 10. Asset List, Sources & Adaptive Quality Tiers

### Production Asset List & Sources (28-Day Jam Budget)
| Category | Assets Needed | Source / Pipeline | Budget / Notes |
|---|---|---|---|
| **Hero Dragon** | 1 rigged, animated dragon mesh (4 variants via shader/material swaps + toggleable gold armor props). | **Plan A:** Licensed stylized rigged 3D dragon (Fab/Sketchfab/CGTrader CC-BY or commercial license) retextured in Blender with HOARD obsidian/gold PBR.<br>**Plan B:** AI-generated 3D base (Meshy/Tripo) cleaned, retopologized, and rigged in Blender. | 12k–18k tris; 2K packed Albedo/Normal/ORM maps; 10–12 core animations in single GLB. |
| **Adventurers (10 Archetypes)** | Peasant, Pilferer, Shieldbearer, Longbowman, Torch Sapper, Banner Marshal, Harpoon Trapper, Tax Alchemist, Vault Cart Crew, Sunblade Champion. | **KayKit Adventurers** + **KayKit Skeletons/Medieval** (CC0) customized via Section 6 pipeline + custom Blender props (keg, sack, cart, harpoon, flasks). | 1.5k–3k tris each; shared rig & animation set where possible; 512×512 ORM per role. |
| **Mini-Bosses & Final Boss** | **The Iron Quartermaster** (Siege Plow), **High Inquisitor Vaelen**, **King Aldric the Undefeated**. | Kitbashed KayKit base + custom sculpted/modeled Blender hero armor, Siege Plow chassis, Censer Flail, and Frost Greatsword (or AI-assisted prop sculpts cleaned in Blender). | 5k–10k tris each; 1K–2K textures. |
| **Lair Environment** | Circular terraced basalt cavern, **Central Mound** base mesh, 3–4 **Cave Mouth** arches, 7 **Mound Pedestals**, wall braziers, **Molten Veins** strips, **Stalactite Traps**, **Fool's Decoy** props. | **KayKit Dungeon Remastered** (CC0) + **Kenney Nature/Dungeon** (CC0) + custom Blender modular arena bowl so the camera never clips walls. | Modular trim-sheet + instanced pillars/torches; <60k total static environment tris. |
| **Gold & Artifacts** | Instanced coin, chalice, crown, ingot, gem meshes + 6 synergy-themed **Cursed Artifact** pedestal prop silhouettes (recolored/remixed for 36 artifacts) + **Sovereign's Trophy**. | Custom ultra-low-poly Blender meshes (16–120 tris each) for massive GPU instancing. | Single shared atlas + `HoardGoldMat`. |
| **UI & Icons** | Ability icons (6), Artifact icons (36, 6 base silhouettes × 6 stylized variants), Synergy tag badges (6), HUD frames, cursor, touch controls. | AI-generated stylized icons (batch-generated in consistent dark-gold style) + crisp vector SVG frames & CSS/Canvas HUD. | Disclosed in AI tool list; total UI payload <3 MB. |

*Total Bundle Target:* **< 45 MB** compressed web ZIP (comfortably under itch.io limits and fast-loading on both desktop and mobile Safari).

### Adaptive Quality Tiers (Zero Feature Cuts — Per `PLATFORM_STRATEGY.md`)
Every gameplay mechanic, enemy, shader readability cue (**Gild Meter**, **Pilferer** coin trail, **Ember Core**, **Coin Avalanche**) is **100% preserved** across all tiers. Only rendering fidelity, instance counts, and post-processing density scale:

| Setting | Desktop High *(Primary — WebGPU)* | Desktop Low *(WebGL2 Fallback)* | Mobile *(iPhone Safari — WebGL2)* |
|---|---|---|---|
| **Renderer** | `WebGPURenderer` (WGSL) | `WebGPURenderer` (WebGL2 fallback) | `WebGPURenderer` (iOS 26+ WebGPU w/ automatic WebGL2 fallback) |
| **Pixel Ratio (DPR)** | Native up to `2.0` | `1.0 – 1.5` | Capped at `1.25 – 1.5` (adaptive) |
| **Target FPS** | 60+ FPS | 60 FPS | 60 FPS (stable 30+ floor in Night 7 siege) |
| **Shadow Map** | 2048×2048 PCFSoft (Key + Dynamic) | 1024×1024 PCF | 1024×1024 Basic/PCF (Key light only) |
| **Active Point Lights** | 8 (Mound + Dragon + 6 Torches) | 4 (Mound + Dragon + 2 Torches) | 2 (Mound + Dragon; torches use emissive glow sprites) |
| **Instanced Mound Coins** | 40,000 (Ultra) / 24,000 (High) *(Art floor: 6,000)* | 8,000 instances | 8,000 (Medium default) / 3,000 (Low) *(Art floor: 1,200)* |
| **Pooled Physics Loose Gold Cap** | 1,200 (Ultra) / 800 (High) *(Art floor: 300)* | 350 active rigid bodies | 350 (Medium default) / 150 (Low) *(economy identical via 1g/5g/25g/100g denominations)* |
| **VFX Particle Budget** | Full (molten droplets, ember ash, floor dust, multi-layer breath) | Medium (60% particle count) | Streamlined (35% particle count, crisp core ribbons preserved) |
| **Post-Processing** | Selective HDR Bloom + ACES + Color Grading + Vignette + Impact Chromatic Aberration | Selective Bloom (half-res) + ACES + Vignette | Lightweight Bloom (quarter-res, toggleable) + ACES + Vignette |
| **Gold Micro-Glint & Gild Shader** | Full TSL micro-glint + dripping mask + emissive cracks | Full TSL micro-glint + dripping mask | Simplified specular glint + full Gild progression mask |

---

## 11. Trailer & Key-Art Plan (Jam Competition Strategy)

Jam rules require a **60s+ trailer with 30s+ unedited gameplay**. Our art direction is engineered for trailer impact:

### Key-Art Deliverables (Itch.io Cover, YouTube Thumbnail, Banner)
1. **Primary Thumbnail / Cover (16:9 & 630×500 itch.io):** Based on `01_key_art_dragon_hoard.jpg` with bold metallic chiseled gold **HOARD** logo centered low over the dark foreground rock, leaving the glowing dragon head and gold mountain 100% unobstructed.
2. **Feature Stills (Screenshots for Store Page):** (a) **Coin Avalanche** burying raiders (`05_coin_avalanche.jpg`), (b) **Molten Breath** creating **Gilded Statues** (`06_molten_breath_gilded_statues.jpg`), (c) **Calamity** tier vs. **King Aldric** frost-and-gold clash (`09_dragonslayer_king.jpg`), (d) Day Phase **Cursed Artifact** synergy build screen.

### 65-Second Trailer Visual Beat Sheet
- **0:00–0:05 (The Hook):** Tight slow pan up a single coin on dark stone. A knight's gauntlet reaches for it—suddenly the ENTIRE mountain of gold rises, eyes blazing molten amber. Hard cut to title: **HOARD**.
- **0:05–0:15 (Core Premise in 3 Shots):**
  - *Shot 1:* Tiny **Hatchling** -> rapid match-cut montage growing through **Whelp**, **Wyrm**, **Sovereign**, **Calamity** as gold floods in.
  - *Shot 2:* **Molten Breath** turning a terrified squad into shiny **Gilded Statues**, followed by a **Claw Rend** shattering them into a coin fountain.
  - *Shot 3:* A cheeky **Pilferer** bolting for the **Cave Mouth** with a giant glowing sack—smashed mid-escape by a **Hoard Dive** eruption.
- **0:15–0:50 (35s Continuous Unedited Gameplay Showcase):** Real Night 4–5 combat clip on Desktop High (WebGPU): dodging **Longbowman** glints, batting a **Torch Sapper** back into a **Shieldbearer** wall with **Tail Sweep**, unleashing a **Bullion Slam** **Coin Avalanche**, vacuuming Loose Gold with **Dragon's Greed**, and quick-cutting to Day Phase slotting a **Midas** + **Avalanche** artifact combo.
- **0:50–0:60 (Escalation & Boss Climax):** **The Iron Quartermaster**'s Siege Plow -> **High Inquisitor Vaelen**'s Purifying Beams -> **King Aldric the Undefeated** slamming his blazing cyan frost greatsword into the gold cavern.
- **0:60–0:65 (End Card):** Dragon coiled atop a blinding mountain of gold, **HOARD — Play Free in Browser**, clean jam disclosure note in description.

---

## 12. Cut Lines (28-Day Scope Protection)

If schedule pressure hits, cut strictly in reverse priority order so **Core Aura, Gold Shaders, and Readability** are NEVER compromised:

- **P0 — MUST SHIP (Non-Negotiable):**
  - Custom `HoardGoldMat` (with micro-glint + tailored IBL), `MoltenGoldMat`, and `GildedStatueMat` (freeze + shatter).
  - 1 rigged, smoothly animated dragon scaling cleanly across all 5 tiers + **Ember Core** state + gold-crust shader progression.
  - Circular terraced volcanic cavern with dynamic-height **Central Mound**, **Cave Mouths**, **Mound Pedestals**, flickering torches, and Day/Night lighting shift.
  - Customized KayKit silhouettes for core archetypes (at minimum: Peasant, Pilferer, Shieldbearer, Longbowman, Torch Sapper, Tax Alchemist, Banner Marshal, Vault Cart) + **King Aldric** final boss.
  - Desktop & Mobile responsive HUDs with diegetic + numeric Hoard Meter and Thief Escape Alerts.
  - All 3 Adaptive Quality tiers functioning cleanly.
- **P1 — HIGH-IMPACT POLISH (Target Week 3–4):**
  - Modular bone-attached gold chains/crowns popping onto the dragon at **Sovereign** and **Calamity** tiers.
  - Distinct bespoke models for **The Iron Quartermaster** (Siege Plow), **High Inquisitor Vaelen**, **Harpoon Trapper**, and **Sunblade Champion**.
  - Expressive 2D comedic face-swap decals on adventurers during Fear / Gilding.
  - Per-night color grading shifts & **Molten Veins** / **Stalactite Traps** visual upgrades.
- **P2 — CUT FIRST IF BEHIND SCHEDULE:**
  - 36 unique 3D pedestal artifact models -> fall back to **6 distinct synergy-themed 3D relic meshes** (one per Synergy Tag) tinted/scaled with unique glowing aura runes and 36 distinct 2D UI icons.
  - 4 unlockable Dragon Variant mesh trims -> keep all 4 variants via **shader/palette/emission swaps** only.
  - Orbiting floating-coin halo at **Calamity** tier & impact chromatic aberration pass.
  - Custom facial animation on bosses (use helmet/mask silhouettes + glowing visors/eyes instead).

---

## 13. Concept Art Index

All concept art is saved in `/workspace/hoard-docs/concept-art/` in a unified stylized dark-fantasy 3D aesthetic:

1. `/workspace/hoard-docs/concept-art/01_key_art_dragon_hoard.jpg` — Hero key art: obsidian-and-gold dragon coiled atop its glowing mountain of gold inside the vaulted volcanic lair, with tiny torch-bearing adventurers at the moonlit entrance.
2. `/workspace/hoard-docs/concept-art/02_dragon_size_tiers.jpg` — Side-by-side lineup of all 5 canonical **Draconic Scale** size tiers (**Hatchling**, **Whelp**, **Wyrm**, **Sovereign**, **Calamity**) showing scale growth and progressive gold-scale encrustation.
3. `/workspace/hoard-docs/concept-art/03_gameplay_night_raid.jpg` — Top-down angled 3D (52° pitch) gameplay camera mockup of a Night Raid: Central Mound, dragon lunging, cobalt Shieldbearer, rangers, violet mage, and fleeing emerald Pilferer leaving a glittering coin trail toward the Cave Mouth.
4. `/workspace/hoard-docs/concept-art/04_adventurer_roster_lineup.jpg` — Role-coded adventurer lineup illustrating silhouette separation and dark-fantasy KayKit customization targets across frontliners, thieves, rangers, casters, sappers, and banner-bearers.
5. `/workspace/hoard-docs/concept-art/05_coin_avalanche.jpg` — Action spectacle shot of **Bullion Slam** unleashing a **Coin Avalanche** tidal wave of gleaming physics gold that launches and buries panicked adventurers.
6. `/workspace/hoard-docs/concept-art/06_molten_breath_gilded_statues.jpg` — Combat centerpiece showing liquid **Molten Breath** petrifying raiders mid-panic into mirror-shiny 24k **Gilded Statues** while one shatters into profit gold.
7. `/workspace/hoard-docs/concept-art/07_hud_mockup_desktop.jpg` — Desktop 16:9 HUD mockup featuring the ornate obsidian-and-gold Hoard Meter, Size Tier emblem, Night counter, Thief Escape Alert, bottom ability hotbar with keybinds/gold costs, and Artifact Synergy medallion strip.
8. `/workspace/hoard-docs/concept-art/08_hud_mockup_mobile.jpg` — Landscape iPhone Safari HUD mockup with safe-area margins, streamlined top Hoard Bar, bottom-left translucent virtual thumbstick, and bottom-right thumb-arc action buttons.
9. `/workspace/hoard-docs/concept-art/09_dragonslayer_king.jpg` — Final boss concept art of **King Aldric the Undefeated (Dragonslayer King)** in scarred ivory dragonbone & tarnished silver plate, jagged crown, tattered crimson cape, and blazing cyan frost-rune greatsword.
