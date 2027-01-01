# HOARD — 04: Audio Direction & Production Bible

**Owner:** Audio Director  
**Status:** v1, Jan 1, 2027 (CT). Follows `00_CORE_BRIEF.md`, `PLATFORM_STRATEGY.md`, and the canonical names in `GLOSSARY.md`. Aligned with `01_MECHANICS.md`, `02_ART_DIRECTION.md`, and `05_TECH_AND_PRODUCTION.md`.  
**Stack:** TypeScript, Three.js `AudioListener` / `PositionalAudio`, Web Audio API. Lives in `src/audio/`, driven only by events emitted from `src/sim/`.

Production IDs in this document refer to rows in the asset list (Section 13). Timings in milliseconds are starting values to tune in the slice. Gameplay timings belong to `01_MECHANICS.md`; audio follows them.

---

## 1. Audio pillars

**Sound identity:** a warm, heavy, obscenely satisfying mountain of gold, guarded by a completely serious dragon, invaded by adventurers who are completely unserious.

1. **Gold is the signature instrument.** Coins, ingots, liquid gold and solid-gold statues are present in almost every important sound. The player should be able to close their eyes and know whether they are rich, shrinking, being robbed, or about to profit. Gold is warm and weighty: thick bronze and brass coins with a dense midrange, never thin casino slots or shrill arcade jingles. Bright sparkle is reserved for the moment gold comes home.
2. **The dragon plays it straight.** The dragon never speaks. It is terrifying, possessive and slightly vain. Adventurers provide the comedy. The joke only works because the dragon sounds genuinely enormous.
3. **Sound tells you what to do next.** Spending, taking damage, losing gold to a thief, and reclaiming gold each have a distinct contour. Enemy telegraphs occupy their own frequency bands and always start before the hit. Subtitles and visuals mirror every critical cue, so the game also works muted.
4. **Contrast creates aura.** Day is close, dry and intimate: counting coins, crackling braziers, a contented purr. Night opens into drums and brass. The biggest impacts are preceded by a brief drop in the mix. Matching art's **Velvet Obsidian & Blazing Gold**, the cave itself is dark, airy and cool; gold is the warm thing inside it.
5. **Abundance without noise.** Hundreds of coin events must sound like one rich cascade. Aggregate, rate-limit and layer. If a sound cannot be heard in a 60-adventurer siege, it is because something more important replaced it, not because everything got louder.

**Direction of motion for gold sounds**

| State | Sonic contour | Player reads |
|---|---|---|
| Core Hoard gained | Bright, upward, resolving on D, F or A; quick attack, shimmering tail | Mine again |
| Core Hoard spent on an ability | Forceful outward spray, dry and punchy, slightly lower than a pickup | I chose to spend this |
| Core Hoard lost to damage | Harsh scrape, dull thud, coins scattering with a downward pitch | I was hit |
| Sack Gold carried away | Muffled rhythmic jingling sack, comedic giggles, increasingly urgent plucked-string pulse | Chase that one |
| Permanent loss (escape, Coinfall, expired Reclaim Window) | Descending, darkened, with the last coin swallowed by reverb | Gone for good |

---

## 2. Signature sound: coins and gold

### 2.1 The coin bank

Build one consistent family from real recorded metal (Sonniss) and designed layers (ElevenLabs). Trim every one-shot so its transient begins within 2 ms of the file start. Apply a 3–8 ms fade-out at the end. Remove DC offset. High-pass small clinks at 180 Hz so they do not muddy footsteps.

- **Single clink:** 0.15–0.40 s. A sharp 3–5 kHz tick, a warm 700–1,800 Hz ring, almost no tail. 12 variations.
- **Denominations:** Copper/Small Coin (1g) is the lightest and driest. Gold Sovereign (5g) is the reference sound. Heavy Ingot (25g) adds a low wooden-metal knock around 300 Hz. Bullion Bar (100g) adds a deep bronze thock and a short resonance.
- **Surfaces:** stone gives a bright bounce; the Central Mound gives a softer clatter absorbed by other coins; The Coinfall gives a fading series of bounces and a distant plink.
- **Variation:** shuffle-bag selection, never the same variation twice in a row. Pitch ±1.5 semitones for physical clinks, ±2 dB gain. Tonal reward chimes use no random pitch; they are tuned to the current music key.

### 2.2 Layering by pile size

Pile audio is driven by **Core Hoard value**, not by the number of rendered coins. This keeps desktop and mobile identical in meaning even though coin counts differ.

| Size Tier | Central Mound idle texture | Moving through / disturbing the pile | Merge of Loose Gold into Core Hoard |
|---|---|---|---|
| Ember Core (0g) | No coins. Thin crackle of the Ember Core and a heartbeat. | Bare claws on stone. | A single clear coin, unusually loud and close; the first coin back is a relief cue. |
| Hatchling (1–199g) | 1–2 isolated clinks every 3–6 s. Quiet, -30 dBFS-ish. | A few grains skittering. | 1 clink + tiny sparkle. |
| Whelp (200–599g) | Small trickle every 2–4 s; occasional coin spinning to rest. | Light handful slides. | 1–3 clinks + soft warm shimmer. |
| Wyrm (600–1,499g) | Low continuous trickle bed plus random handfuls every 1.5–3 s. | Coins slough off in sheets. | Cluster of clinks + tonal shimmer (D5/A5). |
| Sovereign (1,500–3,499g) | Dense grain bed, goblets tipping, chains shifting, deep metallic resonance every 4–8 s. | Heavy cascading sheets with a low body layer. | Full coin rush + low warm thump + shimmer chord. |
| Calamity (3,500g+) | Deep, slow-breathing mass: sub-rumble at 35–60 Hz, constant soft coin rain, distant bronze tones, faint ringing of orbiting coins. | The whole mound groans and slides like a glacier made of metal. | Broadband avalanche-return, tuned bronze bell, long shimmer. |

Implementation: three pre-rendered mound loops (`gold_mound_small`, `gold_mound_mid`, `gold_mound_huge`) crossfade continuously, plus one-shot details. Use only **one** Central Mound emitter. Do not emit sound per instanced coin.

### 2.3 Economy events

- **Spend (`gold_spend`):** coins peel off the scales with a quick outward flick, 80–150 ms before or exactly on the attack's active frame. One spray per paid ability. Molten Breath instead feeds a continuous soft trickle under the breath loop. The sound is satisfying, because the player chose the attack; it must not sound like punishment.
- **Damage scatter (`gold_damage`):** scale scrape + dull impact + 3–6 bright coins + a short sizzling "tsss" for the 30% vaporized portion. Pitch of the scrape drops slightly with the amount lost.
- **Reclaim (`gold_reclaim`):** each merge plays a clink and a tonal chime. Consecutive merges within 1.2 s climb a D minor pentatonic ladder: D5, F5, G5, A5, C6, D6, F6, A6. After eight steps, hold and add a soft octave shimmer. Reset after 1.2 s without a merge. During Day Phase, reuse D, G, A and the octave chimes, which sit comfortably over D major, and omit F or shift it up a semitone to F#. To avoid clashes, chimes are short (under 250 ms) and sit low in the mix.
- **Reclaim Window:** for the first 11 s, Loose Gold is silent unless it moves or settles. In the final 3 s, an aggregated cooling hiss and sparse dull ticks play from the largest expiring cluster. Sinking into cracks is a muffled downward tick. Maximum one expiry cue per 400 ms.
- **Ember Core:** instant hard reduction of the coin layers to silence, followed by a wet crystal crack and a heartbeat. Heartbeat is a fast double thump at 108 BPM (1.8 pairs per second), with a high 2–4 kHz harmonic component so phone speakers still convey it. Recovering even 1 Gold snaps the heartbeat off and plays one bright coin plus a relieved exhale.
- **Coinfall:** coins knocked into The Coinfall fade over 1.2 s as bouncing ticks drop in pitch and increase reverb; one descending cue per 500 ms aggregate.

### 2.4 Aggregation

Simulation emits coin events; the audio manager buckets them every 30 ms by screen region (a coarse 4×3 grid).

| Events in the last 250 ms | Playback |
|---|---|
| 1–4 | Individual clinks for the strongest impacts. |
| 5–15 | Up to 4 individual clinks plus a short `gold_scatter` one-shot (max one per region per 120 ms). |
| 16–50 | 1–2 accent clinks; fade in `gold_cascade_loop` for that region. |
| 51+ or any Bullion Slam | `gold_avalanche_*` bed; individual clinks only as seasoning. |

Ignore contact impulses below a threshold (tune to the quietest visible bounce). A single coin can retrigger a collision sound at most every 80 ms, and only for its first three bounces. Sparkle coins produce no individual sounds; their value contributes to the aggregate bed. Merges: max 20 reclaim chimes per second on desktop, 12 on mobile; surplus merges increase the gain of one combined shimmer (capped at +3 dB). The HUD counter never plays a separate tick for every unit of gold.

### 2.5 Coin Avalanche

A Bullion Slam avalanche is a four-part event:

1. **Fracture (0 ms):** a sharp metallic crack, like a vault door bursting, plus the slam's body impact.
2. **Crest (110 ms, end of hitstop):** a huge rushing sheet of coins. Layer recorded coin pours, gravel slides pitched down, and a low surf-like rumble.
3. **Body (0.1–1.6 s):** the shockwave front carries the sound outward. On desktop, two or three delayed emitters follow the wave at the left, right and far edges, 80–150 ms apart. Goblets and ingots clank randomly through it.
4. **Tail (1.6–2.8 s):** individual coins settle and spin to a stop. Leave a moment of relative quiet so the player wants to use Dragon's Greed.

Size scales length and low end: Hatchling/Whelp small avalanche 1.2 s; Wyrm 1.8 s; Sovereign 2.3 s; Calamity 2.8 s with an extra room-shaking layer. Only one full avalanche voice plays at a time; a second slam reinforces the existing bed and adds a fresh fracture transient.

### 2.6 Molten gold and gilding

Molten gold is **thick, syrupy and heavy**, matching `MoltenGoldMat`. It is not a thin flamethrower.

- **Inhale (180 ms windup):** air rushes into the throat; a low furnace growl rises; coins on the chest rattle.
- **Ignition:** a viscous "whump" and a wet splatter, like a thick pour from a foundry crucible.
- **Loop:** three layers: (a) low turbulent furnace roar, 80–400 Hz; (b) thick bubbling and glugging, 300–1,200 Hz; (c) high crackling sizzle like water on hot iron. Open the filter and add layer (c) as the channel continues. When Pyromancer's Lens ramps up, the sizzle brightens and a rising metallic harmonic appears over 2.5 s. Liquid Mirror uses the same single loop, widened in stereo, rather than two full loops.
- **Contact:** a separate sizzle emitter follows the struck group, not each enemy. Armor sizzles with a brighter ring; cloth gives a softer hiss.
- **Release:** the roar cuts over 120 ms; a few thick drips land and tick as they cool. Slag puddles share one ambient sizzle loop whose gain follows the total burning area.

**Gilding crystallization**, driven by `uGildProgress`:

| Progress | Sound |
|---|---|
| 0–35% | Wet metallic coating, soft bubbling on the surface. |
| 35–70% | Granular crystalline ticks start, irregular at first. The adventurer's voice dips and trembles if they are speaking. |
| 70–99% | Ticks accelerate and rise in pitch; a high glassy-metal tone swells. |
| 100% — Gilded Statue | Voice cuts off mid-syllable with a 5 ms fade. A clean tuned "ting" (D6 bell with inharmonic overtone) and a fast crunch of locking crystals. 40 ms hitstop. |
| Statue idle | Occasional tiny cooling tick. Max two statues tick at once. |
| Final 2 s before expiry | Louder, quicker crackles, warning that the profit is about to be lost. |
| Shatter | Hard brittle crack, glass-and-bronze shards, then a fountain of coins. The reward chime is a major-third bloom (D–F#–A), the brightest sound in the game, because gilding is the main way to profit. |
| Frost Flask on statue | Frost crackle and a dull, muted version of the statue's tick. |
| Ash-Shatter (High Inquisitor Vaelen) | Dry crumbling ash and a swallowed, unrewarding thump. Deliberately lacks the major bloom. |

Group crystallization: one shared gilding texture per active breath cone, with intensity set by the number and progress of targets. Individual completion "tings" and shatters remain per enemy, but simultaneous ones are spread 25–40 ms apart and climb the pentatonic ladder. Beyond four in 300 ms, play a single `gold_shatter_chain` burst.

---

## 3. The dragon's voice and body

### 3.1 Voice design

The base voice is one original creature identity: a raspy reptilian throat, a chest resonance like a forge bellows, and a faint metallic rattle from gold lodged between scales. Build each tier from the same source recordings so the dragon remains recognizable as it grows, then add distinct layers rather than only pitch-shifting. Large tiers are separately rendered to avoid the mushy artifacts of extreme real-time pitch changes.

| State | Roar | Idle breath | Footsteps | Wings and tail |
|---|---|---|---|---|
| Ember Core | Thin, cracked, desperate screech; no sub layer. | Fast panting, each breath a little smoky wheeze. | Tiny frantic claw ticks on stone. | Stubby wings flap weakly; tail drags dryly. |
| Hatchling | Squeaky-fierce, high rasping roar trying very hard to be scary. 0.6 s. Keep enough grit that it stays a dragon. | Quick, light breaths with small snorts. | Fast scratchy ticks; a couple of coins skitter. | Short papery flutters. |
| Whelp | Youthful, confident snarl with a clear midrange. 0.9 s. Starting voice. | Steady 2.5 s breath cycle, faint embers on exhale. | Claw click + light body thump; occasional coin. | Leathery snap on leaps. |
| Wyrm | Full predatory roar, two vocal layers an octave-ish apart. 1.3 s. | Slower 3.5 s cycle, furnace undertone. | Noticeable thump at 80–120 Hz; coins chime off the breastplate. | Broad leather boom; tail sweep rattles coins. |
| Sovereign | Deep, cavernous roar with a second growling layer and a bronze-bell resonance. 1.8 s. | 4.5 s cycle; low rumble; chains clink on inhale. | Heavy impact at 50–90 Hz, stone grit, chains and a small coin shower. Short camera-independent reverb tail. | Large sail-like whump that displaces air. |
| Calamity | Mountain-scale roar: chest, rasp, subharmonic and a choir-like metallic overtone, plus falling pebbles and a coin slide. 2.5 s. | Very slow 6 s cycle; each exhale sounds like distant thunder and a furnace door. | Seismic boom, cracking stone, sliding gold, delayed debris. Add 150–400 Hz harmonics so small speakers still hear the weight. | A single beat is a thunderous canvas crack followed by wind. |

Footsteps fire from animation contact markers. Front and rear feet share samples; rear feet are 2 dB quieter. Switch surface between stone and gold based on whether the foot is on the Central Mound or a dense Loose Gold patch. At Hatchling, thin out footsteps to every other step only if the cadence becomes chatter; prefer a soft continuous scurry. At Sovereign and Calamity, every step is audible but low footsteps never mask telegraphs.

Wings also cover: idle mantle (small leather creak), Bullion Slam takeoff (two powerful beats), Hoard Dive, victory pose, and landing.

### 3.2 Other dragon vocal and body cues

- **Sleep and wake (intro):** outdoor wind and footsteps on King's Road lead into the cavern. The dragon breathes slowly in its sleep, and every few seconds a snore makes the coins tremble. The Peasant touches a coin: one clink, then sudden silence. The dragon's eye-open is a low ignition hum. The mountain rises with a massive coin cascade, then the Whelp roar.
- **Day purring:** after 6 s idle during Day Phase, a deep contented purr, slightly smug. Rare: once per 15–25 s. At large tiers the purr vibrates loose coins.
- **Hurt:** short grunt, max one per 0.8 s. Heavy hits get a longer snarl.
- **Tier-Up Roar Pulse:** a shortened 0.6–0.9 s version of the new tier's roar, layered with gold armor locking into place (chains, bullion plates) and the tier-up stinger. Cooldown 4 s for the full version; rapid tier changes play only the armor clank. Use the mechanics hysteresis to prevent jitter.
- **Tier down:** a softer slide of coins off the body and one armor plate detaching. No sad trombone; shrinking through spending is often a deliberate trade.
- **Death:** the Ember Core cracks, a final descending breath, and the last coins fall away. Then near-silence before the raiders cheer.

### 3.3 Moves

| Move | Audio sequence |
|---|---|
| **Claw Rend** 1–2 | Quick air cut with claw whistle (lead-in on active start) → contact layers on hit. 35 ms hitstop. |
| **Claw Rend** 3 (Heavy Bite) | Short growl during windup → jaw snap, bone/armor crunch, a few coins. 75 ms hitstop. |
| **Tail Sweep** | Coiling scale scrape → wide circular whoosh with a ring of sprayed coins panning across the stereo field → contact. Deflection: bright metallic **CLANG**, tuned around A5, with a ricochet tail. Batting a Torch Sapper adds a comedic rising whistle as the Sapper flies. |
| **Molten Breath** | See 2.6. |
| **Hoard Dive** | Plunge: coin splash that immediately closes into a low-pass muffled rush. Travel: muffled underground coin-swimming loop (320 ms). Erupt: explosive coin fountain, rock debris, dragon snarl. Central Mound dives are cleaner and more liquid; dives elsewhere add stone grit. |
| **Bullion Slam** | Takeoff wing beats → apex inhale and a 80 ms music dip → landing impact (110 ms hitstop) → Coin Avalanche. |
| **Dragon's Greed** | Terror roar on the initial burst (only when the Terrify pulse is ready) → deep continuous inhale → swirling coin vortex rising in density → final gulp as gold fuses to the chest. Subsequent vacuum uses without Terrify play only the inhale and vortex. |

### 3.4 Variants

Keep the same trigger IDs and add one layer per variant, loaded with that variant only.

- **Gilded Wyrm:** default; brightest coin rattle.
- **Magma Drake:** basalt crackle and extra molten bubbling; breath loop gets a hotter, wider crackle.
- **Obsidian Juggernaut:** glassy black-stone impacts and heavier low footstep; voice one step grittier.
- **Covetous Basilisk:** dry hiss and a faint reversed bell under roars; Dragon's Greed has a whispering undertone. Still no words.

---

## 4. Adventurer barks and personalities

### 4.1 Direction and casting

All lines are generated with **ElevenLabs** using original voices made through voice design. Do not clone, imitate, or prompt for any real person, streamer, actor or celebrity. Do not use existing game, film or meme catchphrases. Write prompts as descriptive character briefs only.

- Lines are **0.4–1.8 s**, ideally 2–7 words. Bosses may use up to 2.5 s at entrances.
- Delivery is broad, physical and readable without subtitles. Every bark has a matching animation or icon where the character has one.
- Stream-safe: no profanity, slurs, sexual jokes, gore descriptions, or mockery of real groups. Adventurers are knocked away, gilded and cartoonishly flattened; keep deaths comic.
- The outside kingdom is **Gallowmere**. Adventurers may mention the king, guild dues, paperwork and their own debts. No references to real politics or brands.
- Generate each line in two takes at minimum. Pick the take with the clearest consonants. Trim silence to 10 ms before the onset. Normalize voice clips to -18 LUFS integrated (short clips: measure with a padded momentary window or match RMS), true peak ≤ -2 dBTP.
- Two voice variants for swarm types (Pitchfork Peasant, Pilferer, Longbowman) and one for other archetypes. Bosses each get one consistent voice.

**Example ElevenLabs voice brief:** "Original fantasy character, young adult, nasal and breathless, speaks too fast, nervously high pitch, no accent imitation of a real person." Keep a saved voice ID per character in the audio manifest.

### 4.2 Lines

**Pitchfork Peasant** — jittery village conscript, talks himself into bravery and immediately out of it.
- Enter: "The notice said free cheese!" / "Stay behind me! No, in front!"
- Attack: "Poke it! Poke it!"
- Sees ally gilded: "Barnaby? You've gone all shiny!"
- Trips: "Who put money on the floor?!"
- Flees: "I resign from this village!"
- Terrified: "It's looking at me specifically!"

**Pilferer** — gleeful, whispery-loud hoarder who finds everything beautiful.
- Enter: "Nobody's home. Nobody's home."
- Scooping: "Ooo, it's warm!" / "Just a little more. Just a little more."
- Fleeing: "Retirement, here I come!" / *delighted cackling*
- Caught / Sack Pop: "My beautiful pocket songs!"
- Fool's Decoy: "Free gold! Why is it springing?"
- Escapes at Cave Mouth: "Ha! Finders keepers!"

**Shieldbearer** — stubborn, muffled by a huge helmet, takes every instruction literally.
- Enter: "Walls don't move. I am a wall."
- Block: "Denied." / "That's a shield. Obviously."
- Flanked: "Who authorized a backside?!"
- Guard break: "I appear to be rolling!"
- Taunt: "Come on, then! Hit the rectangle!"

**Longbowman** — smug sniper, narrates his own skill.
- Enter: "Watch closely. This is art."
- Aiming: "Hold still, you lumpy savings account."
- Fires: "And... plucked."
- Deflected arrow: "That wasn't my—"
- Dragon erupts nearby: "Archers don't do melee!"

**Torch Sapper** — manic demolitionist, far too attached to the keg.
- Enter: "Make way for the lively luggage!"
- Fuse lit: "Science is happening!"
- Batted back: "Wrong direction! Wrong directio—!"
- Lands among allies: "Huddle! Huddle!"
- Gilding (cut off): "Is it supposed to turn—?"

**Banner Marshal** — pompous officer, dramatic poses, treats the raid as a portrait session.
- Enter: "Behold! The banner! And also me!"
- Plants Rally Banner: "Stand in my glorious radius!"
- Rally Banner destroyed: "Who folded my authority?!"
- Gilding (cut off): "Remember me at this angle—!"
- Flees: "Tactical portrait break!"

**Harpoon Trapper** — gravelly big-game hunter, speaks of the dragon as a trophy.
- Enter: "This one's going over my fireplace."
- Winds up: "Got a lovely bit of ankle there."
- Harpoon hits: "Anchored! Nobody move!"
- Dragged by Sovereign/Calamity: "I meant to travel like this!" / "Lovely floors down he—"
- Chain snaps: "That rope was borrowed!"

**Tax Alchemist** — prim, pedantic bureaucrat with a bubbling backpack.
- Enter: "Gallowmere revenue office. Lovely undeclared mountain."
- Throws Frost Flask: "Chilling your assets!"
- Throws Avarice Tonic: "Drink up! Expenses covered!"
- Backpack about to burst: "That pressure is within regulations!"
- Sees gold: "I'll need a receipt for all of it."

**Vault Cart Crew** — two tired laborers; one deep and slow, one higher and impatient. Alternate between them.
- Enter: "Heave." / "I am heaving!"
- Scooping: "That's a full cart." / "Scrape the bottom too."
- Reversing: "Backing up! Backing up!"
- Wheel breaks: "That's coming out of your pay."
- Cart destroyed: "Lunch break!" 

**Sunblade Champion** — elite show-off with main-character syndrome; projecting, theatrical, loves an audience.
- Enter: "Hold the light. Hold it... yes."
- Attack: "A flourish!" / "Sign here, on my sword!"
- Leap slam: "From above, naturally!"
- Interrupted mid-boast: "I hadn't reached my good line!"
- Low health: "This is a very dramatic setback!"
- Defeated: "Tell them... I was taller!"

**The Iron Quartermaster** (Night 3) — gruff foreman shouting over a steam engine.
- Enter: "Inventory inspection! Clear the floor!"
- Gold Plow Charge: "Plowing through! Mind the paperwork!"
- Hatch Deploy: "Out you get. Bring back receipts."
- Furnace exposed: "Don't look at the back! Don't look at the back!"
- Defeated: "This machine was under warranty..."

**High Inquisitor Vaelen, the Gildbreaker** (Night 5) — cold, precise zealot whose solemnity becomes absurd.
- Enter: "Excessive shininess. I condemn it all."
- Before Ash-Shatter: "Those statues are dust waiting to happen."
- Purifying Beams: "Let there be considerably less gold."
- Loses a statue's worth before he breaks it: "You broke it before I could break it!"
- Summons Banner Marshals: "Bring me louder believers!"
- Defeated: "I shall file... a strongly worded hymn..."

**King Aldric the Undefeated (Dragonslayer King)** (Night 7) — booming, vain monarch who refers to himself in the third person.
- Phase 1 entrance: "King Aldric has arrived. Kneel, or be appraised!"
- Aegis Bulwark: "Royalty does not get singed."
- Royal Taxmen: "Collect my future treasure!"
- Phase 2, Shattered Crown: "My ram! Do you know what that cost? Your gold!"
- Royal Decree: "By royal decree, I am not losing."
- Phase 3, The Gilded Duel: "One king. One lizard. History is watching!"
- Gilding begins: "Wait. Is gold... actually quite flattering?"
- Gilded Execution: final syllable cuts into the crystal lock. No words after that.

**Shared reactions** (record per archetype only where noted; otherwise reuse priority barks)
- Gilding: every archetype gets 1 short cut-off line. If a full line is playing when gilding completes, cut that line instead and play the crystal lock.
- Defeat cheer: a small crowd cheer of raiders, wordless, plus one Pilferer laughing. Keep it short and comic.

### 4.3 Bark scheduling

- One **primary** spoken bark at a time during normal combat; a second lower-priority non-verbal grunt may overlap. Desktop max 2 spoken lines only for Vault Cart Crew exchanges or a boss interrupting. Mobile: 2 spoken max as well, but normally 1. Keep the same script.
- Global gap of at least 1.2 s between ordinary barks. Aim for 6–10 spoken lines per minute in a busy raid; silence between jokes matters.
- Per-character cooldown 8 s; per-archetype cooldown 5 s; same line cannot repeat until the other lines in that category have played.
- Trigger chance: enter 35%, attack 15%, comedy event 70%, thief fleeing with >20g 80% for the first thief. First appearance of each archetype in a run is guaranteed one entrance line.
- Priority: boss phase lines > critical gameplay (thief escape, sapper warning is SFX, not voice) > comedy highlights > combat > idle chatter. A boss line interrupts a normal bark with a 40 ms fade.
- If the speaker dies normally, the current line may finish its first half or be replaced by a grunt. If gilded, cut instantly into the crystallization sound.
- Gilding, death and stingers should not be masked by chatter. Suppress low-priority barks for 0.6 s after Bullion Slam.
- Offscreen thieves: a Pilferer's giggle plays as a lightly spatialized cue on the side of the escape route.
- Settings: bark frequency **Off / Reduced / Normal / Chatty**, and subtitles on/off (default on). Subtitles show speaker name and line, max two lines, bottom-center above the ability bar.

---
## 5. Combat, enemies and hitstop

### 5.1 Impact layering

Every physical hit is assembled from up to five layers. Small hits use the first two or three; hero impacts use all five.

| Layer | Content | Timing | Notes |
|---|---|---|---|
| 1. Transient | Claw crack, metal snap, bone click; 10–40 ms | t = 0, same frame as contact | Dry, no reverb send on the first few ms. Provides the feeling of precision. |
| 2. Body | Armor dent, padded thump, wood crack; 80–250 ms | t = 0 | Chosen by target material: cloth (Pitchfork Peasant, Pilferer), metal (Shieldbearer, Banner Marshal), wood (Vault Cart), glass (Tax Alchemist), gold (Gilded Statue). |
| 3. Low end | Sub/low thump 45–120 Hz | t = 0, or at release for the heaviest hits | Only one dominant low-end impact per 100 ms. Others contribute their transient only. |
| 4. Gold | Coins breaking off, sack burst, statue shards | t = 10–40 ms, or on hitstop release | Connects combat back to the economy. |
| 5. Tail | Cavern reflection, debris, settling coins | On hitstop release | Mostly shared reverb plus occasional debris one-shots. |

Material variation: 4 samples per common body, 3 for rarer ones. Mix swing sounds separately from impacts; a missed swing plays only the swing.

### 5.2 Hitstop synchronization

Use the hitstop values from `01_MECHANICS.md` §3.1 and the thief section.

| Event | Hitstop | Audio behavior |
|---|---|---|
| Claw Rend 1–2 | 35 ms | Transient and body start immediately. Coin layer starts on release. |
| Tail Sweep multi-hit / deflect | 55 ms | Multi-hit targets share one swing body; add up to 3 staggered transients 12 ms apart. Deflect gets a distinct metallic ring. |
| Hoard Dive eruption hit | 60 ms | Fountain transient at contact; debris and coin tail on release. |
| Claw Rend 3 / statue shatter | 75 ms | Crack at contact; coin fountain and profit chime on release. |
| Sack Pop | 50 ms | Burlap snap and bright pop at contact; fountain on release. |
| Gilding completes | 40 ms | Voice cuts at contact; crystal "ting" at contact; no long pause in the breath loop. |
| Bullion Slam | 110 ms | Crack and initial impact at contact. Hold a short low-passed sustain through the freeze. Release coin crest, avalanche body and debris exactly when simulation resumes. |
| Cart destruction | 110 ms if caused by Bullion Slam, otherwise the causing attack's value | Wood split at contact; bullion geyser on release. |
| Gilded Execution | Cinematic slow motion | Slow-motion timeline authored in the cinematic; music drops out, crystal lock, then final slam. |

Implementation rules:
- The simulation emits one `impact` event containing `eventId`, position, material, strength, hitstop duration and source ability. VFX, camera shake and audio all consume this event.
- Start the transient immediately on receipt, at `ctx.currentTime`, with no added scheduling delay. Schedule the tail for the actual hitstop-release event rather than assuming the timer always matches.
- During hitstop, duck ongoing noncritical combat loops by 3–6 dB and close a low-pass on the breath and coin-bed loops to about 1,200 Hz for heavy hits. Do not stop music; music stays on its own clock.
- Overlapping hitstops do not add together in audio. Use the simulation's active window. Global audio hitstop treatment has a 150 ms cooldown after release, except Bullion Slam and boss events.
- With **Hitstop: Reduced**, follow the reduced simulation timing. Keep the same transient loudness.
- Pause freezes SFX and ambience timing; see Section 9.4.

### 5.3 Enemy and lair sound cues

| Source | Telegraph | Action / result |
|---|---|---|
| Pitchfork Peasant | Cloth rustle, wooden pitchfork creak | Weak poke; comic face-plant and straw hat flop on a trip. |
| Pilferer | Soft quick footsteps, burlap rustle | Scooping: handfuls into cloth, increasingly muffled as the sack fills. Fleeing: rhythmic jingle and giggles. |
| Shieldbearer | Three sword taps on shield | Frontal block: solid iron clang. Breath on shield: hiss deflected sideways. Guard break: splintering crack and rolling armor. |
| Longbowman | 1.1 s bowstring creak rising into a thin whistling tone; final 150 ms is a sharper tick | Arrow release: tight twang and fast air zip. Deflect sends a rising ricochet back. |
| Torch Sapper | 1.4 s fuse sputter, accelerating ticks at 4, 6, then 10 per second | Batted: cartoon Doppler whistle. Explosion: punchy mid boom, wood splinters, coin rain. Keep explosion under 1.2 s. |
| Banner Marshal | Bugle-like short call only when entering (music-safe), banner cloth unfurling | Rally Banner plant: wooden thunk and a warm chord-like brass stab. Aura is a quiet cloth flutter. Destroyed: snapping pole and falling cloth. |
| Harpoon Trapper | Crank ratchets and chain links | Fire: heavy thunk. Latch: chain snaps taut. Drag: continuous scraping and clattering. Snap: metallic whip crack. |
| Tax Alchemist | Glass clink and bubbling | Frost Flask: glass break and crystalline freeze, bright and icy. Avarice Tonic: fizzy pop and a quick rising giggle-like synth. Backpack detonation: swelling glass squeal, pop, fizz. |
| Vault Cart Crew / Loot Cart | Uneven squeaky wheels, rhythmic labor grunts | Shoveling: heavy scraping. Reversing: brass warning bell, two dings every 0.8 s. Destroyed: axle snap, wobbling wheel, geyser of bullion. |
| Sunblade Champion | Shimmering rising sword tone | Spinning cleave: wide singing blade. Leap slam: heavy steel and stone. |
| The Iron Quartermaster | Siege Plow boiler whistle and chuffing pistons; charge telegraph is a rising steam hiss | Plow scrapes gold into hopper. Hatch clangs open. Exposed furnace roars. Destruction: boiler burst and coin explosion. |
| High Inquisitor Vaelen | Censer Flail chain whir and small internal bells | Ash-Shatter: dry crumble. Purifying Beams: cold airy choir-like tone rising during telegraph, then a searing white-noise beam. |
| King Aldric | Royal horns for entrance | Gilded War-Ram: iron hooves, armored creaks. Aegis Bulwark: broad resonant shield hum. Siege Ballista: winch and heavy bolt release. Crownbreaker Leap: 1.0 s rising tone matching the impact ring. King's Standard: banner plant and sustained healing hum. |

**King Aldric element conflict:** mechanics describes the Wyrmcleaver Greatsword as radiant/fiery, while art describes frost and cyan. Author the sword's core (steel whoosh, weight, impact) once. Add either a radiant sizzle layer or a frost crystal layer when art and mechanics resolve the conflict in `OPEN_QUESTIONS.md`. Both layers can be short variants of existing sounds.

**Lair upgrades**
- **Mound Pedestals:** stone rises from the floor, locks with a bronze clunk.
- **Molten Veins:** shared lava bubbling loop; enemies burned get a short sizzle.
- **Stalactite Traps:** dust trickle and cracking stone telegraph, falling whistle, rock crash. Regrowth at dawn is a soft crystalline creak.
- **Echoing Vault:** a subtle harmonic echo on Dragon's Greed and reclaim chimes. Upgrade levels add a second and third quiet echo tap (180 ms, 320 ms) through one shared delay, not extra reverb instances.
- **Fool's Decoy:** deliberately slightly flat, tinny jingle when a Pilferer touches it; spring snare snaps; tier 2 adds a flash-bang.
- **Central Mound theft:** scraping handfuls and a low dissatisfied dragon growl, rate-limited to once per 3 s.

---

## 6. UI sounds

UI sounds are tactile objects from the dragon's lair: obsidian, parchment, brass, chains and coins. They are dry, short and non-positional. Hover sounds are especially quiet (-10 dB relative to confirm). Touch does not play hover sounds.

| Action | Sound |
|---|---|
| Title enter / unlock audio | Single coin drop, a low bronze swell, dragon exhale. Only plays after the unlocking gesture. |
| Hover / focus | Soft fingernail tick on a coin, 60–90 ms. Max 1 per 60 ms. |
| Confirm | Brass latch click with a warm coin underneath. |
| Back / cancel | Leather flap and a lower, softer click. |
| Pause open / close | Heavy cloth and a muted vault hinge; ambience and music filter down. |
| Settings slider | Quiet tick per step; release plays a sample sound on the adjusted bus. |
| Ability ready | Very soft tuned glint, only for Bullion Slam and Hoard Dive; avoid constant beeps. |
| Ability denied / insufficient gold | Dull empty-pouch thud and a small falling coin. |
| Dawn Tally | Coins stream into the mound; counter uses an aggregated cascade. Final total lands with a bronze stamp. |
| Interest / income | Coins rain from above. Usurer's Ledger adds a quill scratch and page turn. |
| Artifact offer reveal | Three parchment cards turn over, 90 ms apart. Rarity adds a chime: Common wood/brass, Uncommon silver ring, Rare crystal chord, Cursed/Mythic reversed whisper plus deep bell. |
| Reroll | Coins flicked away, cards reshuffled. |
| Artifact purchase | A handful of gold is pulled from the dragon (downward sweep), followed by the artifact's tag sound. |
| Pedestal placement | Artifact seats into stone with a satisfying heavy click; tag resonance rings out. |
| Safe-Tier Warning | Two low, soft wooden knocks when the warning first appears. Not an alarm. |
| Meltback | Hiss and pour of liquid gold, ending in a smaller coin clatter. |
| Synergy activated | Two-note chord combining the active tags; once per activation, max one per second in combat. |
| Lair upgrade purchase | Stone grind, chisel taps, final clunk. |
| Scout Report open | Parchment unroll. Threatening entries add a distant horn at low volume. |
| Start night | Vault door seals; distant war horn; music transitions. |
| Recap stat reveal | Soft ticks, then a final stamp. |
| Unlock variant / Bounty Rank / Dragon Scales | Ascending bronze arpeggio and a short roar accent. |

**Artifact tag signatures.** Each tag has a placement sound and a short combat accent. Individual artifacts reuse their tag sound with a small variation; only the most recognizable triggers get unique accents.

| Tag | Placement signature | Combat accent |
|---|---|---|
| Midas | Liquid metal poured into a mold, then a clean bell | Crystal tick when extra gilding applies. Shatterglass Chalice: glassy cascading arpeggio. |
| Avalanche | Heavy pile of coins dumped onto stone | Ricochet Sovereign: bright ping, max 6/s. Loaded Dice: two bone dice clacks and a lucky double chime. |
| Avarice | Abacus beads and a lock opening | Hoarder's Heart: deep double pulse. Golden Goose Egg: warm wobble; hatching is a crack and a shower of gold. |
| Inferno | Bellows whoosh and ember crackle | Cinder Crown: small fire pop. |
| Terror | Uneasy reversed bell and a low hiss | Banshee Bell: eerie bell under Dragon's Greed. Cursed Ruby: short flame burst when a thief catches fire. Thief's Noose: rope snap. Jester's Hex: discordant little jester bells. |
| Colossus | Anvil strike with stone resonance | Titan's Anvil wall-splat: anvil plus rock crack. Gravity Goblet: rhythmic low stomp. |

Limit artifact combat accents to 6 simultaneous voices on desktop and 3 on mobile, and coalesce repeated triggers within 80 ms. The build should sound richer as it grows without masking enemy telegraphs.

---

## 7. Adaptive music

### 7.1 Musical identity

The score is **dark, regal and greedy**, with a mischievous streak. Low brass, cellos and basses represent the dragon. Pizzicato strings, bassoon, muted woodwinds and hand percussion represent the adventurers. Metallic percussion (anvil, crotales, small bronze bells, coin-like shakers) ties the music to the gold sound effects.

**The Hoard motif**, original four-note figure: **D3 → A3 → F3 → E3**, in a rhythm of long–short–short–long. On Day Phase it becomes **D3 → A3 → F#3 → E3**, relaxed and plucked. In the finale the king answers with a rigid ascending figure, **D3 → E3 → F#3 → A3**, on royal trumpets. Victory resolves the Hoard motif to **D major**.

No reference to existing composers, bands, films or game soundtracks in Suno prompts. All music is instrumental with no intelligible lyrics.

### 7.2 Stem architecture

Day and night share **100 BPM, 4/4**. One bar = 2.4 s; a 16-bar loop = **38.4 s**. Day is arranged in half-time so it feels like 50 BPM. All loops start on a downbeat and use the same harmonic rhythm where crossfades occur: Dm / B♭ / Gm / A for night; D / Bm / G / A for day. Because the day and night chords differ, switch between them through a short transition rather than layering both at full volume.

**Night raid — `mus_night_raid`**

| Stem | Content | Control |
|---|---|---|
| N0 Base | Low cellos, contrabass drone, soft frame drum, Hoard motif fragments | Always on during a normal raid. |
| N1 Raid Percussion | Driving toms, low strings ostinato, metallic shaker | Enters when raid pressure ≥ 0.30. |
| N2 Threat | Horns, trombones, aggressive bowed strings | Enters when raid pressure ≥ 0.65. |
| N3 Majesty | Full brass and wide strings carrying the Hoard motif | Driven by hoard size: silent at Hatchling/Whelp, partial at Wyrm, strong at Sovereign, full at Calamity. |
| N4 Thief Chase | Pizzicato and staccato woodwinds, ticking percussion | Enters when a loaded Pilferer or Loot Cart flees; intensity rises as the closest thief nears a Cave Mouth. |
| N5 Ember Tension | Sparse high tremolo, heartbeat-like low pulse | Replaces N1–N3 when Ember Core is exposed or the dragon is a Hatchling below 100 gold. |

**Raid pressure** is computed at 10 Hz:
`pressure = 0.35 × alive threat + 0.25 × recent damage + 0.20 × active elites/boss adds + 0.20 × gold at risk`
- Alive threat: weighted enemy count (normal 1, elite 4), normalized to the current night's expected peak.
- Recent damage: Core Hoard lost over the last 5 s, normalized.
- Gold at risk: Sack Gold plus expiring Loose Gold, normalized.
- Clamp to 0–1. Smooth with attack 0.5 s and release 3 s.
- Enter a layer at the threshold; exit only after pressure stays 0.10 below it for 4 s. Minimum state duration is 2 bars.

**Hoard size and intensity interact.** A Calamity dragon under heavy pressure gets N1 + N2 + N3: triumphant and enormous. A small dragon under heavy pressure gets N1 + N2 and fades N3 out, then N5 in. Keep overall music loudness within ±2 LU between these combinations by compensating the sum.

**Day Phase — `mus_day_counting`**

| Stem | Content | Control |
|---|---|---|
| D0 Base | Warm harp, nylon-soft guitar, mellow cello, gentle brush percussion | Always on during Day Phase. |
| D1 Wealth | Additional plucked melody, glockenspiel, soft horns | Fades in with current Core Hoard and number of slotted artifacts. |
| D2 Omen | Low strings and distant drums | Starts quietly on the day before Nights 3, 5 and 7. Rises when Scout Report opens, and during the last moments before starting a night. |

During Day Phase the player should be able to hear every artifact placement. Day music is 2–3 dB quieter than night music.

**Other cues:** title, two mini-boss themes, finale, victory, defeat, credits. Nights 4–6 can use the same night stems with an added optional percussion variation; reusing a strong adaptive set is better than generating seven inconsistent songs.

### 7.3 Transitions

- All stems of a cue start together on the same AudioContext timestamp and loop on identical sample boundaries.
- Layer fade-ins begin on the next beat; fade-outs can begin immediately but usually take 1–2 bars. Use equal-power curves.
- Lookahead scheduler runs every 100 ms and schedules at least 1 s ahead.
- **Day → night:** on Start Night, play the horn transition; at the next bar, swap to night N0. If the first wave starts immediately, allow a 1-bar crossfade.
- **Night → day:** on wave clear, fade percussion out over 1 bar. Play dawn stinger, then day music on the following bar.
- **Mini-boss:** transition within 1 bar. Return to night raid at the next bar after defeat.
- **Pause:** music low-pass at 900 Hz and -6 dB over 150 ms. Resume reverses it.
- **Endless Greed Mode:** reuse night raid and vary stem combinations.
- If a stem set is still loading, continue the previous cue or play a preloaded base loop. Never leave a gap.

### 7.4 Stingers

Stingers are short musical events, separate from diegetic SFX.

| Stinger | Sound | Timing and limits |
|---|---|---|
| `stg_thief_escape` | Descending muted trombone and pizzicato flick, a comic "got away" phrase ending unresolved on E | Immediate, or within 100 ms. 1.2 s. Max one per 2 s; aggregate multiple escapes. |
| `stg_thief_caught` | Quick rising pizzicato into a bright coin-bell | On Sack Pop, only for sacks ≥ 40g. 0.7 s. Max one per 1.5 s. |
| `stg_kill` | Small low drum and metallic tick | Normal kills usually use SFX only. Musical kill accent on every 5th kill within a 4 s chain, or on a multi-kill of 3+. Max one per 1 s. |
| `stg_elite_kill` | Brass hit and cymbal choke | Sunblade Champion. 1.5 s. |
| `stg_tier_up` | Rising brass and timpani, Hoard motif fragment | On Tier-Up Roar Pulse. 1.4 s. Cooldown 4 s. |
| `stg_wave` | Distant horn and two drum hits | Wave intro. |
| `stg_dawn` | Soft harp glissando and warm major chord | Dawn Tally start. |
| `stg_boss_intro` | Low brass blast, anvil, silence before the first downbeat | Boss entrance. |
| `stg_boss_kill` | Heavy final hit followed by a resolving brass phrase | Mini-boss defeat. |
| `stg_ember` | Reverse swell cut short | Entering Ember Core. Cooldown 3 s. |

Stingers duck the music bus by 3–5 dB for their duration. Only one stinger plays at a time; higher priority replaces lower. Priority: boss > tier up / escape > elite kill > thief caught > kill. Key: tune stingers to D so they work over both day and night; avoid sustained thirds where a stinger must cross between D minor and D major.

### 7.5 Finale: The Dragonslayer Siege

**`mus_finale_siege`**, 120 BPM, 4/4. One bar = 2.0 s; 16 bars = 32 s. This is the only cue that changes tempo, which makes the final fight feel distinct.

- **Pre-fight breach:** Dragonslayer's Breach explodes. Music from Day Phase cuts out. Stone, wind and distant marching fill 2–3 s, then royal horns.
- **Phase 1 — Royal Vanguard:** martial snare, royal trumpets, disciplined low strings. The king's ascending motif dominates. Key center D major, rigid and ceremonial.
- **Transition at 60%:** War-Ram destruction gets a 300 ms near-silence, then a huge drum hit as Aldric draws the Wyrmcleaver Greatsword.
- **Phase 2 — Shattered Crown:** D minor. Double-time strings, heavy toms, distorted low brass. The king's motif breaks into fragments while the dragon's Hoard motif pushes back.
- **Phase 3 — The Gilded Duel:** first bar drops to a lone low cello and choir-like wordless pad as sunlight enters. Then full orchestra returns with both motifs layered. Fast, desperate, triumphant.
- **Gilded Execution:** music cuts to a sustained high tone and filters away. Molten gold, crystallization and the player's final slam are fully exposed. After the crown shatters, victory music begins.

Implement the finale as synchronized phase sections. Phase changes happen on the next beat, with the transition hit covering the change. If the player delays, each phase loops its own 16 bars.

### 7.6 Suno prompt drafts

Generation workflow: generate 3–4 candidates per cue on a Suno plan that grants commercial/distribution rights; verify current terms before use. Use instrumental mode. Check actual tempo and key after export, because generated music may drift. Edit in a DAW: trim to exact bars, align stems to sample zero, and make seamless loops. Prefer Suno stem export if available; otherwise generate the full arrangement and separate stems, then repair bleed manually. Stingers can be cut from short generated pieces.

Suffix every prompt with: **"Instrumental, original composition, no vocals, no spoken words."** The prompts below are complete drafts.

| Cue | Tempo / key | Suno prompt draft |
|---|---|---|
| `mus_title` — The Mountain Sleeps | 70 BPM, D minor | "Instrumental dark fantasy title theme, 70 BPM, D minor, 4/4. Solo low cello states a slow regal four-note melody, deep contrabass drone, distant bronze bells, soft horns entering gradually, sparse timpani. Mysterious, ancient, wealthy and dangerous. Wide cinematic space, slow build, ends on a sustained low D so it can loop. Original composition, no vocals." |
| `mus_night_raid` — The Raid | 100 BPM, D minor | "Instrumental adaptive game combat music, exactly 100 BPM, D minor, 4/4, steady tempo with no intro. Driving frame drums and toms, low cello ostinato, contrabass, dark French horns and trombones, pizzicato strings, mischievous bassoon, metallic shakers and anvil accents. Epic but slightly playful. Chord progression D minor, B-flat major, G minor, A major. Consistent energy, loopable, original composition, no vocals." |
| `mus_day_counting` — Counting the Greed | 100 BPM (half-time feel), D major | "Instrumental cozy treasure-vault music, 100 BPM with relaxed half-time feel, D major, 4/4. Warm harp, soft nylon guitar, mellow cello, gentle hand percussion, subtle glockenspiel and coin-like metallic chimes, distant soft horns. Smug, contented, luxurious, a hint of mischief. Chord progression D major, B minor, G major, A major. Sparse and loopable, original composition, no vocals." |
| `mus_quartermaster` — The Iron Tax | 110 BPM, D minor | "Instrumental industrial fantasy boss battle, 110 BPM, D minor, 4/4. Heavy anvil percussion, pounding toms, rhythmic steam-like metallic hits, aggressive low trombones, cellos and contrabasses, gritty tuba melody. Relentless, mechanical, slightly comical military swagger. Loopable, original composition, no vocals." |
| `mus_vaelen` — The Gildbreaker | 105 BPM, D Phrygian | "Instrumental dark ritual boss music, 105 BPM, D Phrygian, 4/4. Cold pipe organ, high tense violins, swinging chain-like metallic percussion, deep processional drums, wordless choir texture used as an instrument, sharp brass stabs. Fanatical, austere, ominous. Loopable, original composition, no lyrics or spoken words." |
| `mus_finale_siege` — The Dragonslayer Siege, Phase 1 Royal Vanguard | 120 BPM, D major | "Instrumental epic royal siege march, exactly 120 BPM, D major, 4/4, no intro. Military snare drums, regal trumpets, French horns, taiko-style drums, strict marching cellos. Arrogant king leading an unstoppable army. Ceremonial and overwhelming. Loopable, original composition, no vocals." |
| `mus_finale_siege` — Phase 2 Shattered Crown | 120 BPM, D minor | "Instrumental furious fantasy boss battle, exactly 120 BPM, D minor, 4/4, no intro. Fast double-time string ostinatos, heavy war drums, aggressive low brass, cymbals, towering cello melody. A proud kingdom collapsing into chaos against a giant dragon. Loopable, original composition, no vocals." |
| `mus_finale_siege` — Phase 3 The Gilded Duel | 120 BPM, D minor building to D major | "Instrumental final duel music, exactly 120 BPM, D minor, 4/4. Begins with a lone cello, then full orchestra with soaring horns, violins, trombones, timpani and wordless choir texture. Epic, desperate, noble and monstrous at once, rising toward a powerful D major climax. Original composition, no lyrics or spoken words." |
| `mus_victory` — Sovereign of the Mountain | 90 BPM, D major | "Instrumental triumphant fantasy victory theme, 90 BPM, D major, 4/4. Broad French horns, warm trumpets, full strings, timpani, harp, shimmering bronze bells. Majestic, greedy celebration of a victorious dragon on a mountain of gold. Strong opening hit, resolves fully, original composition, no vocals." |
| `mus_defeat` — The Hoard Falls | 60 BPM, D minor | "Instrumental short somber fantasy defeat cue, 60 BPM, D minor. Solo cello, sparse low piano, fading contrabass, a single distant bell. Empty cavern, a dying ember, quiet regret with a slight dark irony. Ends in silence, original composition, no vocals." |
| `mus_credits` — Everything Gilded | 84 BPM, D major / D minor | "Instrumental end credits fantasy suite, 84 BPM, 4/4, moving between D minor and D major. Gentle harp and cello opening, playful pizzicato and bassoon in the middle, warm horns and full strings near the end, subtle metallic percussion. Reflective, charming, grand. Original composition, no vocals." |
| Stinger set | 100 BPM, D | "Instrumental collection of short cinematic fantasy stingers, D minor and D major, separated by silence. Brass hits, descending comic trombone phrase, rising pizzicato, timpani hits, harp glissando, bronze bells. Dry endings, original composition, no vocals." |
| `mus_trailer` | 100 BPM, D minor to D major | "Instrumental cinematic game trailer music, 100 BPM, D minor, 4/4. Starts almost silent with a single metallic coin-like bell and low drone, huge brass and percussion entrance, rhythmic hits with pauses for sound effects, playful pizzicato moment, escalating drums, brief silence, final triumphant D major chord. Original composition, no vocals." |

For better stem separation in the night cue, generate the main cue first, then request layered variations using the same tempo and mood. If the separated stems are unusable, the fallback is to render three intensity versions (low, medium, high) and crossfade between synchronized versions. Do not pitch-shift whole songs at runtime to fake intensity.

### 7.7 Music asset memory

Decoded audio is much larger than compressed audio: 48 kHz stereo float32 is about 0.384 MB per second. A 38.4 s stereo stem is therefore about 14.7 MB decoded. Six night stems would be about 88 MB if fully decoded, which is too much for mobile.

- Desktop High/Ultra: decode the current cue's stems fully if within budget, or use the chunked approach below.
- Mobile and Low: stream music in synchronized chunks. Pre-split each stem into 4-bar chunks (9.6 s at 100 BPM), keep the current and next chunk decoded, and schedule them back-to-back on the AudioContext clock. Store each independently decodable chunk as a separate byte range inside one packed file per stem or per cue, with offsets in the manifest, so chunking does not increase the shipped file count. Trim codec padding using stored sample offsets so loop seams remain gapless.
- Simpler mobile fallback if chunking slips: ship a stereo music mix per intensity level (base, mid, high) and crossfade synchronized mixes. Preserve thief urgency and Ember Core tension with short overlay loops. This fallback reduces layer independence only.
- Load only the current cue and prefetch the next likely cue during Day Phase. Release the previous cue after its crossfade.
- Verify encoder padding and loop seams on desktop browsers and iPhone Safari in week 1.

---

## 8. Ambience per area

The Gullet uses one global low cave tone, with local beds blended by the dragon's position. Crossfade between areas over 1.5–2 s. Keep at most two local area beds active, plus nearby point emitters.

| Area | Night ambience | Day variation | Random details | Reverb |
|---|---|---|---|---|
| **The Hoard Chamber** | Deep domed air, warm brazier crackle, Central Mound coin bed scaled by pile size, faint molten hum from floor cracks. | Soft high airflow through ceiling fissures, brighter and calmer; brazier stays; dragon purr. | Water drip, settling goblet, distant pebble, brazier pop. | Large dome, 2.8 s decay, 35 ms pre-delay. |
| **The Throat** + **The Maw Gate** | Cool wind funnelling inward, iron chains creaking, torches fluttering. Outside night insects faintly audible. | Open mountain breeze and distant birds. | Marches approaching before waves, loose pebbles, wind gust. Arrival horn 3 s before each wave, panned to the gate. | Tunnel, 1.6 s, distinct early reflections. |
| **The Pickpocket Crawl** | Tight, dry, earthy scrape; thin whistle through a narrow opening; small stones trickling. | Faint outside chatter quickly fading. | Skittering gravel, muffled Pilferer whispers, rope creak. Opening: pickaxes and a rubble burst. | Close and dry, 0.7 s, slightly boxy. |
| **The Sunken Gallery** | Cold rising air from the chasm, dripping water below, groaning old mine timbers and rusty rails. | Slightly warmer breeze; drips remain. | Distant cart wheel, metal rail tick, rock falling into the chasm. | Deep chasm, 3.2 s, dark tail. |
| **The Bone Gallery** + **Slayer's Bridge** | Hollow wind through bones, tattered banners flapping, dry bone ticks underfoot. | Quiet wind; banners barely move. | Rusted sword ringing softly, bones collapsing, faint ring from the pristine golden statue. Bridge adds open wind from the Coinfall. | Medium stone alcove, 1.8 s. |
| **The Treasure Vaults** (East Vault, West Vault) | Hushed, enclosed, dense small-coin rustle; faint crystalline shimmer from jewels. East Vault is slightly brighter; West Vault has a lower hum. Same base loop, different detail set. | Warm quiet; jewels glint with tiny high ticks. | Cup tipping, lock clicking, gem sliding. | Small reflective room, 1.1 s. |
| **The Coinfall** | Low upward draft and deep molten rumble from 18 m below; occasional lost coin tink echoing far down. | Same rumble, 3 dB lower. | Rising heat puff, distant coin bounce with no water splash. | Shares Hoard Chamber reverb with extra send; long darkened tail. |
| **The Dragonslayer's Breach** | Roaring wind through the broken wall, crackling burning debris, crumbling rubble. | Not open during normal Day Phases. | Falling masonry, embers popping. | Partly open, shorter exposed sound. |
| **The Siege Terrace** | Open storm wind, army crowd murmur without intelligible words, bonfires, banners snapping, distant catapult creaks. | Epilogue dawn: soft birds, gentle wind, retreating footsteps and dropped helmets. | Catapult launch whistle, ballista winch, armored footsteps. | Outdoor, very short reverb, 0.4 s. |
| **King's Road** (intro and epilogue only) | Night wind, crickets, footsteps and torches of approaching raiders. | Dawn birds and retreating survivors. | Signpost creak, horse tack, distant village bell. | Outdoor. |

**Night-by-night changes**
- Night 3: add distant industrial clanking and steam from the Sunken Gallery.
- Night 5: add a faint cold tonal drone beneath High Inquisitor Vaelen's presence.
- Night 6: add far-off siege drums and camp sounds through the Maw Gate; east-wall cracks shed pebbles.
- Night 7 Phase 2: add a thin icy hiss for the creeping frost mist. Phase 3: side entrances seal, army sound drops away, and a warm airy tone accompanies the dawn light.

**Dawn kingdom beats:** each skippable dawn title card gets one short nonverbal cue: Night 1 a village bell, Night 2 a stamp and parchment, Night 3 a steam whistle, Night 4 cart wheels, Night 5 a solemn bell, Night 6 several mismatched horns, Night 7 royal trumpets. No narrator is required.

**Wave arrival:** 3 s before spawning, the chosen Cave Mouth plays a horn and marching loop from that direction. Pilferers entering through the Pickpocket Crawl use muffled scurrying and a small pick scrape instead of a full horn.

**Environment destruction:** pillars crack and crash; braziers tumble with a burst of embers; bridges give a 0.6 s cracking warning then a long collapse into the chasm. Raiders knocked into a chasm use a short comic falling yelp and a distant dust puff.

**Mixing ambience:** ambience sits well below gameplay. Random details occur every 4–11 s, randomized, and are skipped automatically when combat voice limits are near capacity. One shared reverb convolver is active on mobile; desktop can crossfade two. Change reverb by blending between preloaded impulse responses or by using two desktop convolvers only during transitions.

---

## 9. Mixing and ducking

### 9.1 Bus graph

```text
Coins (gold) -----+
Dragon -----------+
Combat -----------+--> SFX submix --------+
Telegraphs -------+                       |
Thief alerts -----+                       |
                                          |
Ambience -------> Ambience duck ----------+
Music stems ----> Music gain --> Music duck --> pause filter
Stingers -------> Music duck (lighter) ---+
Voice/Barks ----> Voice bus --------------+
UI -------------> UI bus -----------------+--> Master --> safety limiter --> destination

Dry SFX sends --> shared reverb --> reverb return --> SFX submix
```

Player settings expose **Master, Music, SFX, Ambience, Voice, UI**, matching the five groups in `05_TECH_AND_PRODUCTION.md`, with SFX sub-buses internal. Defaults: Master 80%, Music 65%, SFX 100%, Ambience 70%, Voice 85%, UI 70%. Use a perceptual volume curve (gain = slider²). Provide mute, mono output, subtitles, bark frequency, and a **Dynamic Range** choice: Full (desktop default) or Night/small-speaker (more compression, less sub-bass). Mobile defaults to the small-speaker mode but the player can change it.

### 9.2 Loudness targets

- Final game mix: **-16 LUFS integrated** on desktop during representative combat; mobile small-speaker mode may reach about **-15 LUFS**. True peak ceiling **-1 dBTP**.
- Music stems: balance each full cue to about **-20 LUFS** before bus gain; keep stem relationships intact by applying the same gain to every stem in a set.
- Voice: **-18 LUFS** before bus gain.
- SFX: normalize by category, preserving relative impact. Hero impacts peak around -3 dBFS before mixing; small coin clinks around -12 to -8 dBFS; UI hover around -20 dBFS.
- High-pass nonessential sounds at 30 Hz. Coins high-pass at 180 Hz. Voice high-pass at 100 Hz and gentle presence boost around 2–4 kHz.
- Master: gentle glue compressor (ratio 2:1, threshold -14 dB, attack 15 ms, release 150 ms) followed by a limiter. Web Audio `DynamicsCompressorNode` is not a true brickwall limiter; leave headroom and verify offline renders. Do not rely on heavy limiting to hide too many voices.

### 9.3 Ducking matrix

Use event-driven gain automation rather than many compressor sidechains. Each bus has a user-volume gain and a separate duck gain, so ducking never changes saved settings. When several ducks overlap, apply the **strongest** duck per target, not the sum of all ducks.

| Trigger | Targets | Amount | Attack | Hold / release |
|---|---|---|---|---|
| Adventurer bark | Music, Ambience | -3 dB music, -2 dB ambience | 40 ms | Hold through line, release 250 ms |
| Boss bark | Music, SFX except telegraphs | -5 dB music, -2 dB SFX | 40 ms | Release 400 ms |
| Dragon roar / tier-up | Music, Ambience | -4 dB | 20 ms | Release 500 ms |
| Bullion Slam / Coin Avalanche | Music, Ambience, low-priority coins | -5 dB music, -6 dB ambience, -4 dB coin details | 10 ms; include 80 ms pre-impact dip | Release 700 ms |
| Sapper or boss explosion | Music | -3 dB | 10 ms | Release 350 ms |
| Critical telegraph (arrow, fuse, ballista) | None by default; telegraphs have reserved priority | If mix is crowded, reduce coin details by -3 dB | 10 ms | Release 200 ms |
| Stinger | Music stems | -3 to -5 dB | 20 ms | Duration of stinger, release 300 ms |
| Ember Core entered | Music layers and ambience | Immediate 150 ms drop, then Ember tension | 10 ms | Replaced by new state |
| King Aldric entrance / phase change | All except boss voice and cinematic SFX | -8 dB or full musical silence for scripted beats | 30 ms | Scripted |
| Pause | Music, SFX, Ambience | Music -6 dB and low-pass; gameplay loops fade to silence | 150 ms | Resume 150 ms |

Telegraphs and thief alerts are never ducked by more than 2 dB, except during the final cinematic. Dragon's Greed inhale should not duck its own reward chimes.

### 9.4 Pause and loops

On pause, fade gameplay loops out and remember which logical loops were active. On resume, restart only loops whose simulation state is still active. Stop one-shot tails longer than 200 ms when pausing. UI sounds remain active. When the tab is hidden, the game pauses per tech plan; suspend audio after a short fade.

---

## 10. Spatial audio

### 10.1 Listener

The game camera is a 52° angled top-down camera 16–36 m away. Attaching the listener directly to that camera would make every sound distant and change loudness whenever the dragon grows and the camera zooms out.

- Create one `THREE.AudioListener`, which owns the single AudioContext.
- Add the listener to the **scene**, not the camera. Each frame place it **3 m above** a point between the dragon and the camera's ground focus: 80% dragon, 20% camera focus.
- Orient it with the camera's horizontal forward direction projected onto the ground, and use world up. Screen-right then equals audio-right, and sounds toward the top of the screen are slightly in front.
- During cinematics, blend the listener toward the cinematic focus over 0.5 s.
- If the scene or camera changes, keep the same listener and context.

### 10.2 Emitters

Use pooled `THREE.PositionalAudio` objects for world sounds. Verified against Three.js r188: each `PositionalAudio` creates a `PannerNode` connected to its `gain`, and `Audio` connects that gain to `listener.getInput()`. To route into our mixer, disconnect `sound.gain` from the listener input once at pool creation and connect it to the appropriate bus. Add the reverb send from the same gain. Do not change Three's per-sound filters after that without rechecking the route.

- **Panning:** desktop uses `equalpower` for most sounds and `HRTF` only for up to 8 important emitters (dragon breath, boss, nearest thief, major ambience points). Mobile uses `equalpower` for all. Both remain positional.
- **Distance model:** `inverse`, refDistance 6 m, rolloffFactor 1.0, maxDistance 60 m. Fade to silence between 40 and 60 m using the voice gain, because inverse distance does not reach zero at maxDistance.
- Scale attenuation gently with camera zoom so sounds at the edge of the visible screen remain audible at Calamity: multiply effective distance by `clamp(20 / cameraDistance, 0.6, 1)`, or equivalently adjust refDistance. Keep the dragon itself at a consistent level.
- Convert positional SFX and voices to **mono** before export. Stereo is for music, wide ambience beds and non-positional UI.
- Barks use light spatialization: 60% positional, 40% centered, so words remain intelligible.
- UI, music, stingers and Ember Core heartbeat are 2D.
- Central Mound is one emitter at the mound; ambience beds are mostly 2D or wide stereo.

### 10.3 Offscreen and occlusion

- Fleeing thieves beyond the screen stay audible at a minimum level (-12 dB relative to onscreen) and pan toward their escape direction, clamped to ±0.8. Their visual edge arrow remains the primary indicator.
- Spawn horns play from the direction of the Cave Mouth, even if offscreen.
- Occlusion is simple and zone-based: if emitter and listener are in different areas separated by a wall, apply -4 dB and a shared low-pass where available. Do not run per-sound raycasts. Use one filtered group per area on desktop; mobile uses volume reduction only.
- Hoard Dive muffles the dragon's own layers briefly through a filter on the dragon sub-bus; the separate underwater-like coin loop sells the movement.
- No real-time Doppler processing. The Torch Sapper flight whistle is an authored sound.

### 10.4 Updates

Update listener and moving emitter positions at most once per rendered frame. Stationary one-shots store their position at start. Smooth parameter changes with `setTargetAtTime` to avoid clicks. If an entity is removed, its sound either finishes at the last position or fades out over 30 ms.

---

## 11. Voice limits, pooling and loading

"Voice" here means an active audio playback instance, including music stems and loops.

### 11.1 Budgets

| Category | Desktop Ultra / High | Mobile Medium | Low |
|---|---:|---:|---:|
| Music stems and stingers | 8 | 6 | 4 |
| Gold and coins | 14 | 7 | 5 |
| Dragon and combat | 18 | 9 | 6 |
| Telegraphs and thief alerts (reserved) | 6 | 4 | 3 |
| Adventurer barks | 3 | 2 | 2 |
| Ambience | 6 | 3 | 2 |
| UI | 4 | 3 | 2 |
| **Total active voices** | **59** | **34** | **24** |
| HRTF panners | ≤ 8 | 0 | 0 |
| Decoded audio memory target | ≤ 160 MB | ≤ 56 MB | ≤ 40 MB |

Desktop is the full mix; if a desktop machine selects a lower quality tier, audio can adapt independently. Provide **Audio Quality: Auto / High / Medium / Low** so a player can keep full audio even with reduced graphics.

Crossfades must fit inside the music budget. Stop fading-out stems once silent. If a transition needs more music voices, fade the outgoing cue faster. The finale uses fewer simultaneous stems than the night raid.

### 11.2 Priority and stealing

1. **Critical:** telegraphs, thief escape, Ember Core, boss phase cues.
2. **Hero:** Bullion Slam, dragon roars, gild completion, statue shatters, Sack Pop.
3. **Player action:** claws, breath, movement, reclaim.
4. **Character:** barks.
5. **Detail:** individual coin bounces, adventurer footsteps, ambient random sounds.

Per-sound limits: single coin clink 6 desktop / 3 mobile; Claw Rend impact 4 / 2; dragon footstep 2; Molten Breath 1 main loop + 1 contact loop; avalanche 1 full + 1 extra transient; each bark category follows Section 4.3.

When a pool is full, discard or replace the lowest-priority, quietest, oldest eligible voice. Never steal a critical voice for a detail sound. If the incoming sound is lower priority than everything active, drop it. Fade stolen voices over 8–15 ms. Inaudible distant detail sounds are not started.

### 11.3 Pool implementation

- Preallocate pooled emitter objects up to the active budget. AudioBufferSourceNode itself is single-use; reuse the surrounding Three.js PositionalAudio object, PannerNode, gain and send nodes.
- On end, clear the object reference, reset loop and playback rate, and return the emitter to the pool.
- Use generation counters on pooled emitters so a late callback cannot stop a newer sound assigned to the same emitter.
- Logical loops (breath, fuse, cart wheels, harpoon drag) are keyed by entity and ability. Creating the same loop twice returns the existing loop.
- Use a separate visual/audio RNG so audio variation never changes the deterministic simulation RNG.
- Update audio scheduling from real time / AudioContext time. Limit new sound starts to 12 per frame on desktop and 6 on mobile; aggregate or defer lower-priority events. Critical events always start immediately.
- Add active voices, stolen voices, decoded memory and context state to the performance overlay.

### 11.4 Delivery format and file count

- Master files: 48 kHz / 24-bit WAV in `assets-src/`, never shipped in the ZIP.
- Prefer **Opus in WebM** for modern browsers, with **AAC in MP4/M4A** fallback for browsers that fail a decode test. `canPlayType` alone is not sufficient; test `decodeAudioData` on the target iPhone.
- Every extra fallback format increases ZIP size and file count. If week-1 tests show one format decodes reliably everywhere, ship that format only. The final itch.io ZIP must work offline as a bundle, so include whichever formats are actually needed. A single common AAC format is an acceptable fallback if its loop gaps are handled.
- Pack short SFX into **audio sprites** by category and night, with exact offsets in a manifest. Add 50 ms padding between clips to prevent bleed. Keep long music and ambience as separate files.
- Budget: **≤ 90 audio files desktop + mobile combined**, within the project's 600-file target. Prefer shared files across platforms and reduce variety or concurrency on mobile, rather than duplicating every file per platform.
- Transfer budget: first playable audio **≤ 3 MB desktop / ≤ 2 MB mobile**; full audio **≤ 24 MB** in the shipped ZIP. This supports art's target of a compact overall build. If the full soundtrack needs more, raise the audio budget only after checking the global limit.
- Bitrates: SFX mono 64–96 kbps Opus; voice mono 48–64 kbps; music stereo 96–128 kbps desktop. Use the same music files on mobile unless size testing requires otherwise.
- Decode during loading, with concurrency 2 on desktop and 1–2 on mobile. Do not decode a large batch during combat.
- Load order: title and core SFX → Night 1 → next night during Day Phase. Unload previous boss banks after the fight. Keep compressed bytes only if needed for re-decoding; otherwise release them.

---

## 12. Mobile and iOS Safari

The platform strategy applies: desktop browser is the authoritative full-fidelity target. Mobile gets the same cues, dialogue content, music states and timing. Only density, spatial processing, memory and low-frequency presentation change.

### 12.1 Unlock flow

1. Show the title screen immediately. No autoplay audio.
2. On the first **click**, **touchend** or keyboard activation, synchronously create or resume the shared AudioContext inside the user-gesture handler. Do not await asset loading before calling `resume()`.
3. In that same handler, play a one-sample silent buffer to complete the unlock on older WebKit versions. If any HTML media elements are used, unlock them in this handler too.
4. Create the Three.js AudioListener only after choosing the context, or create the context through Three's shared audio context and reuse it. Never create a second context. If preloading requires decoding before unlock, defer decoding until the context exists or fetch compressed data first.
5. When the context reaches `running`, fade the master bus in over 300 ms and start the title music or the current scene.
6. Keep the unlock listeners installed until unlocking succeeds. If the context later becomes `suspended` or `interrupted`, show a small unobtrusive "Tap to restore sound" indicator if automatic resume fails, and retry on the next gesture.

Support both pointer and touch events carefully so one tap does not trigger two UI actions. Gamepad input does not reliably unlock browser audio; if the first input is a gamepad, keep a visible prompt to click or tap.

### 12.2 Interruptions and lifecycle

- Listen to `visibilitychange`, `pagehide` and `pageshow`. On hidden page, pause gameplay and suspend the AudioContext. On return, keep the game paused until the player resumes, then resume audio from that user gesture.
- Handle iOS interruptions such as calls, Siri and switching apps through `statechange`.
- Where supported, set `navigator.audioSession.type = "ambient"` so Web Audio respects the iPhone silent switch and mixes with other audio. If the API is unavailable, rely on in-game mute and volume controls. Test actual silent-switch behavior on Lucas's iPhone; do not promise identical behavior across iOS versions.
- Always show an accessible mute button on the title screen and in the pause menu.
- If audio fails entirely, gameplay continues normally and visual telegraphs remain complete.

### 12.3 Performance rules

- Use one AudioContext with `latencyHint: "interactive"`; fall back to default if creation fails. Do not force an unsupported sample rate.
- Mobile and Low reduce coin detail voices, decorative layers and random ambience first. Keep every telegraph, thief cue, gild completion, main avalanche and spoken line.
- Use pre-rendered combined mobile layers only if memory measurements justify them. The default is the same samples with fewer overlapping detail voices.
- Phone speakers: ensure important low-frequency events contain midrange harmonics. The small-speaker mode adds a gentle high-pass around 35 Hz and harmonic saturation on a shared dragon/combat bus; it does not remove the original low end on desktop.
- Adaptive reduction: if audio underruns or frame time remains poor after the rendering scaler has acted, reduce detail voices by 20% for at least 10 s. Restore gradually. Never change gameplay or telegraph timing.
- Avoid allocating node graphs per coin. Reuse pools and disconnect unused nodes.
- Do not decode all barks or all nights at once. Load the current night's voice bank.
- Monitor memory after repeated restarts of a run; decoded memory should return to baseline.

### 12.4 Documented tradeoffs

| Feature | Desktop | Mobile / Low | Why |
|---|---|---|---|
| Coin cascades | Many individual clinks over layered beds | Same beds, fewer individual clinks | Preserves the sound of abundance with less CPU |
| Avalanche | Multiple moving wave emitters | One main avalanche emitter plus tail | Same hero moment |
| Spatialization | Equal-power plus selected HRTF | Equal-power stereo | Lower CPU cost |
| Reverb | Two convolvers during area transitions | One convolver, short dip or dry blend when changing impulse | Limits CPU and avoids clicks |
| Music | Full synchronized stems | Same stems in chunks, or synchronized intensity mixes if needed | Limits decoded memory |
| Occlusion | Area-based volume and filtering | Area-based volume only | Simpler processing |

No feature is removed from desktop to satisfy mobile.

---
## 13. Full asset list

**Sources:** **Sonniss** = free Sonniss GDC Game Audio bundles; **ElevenLabs SFX** = ElevenLabs sound-effect generation; **ElevenLabs voice** = ElevenLabs original synthetic voices; **Suno** = Suno music. Combined sources mean a layered edit, with Sonniss providing recorded texture and ElevenLabs providing designed or fantastical layers. If a Sonniss bundle lacks a suitable recording, generate that layer with ElevenLabs SFX and update the log.

**Priority tiers**
- **P0 — Slice core:** required for the Jan 7 vertical slice. Includes all four slice starter enemies.
- **P1 — Slice polish:** add to the slice if time allows; otherwise complete in week 2.
- **P2 — Full game:** required for the complete seven-night run, according to the final content.
- **P3 — Extra:** add only if ahead of schedule.

"Clips" is the target number of variations or separate layers. Repeated use and runtime layering create additional variety.

### Gold

| ID | Description | Clips | Source | Priority |
|---|---|---:|---|---|
| `gold_coin_single` | Light copper and gold coin clinks on stone | 12 | Sonniss | P0 |
| `gold_sovereign` | Warm mid-weight Gold Sovereign clinks | 6 | Sonniss | P0 |
| `gold_ingot` | Heavy Ingot and Bullion Bar knocks | 4 | Sonniss + ElevenLabs SFX | P1 |
| `gold_coin_mound` | Soft coin landings absorbed by the pile | 6 | Sonniss | P0 |
| `gold_scatter` | Short handful scatter | 5 | Sonniss | P0 |
| `gold_cascade_loop` | Medium cascading coins loop | 2 | Sonniss | P0 |
| `gold_mound_small` | Small Central Mound idle loop | 1 | Sonniss | P0 |
| `gold_mound_mid` | Medium Central Mound idle loop | 1 | Sonniss | P0 |
| `gold_mound_huge` | Huge Central Mound deep loop | 1 | Sonniss + ElevenLabs SFX | P1 |
| `gold_mound_detail` | Goblet tips, chains shift, spinning coin settles | 6 | Sonniss | P1 |
| `gold_spend` | Coins peeling off scales when spending | 4 | Sonniss + ElevenLabs SFX | P0 |
| `gold_damage` | Scale scrape and vaporized-gold sizzle | 4 | ElevenLabs SFX + Sonniss | P0 |
| `gold_reclaim` | Tuned reclaim chimes, rendered across the pentatonic ladder | 8 | ElevenLabs SFX | P0 |
| `gold_reclaim_shimmer` | Combined shimmer for large merges | 3 | ElevenLabs SFX | P0 |
| `gold_expire` | Cooling hiss and sinking coins | 3 | ElevenLabs SFX | P0 |
| `gold_coinfall` | Coins falling into the deep chasm | 3 | Sonniss + ElevenLabs SFX | P1 |
| `gold_avalanche_small` | Small avalanche for Hatchling and Whelp | 2 | Sonniss + ElevenLabs SFX | P0 |
| `gold_avalanche_large` | Large avalanche crest and body | 2 | Sonniss + ElevenLabs SFX | P0 |
| `gold_avalanche_tail` | Settling coins after avalanche | 2 | Sonniss | P0 |
| `gold_sack_scoop` | Handfuls of coins stuffed into burlap | 4 | Sonniss | P0 |
| `gold_sack_jingle` | Rhythmic loaded sack loop | 2 | Sonniss | P0 |
| `gold_sack_pop` | Burlap burst and coin fountain | 3 | Sonniss + ElevenLabs SFX | P0 |
| `gold_molten_start` | Viscous molten-gold ignition | 2 | ElevenLabs SFX | P0 |
| `gold_molten_loop` | Furnace roar, thick bubbling and sizzle loop | 1 | ElevenLabs SFX + Sonniss | P0 |
| `gold_molten_contact` | Molten contact sizzle loop | 1 | Sonniss | P0 |
| `gold_molten_end` | Cooling drips and breath release | 3 | ElevenLabs SFX + Sonniss | P0 |
| `gold_slag_loop` | Burning slag puddle loop | 1 | Sonniss | P1 |
| `gold_gild_progress` | Crystalline gilding texture loop | 1 | ElevenLabs SFX | P0 |
| `gold_gild_complete` | Crystal lock and tuned bell | 4 | ElevenLabs SFX | P0 |
| `gold_statue_tick` | Statue cooling and expiry crackles | 4 | Sonniss + ElevenLabs SFX | P0 |
| `gold_shatter` | Gilded Statue shatter and profit bloom | 4 | ElevenLabs SFX + Sonniss | P0 |
| `gold_shatter_chain` | Chain-shatter burst | 2 | ElevenLabs SFX + Sonniss | P1 |

### Dragon

| ID | Description | Clips | Source | Priority |
|---|---|---:|---|---|
| `dr_roar_ember` | Cracked Ember Core screech | 2 | ElevenLabs SFX | P0 |
| `dr_roar_hatchling` | Hatchling roar | 3 | ElevenLabs SFX | P0 |
| `dr_roar_whelp` | Whelp roar | 3 | ElevenLabs SFX | P0 |
| `dr_roar_wyrm` | Wyrm roar | 3 | ElevenLabs SFX | P0 |
| `dr_roar_sovereign` | Sovereign roar | 3 | ElevenLabs SFX | P0 |
| `dr_roar_calamity` | Calamity roar | 3 | ElevenLabs SFX + Sonniss | P1 |
| `dr_idle_small` | Ember Core and Hatchling breathing loops | 2 | ElevenLabs SFX | P0 |
| `dr_idle_mid` | Whelp and Wyrm breathing loops | 2 | ElevenLabs SFX | P0 |
| `dr_idle_large` | Sovereign and Calamity breathing loops | 2 | ElevenLabs SFX + Sonniss | P1 |
| `dr_step_small` | Hatchling and Ember Core claw steps, stone and gold | 6 | Sonniss | P0 |
| `dr_step_mid` | Whelp and Wyrm footsteps, stone and gold | 8 | Sonniss | P0 |
| `dr_step_large` | Sovereign and Calamity footsteps, stone and gold | 8 | Sonniss + ElevenLabs SFX | P1 |
| `dr_wing_small` | Small and medium wing beats | 4 | Sonniss + ElevenLabs SFX | P0 |
| `dr_wing_large` | Large wing beats | 4 | Sonniss + ElevenLabs SFX | P1 |
| `dr_claw_swing` | Claw Rend swings | 4 | Sonniss | P0 |
| `dr_bite` | Heavy bite growl and jaw snap | 3 | ElevenLabs SFX + Sonniss | P0 |
| `dr_tail` | Tail Sweep coil and circular coin whoosh | 3 | ElevenLabs SFX + Sonniss | P0 |
| `dr_dive_in` | Hoard Dive plunge | 2 | Sonniss + ElevenLabs SFX | P0 |
| `dr_dive_loop` | Submerged coin travel loop | 1 | Sonniss | P0 |
| `dr_dive_out` | Hoard Dive eruption | 2 | Sonniss + ElevenLabs SFX | P0 |
| `dr_slam_impact` | Bullion Slam landing impact | 2 | Sonniss + ElevenLabs SFX | P0 |
| `dr_greed_loop` | Dragon's Greed inhale and coin vortex loop | 1 | ElevenLabs SFX + Sonniss | P0 |
| `dr_greed_end` | Final gulp when vacuum ends | 2 | ElevenLabs SFX | P1 |
| `dr_hurt` | Dragon hurt grunts | 5 | ElevenLabs SFX | P0 |
| `dr_armor` | Gold armor locking on and falling off | 4 | Sonniss + ElevenLabs SFX | P0 |
| `dr_ember_loop` | Ember Core crackle and heartbeat loop | 1 | ElevenLabs SFX | P0 |
| `dr_ember_enter` | Ember Core exposure and recovery | 2 | ElevenLabs SFX | P0 |
| `dr_sleep_wake` | Sleeping breaths, snore, eye ignition | 4 | ElevenLabs SFX | P0 |
| `dr_purr` | Content day purr and rumble | 3 | ElevenLabs SFX | P1 |
| `dr_death` | Ember Core shatter and final breath | 1 | ElevenLabs SFX | P0 |
| `dr_variant_magma` | Magma Drake additional layers | 4 | ElevenLabs SFX | P3 |
| `dr_variant_obsidian` | Obsidian Juggernaut additional layers | 4 | Sonniss + ElevenLabs SFX | P3 |
| `dr_variant_basilisk` | Covetous Basilisk additional layers | 4 | ElevenLabs SFX | P3 |

### Combat and adventurers

| ID | Description | Clips | Source | Priority |
|---|---|---:|---|---|
| `cb_hit_cloth` | Cloth and padded body impacts | 4 | Sonniss | P0 |
| `cb_hit_metal` | Armor impacts | 4 | Sonniss | P0 |
| `cb_hit_wood` | Wooden impacts | 3 | Sonniss | P1 |
| `cb_hit_glass` | Glass flask and backpack impacts | 3 | Sonniss | P2 |
| `cb_deflect` | Tail Sweep projectile deflection | 3 | Sonniss + ElevenLabs SFX | P0 |
| `cb_enemy_down` | Comic knockdown and flop | 5 | Sonniss | P0 |
| `cb_enemy_step` | Adventurer footsteps, grouped | 4 | Sonniss | P1 |
| `cb_peasant_trip` | Peasant trip and straw hat flop | 2 | Sonniss | P0 |
| `cb_shield_block` | Shieldbearer block and taunt taps | 4 | Sonniss | P0 |
| `cb_shield_break` | Guard break and rolling armor | 2 | Sonniss | P0 |
| `cb_bow_aim` | Longbowman rising aim telegraph | 2 | ElevenLabs SFX + Sonniss | P0 |
| `cb_bow_fire` | Bow release and arrow flight | 3 | Sonniss | P0 |
| `cb_sapper_fuse` | Torch Sapper fuse loop | 1 | Sonniss | P1 |
| `cb_sapper_fly` | Batted Torch Sapper whistle | 2 | ElevenLabs SFX | P1 |
| `cb_explosion` | Keg explosion | 3 | Sonniss + ElevenLabs SFX | P1 |
| `cb_banner` | Rally Banner plant, flutter and destruction | 3 | Sonniss | P2 |
| `cb_harpoon` | Harpoon crank, fire, latch and snap | 4 | Sonniss | P2 |
| `cb_harpoon_drag` | Harpoon Trapper dragging loop | 1 | Sonniss | P2 |
| `cb_frost` | Frost Flask throw, break and freeze | 3 | Sonniss + ElevenLabs SFX | P2 |
| `cb_tonic` | Avarice Tonic fizz | 2 | ElevenLabs SFX | P2 |
| `cb_backpack` | Tax Alchemist backpack swell and pop | 2 | ElevenLabs SFX | P2 |
| `cb_cart_loop` | Loot Cart squeaky wheels loop | 1 | Sonniss | P1 |
| `cb_cart_scoop` | Loot Cart shoveling | 2 | Sonniss | P1 |
| `cb_cart_bell` | Loot Cart brass warning bell | 1 | Sonniss | P1 |
| `cb_cart_break` | Loot Cart destruction and bullion geyser | 2 | Sonniss + ElevenLabs SFX | P1 |
| `cb_champion` | Sunblade Champion sword telegraph, cleave and slam | 4 | ElevenLabs SFX + Sonniss | P2 |
| `cb_chasm_fall` | Comic chasm fall and distant dust puff | 2 | ElevenLabs SFX + Sonniss | P2 |
| `bs_quartermaster_loop` | Siege Plow engine and pistons | 1 | Sonniss + ElevenLabs SFX | P2 |
| `bs_quartermaster_actions` | Plow charge, hatch, furnace and destruction | 5 | Sonniss + ElevenLabs SFX | P2 |
| `bs_vaelen` | Censer Flail, Ash-Shatter and Purifying Beams | 5 | ElevenLabs SFX + Sonniss | P2 |
| `bs_king_ram` | Gilded War-Ram movement, Aegis Bulwark and destruction | 4 | Sonniss + ElevenLabs SFX | P2 |
| `bs_king_sword` | Wyrmcleaver Greatsword swings and impacts | 5 | Sonniss + ElevenLabs SFX | P2 |
| `bs_king_element` | Wyrmcleaver radiant or frost layer, pending resolution | 2 | ElevenLabs SFX | P2 |
| `bs_king_standard` | King's Standard plant, healing loop and destruction | 3 | ElevenLabs SFX + Sonniss | P2 |
| `bs_ballista` | Siege Ballista winch and bolt | 3 | Sonniss | P2 |
| `bs_catapult` | Catapult launch and flaming rock impact | 3 | Sonniss | P2 |
| `bs_execution` | Gilded Execution and crown shatter | 3 | ElevenLabs SFX + Sonniss | P2 |

### Lair and ambience

| ID | Description | Clips | Source | Priority |
|---|---|---:|---|---|
| `lr_wave_horn` | Spawn warning horn | 2 | ElevenLabs SFX | P0 |
| `lr_march` | Approaching raider march loop | 1 | Sonniss | P0 |
| `lr_escape` | Thief wealth disappearing through a Cave Mouth | 2 | ElevenLabs SFX + Sonniss | P0 |
| `lr_pedestal` | Mound Pedestal rising | 1 | Sonniss | P1 |
| `lr_veins` | Molten Veins loop | 1 | Sonniss | P2 |
| `lr_stalactite` | Stalactite warning, fall and crash | 3 | Sonniss | P1 |
| `lr_decoy` | Fool's Decoy tinny jingle, snare and flash | 3 | Sonniss + ElevenLabs SFX | P2 |
| `lr_destroy` | Pillar, brazier and bridge destruction | 4 | Sonniss | P2 |
| `lr_unlock` | Area openings: pickaxes, rubble, torn bars, breach explosion | 4 | Sonniss + ElevenLabs SFX | P1 |
| `amb_global` | Global cave tone loop | 1 | Sonniss | P0 |
| `amb_hoard_night` | The Hoard Chamber night loop | 1 | Sonniss | P0 |
| `amb_hoard_day` | The Hoard Chamber day loop | 1 | Sonniss | P0 |
| `amb_throat` | The Throat and The Maw Gate loop | 1 | Sonniss | P0 |
| `amb_crawl` | The Pickpocket Crawl loop | 1 | Sonniss | P1 |
| `amb_sunken` | The Sunken Gallery loop | 1 | Sonniss | P2 |
| `amb_bone` | The Bone Gallery and Slayer's Bridge loop | 1 | Sonniss | P2 |
| `amb_vaults` | The Treasure Vaults loop | 1 | Sonniss | P2 |
| `amb_coinfall` | The Coinfall loop | 1 | Sonniss | P1 |
| `amb_breach` | The Dragonslayer's Breach loop | 1 | Sonniss | P2 |
| `amb_terrace` | The Siege Terrace loop | 1 | Sonniss | P2 |
| `amb_road` | King's Road night and dawn loops | 2 | Sonniss | P2 |
| `amb_details` | Area detail one-shots: drips, chains, bones, rails, pebbles, wind gusts | 12 | Sonniss | P1 |
| `amb_night_layers` | Night evolution layers: industry, cold drone, siege camp, frost | 4 | Sonniss + ElevenLabs SFX | P2 |
| `amb_dawn_beats` | Dawn kingdom beat cues | 7 | Sonniss + ElevenLabs SFX | P2 |
| `amb_endings` | Victory epilogue and defeat raider cheer | 3 | ElevenLabs SFX + Sonniss | P2 |

### UI

| ID | Description | Clips | Source | Priority |
|---|---|---:|---|---|
| `ui_title` | Title coin and bronze swell | 1 | Sonniss + ElevenLabs SFX | P0 |
| `ui_hover` | Hover and focus ticks | 3 | Sonniss | P0 |
| `ui_confirm` | Confirm | 2 | Sonniss | P0 |
| `ui_back` | Back and cancel | 2 | Sonniss | P0 |
| `ui_pause` | Pause open and close | 2 | Sonniss | P0 |
| `ui_slider` | Slider tick | 1 | Sonniss | P1 |
| `ui_ready` | Ability ready glint | 1 | ElevenLabs SFX | P1 |
| `ui_denied` | Ability denied or insufficient gold | 2 | Sonniss | P0 |
| `ui_tally` | Dawn Tally cascade and final stamp | 2 | Sonniss + ElevenLabs SFX | P0 |
| `ui_income` | Interest coin rain and ledger quill | 2 | Sonniss | P1 |
| `ui_offer` | Artifact offer reveal and rarity chimes | 5 | Sonniss + ElevenLabs SFX | P0 |
| `ui_reroll` | Reroll | 1 | Sonniss | P1 |
| `ui_purchase` | Artifact purchase | 2 | Sonniss | P0 |
| `ui_tag_place` | Six artifact tag placement signatures | 6 | ElevenLabs SFX + Sonniss | P0 |
| `ui_tag_combat` | Six artifact tag combat accents | 6 | ElevenLabs SFX + Sonniss | P1 |
| `ui_artifact_unique` | Loaded Dice, Shatterglass Chalice, Banshee Bell, Cursed Ruby, Golden Goose Egg and other signature accents | 10 | ElevenLabs SFX + Sonniss | P2 |
| `ui_warning` | Safe-Tier Warning | 1 | Sonniss | P0 |
| `ui_meltback` | Meltback | 1 | ElevenLabs SFX + Sonniss | P1 |
| `ui_synergy` | Synergy activated | 1 | ElevenLabs SFX | P1 |
| `ui_upgrade` | Lair upgrade purchase | 2 | Sonniss | P1 |
| `ui_scout` | Scout Report unroll | 1 | Sonniss | P0 |
| `ui_start_night` | Start night vault seal | 1 | Sonniss + ElevenLabs SFX | P0 |
| `ui_unlock` | Recap and unlock rewards | 2 | ElevenLabs SFX + Sonniss | P2 |

### Voices

| ID | Description | Clips | Source | Priority |
|---|---|---:|---|---|
| `vo_peasant` | Pitchfork Peasant lines | 7 | ElevenLabs voice | P0 |
| `vo_pilferer` | Pilferer lines | 8 | ElevenLabs voice | P0 |
| `vo_shieldbearer` | Shieldbearer lines | 6 | ElevenLabs voice | P0 |
| `vo_longbowman` | Longbowman lines | 5 | ElevenLabs voice | P0 |
| `vo_sapper` | Torch Sapper lines | 5 | ElevenLabs voice | P1 |
| `vo_marshal` | Banner Marshal lines | 5 | ElevenLabs voice | P2 |
| `vo_trapper` | Harpoon Trapper lines | 6 | ElevenLabs voice | P2 |
| `vo_alchemist` | Tax Alchemist lines | 5 | ElevenLabs voice | P2 |
| `vo_cart` | Vault Cart Crew exchanges; paired replies are stored together as one clip | 5 | ElevenLabs voice | P1 |
| `vo_champion` | Sunblade Champion lines | 7 | ElevenLabs voice | P2 |
| `vo_quartermaster` | The Iron Quartermaster lines | 5 | ElevenLabs voice | P2 |
| `vo_vaelen` | High Inquisitor Vaelen lines | 6 | ElevenLabs voice | P2 |
| `vo_king` | King Aldric the Undefeated lines | 8 | ElevenLabs voice | P2 |
| `vo_second_takes` | Second voice versions for swarm archetypes and extra gild reactions | 20 | ElevenLabs voice | P3 |
| `vo_nonverbal` | Shared grunts, giggles, panic yelps by archetype | 20 | ElevenLabs voice | P1 |

### Music and stingers

| ID | Description | Clips | Source | Priority |
|---|---|---:|---|---|
| `mus_title` | The Mountain Sleeps | 1 | Suno | P1 |
| `mus_night_raid` | Night raid stems N0–N5 | 6 | Suno | P0 |
| `mus_day_counting` | Day stems D0–D2 | 3 | Suno | P0 |
| `mus_quartermaster` | The Iron Tax | 1 | Suno | P2 |
| `mus_vaelen` | The Gildbreaker | 1 | Suno | P2 |
| `mus_finale_siege` | Finale phases and transition material | 4 | Suno | P2 |
| `mus_victory` | Sovereign of the Mountain | 1 | Suno | P1 |
| `mus_defeat` | The Hoard Falls | 1 | Suno | P1 |
| `mus_credits` | Everything Gilded | 1 | Suno | P2 |
| `mus_trailer` | Trailer edit music | 1 | Suno | P2 |
| `stg_thief_escape` | Thief escaped | 1 | Suno | P0 |
| `stg_thief_caught` | Thief caught | 1 | Suno | P0 |
| `stg_kill` | Kill chain | 1 | Suno | P1 |
| `stg_elite_kill` | Elite defeated | 1 | Suno | P2 |
| `stg_tier_up` | Tier up | 1 | Suno | P0 |
| `stg_wave` | Wave intro | 1 | Suno | P0 |
| `stg_dawn` | Dawn | 1 | Suno | P0 |
| `stg_boss_intro` | Boss entrance | 1 | Suno | P2 |
| `stg_boss_kill` | Boss defeated | 1 | Suno | P2 |
| `stg_ember` | Ember Core | 1 | Suno | P0 |

### Totals

| Priority | Asset groups | Clips |
|---|---:|---:|
| P0 | 91 | 270 |
| P1 | 42 | 129 |
| P2 | 48 | 152 |
| P3 | 4 | 32 |
| **Total** | **185** | **583** |

The slice needs Ember Core defeat audio, so `dr_death` is P0; the longer defeat and victory music cues are P1. Until P1 music arrives, use a shortened stinger and ambience. For the slice, P0 night music may begin with N0, N1, N2 and N4; finish N3 and N5 before the slice review if possible. If the generated Calamity set is not ready, the slice can derive Calamity from Sovereign temporarily, but the full game should have distinct large-tier layers.

### Production and provenance rules

- Save raw downloads outside the shipped build. Maintain `assets-src/audio/ledger.csv` with asset ID, final file, source, bundle/year or generation date, prompt, voice ID, license/plan, editor and modifications.
- Sonniss GDC bundle recordings may be edited and synchronized into the game. Do not redistribute the recordings as a standalone sound pack. Do not upload Sonniss recordings into AI services for training or as generation inputs; check the current license before any such use.
- Use ElevenLabs and Suno under plans whose terms permit distributing the output in the game. Verify terms at generation time. Purchases or subscriptions require Lucas's approval.
- Disclose ElevenLabs (sound effects and voices), Suno (music), and Sonniss GDC bundles in the README and credits.
- Reject generated clips containing intelligible unwanted speech, recognizable melodies, clipping, or artifacts.
- Edit with a local audio editor or scripted tools: trim, fade, loop crossfade, loudness-match, encode. Keep naming `id_01` style internally.
- All shipped audio is local to the ZIP. No runtime calls to ElevenLabs, Suno or other audio services.

**Generation prompt examples**
- ElevenLabs SFX, breath: "Thick viscous stream of molten metal pouring continuously, heavy furnace roar, bubbling liquid, crackling sizzle, seamless loop, no music."
- ElevenLabs SFX, gilding: "Rapid crystalline cracking spreading across a surface, then a clean warm metallic bell lock, short, no music."
- ElevenLabs SFX, Calamity roar: "Original enormous fantasy dragon roar, deep chest resonance, raspy throat, metallic rattling scales, falling pebbles, cavernous, no human speech."
- ElevenLabs SFX, dive: "Huge creature plunging into a mountain of metal coins, dense coin splash, muffled shifting coins underneath, no water."

---
## 14. Trailer audio

The trailer should make gold sound irresistible in the first second and make the dragon sound enormous by the fifth. Follow the 65-second beat sheet in `02_ART_DIRECTION.md` §11, including the required **30+ seconds of unedited gameplay**.

| Time | Picture | Audio |
|---|---|---|
| 0:00–0:05 | Coin close-up, a hand reaches for it, the mountain rises, title **HOARD**. | Start with near-silence and one extremely close coin clink. The dragon's sleeping breath is barely audible. Everything cuts out for 150 ms when the hand touches the coin. Then a massive cascade of gold, a deep roar and the first full brass hit on the title. |
| 0:05–0:15 | Growth montage, molten breath and shatter, Pilferer intercepted. | Four footsteps step down in pitch as the dragon grows, each on a beat. Cut to thick molten sizzle; a Pilferer or other raider line is cut off by the crystal "ting". Shatter into a bright fountain. End with a Pilferer giggle, a dive eruption and a Sack Pop. |
| 0:15–0:50 | Continuous unedited gameplay. | Use the actual in-game mix captured with the footage. Keep adaptive music, barks, telegraphs and coin sounds intact so viewers hear what playing is like. Choose a take with a Torch Sapper bat-back, Bullion Slam and Dragon's Greed. |
| 0:50–0:60 | The Iron Quartermaster, High Inquisitor Vaelen, King Aldric. | Siege Plow whistle, Vaelen's cold beam, royal horns. King Aldric: "One king. One lizard." Cut his next word into a brief silence, then the crown shatters. |
| 0:60–0:65 | Dragon on the hoard, end card. | Final resolving D major chord under a contented dragon purr. One last coin spins and settles in the final second. |

- Capture desktop Ultra with separate stems where possible: music, SFX, voice and ambience. Record through a Web Audio `MediaStreamAudioDestinationNode` connected to the master, or capture the browser output in OBS. Separate recording destinations per bus give the cleanest edit.
- For the continuous gameplay section, retain sync with the original capture. Do not replace its sound effects with unrelated spectacular sounds. Light overall level matching is fine.
- In the edited montage, duck music further than in gameplay to spotlight coin, sizzle and crystal sounds. Leave short silences before the biggest hits.
- Mix to about **-14 LUFS integrated**, true peak ≤ -1 dBTP. Check on phone speakers, laptop speakers and headphones. Add burned-in or uploaded captions for the few spoken jokes, since many viewers first watch muted.
- Use only cleared game audio. No existing songs or voice impressions.

---

## 15. Cut lines

Cut from the top of this list downward. Earlier cuts are the least harmful.

1. **P3 extras:** alternate dragon variant layers, second voice variants and extra nonverbal barks.
2. **Unique artifact accents:** use the six tag signatures for all 36 Cursed Artifacts.
3. **Area detail:** merge Treasure Vaults into a variation of the Hoard Chamber bed; reduce random ambience details. Keep a distinct bed for each major area if possible.
4. **Credits and trailer music:** build credits from the day theme and the trailer from in-game music.
5. **Mini-boss music:** reuse the night raid stems with a boss-specific percussion layer. Cut High Inquisitor Vaelen's audio entirely only if that encounter is cut.
6. **Bark count:** reduce each regular archetype to three lines: entrance, action, panic/comedy. Keep one gild reaction for starter enemies.
7. **Dragon tiers:** derive Ember Core and Hatchling from one family, and Sovereign and Calamity from another, while keeping five audibly different tiers through layered footsteps and pitch.
8. **Music stems:** reduce night raid from six stems to four synchronized stems: base, combat, majesty, danger. Keep thief and Ember Core warning sounds as SFX.
9. **Reverb and spatial extras:** one static reverb and equal-power panning everywhere.

**Never cut:** the layered coin signature, distinct sounds for spending/damage/theft/reclaim, molten-gold breath, gilding crystallization and shatter, Coin Avalanche, readable enemy telegraphs, core dragon roars and footsteps, day and night music, thief escape stinger, King Aldric finale music, mobile audio unlock, and volume/mute controls.

If a mechanics cut removes an enemy, area or upgrade, remove its dependent audio from production at the same time. Do not cut audio quality on the core loop to preserve extra content.

---

## 16. Verification and acceptance

### Desktop (authoritative)
- Play a full Night 1 and Day 1 in the slice, then a full seven-night run when available, on headphones and desktop speakers.
- Trigger a 60-adventurer stress scene and several simultaneous statue shatters. Confirm no clipping, no stuck loops, and that telegraphs remain audible.
- Record the Coin Avalanche and check that the transient lands on the contact frame and the coin crest starts on hitstop release.
- Listen with the screen hidden: a tester should distinguish spending, damage, reclaiming, a fleeing Pilferer and an escaped thief.
- Check every music transition and loop seam, including day/night, boss entry and finale phases.

### Mobile
- On a real iPhone in Safari, unlock audio from the title tap; test mute, backgrounding, locking the phone, rotation, and returning after an interruption.
- Complete Night 1 → Day 1 using touch. Confirm all critical cues are present and the mix is understandable on the built-in speaker.
- Check decoded memory and voice counts during the heaviest available fight.

### Automated tests
- Vitest: aggregation buckets, priority stealing, bark cooldowns, pressure hysteresis, ducking selection and asset-manifest validation.
- Asset validation: every manifest entry has a file, source, priority and valid sprite offsets; every gameplay audio event maps to an existing ID.
- Playwright: desktop Chromium and mobile emulation verify that a user gesture unlocks audio, that the context resumes, and that missing audio does not break gameplay. Emulation does not replace the real iPhone test.

---

## 17. Alignment notes

- Gameplay names and hitstop values follow `01_MECHANICS.md` and `GLOSSARY.md`. Areas follow `03_WORLD_AND_MAPS.md`. Trailer timing follows `02_ART_DIRECTION.md`. Runtime integration follows `05_TECH_AND_PRODUCTION.md`.
- **Resolved (`DECISIONS.md` #1):** King Aldric's **Wyrmcleaver Greatsword** is a **Frost-Forged Runeblade** (`#38D9FF`). Audio locks the icy crystalline frost-fire layer over the shared heavy steel core.
- World lore says the dragon is a sleepy, annoyed creature and defeated raiders are knocked out. Bite, hurt and death sounds therefore use cartoon slaps, crunches of armor and comic flops rather than gore.
