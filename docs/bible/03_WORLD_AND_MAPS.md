# HOARD — 03: World, Lore & Map Design Bible

**Owner:** World & Level Designer
**Status:** v1.0 (Jan 1, 2027)
**Aligned with:** `00_CORE_BRIEF.md`, `PLATFORM_STRATEGY.md`, `01_MECHANICS.md` (enemy, artifact, upgrade and night names), `02_ART_DIRECTION.md` (style, palette, camera), `05_TECH_AND_PRODUCTION.md` (scene management, flow-field navigation). Area names are registered in `GLOSSARY.md` under *Areas & Locations*.

**Platform stance:** Every map here is designed for the full desktop experience first: big set pieces, destructible scenery, many simultaneous raiders, rich lighting. Touch and iPhone readability is handled with adaptive presentation (camera framing, edge indicators, contrast), never by shrinking or simplifying the maps. Where a real tradeoff exists it is written down in §11.

---

## 0. Concept Art Index (Maps)

| # | File | Caption |
|---|---|---|
| 1 | `/workspace/hoard-docs/concept-art/map_01_lair_overview.jpg` | **Full lair overview, gameplay angle.** The Hoard Chamber on Night 1: the black-and-gold dragon on the Central Mound, the Maw Gate and The Throat to the north with moonlight and a torch-bearing party, side alcoves still holding rubble and sealed gold, the Coinfall and Bone Gallery pit at the bottom corners, molten veins in the floor. |
| 2 | `/workspace/hoard-docs/concept-art/map_02_hoard_chamber.jpg` | **The Hoard Chamber.** Close gameplay view: Central Mound, five Mound Pedestals with glowing Cursed Artifacts, a Pilferer stuffing a sack, a Shieldbearer facing the dragon, the Coinfall chasm along the south rim. |
| 3 | `/workspace/hoard-docs/concept-art/map_03_entrance_tunnels_night.jpg` | **The Throat at night.** The main entrance tunnel from the moonlit Maw Gate down toward the gold glow of the Hoard Chamber, with a banner party, torches, old skeletons and broken barricades. |
| 4 | `/workspace/hoard-docs/concept-art/map_04_lair_night5_evolved.jpg` | **The lair by Night 5.** All side areas open: Treasure Vaults with secondary piles, the Bone Gallery pit, the Coinfall chasm, spike barricades, stalactites, heavy molten veins, raiders on the mound. |
| 5 | `/workspace/hoard-docs/concept-art/map_05_siege_arena.jpg` | **The siege arena, Night 7.** The Dragonslayer's Breach blown through the east wall, King Aldric and his army, siege engines and the tent camp on the Siege Terrace outside, the dragon roaring over a blazing mound. |
| 6 | `/workspace/hoard-docs/concept-art/map_06_outside_approach.jpg` | **Outside world / approach.** Mount Gullet at night, King's Road switchbacking up to the maw-shaped gate glowing gold, a torch column of adventurers, the kingdom of Gallowmere lit in the valley below. |

Style match: images 1, 2, 4 and 5 use the Art Director's key art (`01_key_art_dragon_hoard.jpg`) and gameplay mockup (`03_gameplay_night_raid.jpg`) as references: obsidian-black dragon with molten-gold veins and crimson wings, slate-indigo basalt, cracked flagstone, orange molten floor veins, gold as the hero light. Two earlier drafts of images 1 and 2 showed a red-brown dragon; they are kept only as `map_01_lair_overview_v1_superseded.jpg` and `map_02_hoard_chamber_v1_superseded.jpg` and should not be used.

> Concept art is for mood, palette and silhouette. **The diagrams and dimensions in this document are authoritative for layout.** Where art and diagram differ (for example, image 1 shows gold sitting in side alcoves that are sealed on Night 1), follow the diagram.

---

## 1. Lore & Tone

**Tone:** light, punchy, funny-badass. The dragon is not evil, not misunderstood, not on a quest. It is a very large, very sleepy lizard that loves its gold more than anything and is deeply annoyed that people keep touching it. The comedy comes from the raiders: greedy, pompous, terrified, over-prepared. The badassery comes from the dragon. Stream-safe throughout: raiders are knocked out, launched, gilded or sent running; no gore, no blood, slapstick impacts.

### 1.1 Premise
For three hundred years a dragon slept inside **Mount Gullet**, curled on a hoard so large the mountain glowed faintly gold at night. The kingdom of **Gallowmere**, in the valley below, built its whole economy around *not* going up there. Then the royal treasury ran dry, and **King Aldric the Undefeated** (undefeated mostly because nobody had fought him) announced the **Royal Bounty on the Beast of the Gullet**: whoever brings back the dragon's gold keeps a tenth. He kept the other nine-tenths for "administrative reasons."

Suddenly everyone wanted to be a dragonslayer. Farmers sharpened pitchforks. The Adventurers' Guild printed contracts. Tax collectors invented a "dragon tax." Nobody asked the dragon.

### 1.2 Beginning: The Awakening (0:00–1:30)
Night. The camera drifts down **King's Road** (see `map_06_outside_approach.jpg`), past torches and a crooked signpost reading *"DRAGON. PROBABLY ASLEEP."* It pushes through the **Maw Gate** and down **The Throat** into the dark **Hoard Chamber**. A single shaft of moonlight finds a mountain of gold. Something breathes under it.

A lone **Pitchfork Peasant** tiptoes in, sees one coin at the edge of the pile, and reaches for it.
**Prompt: `[CLICK / SPACE]` (touch: tap the glowing coin) to Wake.**
The whole mountain rises. It has eyes. Coins pour off its wings. The peasant's pitchfork falls over before he does. Title card: **HOARD**. Night 1, *The Local Militia*, begins. (Matches `01_MECHANICS.md` §9.1.)

### 1.3 Middle: Seven Nights of Bad Decisions
Each dawn the dragon hears the kingdom react. Short, skippable one-line title cards between nights (under 2 seconds, no dialogue boxes):

| Night | Raid (mechanics name) | Kingdom beat (title card) |
|---|---|---|
| 1 | The Local Militia | *"The village sent its bravest. The village has regrets."* |
| 2 | The Guild Expedition | *"The Adventurers' Guild posted a contract. Then a second one, for whoever finds the first party."* |
| 3 | The Iron Tax | *"The Crown sent its tax collectors. With a plow."* |
| 4 | The Industrial Heist | *"If you can't beat the dragon, rob it with carts."* |
| 5 | The Gilded Crusade | *"The Church declared the gold unholy. They brought bags anyway."* |
| 6 | The Grand Coalition | *"Everyone who hated the dragon finally agreed on something."* |
| 7 | The Dragonslayer Siege | *"King Aldric came himself. He brought the whole army. He brought a ram."* |

### 1.4 Ending: The Dragonslayer King Siege
Night 7. War horns from every Cave Mouth. Siege engines on the **Siege Terrace** blast the **Dragonslayer's Breach** through the east wall, and King Aldric rides in on his **Gilded War-Ram**. Three phases follow exactly as `01_MECHANICS.md` §7.3 defines them (Royal Vanguard, Shattered Crown, The Gilded Duel), staged in the arena in §6.

### 1.5 Epilogues
- **Victory: "Sovereign of the Mountain."** The Gilded Execution turns King Aldric into a colossal Gilded King Statue on the mound; the **SLAM!** prompt shatters his crown into the **Sovereign's Trophy**. The camera pulls up through the cracked ceiling and out over Mount Gullet at dawn. Down on King's Road, the surviving army runs home, dropping helmets. A final title card: *"Gallowmere has officially removed the dragon from its list of problems. And from its maps. And from conversation."* The dragon yawns, curls up, and one eye stays open, watching a single coin. Run Recap, unlocks, credits (with AI tool disclosure).
- **Defeat: "The Hoard Falls."** The Ember Core gutters out. Raiders cheer in the empty cave and haul the last carts of gold out through the Maw Gate. Hold on the tiny, goldless dragon sitting in the dent where its pile used to be. Title card: *"The Hoard Falls. The dragon remembers every single coin."* Run Recap and Dragon Scales reward, then retry.
- **Endless Greed (post-victory toggle, if kept):** *"You could stop. You won't."*

### 1.6 Originality & safety check
All names (Gallowmere, Mount Gullet, The Gullet, King Aldric) are original. No real people or likenesses, no existing game, film or tabletop IP, no borrowed setting names. Humor is slapstick and situational.

---

## 2. The Lair: Overview & Scale

**The Gullet** is one continuous scene inside Mount Gullet (per `05_TECH_AND_PRODUCTION.md` §1.5: locked areas are present but sealed, and unlocking is a state change). It is built as a shallow bowl of chambers so the 52° top-down camera never clips walls: camera-facing (south) walls are low or cut away, far (north) walls rise tall for silhouette and lighting.

### 2.1 Scale references
- Adventurer height: ~1.8 m. Dragon body length: ~4 m (Whelp) to ~11 m (Calamity), derived from mechanics' 1.00x–2.20x scale.
- Camera (art §9): 52° pitch, FOV 44° desktop / 48° mobile, distance 16–28 m by Size Tier. Approximate visible floor at 16:9: **~22 × 15 m** (Whelp) up to **~34 × 23 m** (Calamity). A landscape phone sees a similar width but less depth, so critical tells are kept within ~10 m of the dragon or echoed by edge indicators.
- Design consequence: the Hoard Chamber alone nearly fills the screen early on; side areas come into view as the camera pulls back with size, and chases into tunnels rely on the look-ahead plus thief edge arrows.

### 2.2 Area table

| Area | Opens | Footprint (m) | Role |
|---|---|---|---|
| **Hoard Chamber** | Night 1 | 52 × 46 oval, ceiling 24 | Core arena, Central Mound, pedestals, day phase |
| **The Throat** + **Maw Gate** | Night 1 | 10 wide × 28 long; gate arch 12 wide × 11 tall | Main entrance and main thief exit |
| **Pickpocket Crawl** | Night 2 | 5 wide × 22 long, low ceiling 4 | Fast thief flank and short escape route |
| **Sunken Gallery** | Night 3 | 24 × 20, chasm 6 wide | Siege Plow entry, bridge fights, cart route |
| **Bone Gallery** | Night 4 | 22 × 16, reached by Slayer's Bridge (5 wide × 9 long) | South Cave Mouth, storytelling, elite entry |
| **Treasure Vaults** (East, West) | Night 4 | 12 × 10 each | Secondary gold piles, greed temptation |
| **Coinfall** | Night 1 (hazard) | Crescent 30 long × 6–7 wide, 18 deep (visual) | South-rim hazard that swallows Loose Gold |
| **Dragonslayer's Breach** | Night 7 | 16 wide opening | Finale entry for the King and siege |
| **Siege Terrace** | Night 7 | 40 × 30 | Outside siege camp, ballistae, catapults |

Total playable footprint, fully open (Night 7): about **118 m east–west × 104 m north–south**.

### 2.3 Full lair diagram (Night 7 state, all areas open)

```
                                   N (top of screen)
                                   ▲
                          ╔════════╩════════╗
                          ║    MAW GATE     ║   ← moonlit arch, main Cave Mouth
                          ╚════════╦════════╝
                                   ║
                                   ║  THE THROAT (10 m wide, 28 m)
                                   ║   ^ ^  Stalactite Traps overhead
                                   ║
        ┌──────────────┐    ╔══════╩═══════════════════╩══════╗    ┌──────────────┐
        │  WEST VAULT  │════╣                                 ╠════│  EAST VAULT  │
        │  (gold pile) │    ║         HOARD CHAMBER           ║    │  (gold pile) │
        └──────────────┘    ║            52 × 46 m            ║    └──────────────┘
                            ║                                 ║
  ┌───────────────┐         ║        ░░░░░░░░░░░░░░░          ║          ┌ ─ ─ ─ ─ ─ ─ ─ ┐
  │    SUNKEN     ╠═════════╣      ░░  CENTRAL     ░░         ╠══════════   DRAGONSLAYER'S ├─── SIEGE
  │    GALLERY    ║ bridge  ║     ░░    MOUND       ░         ║  BREACH  │   BREACH      │   TERRACE
  │  ~~~chasm~~~  │  west   ║      ░░  (pedestals) ░░         ║ (Night 7)└ ─ ─ ─ ─ ─ ─ ─ ┘   (outside)
  │  west Cave    ╠═════════╣        ░░░░░░░░░░░░░░░          ╠══════ PICKPOCKET CRAWL ═══► east Cave Mouth
  │  Mouth        │         ║                                 ║       (5 m wide)
  └───────────────┘         ║   ▓▓▓▓▓▓▓  COINFALL  ▓▓▓▓▓▓▓▓    ║
                            ╚═══════════════╦═════════════════╝
                                            ║ Slayer's Bridge (5 m)
                                     ╔══════╩══════╗
                                     ║    BONE     ║
                                     ║   GALLERY   ║
                                     ║ south Cave  ║
                                     ║    Mouth    ║
                                     ╚═════════════╝
                                   ▼
                                   S (camera side: low / cutaway walls)
```

```mermaid
flowchart TB
  MG["Maw Gate<br/>(main Cave Mouth)"] --> TH["The Throat<br/>10 × 28 m"]
  TH --> HC["Hoard Chamber<br/>52 × 46 m<br/>Central Mound + Pedestals"]
  WV["West Vault<br/>12 × 10 m"] --- HC
  EV["East Vault<br/>12 × 10 m"] --- HC
  SG["Sunken Gallery<br/>24 × 20 m<br/>west Cave Mouth"] --- HC
  PC["Pickpocket Crawl<br/>5 × 22 m<br/>east Cave Mouth"] --- HC
  HC --- CF["Coinfall chasm<br/>south rim"]
  CF --- SB["Slayer's Bridge<br/>5 × 9 m"]
  SB --- BG["Bone Gallery<br/>22 × 16 m<br/>south Cave Mouth"]
  ST["Siege Terrace<br/>40 × 30 m"] --- DB["Dragonslayer's Breach<br/>16 m wide"]
  DB --- HC
```

---

## 3. Area Details

### 3.1 The Hoard Chamber
![Hoard Chamber](../concept-art/map_02_hoard_chamber.jpg)

- **Shape:** oval, 52 m east–west by 46 m north–south. Floor is cracked basalt flagstone in concentric rings, which subtly guides the eye to the center.
- **Central Mound:** at the center, slightly north of middle (so the south Coinfall rim stays visible). Footprint grows with Core Hoard: ~9 m diameter at Whelp, ~14 m at Wyrm, ~18 m at Sovereign, ~22 m at Calamity. Height scales the same way (art/tech own the exact mound profile). The mound is walkable for the dragon (Hoard Dive inside it is free).
- **Mound Pedestals:** 5 low obsidian plinths in a ring 12 m from center; the 6th and 7th (Mound Pedestals upgrade) rise at the gaps on the north-east and north-west. Pedestals are 1.2 m tall so they never hide raiders from the 52° camera.
- **Open floor ring:** 8–12 m of clear fighting floor between the mound edge and the walls. This is the main combat space and must stay free of tall props.
- **Wall ring:** pillars every ~9 m, braziers between them, rubble and old bones at the edges. Pillars are cover for Longbowmen and Harpoon Trappers and can crack or topple (see §4.3).
- **Coinfall:** crescent chasm along the south rim, 30 m long, 6–7 m wide, 18 m deep visually with a faint molten glow far below. Loose Gold knocked or rolled into it is lost for the night (same outcome as the Reclaim Window expiring). It punishes careless knockback toward the south and gives Bullion Slam a risk direction. A low broken parapet (0.6 m) marks the edge; coins bounce off the parapet unless launched hard.
- **Interactables:** Mound Pedestals (day), cracked pillars (destructible), braziers (Torch Sappers can knock them over for a small fire patch, cosmetic + light), Molten Veins lanes (upgrade).

### 3.2 The Throat & the Maw Gate
![Entrance tunnels at night](../concept-art/map_03_entrance_tunnels_night.jpg)

- **The Throat:** 10 m wide, 28 m long, gently rising toward the north. Wide enough for the Siege Plow, Vault Carts and a Calamity dragon side by side with raiders.
- **Maw Gate:** 12 m wide, 11 m tall arch at the top, carved like a dragon's jaws (seen from outside in `map_06_outside_approach.jpg`). Cool moonlight pours in; it is the brightest cool light in the scene and the most-used thief exit, so it reads instantly as "the way out."
- **Exit line:** Sack Gold is lost when a carrier crosses the threshold 2 m inside the gate. The threshold is marked by a worn line of pale stone and, when a thief is carrying gold, a red pulse (art's Cave Mouth escape pulse `#FF3B30`).
- **Props:** iron torch sconces, hanging chains, broken wooden barricades from earlier raids, skeletons of past adventurers, claw gouges.
- **Stalactite Traps (upgrade):** 3 clusters (T1) or 6 (T2) hang over the Throat and other Cave Mouth lanes; dust falls 0.6 s before they drop.
- **Set dressing beat:** the Throat is the "procession route." Parties march down it in formation, which makes the first sight of each wave readable.

### 3.3 The Pickpocket Crawl (opens Night 2)
- 5 m wide, 22 m long, ceiling 4 m, branching east from the Hoard Chamber's south-east wall and bending north to its own Cave Mouth on the mountainside. Every Size Tier fits: the widest dragon hitbox (Calamity, 2.75 m radius) passes with clearance, and the wings may overlap the walls decoratively. It feels narrow because of the low ceiling and close walls, not because it blocks the dragon.
- Low ceiling means stalactites hang close: ideal Stalactite Trap lane.
- **Why it matters:** it is the shortest escape route in the lair (~24 m from mound edge to exit vs ~40 m via the Throat), so once it opens, Pilferers prefer it. It teaches the player to watch a second exit.
- **Fool's Decoy (upgrade):** placed just inside the Crawl mouth (T1) and just inside the Throat (T2), per the open question in `OPEN_QUESTIONS.md` item 2.

### 3.4 The Sunken Gallery (opens Night 3)
- 24 × 20 m pillared gallery west of the Hoard Chamber, joined by a 7 m wide arch. A 6 m wide chasm splits it north–south, crossed by two stone bridges (4 m wide each).
- The west Cave Mouth is a collapsed mine-like opening; the **Iron Quartermaster** and his Siege Plow break in here on Night 3.
- Bridges are choke points: Tail Sweep and Bullion Slam can knock raiders into the chasm (raiders launched into a chasm are out of the fight, slapstick scream and puff of dust; their gold pops back onto the bridge).
- Vault Carts use the bridges, so breaking a bridge (Sapper explosion or scripted collapse on Night 6) forces carts onto the remaining one.

### 3.5 The Bone Gallery (opens Night 4)
- 22 × 16 m alcove south of the Coinfall, reached by **Slayer's Bridge** (5 × 9 m).
- Floor littered with dragonslayer skeletons, broken statues of past "heroes," rusted swords stuck upright, faded banners. South Cave Mouth at the back wall.
- Environmental storytelling centerpiece (§8). Elites such as the **Sunblade Champion** like to enter here for a dramatic entrance across the bridge.

### 3.6 The Treasure Vaults (open Night 4)
- Two rooms, 12 × 10 m, north-east (**East Vault**) and north-west (**West Vault**), each behind an iron-barred arch that is torn open at the start of Night 4.
- Each holds a **secondary gold pile** (~120 g visual pile). Pilferers and Vault Carts are drawn to these piles as well as the Central Mound, which splits the player's attention: guard the middle, or chase into a vault.
- Secondary piles are Loose Gold sources, not Core Hoard: gold taken from them counts as stolen if carried out, and what remains is swept into the Central Mound at the Dawn Tally.
- Later nights (Resolved `DECISIONS.md` #8): vault piles start at `120g` each on Night 4 (`240g` total) and replenish to `80g` each on Nights 5–6 (`160g` total) as optional bonus Loose Gold swept into the Central Mound at Dawn Tally.

### 3.7 The Coinfall
Covered in §3.1. **Resolved Rule (`DECISIONS.md` #7):** The `0.9 m` southern parapet bounces ordinary low-velocity Loose Gold back into the chamber so normal brawls are never unfairly punishing; only high-velocity coins blasted over the rim fall into the chasm and are lost for the night (identical to an expired Reclaim Window). **Gilded Statues** knocked over the Coinfall shatter in the abyss for `0g` without shatter profit—rewarding smart positioning north of the parapet.

---

## 4. Lair Evolution Across the Seven Nights

![Lair overview, Night 1](../concept-art/map_01_lair_overview.jpg)
![Lair by Night 5](../concept-art/map_04_lair_night5_evolved.jpg)

The lair changes for three reasons: **raiders break in** (new Cave Mouths), **the dragon renovates** (Day Phase Lair Upgrades), and **the fighting wrecks it** (environmental destruction). Each change is visible, permanent for the run, and shown in a short dawn/dusk camera sweep so the player sees the lair grow.

### 4.1 Night-by-night evolution

| Night | New openings | Expected / possible upgrades visible | Destruction & dressing | Lighting mood (art §2) |
|---|---|---|---|---|
| **1** The Local Militia | Maw Gate only. Side passages sealed by rubble and boards. | None yet | Clean-ish chamber, old bones | Pale moonlight, classic chiaroscuro |
| **2** The Guild Expedition | **Pickpocket Crawl** dug open: rubble burst at dusk, thieves with pickaxes scurry out | First purchases: Pedestals, Stalactites | Boards splintered, a few scorch marks | Steel-blue, low mist |
| **3** The Iron Tax | **Sunken Gallery** smashed open by the Siege Plow (intro set piece) | Stalactites over the Throat, Fool's Decoy in the Crawl | Plow gouges across the west floor; one west pillar cracked | Smoky industrial orange-brown |
| **4** The Industrial Heist | **Bone Gallery** and both **Treasure Vaults** opened | Molten Veins T1 likely; decoys | Vault bars torn off; cart tracks | Indigo-violet, cyan mist |
| **5** The Gilded Crusade | No new opening; all four Cave Mouths active | Most tracks T2; 6th pedestal | Toppled pillar possible; ash piles where statues were purified | Bleached ivory shafts |
| **6** The Grand Coalition | Cracks spread across the east wall (foreshadowing); siege campfires visible through the Maw Gate | Tracks near max; 7th pedestal | One Sunken Gallery bridge collapses (scripted, mid-night); rubble piles | Blood-red eclipse spill |
| **7** The Dragonslayer Siege | **Dragonslayer's Breach** blown open to the Siege Terrace | Whatever the player built | Breach rubble, burning siege debris, ceiling cracks in Phase 3 | Royal blue-silver, frost mist, dawn shaft |

### 4.2 Day Phase lair upgrades mapped to places
Answers `OPEN_QUESTIONS.md` item 2 (proposal from mechanics).

| Lair Upgrade (mechanics §8.4) | Where it appears | Placement rule |
|---|---|---|
| **Mound Pedestals** (+1 slot per tier) | Ring around the Central Mound | 6th at north-east gap, 7th at north-west gap |
| **Molten Veins** (T1–T3) | T1: arc across the Throat mouth. T2: adds the Pickpocket Crawl mouth and west arch. T3: adds vault entrances and the Breach lane | Never placed on the Central Mound or within 3 m of pedestals; lanes cross raider paths, not the dragon's resting spot |
| **Stalactite Traps** (3 / 6 clusters) | T1: The Throat. T2: adds Pickpocket Crawl and the west arch / Breach | Over choke points, never over the mound |
| **Echoing Vault** (T1–T3) | Gold-runed arches light up along the Hoard Chamber walls | Visual only for placement; effect is global |
| **Fool's Decoy** (1 / 2) | T1: inside the Pickpocket Crawl mouth. T2: adds inside the Throat | Near Cave Mouths, off the main fighting ring |

### 4.3 Environmental destruction
- **Cracked pillars:** 6 pillars in the Hoard Chamber wall ring have a cracked variant. A Bullion Slam within 5 m, a Sapper explosion, or the Siege Plow charge breaks one into a low rubble heap (0.8 m). Rubble slows Vault Carts and blocks Longbowman sightlines partially, but never blocks the dragon.
- **Braziers:** knockable; tumble and spill embers (cosmetic fire, small light change).
- **Bridges:** Sunken Gallery bridges can be destroyed by Sapper blasts (Night 4+) and one collapses by script on Night 6.
- **Walls:** progressive cracks per night (decals + small rubble), culminating in the Breach.
- **Persistence:** destruction carries across nights within a run, so by Night 7 the lair looks like a battlefield. Resets on a new run.
- **Performance:** broken states are mesh swaps plus a small debris burst; debris is instanced and capped per quality tier (desktop full debris, mobile fewer pieces, same gameplay).

---

## 5. Per-Night Map Variations & Set Pieces

### Night 1 — The Local Militia
```
                 [ MAW GATE ]
                      ║
                      ║ THE THROAT
                      ║
        ▓▓▓▓   ╔══════╩══════╗   ▓▓▓▓        ▓▓▓▓ = sealed rubble
               ║  HOARD      ║
   (sealed)    ║  CHAMBER    ║   (sealed)
               ║    ░▲░      ║
               ║  mound      ║
               ╚═══▓▓▓▓▓▓════╝
                  COINFALL
```
- **Playable:** Hoard Chamber + Throat only. One exit, so the first chases are easy to read.
- **Set piece:** the Awakening (§1.2). Wave 2: first Pilferer flees up the Throat; the camera look-ahead and edge arrow teach the chase.

### Night 2 — The Guild Expedition
```
                 [ MAW GATE ]
                      ║
                      ║ THE THROAT
                      ║
               ╔══════╩══════╗
               ║  HOARD      ╠═══╗
   (sealed)    ║  CHAMBER    ║   ║ PICKPOCKET
               ║    ░▲░      ║   ║ CRAWL ══► east Cave Mouth
               ╚═══▓▓▓▓▓▓════╝  ╔╝
                  COINFALL
```
- **New:** Pickpocket Crawl. Longbowmen take positions at the Throat mouth and Crawl mouth.
- **Set piece:** dusk rubble burst as the Crawl opens; Torch Sappers first appear marching down the Throat.

### Night 3 — The Iron Tax (mini-boss)
```
                 [ MAW GATE ]
                      ║
                      ║ THE THROAT
     ┌───────────┐    ║
     │  SUNKEN   ╠════╣ HOARD CHAMBER
 W ◄═╡  GALLERY  ║    ║    ░▲░
     │ ~~chasm~~ │    ╠═══ PICKPOCKET CRAWL ►
     └───────────┘    ╚══════════╝
```
- **Set piece:** the Siege Plow smashes through the Sunken Gallery's west Cave Mouth in a shower of stone, then charges across a bridge and into the mound (Gold Plow Charge lane telegraphed in red). Bridge fights introduce chasm knock-offs.

### Night 4 — The Industrial Heist
```
                 [ MAW GATE ]
       [WEST VAULT]   ║   [EAST VAULT]
     ┌───────────┐    ║
     │  SUNKEN   ╠════╣ HOARD CHAMBER ╠═══ PICKPOCKET CRAWL ►
 W ◄═╡  GALLERY  ║    ║    ░▲░
     └───────────┘    ╚══════╦═══════╝
                             ║ Slayer's Bridge
                        [ BONE GALLERY ]
                         south Cave Mouth
```
- **New:** Bone Gallery and both Treasure Vaults.
- **Set piece:** Vault Cart Crews roll in from the west and south at once and split toward the mound and the vaults. Highest steal-defense chaos before the finale.

### Night 5 — The Gilded Crusade (mini-boss)
- Same layout as Night 4, fully dressed with upgrades (see `map_04_lair_night5_evolved.jpg`).
- **Set piece:** High Inquisitor Vaelen enters from the Maw Gate under bleached light shafts; Purifying Beams sweep the chamber as rotating cross-shaped floor runes. Sunblade Champion enters across Slayer's Bridge.

### Night 6 — The Grand Coalition
- Same layout; east wall shows spreading cracks with dust and pebbles falling. Campfires of the siege army flicker outside the Maw Gate.
- **Set piece:** mid-night, one Sunken Gallery bridge collapses under the weight of the coalition's carts, rerouting carts to the other bridge. Four waves from all four Cave Mouths.

### Night 7 — The Dragonslayer Siege
See §6.

---

## 6. The Finale Siege Arena (Night 7)

![Siege arena](../concept-art/map_05_siege_arena.jpg)
![Outside approach](../concept-art/map_06_outside_approach.jpg)

```
                 [ MAW GATE ]  (horns, torches outside)
       [WEST VAULT]   ║   [EAST VAULT]
     ┌───────────┐    ║                          ┌──────────────────────────┐
     │  SUNKEN   ╠════╣ HOARD CHAMBER  ◄═════════╡ DRAGONSLAYER'S BREACH    │
 W ◄═╡  GALLERY  ║    ║    ░▲░   ◄══ War-Ram     │ 16 m wide, rubble ramp   ├── SIEGE TERRACE
     │ (1 bridge)║    ╠═══ PICKPOCKET CRAWL ►    │                          │ 40 × 30 m
     └───────────┘    ╚══════╦═══════╝           │  B1 ballista  B2 ballista│ tents, bonfires,
                             ║                   └──────────────────────────┘ catapults, banners
                        [ BONE GALLERY ]
```

```mermaid
flowchart LR
  ST["Siege Terrace<br/>army camp, catapults"] --> DB["Dragonslayer's Breach"]
  DB --> HC["Hoard Chamber<br/>Central Mound"]
  MG["Maw Gate / Throat"] --> HC
  SG["Sunken Gallery"] --> HC
  PC["Pickpocket Crawl"] --> HC
  BG["Bone Gallery"] --> HC
  B1["Siege Ballista"] -.bolts.-> HC
  B2["Siege Ballista"] -.bolts.-> HC
```

- **Arena size:** the Hoard Chamber plus the Breach mouth and the inner 12 m of the Siege Terrace, which the dragon can enter. Total fightable space ~70 × 50 m. Side areas stay open so Pilferers and Vault Carts still have escape routes.
- **Opening:** catapults on the terrace lob flaming rocks that burst against the east wall (telegraphed circles, cosmetic damage to the dragon if it stands there, but they scatter Loose Gold). The wall collapses outward into the **Dragonslayer's Breach**, leaving a rubble ramp.
- **Phase 1, Royal Vanguard:** King Aldric rides the Gilded War-Ram through the Breach, flanked by Royal Shieldbearers. Two **Siege Ballistae** are set on the terrace just outside the Breach, firing telegraphed piercing bolts into the chamber. Stalactite Traps (if built) over the Breach lane can crack the ram's armor. Royal Taxmen send Vault Carts in from the Throat and Bone Gallery.
- **Transition (60%):** the War-Ram shatters, spraying 250 gold; Aldric leaps onto the Central Mound.
- **Phase 2, Shattered Crown:** duel on and around the mound. Frost mist (art color script) creeps across the floor from the Breach inward. The **King's Standard** can be planted anywhere on the open ring; it is tall and lit so it is never lost in clutter. Fresh Pilferers loot the chaos through the Crawl and Throat.
- **Phase 3, The Gilded Duel:** the ceiling fractures and a shaft of dawn sunlight falls on the Central Mound. Side Cave Mouths seal with fallen rubble and frost (thief pressure ends), the Breach stays open as a backdrop of the burning camp. Dragon vs King only.
- **Climax:** Gilded Execution on the mound, SLAM prompt, Sovereign's Trophy, 300-coin fountain, then the victory epilogue camera rising out of the mountain.
- **Mobile note:** the terrace and Breach add width. On a landscape phone the camera keeps the dragon and Aldric framed and uses edge indicators for ballista bolts' source direction; no arena content is removed.

---

## 7. Chase Routes & Level-Design Rules for Top-Down Readability

### 7.1 Escape routes (thief paths from mound edge to exit line)

| Route | Exit | Length from mound edge | Used from | Notes |
|---|---|---|---|---|
| Throat run | Maw Gate | ~40 m | Night 1 | Main route; wide, well lit by moonlight at the end |
| Crawl dash | Pickpocket Crawl Cave Mouth | ~24 m | Night 2 | Shortest; Pilferers prefer it once open |
| Gallery escape | Sunken Gallery west Cave Mouth | ~36 m | Night 3 | Crosses a bridge; carts prefer it (wide) |
| Bone run | Bone Gallery south Cave Mouth | ~34 m | Night 4 | Crosses Slayer's Bridge; exposed, easy to spot |
| Breach retreat | Dragonslayer's Breach | ~30 m | Night 7 | Carts and Taxmen retreat to the terrace |

- **Route choice logic:** a loaded carrier picks the open exit with the lowest path cost, with a bias toward routes the dragon is not standing on. Carts only use routes ≥ 7 m wide (never the Crawl).
- **Chase timing target (Resolved `DECISIONS.md` #9):** Locked with Mechanics at `6.2 m/s` empty / `4.8–3.6 m/s` loaded (-28% full-sack penalty), producing `5.5–7.5 s` escapes on Pickpocket Crawl (~24 m) and `8.5–11.5 s` on The Throat (~40 m); Vault Carts retreat at `3.2 m/s` (~11–13 s).
- **Interception points:** every route has one natural choke where catching a thief feels great: the Throat narrows at the Maw Gate steps, the Crawl bends, the gallery bridges, Slayer's Bridge. Fool's Decoys and Stalactites sit at these chokes.

### 7.2 Readability rules (52° top-down)
1. **Gold is the brightest thing.** Floors stay dark slate; nothing decorative is saturated gold except treasure, coins, and gold-trimmed threats.
2. **Exits are cool and bright.** Every Cave Mouth gets moonlight or cold light, so "way out" reads by color temperature.
3. **Camera-side walls are low.** South-facing walls and parapets ≤ 1.0 m or cut away with a dithered fade when they would hide the dragon or a thief.
4. **Tall props live on the edges.** Pillars, statues and banners sit in the wall ring, never in the fighting ring or on chase lanes.
5. **Lanes are at least 5 m wide** (7 m for cart routes) so silhouettes never overlap walls.
6. **Telegraphs sit on the floor:** plow lanes, beam runes, catapult circles, stalactite dust. Floor decals are never covered by props.
7. **One focal point per area:** each side area has a single landmark (gallery chasm, bone pile, vault gold) so players know where they are at a glance.
8. **Destruction never hides gameplay:** rubble is low; smoke and dust thin out within 1.5 s.
9. **Thief trails point home:** the Glittering Coin-Drop Trail plus the red exit pulse show direction without text.
10. **Day Phase readability:** at 38° pitch the pedestals and mound are the focus; side areas dim slightly.

---

## 8. Environmental Storytelling
- **The Throat:** skeletons of earlier adventurers posed mid-flee, dropped swords pointing *out*, a broken barricade facing inward (they tried to keep the dragon in; it did not work).
- **Tally wall** near the Maw Gate: claw scratches counting raids, with a growing number of little helmet shapes scratched beside them. Adds scratches each night.
- **Bone Gallery:** a row of broken "hero" statues, each with a plaque too worn to read, and one pristine golden statue of a knight mid-scream (a previous thief). Slayer's Bridge has scorch marks shaped like a dragon's footprint.
- **Sunken Gallery:** old minecart rails and a rusted ore cart, hinting the kingdom once mined here and woke something.
- **Treasure Vaults:** empty shelves and broken locks from the dragon's own earlier thefts; a tiny dragon-sized scratch doodle on one wall.
- **Siege Terrace:** tents, cookfires, a huge banner of King Aldric looking heroic, and a supply wagon labeled by shape (coin chests), showing the army came to loot, not just to slay.
- **Progression storytelling:** the lair gets richer and more decorated as the dragon grows (gold trim creeps up pillars at Sovereign, hanging chains of coins at Calamity), and more wrecked as raids escalate.

---

## 9. Spawn Logic (Tied to Mechanics)

Spawn points are **Cave Mouths** plus scripted breach points. Waves and compositions come from `01_MECHANICS.md` §6.2; this section decides *where* they come from.

### 9.1 Rules
1. **Telegraph before spawn:** 3 s before a wave, the chosen Cave Mouth flares (torches light, horn, banner appears). The Scout Report the day before names the mouths in words ("Vault Carts spotted at the East Mouth!").
2. **Spawn off-screen when possible:** raiders walk in from the mouth, never pop into view inside the chamber.
3. **Role-based mouths:**
   - Frontline parties (Peasants, Shieldbearers, Banner Marshals) use the **Throat**.
   - Pilferers favor the **Pickpocket Crawl** once open, otherwise the Throat.
   - Longbowmen and Harpoon Trappers enter and hold near mouths and pillars.
   - Vault Carts use wide mouths only: Throat, Sunken Gallery, Bone Gallery, Breach.
   - Bosses have signature entries: Siege Plow from the Sunken Gallery (Night 3), Vaelen from the Maw Gate (Night 5), Aldric through the Breach (Night 7).
4. **Pressure spread by night:** Night 1: 1 mouth. Night 2: 2. Night 3: 3. Nights 4–6: up to 4. Night 7: all mouths plus the Breach in Phase 1, sealed sides in Phase 3.
5. **Anti-frustration:** no spawn within 12 m of the dragon; if the dragon camps a mouth, new waves use the next mouth in rotation rather than spawning behind it.
6. **Wave pacing:** next wave starts when ≤ 3 raiders remain or after a timer, whichever comes first (mechanics owns exact values).
7. **Flow fields:** each mouth has a baked flow field to the Central Mound, and carriers use a flow field to their chosen exit (tech §1.5). Level data tags each mouth with width class (wide/narrow) and exit line.

### 9.2 Spawn table

| Night | Active mouths | Signature spawns |
|---|---|---|
| 1 | Maw Gate | Peasants, Shieldbearers from Throat; Pilferers from Throat in wave 2 |
| 2 | Maw Gate, Pickpocket Crawl | Longbowmen at mouths; Sappers down the Throat; Pilferers via Crawl |
| 3 | + Sunken Gallery | Siege Plow + Pilferer hatch drops from the gallery; Banner Marshals, Trappers |
| 4 | + Bone Gallery (+ vaults open) | Vault Carts from gallery and Bone Gallery; Tax Alchemists; Pilferers split to vaults |
| 5 | All four | Vaelen from Maw Gate; Sunblade Champion across Slayer's Bridge |
| 6 | All four | Coalition waves from every mouth; dual Sunblade Champions |
| 7 | All four + Breach | Vanguard and Aldric via Breach; ballistae on terrace; Phase 3 seals sides |

---

## 10. Navigation & Readability for Touch Players

Touch is a secondary platform and a testing interface (platform strategy). The maps stay full size; presentation adapts.

- **Movement:** floating virtual joystick (mechanics §3.2). The dragon's movement is direct, so no tap-to-move pathing is needed; level geometry avoids narrow gaps under 4.6 m so steering never snags.
- **Camera framing:** mobile FOV 48°. On narrower landscape phone aspects, an optional slight extra pull-back (up to +8%) is a presentation choice only; if it hurts readability, keep desktop framing and rely on edge indicators.
- **Off-screen threats:** thief edge arrows with gold amount (mechanics §4) are at least 44 pt and sit inside safe-area margins, clear of the thumbstick and action buttons (see `08_hud_mockup_mobile.jpg`).
- **Contrast:** exits, exit lines and telegraphs use the same colors on all platforms; mobile may boost telegraph opacity slightly.
- **Auto-aim support:** lanes and open rings keep enemies separable so cone auto-aim picks sensible targets.
- **Day Phase on touch:** pedestals are large tap targets (≥ 44 pt on screen) and the shop UI is responsive.
- **Documented limitation:** on small phones at Calamity zoom, side areas are smaller on screen; edge indicators carry the information. No map content is removed.

---

## 11. Platform Tradeoffs (Documented)
- **Destructible debris and rubble density:** desktop full; mobile fewer debris pieces and shorter dust. Same collisions and gameplay.
- **Siege Terrace dressing:** desktop full camp with animated banners, fires and background soldiers; mobile reduces background soldiers and fire particles. Arena layout identical.
- **Molten Veins glow and bounce light:** desktop full bounce lighting; mobile cheaper glow. Lane positions identical.
- No feature is cut for mobile.

---

## 12. Environment Asset List

All third-party packs are CC0 and customized per art §6 (palette remap, ORM upgrade, kitbash). Custom pieces are modeled in Blender. Counts are estimates for the fully open Night 7 lair.

| Category | Asset | Source | Count / notes |
|---|---|---|---|
| Floors | Basalt flagstone floor tiles (cracked variants) | KayKit Dungeon Remastered, recolored slate-indigo | Tiled/merged per area chunk |
| Floors | Concentric ring floor trim | Custom trim decal | Hoard Chamber |
| Floors | Molten Veins strips | Custom mesh + MoltenGoldMat | Per upgrade tier |
| Walls | Cavern wall modules, straight/corner/arch | KayKit Dungeon Remastered + custom rock shells (Kenney Nature rocks for silhouettes) | Camera-side low variants |
| Walls | Tall north backdrop cliffs | Custom sculpt/rock kit | Backdrop only |
| Gates | Maw Gate dragon-jaw arch | Custom | 1 |
| Gates | Cave Mouth arches (Crawl, Gallery, Bone) | KayKit arches + custom dressing | 3 |
| Gates | Sealed rubble / boarded passage states | KayKit rubble + custom boards | 4 swap states |
| Gates | Iron vault bars, torn-open variant | KayKitDungeon/custom | 2 |
| Pillars | Pillar intact / cracked / rubble heap | KayKit pillars | 6 destructible + ~14 decor |
| Stairs | Maw Gate steps, gallery steps | KayKit stairs | 3 sets |
| Bridges | Gallery bridges, Slayer's Bridge, broken variants | Custom + KayKit | 3 + broken |
| Chasms | Coinfall and gallery chasm edges, parapet | Custom | 2 |
| Lighting props | Braziers, wall torches, sconces, hanging chains | KayKit | ~40 instanced |
| Pedestals | Mound Pedestals | Custom obsidian plinth | 7 |
| Traps | Stalactite clusters, hanging | Kenney rocks reshaped / custom | 6 |
| Traps | Fool's Decoy pile + spring snare | Custom (brass-painted gold) | 2 |
| Traps | Echoing Vault runed arches | Custom | 6 |
| Treasure | Central Mound base mesh, instanced coins/chalices/crowns | Custom (tech §3.1) | 1 mound |
| Treasure | Secondary vault piles, chests, coin spill decals | KayKit chests + custom piles | 2 piles, ~10 chests |
| Storytelling | Skeletons, bones, skulls | KayKit | ~30 instanced |
| Storytelling | Broken hero statues, gold statue | Custom / KayKit | 5 |
| Storytelling | Swords stuck in ground, shields, banners, barricades | KayKit | ~25 |
| Storytelling | Minecart rails, ore cart | Custom / KayKit | gallery |
| Destruction | Rubble piles, debris chunks, crack decals, Breach rubble ramp | KayKit + custom | swap states |
| Siege | Ballista, catapult, battering ram debris, tents, bonfires, supply wagons, royal banners | Custom + KayKit props | terrace |
| Exterior | Mount Gullet, King's Road, Gallowmere town (vista/cinematic only) | Custom low-detail + skybox | intro/epilogue |
| Sky | Night sky, moon, dawn sky | Custom sky shader | day/night blends |

Budget: keep static environment under ~60k tris as art §10 targets for the core chamber, with side areas adding instanced props; merged per chunk (tech §1.5).

---

## 13. Cut Lines (World & Maps)

Cut in this order if schedule slips. Never cut the Hoard Chamber, the Throat/Maw Gate, the Night 7 Breach finale, or the awakening and epilogues.

1. **First cut:** Exterior vista detail (Gallowmere town, King's Road dressing) becomes a painted skybox/backdrop for intro and epilogue.
2. **Second cut:** Treasure Vault secondary piles become simple coin-spill decals with Loose Gold; vault rooms stay.
3. **Third cut:** Environmental storytelling props reduced to the Bone Gallery and Throat sets.
4. **Fourth cut:** Destructible pillars and knockable braziers become pre-broken states swapped per night (destruction still visible, not interactive). Bridge collapse on Night 6 becomes cosmetic.
5. **Fifth cut:** Merge the Bone Gallery into a south alcove without Slayer's Bridge (south Cave Mouth stays). Keep Pickpocket Crawl and Sunken Gallery, which carry thief and boss gameplay.
6. **Vertical slice (Week 1):** Hoard Chamber + Throat/Maw Gate + one second Cave Mouth (Pickpocket Crawl blockout), Central Mound, 5 pedestals, Coinfall as visual edge. Matches mechanics slice requirement of 2 Cave Mouths.

---

## 14. Alignment Notes
- Area names added to `GLOSSARY.md` under *Areas & Locations*. Tech §1.5 already uses The Gullet, Pickpocket Crawl, Sunken Gallery, Bone Gallery, Treasure Vaults and Dragonslayer's Breach.
- Upgrade placement proposal answers `OPEN_QUESTIONS.md` item 2.
- Night raid names follow `01_MECHANICS.md` §6.2 (art's color script uses slightly different night labels; lighting moods are matched by night number).
- King Aldric's blade color is an open question between sections; the siege arena works with either.
