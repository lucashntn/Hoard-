# HOARD — 01: Mechanics & Systems Design Bible

**Owner:** Lead Game Designer  
**Status:** Production-Ready v1.0 (Jan 1, 2027)  
**Platform Strategy:** Follows `/workspace/hoard-docs/PLATFORM_STRATEGY.md` — Desktop browser (KB+M / Controller, full fidelity) is the authoritative creative target; iPhone Safari touch is a first-class secondary/testing interface via adaptive controls and UI, never a feature veto.  
**Canonical Names:** Synchronized with `/workspace/hoard-docs/bible/GLOSSARY.md`.

---

## 1. Player Fantasy & Core Loops

### 1.1 The Fantasy
You are a greedy, territorial dragon lounging atop a glittering mountain of gold in your subterranean lair. Every night, waves of overconfident adventurers kick down your cave mouths to slay you and loot your hoard. They are making a catastrophic mistake.

Your **Core Hoard** is not a separate score counter—it is **literally your body, your health bar, your size, your attack fuel, and your upgrade currency**. Every devastating attack sprays molten bullion off your scales and physically shrinks you. Every thief who stuffs a sack and bolts for the exit is stealing your literal flesh. Reclaiming your gold—or gilding raiders into solid gold statues and shattering them for profit—swells you back into a screen-filling **Calamity**.

### 1.2 The Three Loops

| Loop | Duration | What the Player Does | Emotional Arc |
| :--- | :--- | :--- | :--- |
| **30-Second Micro Loop** | 15–30s | Spot incoming threat or fleeing **Pilferer** -> Decide whether to spend gold on a heavy move (**Molten Breath** / **Tail Sweep** / **Bullion Slam**) or use free **Claw Rend** -> Gild & shatter enemies -> Inhale **Loose Gold** via **Dragon's Greed** before the 14s **Reclaim Window** expires or thieves snatch it. | *"Spend gold to make gold"* — constant micro-greed vs. survival tension. |
| **5-Minute Meso Loop** | 3–6 min | Survive a **Night Phase (Raid)** (2–4 escalating waves per night) -> Intercept **Vault Carts** / Elites -> Dawn breaks -> Enter **Day Phase (Hoard Management)** -> Spend Core Hoard (shrinking yourself!) to slot **Cursed Artifacts** on **Mound Pedestals** or buy **Lair Upgrades** -> Check next night's **Scout Report** -> Start next Night. | *"How much health am I willing to spend for a broken synergy?"* (Balatro shop tension). |
| **Full-Run Macro Loop** | 35–50 min | Wake as a **Whelp** (350 Gold) on Night 1 -> Survive 7 escalating nights (Mini-Bosses on Nights 3 & 5) -> Build an absurd multiplicative artifact engine across 5–7 pedestals -> Defeat **King Aldric the Undefeated (Dragonslayer King)** in a 3-phase siege on Night 7 -> Ascend as a Legend (Victory, Recap, Unlocks, Credits) -> Replay with new **Dragon Variants** and **Bounty Ranks (1–5)**. | *"From scrappy cave-lizard to unstoppable golden calamity."* |

---

## 2. Gold-as-Health / Size System (Exact Formulas & Tuning)

### 2.1 Gold States
1. **Core Hoard (`G_core`):** Gold fused to your Central Mound and dragon scales. Directly drives your **Size Tier**, HP, and Day-Phase purchasing power.
2. **Loose Gold (`G_loose`):** Physical coins (instanced visual coins + pooled Rapier 3D physics bodies) knocked off you by enemy damage or sprayed by your abilities.
   - **Reclaim Window:** Default **14.0 seconds**. During the final 3.0s, coins flicker dull bronze and emit a subtle cooling hiss before sinking into cavern cracks (permanently lost).
   - **Auto-Pickup Radius:** Dragon passively absorbs Loose Gold within `1.35 * HitboxRadius`. **Dragon's Greed** (vacuum) pulls Loose Gold from up to `11.0m` (upgradable to `16.5m`).
   - **Coin Denominations (Physics Pooling):** To keep active physics bodies capped (Desktop cap: 350 active physics coins; Mobile cap: 120) while supporting 4,000+ Gold hoards, Loose Gold auto-bundles into denominations:
     - **Copper/Small Coin** = 1g
     - **Gold Sovereign** = 5g
     - **Heavy Ingot** = 25g
     - **Bullion Bar** = 100g (visual spectacle without melting frame rates)
3. **Sack Gold (`G_sack`):** Gold scooped by a **Pilferer** or **Vault Cart**. Displayed as a glowing amber-gold sack/cart that visibly swells. Permanently deducted if it exits a **Cave Mouth**.
4. **Gilded Statue Profit:** Enemies petrified by **Molten Breath** (or Midas artifacts) become **Gilded Statues** for **8.0s** (frozen solid, gleaming gold).
   - **Base Shatter Payout:** `EnemyBaseBounty * 1.65` (roughly **150%–200%** of the gold spent to gild them, scaling higher with **Midas** artifacts).
   - Shattering a statue spawns a celebratory fountain of Loose Gold that immediately flies outward and can be vacuumed for net profit!

### 2.2 The 5 Size Tiers & Exact Stat Scaling
Your dragon smoothly interpolates scale over 0.45s whenever `G_core` crosses a threshold (with a 25g hysteresis buffer on downward transitions so you don't jitter rapidly between tiers during a breath channel).

| Tier | Name | Gold Range (`G_core`) | Visual Scale | Hitbox Radius | Move Speed | Melee Reach | Base Dmg Mult | Knockback Mult | Camera Distance | Ability Cost Mult |
| :---: | :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **0** | **Ember Core** *(Naked Lizard)* | `0g` | `0.60x` | `0.75m` | `11.5 m/s` | `1.8m` | `0.75x` | `0.50x` | `16m` | `N/A (0g moves only)` |
| **1** | **Hatchling** | `1 – 199g` | `0.75x` | `0.95m` | `10.4 m/s` | `2.3m` | `0.85x` | `0.75x` | `17m` | `0.80x` |
| **2** | **Whelp** *(Start: 350g)* | `200 – 599g` | `1.00x` | `1.25m` | `9.2 m/s` | `3.0m` | `1.00x` | `1.00x` | `19m` | `1.00x` |
| **3** | **Wyrm** | `600 – 1,499g` | `1.35x` | `1.65m` | `8.3 m/s` | `4.0m` | `1.30x` | `1.35x` | `22m` | `1.25x` |
| **4** | **Sovereign** | `1,500 – 3,499g` | `1.75x` | `2.15m` | `7.6 m/s` | `5.2m` | `1.70x` | `1.80x` | `26m` | `1.50x` |
| **5** | **Calamity** | `3,500g+` | `2.20x` | `2.75m` | `7.0 m/s` | `6.6m` | `2.25x` | `2.40x` | `31m` | `1.75x` |

*Smooth Sub-Tier Interpolation:* Within each tier, Visual Scale and Camera Distance lerp continuously based on `(G_core - TierMin) / (TierMax - TierMin)` so every single coin picked up feels visibly gratifying, while crossing a Tier threshold triggers a **Tier-Up Roar Pulse** (brief 120ms golden shockwave, camera bump, fanfare sting, and slight knockback to adjacent raiders).

### 2.3 Damage Taken Formula (How Gold = Health)
When an enemy hits the dragon for `RawDamage`:
1. **Gold Knocked Loose:** `GoldLost = Math.round(RawDamage * (1 - ArmorMitigation))`
2. **Scatter Split (Anti-Frustration Rule):**
   - **70%** of `GoldLost` erupts off the dragon as reclaimable **Loose Gold** (arcs 3–7m away so you have to fight/vacuum to reclaim it, and Pilferers rush to steal it!).
   - **30%** of `GoldLost` is **Vaporized / Crushed** (permanently lost as sparks/dust).
   - *Design Why:* If 100% were permanently lost, taking hits would feel brutally punishing. If 100% were immediately reclaimed at your feet, hits wouldn't matter. A 70/30 scatter creates frantic **tug-of-war chaos**: you *can* recover most of a big hit, but only if you stop the thieves from grabbing your spilled blood!
3. **Invulnerability Frames (i-frames):** `0.30s` brief damage-scatter cooldown against rapid multi-hit chip (does not block distinct heavy boss slams).

### 2.4 Death Condition & Anti-Punishment Safeguards
- **Naked Lizard / Ember Core State:** If a hit reduces `G_core` to `0`, **excess damage does not kill you on that same hit** (one-shot protection). Your dragon shrinks to the **Ember Core** state: bare, glowing red-hot scales, frantic heartbeat audio, high speed (`11.5 m/s`), and a **1.2s Last-Ember i-frame window**.
- **Recovery:** Reclaiming even **1 Gold** immediately restores you to **Hatchling** tier and re-arms the Ember Core protection (with a **15s internal cooldown** on the one-shot gate so you can't infinitely abuse 1-gold pickups).
- **Defeat Condition:** Taking *any* damage while at `0g` (after the 1.2s grace window) shatters your Ember Core -> **The Hoard Falls** (Defeat screen, full run stats, meta-currency awarded).
- **Zero Soft-Lock Guarantee:** **Claw Rend** and **Dragon's Greed** always cost **0 Gold**, and **Hoard Dive** into your Central Mound costs **0 Gold**. Even at 1g, you can slash, dodge, vacuum, and claw your way back from the brink.
- **Comeback Tension:** Being tiny (**Hatchling**) gives you **+30% speed** and a **55% smaller hitbox**, making it thrillingly viable to weave through arrows, pop a loaded Pilferer's sack for 120g, and rocket straight back to **Whelp**!

---

## 3. Dragon Moveset, Controls & Juice

### 3.1 Ability Specifications
*(Gold costs shown at Base / Whelp Tier `1.00x`; multiplied by Size Tier Ability Cost Mult. Damage values multiplied by Size Tier Base Dmg Mult.)*

| Ability | Base Gold Cost | Cooldown | Windup / Active / Recovery | Damage / Effect | Feel & Juice Notes |
| :--- | :---: | :---: | :---: | :--- | :--- |
| **1. Claw Rend** *(3-Hit Combo)* | **0g** | `0.0s` (combo resets after 0.9s) | Hit 1–2: `90 / 110 / 140ms`<br>Hit 3 (Bite): `160 / 130 / 220ms` | Hit 1–2: `22 dmg`, 120 deg arc.<br>Hit 3: `42 dmg`, 150 deg arc, knocks sacks loose, shatters **Gilded Statues** for +10% bonus gold. | **Hitstop:** 35ms (Hits 1–2), 75ms (Hit 3 / Statue Shatter). **Shake:** Micro 0.15 -> 0.40 on Bite. **Cancel:** Can dash-cancel recovery into **Hoard Dive** or **Tail Sweep**. |
| **2. Tail Sweep** *(Spin Cleave & Deflect)* | **15g** *(sprays 10g as Loose Gold)* | `2.2s` | `130 / 180 / 190ms` | `36 dmg`, 270 deg knockback spin (`14 m/s` impulse). **Deflects** Longbow arrows & **bats Torch Sappers** backward as live bombs! Shatters statues in arc. | **Hitstop:** 55ms on multi-hit/deflect. **Shake:** 0.45 directional kick. **VFX:** Ribbon trail of flying gold coins; heavy metallic *CLANG-WHOOSH* on projectile deflect. |
| **3. Molten Breath** *(Hold / Channel)* | **12g/s** *(min 10g burst; 4g/s lands as Loose Gold slag)* | `0.6s` after release | `180ms` inhale / continuous / `150ms` | `28 DPS` + `45 Gild/s` in a 40 deg cone (length `7.5m` to `14m` by Tier). At **100 Gild**, target petrifies into a **Gilded Statue** (8s). Melts wooden barricades & detonates **Tax Alchemist** packs. | **Hitstop:** 40ms chime-pop whenever an enemy turns into a Gilded Statue! **Shake:** Continuous low rumble (0.12). **VFX:** Blinding molten-gold stream, heat distortion, glowing puddles. |
| **4. Hoard Dive** *(Burrow Dash / Mound Teleport)* | **20g** *(**0g** if starting on Central Mound)* | `3.0s` | `110 / 320 / 140ms` | Submerge into a coin-wave (invulnerable for `260ms`) and erupt at target (up to `9m`, or anywhere on **Central Mound** perimeter). Eruption deals `30 dmg`, launches raiders upward (`8 m/s`), triggers **Coin Splash**. | **Hitstop:** 60ms on eruption hit. **Shake:** 0.55 vertical thud. **VFX:** Fountain of 25–40 physics coins erupting around the dragon as you burst out of the gold! |
| **5. Bullion Slam** *(Heavy Coin Avalanche)* | **40g** *(or 8% of `G_core`, max 180g; 50% sprays as Loose Gold)* | `7.0s` | `360ms` leap / `120ms` impact / `300ms` | `85 dmg` radial slam (`5.5m` to `11.0m` by Tier). **Guard-breaks Shieldbearers**, snaps **Anchor Harpoons**, triggers overhead **Stalactite Traps**, shatters ALL **Gilded Statues** in radius, unleashes a **Coin Avalanche** shockwave. | **Hitstop:** 110ms cinematic freeze-frame at impact! **Shake:** 0.90 heavy radial decay (0.45s). **VFX:** Shockwave ring of 60+ tumbling gold coins & dust plume. |
| **6. Dragon's Greed** *(Vacuum & Terrify Roar)* | **0g** | `1.0s` *(Terrify pulse has 6s CD)* | `120ms` / hold / `100ms` | While held: Move at 55% speed, vacuum all **Loose Gold** within `11m` (scales by Tier & upgrades) straight to scales. Initial burst emits a **Roar** that **Terrifies** Cowards & Pilferers for 2.5s (causes Pilferers to fumble 25% of Sack Gold!). | **Shake:** 0.25 bassy roar thrum on start. **VFX:** Swirling vortex lines pulling shimmering coin streams straight into your chest with rapid rising pitch *clink-clink-clink!* |

### 3.2 Control Schemes (Desktop Primary + Controller + iPhone Touch)
Per `PLATFORM_STRATEGY.md`, desktop controls expose the full depth without compromise; mobile touch preserves every single ability through smart ergonomic layout and aim-assist.

| Action | Desktop (KB + Mouse — Primary) | Gamepad (XInput / DualSense) | iPhone Safari (Landscape Touch — Secondary) |
| :--- | :--- | :--- | :--- |
| **Move** | `WASD` (camera-relative) | Left Stick | Floating Virtual Joystick (left thumb) |
| **Aim Direction** | Mouse Cursor raycast on cavern floor | Right Stick (auto-aim fallback to Left Stick) | Auto-aim toward nearest high-priority threat/statue in facing cone, OR drag-aim on Breath/Dive buttons |
| **Claw Rend** | `Left Click` (hold for combo) | `X` / `Square` or `RB` | Large primary thumb button (bottom-right) |
| **Tail Sweep** | `Right Click` | `B` / `Circle` | Medium arc button left of Claw |
| **Molten Breath** | `Q` or `Shift` (hold; toggle option in settings) | `RT` (hold) | Hold-and-drag directional button above Claw |
| **Hoard Dive** | `Space` (toward cursor; double-tap on Mound to ambush) | `A` / `Cross` | Dash button (bottom-right outer) |
| **Bullion Slam** | `E` | `Y` / `Triangle` | Glowing top-right heavy button (with gold-cost badge) |
| **Dragon's Greed** | `F` or `R` (hold) | `LT` (hold) | Dedicated Magnet/Roar hold button (left-thumb secondary or inner-right) |
| **Pause / Pedestals** | `Esc` / `Tab` (quick artifact inspect) | `Start` / `Select` | Top-right Pause icon (44x44pt min hit target) |

---

## 4. The Thief / Steal-and-Chase System

The steal-and-chase loop is HOARD's signature emotional spike. It turns every fight into a chaotic tug-of-war:

1. **Targeting Priority:** **Pilferers** prioritize (a) unattended **Loose Gold** piles first, then (b) the outer rim of your **Central Mound**. **Vault Cart Crews** always drive straight for the **Central Mound** core.
2. **Scooping & Bulging Visuals:**
   - A Pilferer scoops **15 Gold/sec** up to their **Sack Capacity** (Night 1–2: `60g`; Night 3–4: `90g`; Night 5–7: `130g`).
   - As their sack fills, it physically scales up to **2.5x** its empty size, glows bright amber-gold, and reduces their sprint speed by up to **-28%** (so greedy thieves who over-fill are easier to catch, while nervous thieves flee early if you roar!).
   - **Vault Carts** take **2.5s** to shovel **150 Gold** in one scoop, loudly ringing a brass warning bell as they reverse toward the nearest **Cave Mouth**.
3. **Escape Telegraphs (Impossible to Miss):**
   - Any thief carrying >20g leaves a **Glittering Coin-Drop Trail** (1g visual sparkles) along their escape path.
   - An **Off-Screen Edge Arrow** (amber gold, pulsing faster as they near the exit) pins to the screen edge showing the exact gold amount being stolen (e.g., `85g!`) and distance bar to the **Cave Mouth**.
   - Audio cue: panicked giggling / squeaky cart wheels + rising tension string pluck.
4. **Intercept & Sack-Pop Payoff:**
   - Hitting a loaded Pilferer with **Claw Rend** knocks **40%** of their sack loose immediately; killing them, hitting them with **Tail Sweep**, or landing **Hoard Dive** / **Bullion Slam** causes a **Sack Pop**—the sack bursts in a slow-mo 50ms hitstop fountain, showering **110%** of the stolen gold (their own pocket change included!) back across the floor.
   - Smashing a loaded **Vault Cart** sends its wheels flying off and erupts a massive **Geyser of Bullion** (100% stolen gold + 40g cart bounty).
5. **Fool's Decoy Interaction:** If the player built the **Fool's Decoy** Lair Upgrade near a Cave Mouth, the first 3 Pilferers per wave get tricked into stuffing fake fool's gold, triggering a spring-snare that roots them for 4s with a comical *"D'oh!"* icon over their heads.

---

## 5. Adventurer Roster (10 Archetypes)

Every raider is designed for **instant top-down silhouette readability**, distinct personality, clear tactical counter, and unscripted comedy. *(All HP/Damage values are Night-base; scaled by Night Multiplier in Section 6.)*

| # | Name | Silhouette & Visual Read | HP | Dmg / Gold Hit | Bounty (Normal / Gilded) | Personality & AI Behavior | Counterplay | Comedic Moment |
| :---: | :--- | :--- | :---: | :---: | :---: | :--- | :--- | :--- |
| **1** | **Pitchfork Peasant** | Wide straw hat, long pitchfork, frantic waddle | 35 | 8g | 10g / 22g | *Nervous Swarm.* Charges in a mob, pokes timidly. Immediately enters **Flee** if a nearby ally is gilded or slammed. | Free **Claw Rend** or quick **Molten Breath** sweep to farm easy Gilded Statues. | Literally trips over Loose Gold coins, face-planting and dropping their hat. |
| **2** | **Pilferer** | Hunched posture, huge burlap sack, glowing gold-hungry eyes | 45 | 0g *(steals 15g/s)* | 18g / 35g | *Pure Greed.* Ignores combat, dashes for Loose Gold or Central Mound, stuffs sack until bulging, bolts for nearest Cave Mouth. | **Hoard Dive** ambush, **Dragon's Greed** Roar to make them fumble, or **Tail Sweep** intercept. | Over-stuffs sack until it's larger than their body, waddling wildly while coins spray out behind them. |
| **3** | **Shieldbearer** | Huge rectangular tower shield, plumed steel helm | 120 | 18g | 28g / 52g | *Stubborn Wall.* Marches slowly in shield-wall, blocks 80% frontal Claw & Breath damage, bangs sword on shield to taunt you. | **Bullion Slam** (guard-break), **Hoard Dive** behind them, or **Tail Sweep** flank spin. | Getting slammed turns them into a spinning human bowling ball that knocks over their own archers. |
| **4** | **Longbowman** | Tall curved bow, feathered hood, visible crimson aim-glint | 55 | 22g | 24g / 45g | *Smug Sniper.* Stays at cavern perimeter near pillars; locks a 1.1s red sightline before firing a high-velocity arrow that knocks gold off your scales. | **Tail Sweep** deflects arrow right back for an instant kill; or **Hoard Dive** under their feet. | Drops bow and flails skyward in pure panic when you erupt from the gold pile right beside them. |
| **5** | **Torch Sapper** | Red-striped powder keg on back, sputtering spark-fuse, manic crouch | 50 | 45g *(blast)* | 25g / 48g | *Reckless Demolitionist.* Sprints at you or Central Mound; lights fuse at 4m (1.4s countdown) to detonate and blast 60g of Loose Gold everywhere for Pilferers. | **Tail Sweep** bats them backward into their own squad before detonation! | Flies screaming across the cave like a firework, exploding right in the middle of a Shieldbearer line. |
| **6** | **Banner Marshal** | Giant fluttering crimson war-standard, polished breastplate | 110 | 16g | 38g / 70g | *Pompous Show-Off.* Plants a **Rally Banner** (10m aura: +25% raider speed, immune to Fear). Strikes heroic pointing poses while shouting orders. | Smash the Rally Banner (40 HP) or gild the Marshal mid-pose. | Turning him into a **Gilded Statue** freezes him in an absurdly dramatic pointing heroic pose. |
| **7** | **Harpoon Trapper** | Broad-brimmed hunter hat, heavy crank-crossbow, iron chain coil | 95 | 20g | 35g / 65g | *Big-Game Hunter.* Fires a tethered **Anchor Harpoon** that locks your movement to a 6m radius for 4s unless you snap the chain with Claw/Slam. | Snap chain with **Claw Rend** / **Bullion Slam**—or grow to **Sovereign / Calamity** tier! | If you're Sovereign/Calamity, the chain doesn't hold you—you just walk away dragging the screaming Trapper like a water-skier. |
| **8** | **Tax Alchemist** | Bubbling teal glass backpack, brass goggles, bandolier | 75 | 14g | 34g / 62g | *Smug Tinker.* Lobs **Frost Flasks** (chills dragon -25% speed & halves Gilded Statue value if frozen) and **Avarice Tonic** (+35% Pilferer sprint). | Hit their glass backpack with **Molten Breath** for an instant volatile chain-explosion! | Backpack swells like a balloon before popping and launching them head-first into a stalagmite. |
| **9** | **Vault Cart Crew** | Two straining laborers + iron-shod wooden **Loot Cart** with giant scoop | 240 *(cart)* | 0g *(scoops 150g)* | 65g / 110g | *Industrial Thieves.* Rolls directly into Central Mound, scoops 150g in 2.5s, rings brass bell, reverses out fast. Immune to Fear. | Drop **Stalactite Trap**, **Bullion Slam** to snap axle, or focus-fire with **Molten Breath**. | Clipping one side breaks a wheel, sending the cart spinning in wild donuts while the crew tumbles off. |
| **10** | **Sunblade Champion** *(Elite)* | Blazing golden cape, oversized greatsword, floating halo-crest | 380 | 38g | 120g / 220g + **Artifact Drop** | *Main-Character Syndrome.* Enters with a dramatic spotlight beam & boast emote, performs telegraphed spinning cleaves & leap-slams. | Dodge heavy cleave with **Hoard Dive**, punish recovery, shatter him gilded for massive payday. | Hitting him with **Bullion Slam** mid-monologue interrupts his spotlight speech and ragdolls him into a wall. |

---

## 6. Party Compositions & Escalation Curve (Nights 1–7)

### 6.1 Global Night Scaling
- **Night HP Multiplier:** Night 1 (`1.0x`) -> Night 2 (`1.15x`) -> Night 3 (`1.30x`) -> Night 4 (`1.50x`) -> Night 5 (`1.75x`) -> Night 6 (`2.05x`) -> Night 7 (`2.35x`).
- **Scout Report (Day Phase Preview):** Before every Night, a stylized parchment **Scout Report** shows the silhouettes of the 2–3 signature threats arriving that night (e.g., *"Warning: Vault Carts & Tax Alchemists spotted at the East Mouth!"*) so players can counter-build in the Day Phase.

### 6.2 Night-by-Night Breakdown

| Night | Theme & Raid Name | Duration | Waves | Party Composition | Target Net Gold Profit | Expected Ending Tier |
| :---: | :--- | :---: | :---: | :--- | :---: | :---: |
| **1** | **The Local Militia** *(Diegetic Tutorial)* | ~3.0 min | 2 | Pitchfork Peasants (12), Pilferers (3), Shieldbearers (2). *No ranged/bombs yet—teaches Claw, Breath->Gild->Shatter, Thief Chase, Vacuum.* | +220g -> ~570g | **Whelp -> Wyrm** |
| **2** | **The Guild Expedition** | ~3.5 min | 3 | Peasants (10), Pilferers (5), Shieldbearers (4), **Longbowmen (4)**, **Torch Sappers (3)**. *Introduces projectile deflect & sapper batting.* | +350g -> ~750g | **Wyrm** |
| **3** | **The Iron Tax** *(Mini-Boss)* | ~4.5 min | 3 + Boss | Shieldbearers (5), Pilferers (6), Longbowmen (4), **Banner Marshals (2)**, **Harpoon Trappers (2)** + **MINI-BOSS: The Iron Quartermaster**. | +500g -> ~1,100g | **Wyrm** |
| **4** | **The Industrial Heist** | ~4.5 min | 3 | Pilferers (8), Torch Sappers (4), Harpoon Trappers (3), **Tax Alchemists (3)**, **Vault Cart Crews (2)**. *High-chaos steal-defense night!* | +650g -> ~1,500g | **Wyrm -> Sovereign** |
| **5** | **The Gilded Crusade** *(Mini-Boss)* | ~5.0 min | 3 + Boss | Shieldbearers (6), Banner Marshals (3), Tax Alchemists (3), Vault Carts (2), **Sunblade Champion (1)** + **MINI-BOSS: High Inquisitor Vaelen**. | +850g -> ~2,100g | **Sovereign** |
| **6** | **The Grand Coalition** *(Build Stress-Test)* | ~5.5 min | 4 | Full combined-arms chaos: dual **Sunblade Champions**, 3 **Vault Carts**, Harpoon + Alchemist + Sapper combos, relentless Pilferer waves. | +1,100g -> ~3,000g+ | **Sovereign -> Calamity** |
| **7** | **The Dragonslayer Siege** *(Final Boss)* | ~6.5 min | 1 + 3-Phase Boss | Vanguard wave (Shieldbearers, Longbowmen, 2 Vault Carts) -> **FINAL BOSS: King Aldric the Undefeated (3 Phases)**. | Victory Crown | **Calamity** *(or heroic Sovereign)* |

---

## 7. Elite & Boss Encounters

### 7.1 Night 3 Mini-Boss: The Iron Quartermaster
- **Concept:** A squat, armored siege-engineer piloting a steam-belching **Siege Plow** (HP: `850`).
- **Mechanics:**
  1. **Gold Plow Charge:** Telegraphed red lane across the cavern; drives straight through your Central Mound, scooping 100g into his hopper and shoving you aside.
  2. **Hatch Deploy:** Every 14s, drops 3 **Pilferers** out the back hatch to grab the gold he scattered.
  3. **Weak Point:** His frontal plow reflects Claw Rend; **Hoard Dive** behind him or **Bullion Slam** to stall his boiler (exposing his glowing rear furnace for 2x damage & instant Gild buildup).
- **Reward:** Explodes into **280 Gold** + guaranteed **Rare Artifact Draft (pick 1 of 3)**.

### 7.2 Night 5 Mini-Boss: High Inquisitor Vaelen, the Gildbreaker
- **Concept:** A towering zealot in white-and-gold plate wielding a massive **Censer Flail** (HP: `1,450`).
- **Mechanics:**
  1. **Ash-Shatter:** Periodically slams his flail to destroy any existing **Gilded Statues** into worthless ash—forcing you to shatter your own statues *immediately* before he ruins them!
  2. **Purifying Beams:** Calls down 3 rotating cross-beams of white fire across the lair; crossing them knocks 35g off your scales.
  3. **Zealot Guard:** Summons 2 **Banner Marshals** at 50% HP.
- **Reward:** Drops **420 Gold** + guaranteed **Cursed/Mythic Artifact Choice**.

### 7.3 Night 7 Final Boss: King Aldric the Undefeated (The Dragonslayer King)
A theatrical, multi-phase siege designed to be the unforgettable climax of a 40-minute run (Total Boss HP: `3,200` across 3 phases).

- **Phase 1 — The Royal Vanguard (100% -> 60% HP):**
  - **Setup:** Horns blare from all Cave Mouths. King Aldric rides through **Dragonslayer's Breach** atop a gleaming **Gilded War-Ram**, flanked by Royal Shieldbearers and 2 **Siege Ballistae** stationed on the **Siege Terrace** just outside the Breach.
  - **Attacks:**
    - *Aegis Bulwark:* Frontal golden shield blocks breath; player must use **Hoard Dive** flanks, **Stalactite Traps**, or **Bullion Slam** shockwaves to crack the War-Ram's armor.
    - *Royal Taxmen:* Dispatches **Vault Carts** while ballistae fire telegraphed piercing bolts that knock 45g off you.
  - **Transition (60% HP):** The War-Ram shatters in a massive physics explosion (spawning **250 Gold**!). Aldric vaults 20 feet into the air, lands on the Central Mound, and draws his legendary **Frost-Forged Wyrmcleaver Greatsword** (blazing `#38D9FF` cyan frost runes that contrast sharply against the gold hoard).

- **Phase 2 — Shattered Crown (60% -> 25% HP):**
  - **Setup:** The King fights on foot with terrifying speed and anime-scale greatsword arcs. Surviving vanguard troops scatter; a fresh squad of **Pilferers** tries to loot the chaos.
  - **Attacks:**
    - *Cleaver Arc:* Wide 180 deg sweeping frost-runed slash that carves a 50g arc of Loose Gold off your scales and applies a brief 1.5s **Frostbite** chill (-20% move speed).
    - *Crownbreaker Leap:* Jumps high, targeting your position with a 1.0s golden impact ring; landing triggers a shockwave. Counter: **Hoard Dive** right before impact, then punish his 1.5s sword-stuck-in-floor recovery!
    - *Royal Decree:* Plants a frost-wreathed **King's Standard** that heals him 2% HP/sec until smashed.

- **Phase 3 — The Gilded Duel (25% -> 0% HP):**
  - **Setup:** The cavern ceiling fractures; a dramatic shaft of dawn sunlight illuminates the Central Mound. All minions flee in terror. It is purely **Dragon vs. King**—two legends colliding.
  - **Attacks:** Aldric enters **Last Stand** (+25% speed, blazing cyan frost-fire greatsword trails, chained 3-hit combo followed by a desperate **Kingslayer Thrust**). His frost armor cracks open under molten heat, making him **vulnerable to Gilding**!
  - **The Climax:** Reducing him to 0 HP triggers an automatic slow-motion **Gilded Execution**—you engulf King Aldric in molten gold, turning him into a colossal **Gilded King Statue** on your mound. One final button prompt (**SLAM!**) lets the player shatter his crown into the **Sovereign's Trophy** amidst a 300-coin victory fountain!

---

## 8. Day Phase: Cursed Artifacts, Lair Upgrades & Economy

### 8.1 Day Phase Flow (The "Greed Shop")
When Dawn breaks after a Night Raid:
1. **Dawn Tally:** All remaining Loose Gold on the cavern floor auto-vacuums to your mound with a glorious coin-cascade audio tally.
2. **Interest & Income:** Base Day Bonus (+40g) + any **Avarice** interest artifacts trigger visibly (coins rain from the ceiling onto your pile).
3. **The Hoard Pedestals UI:** Three **Merchant / Relic Offerings** (rerollable for `30g`, escalating by +15g per reroll) + **Lair Upgrade** options + **Scout Report** preview for the coming night.
4. **The Crucial Tension (Spending Health for Power):** Buying an artifact for `180g` *literally deducts 180g from your Core Hoard right now*, visibly shrinking your dragon on screen!
   - **Safe-Tier Warning:** If a purchase would drop you down a **Size Tier** (e.g., Wyrm -> Whelp), the buy button pulses amber with a clear label: `"Warning: Drops to Whelp Tier"`. You can still do it (greed!), but never by accident.
   - **Meltback (Sell):** You can melt any slotted artifact back into raw gold for **60%** of its buy price at any time during Day Phase to free a pedestal slot or recover emergency size before a boss night.
   - **Pedestal Slots:** Start with **5 Mound Pedestals**; upgradable to **7** via Lair Upgrades. Every slotted artifact physically renders on a glowing pedestal ringing your Central Mound!

### 8.2 The 36 Cursed Artifacts (6 Synergy Tags)

#### Tag 1: MIDAS (Gilding & Gilded Statues)
| Artifact | Rarity | Cost | Effect |
| :--- | :---: | :---: | :--- |
| **King's Signet** | Common | 65g | **Molten Breath** builds Gild **+35% faster**. |
| **Liquid Mirror** | Uncommon | 125g | **Molten Breath** splits into **2 angled beams** (65% width each), gilding entire flanks at once. |
| **Gilded Crown** | Uncommon | 135g | **Gilded Statues** shatter for **+45% more Gold**. |
| **Shatterglass Chalice** | Rare | 210g | Shattering a **Gilded Statue** triggers a **4m gold-shrapnel blast** that adds **+60 Gild** to nearby enemies (chain-gilding!). |
| **Tax Collector's Scale** | Common | 70g | **Gilded Statues** stay frozen **+4s longer** and take **+50% shatter damage** from all sources. |
| **Touch of Greed** | Cursed/Mythic | 310g | Your **Claw Rend** Hit 3 (Bite) applies **+50 Gild**. *Curse:* Enemies hit by Claw Rend deal +15% damage if not gilded within 3s. |

#### Tag 2: AVALANCHE (Loose Gold Physics, Coin Projectiles & Slams)
| Artifact | Rarity | Cost | Effect |
| :--- | :---: | :---: | :--- |
| **Ricochet Sovereign** | Common | 60g | Coins sprayed by **Tail Sweep** and **Bullion Slam** deal **14 damage** to enemies they hit. |
| **Loaded Dice** | Uncommon | 120g | Every time you pick up **Loose Gold**, **20% chance** it counts as **Double Gold** (golden crit chime!). |
| **Shrapnel Ingot** | Uncommon | 140g | **Hoard Dive** eruption fires **12 piercing gold ingots** in a radial ring (`25 dmg` each). |
| **Quicksilver Spurs** | Common | 75g | Reclaiming **Loose Gold** grants **+3% Move Speed** per pickup for 3s (stacks up to +36%). |
| **Vaultbreaker's Hammer** | Rare | 220g | **Bullion Slam** costs **-25% Gold**, has **-2s Cooldown**, and spawns **+50% more physics coins** in its Coin Avalanche. |
| **Cascading Coffers** | Cursed/Mythic | 320g | Whenever **50g of Loose Gold** is reclaimed within 2s, automatically trigger a free mini **Coin Splash** (`45 dmg`, 5m radius). *Curse:* Reclaim Window reduced by 3s. |

#### Tag 3: AVARICE (Gold-Scaling Stats, Interest & Greed)
| Artifact | Rarity | Cost | Effect |
| :--- | :---: | :---: | :--- |
| **Usurer's Ledger** | Common | 75g | At Dawn, earn **+12% Interest** on your current **Core Hoard** (capped at +250g/day). |
| **Blood-Stained Coin** | Uncommon | 130g | Gain **+1% All Damage** for every **100g** in your Core Hoard (multiplicative with Size Tier!). |
| **Fool's Insurance** | Common | 65g | Reduces **Vaporized Gold** on taking damage from 30% to **10%** (90% becomes reclaimable Loose Gold!). |
| **Golden Goose Egg** | Rare | 190g | Spawns a glittering **150g Golden Egg** on your mound each Night. If no thief steals it before Dawn, it hatches for **300g**! |
| **Miser's Shackle** | Uncommon | 115g | **Claw Rend** (0g move) deals **+40% damage** while you haven't spent gold on an ability in the last 4s. |
| **Hoarder's Heart** | Cursed/Mythic | 290g | All Gold gains (bounties, statues, interest) are multiplied by **1.35x**. *Curse:* All ability Gold costs increase by **+30%**. |

#### Tag 4: INFERNO (Molten Breath, Burns & Slag)
| Artifact | Rarity | Cost | Effect |
| :--- | :---: | :---: | :--- |
| **Brimstone Bellows** | Common | 65g | **Molten Breath** range increased by **+30%** and costs **-2g/sec** less Gold. |
| **Slag Crucible** | Uncommon | 130g | **Molten Breath** leaves burning **Molten Slag** puddles for 5s (`18 DPS` + slow). |
| **Cinder Crown** | Uncommon | 125g | Enemies dying while burning explode in a **3.5m fireburst** (`35 dmg`) that ignites adjacent raiders. |
| **Dragon's Temper** | Rare | 200g | Taking damage sprays a **ring of dragonfire** around you (`40 dmg` + ignite) and resets **Molten Breath** cooldown. |
| **Pyromancer's Lens** | Rare | 230g | **Molten Breath** ramps up in intensity the longer you channel: up to **+100% DPS & Gild rate** after 2.5s. |
| **Smelter's Idol** | Cursed/Mythic | 300g | **Molten Slag** melts incoming arrows & enemy shields instantly, and heals you **5g** per burning kill. *Curse:* You cannot use **Dragon's Greed** vacuum while breathing. |

#### Tag 5: TERROR (Fear, Vacuum & Thief Punishment)
| Artifact | Rarity | Cost | Effect |
| :--- | :---: | :---: | :--- |
| **Cursed Ruby** | Common | 70g | Any **Pilferer** or **Vault Cart** that touches your gold **bursts into flames** (`22 DPS`) and drops a burning trail. |
| **Banshee Bell** | Uncommon | 120g | **Dragon's Greed** Roar radius **+50%**, Terrifies enemies for **+1.5s**, and makes Pilferers drop **60%** of their sack on roar. |
| **Thief's Noose** | Uncommon | 135g | Deal **+75% Damage** to any enemy carrying **Sack Gold**; Sack Pops yield **140%** bonus gold! |
| **Skull of the First Raider** | Rare | 215g | Whenever an enemy flees in **Fear**, they drop **15g** in panic and take **+35% damage** from all sources. |
| **Gorgon's Medallion** | Rare | 225g | **Dragon's Greed** vacuum now also **pulls small enemies** (Peasants, Pilferers, Archers) straight toward your jaws! |
| **Jester's Hex** | Cursed/Mythic | 280g | **Terrified** enemies wildly attack their own allies for 3s before fleeing. *Curse:* **Banner Marshals** spawn +1 extra per night from Night 3 onward. |

#### Tag 6: COLOSSUS (Size Tier Scaling, Knockback & Wall-Splats)
| Artifact | Rarity | Cost | Effect |
| :--- | :---: | :---: | :--- |
| **Titan's Anvil** | Common | 70g | Enemies slammed into cavern walls or pillars take **+60 Wall-Splat Damage** and stun for 1.5s. |
| **Tectonic Spur** | Uncommon | 130g | **Tail Sweep** knockback **+45%**; launched enemies bowl through other raiders for **35 dmg** each. |
| **Crown of Weight** | Rare | 210g | Count as **+1 Size Tier higher** for Reach, Knockback, and Harpoon-dragging (caps at Calamity+1 aura!). |
| **Siege-Breaker Horn** | Uncommon | 125g | **Hoard Dive** and **Bullion Slam** deal **+80% Damage** to **Shieldbearers**, **Vault Carts**, and **Bosses**. |
| **Gravity Goblet** | Rare | 235g | At **Wyrm Tier or higher**, walking automatically triggers rhythmic **Stomp Tremors** (`20 dmg` + micro-stagger) every 1.2s. |
| **Mountain's Spine** | Cursed/Mythic | 340g | **Bullion Slam** drops **3 free Stalactites** around impact and scales damage by **+1% per 50g** in Core Hoard. *Curse:* Move speed reduced by **-12%**. |

### 8.3 Six Example Broken Combos (Balatro-Style Multiplicative Buildcraft)
1. **"The Infinite Midas Chain" (Midas + Inferno):** *Liquid Mirror* (dual breath) + *Shatterglass Chalice* (shattering a statue adds +60 Gild to nearby enemies) + *Gilded Crown* (+45% statue gold) + *Pyromancer's Lens* (+100% ramp). You sweep twin molten beams across a wave, pop one statue with **Tail Sweep**, and watch the entire room chain-petrify and shatter into a 400g blizzard!
2. **"The Human Pinball Blender" (Avalanche + Colossus):** *Ricochet Sovereign* (coins deal 14 dmg) + *Vaultbreaker's Hammer* (+50% slam coins) + *Cascading Coffers* (reclaiming 50g triggers free Coin Splash) + *Loaded Dice* (20% double gold). One **Bullion Slam** sprays 80 damaging coins -> you hold **Dragon's Greed** -> vacuuming them doubles their count AND triggers 3 automatic Coin Splashes in a row!
3. **"The Black Hole Bully" (Terror + Midas):** *Gorgon's Medallion* (vacuum pulls raiders into your jaws) + *Banshee Bell* (huge roar, 60% sack drop) + *Cursed Ruby* (thieves ignite) + *Touch of Greed* (Claw Bite gilds). You sit lazily on your mound, inhale an entire squad of archers and pilferers straight into your face, ignite them, bite them into statues, and profit without moving!
4. **"The Wall-Splat Bowling Alley" (Colossus):** *Crown of Weight* (+1 Size Tier) + *Tectonic Spur* (+45% knockback + bowling damage) + *Titan's Anvil* (+60 wall-splat damage). One **Tail Sweep** sends a Shieldbearer careening through 4 archers and into a cavern pillar for a 150+ damage chain-kill.
5. **"The 5,000-Gold Wall Street Dragon" (Avarice):** *Usurer's Ledger* (+12% Dawn interest) + *Golden Goose Egg* (+300g/night) + *Hoarder's Heart* (1.35x all gold) + *Blood-Stained Coin* (+1% dmg per 100g). By Night 6 you are a colossal 4,500g **Calamity** dealing +45% multiplicative damage on top of Calamity's 2.25x base multiplier!
6. **"The Self-Sustaining Slam Volcano" (Avalanche + Colossus + Avarice):** *Mountain's Spine* (slam scales with hoard + drops stalactites) + *Fool's Insurance* (90% reclaimable) + *Quicksilver Spurs* (+36% speed on pickup). You recklessly leap around the cave slamming nonstop, sprinting at Mach 1 through your own coin showers.

### 8.4 Lair Upgrades (5 Cavern Feature Tracks)
Purchased during Day Phase; permanently modify the lair geometry/visuals for the rest of the run.

| Lair Upgrade | Tiers | Costs (T1 / T2 / T3) | Gameplay Effect | Visual Cavern Change |
| :--- | :---: | :---: | :--- | :--- |
| **1. Mound Pedestals** | 2 | `140g` / `280g` | **+1 Artifact Pedestal Slot** per tier (5 -> 6 -> 7 max slots). | New carved obsidian plinths rise around the Central Mound. |
| **2. Molten Veins** | 3 | `100g` / `180g` / `260g` | Opens glowing lava fissures across key lanes (`15 / 25 / 38 DPS` to raiders; re-heats chilled Gilded Statues). | Glowing magma cracks split the cavern floor, casting rich orange bounce light. |
| **3. Stalactite Traps** | 2 | `110g` / `210g` | Places 3 / 6 overhead **Stalactite Clusters** above Cave Mouth lanes; **Bullion Slam** or **Roar** drops them (`140 dmg` + instant Vault Cart stun; regrows each Dawn). | Jagged crystal stalactites hang visibly over choke points with subtle dust-fall telegraphs. |
| **4. Echoing Vault** | 3 | `90g` / `160g` / `240g` | Increases **Reclaim Window** (+3s / +6s / +10s) and **Dragon's Greed** pull radius (+20% / +40% / +65%). | Acoustic gold-runed arches illuminate along the cavern walls; vacuum VFX gains golden resonance rings. |
| **5. Fool's Decoy** | 2 | `95g` / `185g` | Places 1 / 2 glittering fake gold piles near Cave Mouths that bait **Pilferers** into a 4s snare (T2 adds a 45-dmg flash-bang blast!). | Shiny brass-painted "hoard" piles with obvious spring-traps tucked underneath. |

---

## 9. Run Structure, Pacing, Onboarding & Replayability

### 9.1 Minute-by-Minute Pacing (Target: 35–50 Min First Clear)
- **0:00 – 1:30 | Opening ("The Dragon Wakes"):** Title overlay dissolves directly into the dark cavern. A single torch approaches the Cave Mouth; a curious Peasant reaches for a coin on your mound. **Prompt: `[CLICK / SPACE]` to Wake.** The entire gold mountain rises—IT'S YOU! Camera pulls back to Whelp zoom. Seamless transition into Night 1.
- **1:30 – 4:30 | Night 1 (Diegetic Tutorial Raid):** 2 brisk waves. First wave teaches **Claw Rend** + **Molten Breath -> Gilded Statue -> Shatter**. Second wave introduces **Pilferers** + **Dragon's Greed** vacuum. Minimal 3-word diegetic callouts only—zero modal popups.
- **4:30 – 6:30 | Day 1 (First Greed Shop):** Dawn tally rains coins. Free starter draft (pick 1 of 3 Common Artifacts) + first shop purchase. Introduces the "spending gold shrinks you" tension immediately.
- **6:30 – 18:00 | Nights 2–3 + Days 2–3:** Escalation (Longbowmen, Sappers, Trappers) culminating in **The Iron Quartermaster** Mini-Boss on Night 3. First build synergies come online (typically reaching **Wyrm** tier).
- **18:00 – 33:00 | Nights 4–5 + Days 4–5:** High-chaos Vault Cart heists and **High Inquisitor Vaelen** on Night 5. Player hits **Sovereign** tier; broken combos start melting waves.
- **33:00 – 45:00 | Nights 6–7 + Finale:** Night 6 coalition stress-test -> Final Day 6 power-spike shop -> Night 7 **Dragonslayer King** 3-phase siege -> **Gilded Execution** climax -> **Ending Sequence**.
- **45:00 – 47:00 | Ending, Recap & Credits:**
  - **Victory ("Sovereign of the Mountain"):** Camera orbits your colossal dragon perched atop the gleaming hoard with King Aldric's gilded crown. Full **Run Recap** (Peak Hoard, Total Gold Stolen vs. Reclaimed, Statues Shattered, Final Artifact Build Card — screenshot/share-ready!), unlocked **Dragon Variant / Bounty Rank**, and concise **Credits** (including full AI tool disclosure).
  - **Defeat ("The Hoard Falls"):** Your Ember Core fades as raiders cheer over the empty cave. Shows Run Recap, which night/enemy finished you, and awards **Dragon Scales** (meta-currency) so even a loss unlocks something exciting.

### 9.2 Meta-Progression & Replayability
- **Dragon Variants (4 Playable Mutations — unlocked via milestones):**
  1. **Gilded Wyrm** *(Default):* Starts at 350g. +15% Gilded Statue shatter gold. Balanced all-rounder.
  2. **Magma Drake** *(Unlock: Gild 50 enemies total):* Starts at 320g. **Molten Breath** is 35% wider and leaves mini slag puddles; **Dragon's Greed** range -15%.
  3. **Obsidian Juggernaut** *(Unlock: Reach Sovereign Tier in a run):* Starts at 400g. +25% Knockback & Bullion Slam radius, +10% Armor; -10% Move Speed.
  4. **Covetous Basilisk** *(Unlock: Clear Night 7 once):* Starts at 250g (scrappy start!). +15% Move Speed, +25% Vacuum radius, Pilferers drop 2x Sack Pop gold.
- **Bounty Ranks (Ascension 0–5, unlocked sequentially after clearing Night 7):**
  - **Rank 1:** Pilferers move +15% faster & carry +20g more.
  - **Rank 2:** Reclaim Window reduced by 2s (14s -> 12s).
  - **Rank 3:** Vault Carts gain +30% HP and armor plating.
  - **Rank 4:** Night 6 spawns an extra Mini-Boss alongside the Coalition.
  - **Rank 5 (*King's Wrath*):** King Aldric gains +25% HP, faster phase attacks, and Day Phase shop rerolls cost +15g more.
- **Endless Greed Mode (Post-Victory Toggle):** After defeating King Aldric, players can choose **"Claim Victory"** or **"Stay Greedy (Night 8+ Endless)"** to test how absurdly huge their build can scale.

---

## 10. Accessibility & Balancing Tuning Knobs

### 10.1 Accessibility Features
- **Visual & Colorblind Clarity:** Every enemy archetype has a distinct **silhouette** (hat/shield/bow/keg/banner/cart), never relying on color alone. All danger telegraphs (arrow sightlines, sapper blast rings, boss slams) use high-contrast striped patterns + icons; off-screen thief arrows show a sack icon + numeric gold value.
- **Comfort Sliders:** Screen Shake (`0% / 50% / 100%`), Hitstop (`On / Reduced`), Flash Intensity (`Normal / Low`).
- **Input Accessibility:** Hold-to-Breath vs. **Toggle-Breath** option; Hold-to-Vacuum vs. **Toggle-Vacuum**; optional **Auto-Target Assist** (default On for Touch, optional for Gamepad/KB).
- **Readable UI:** Minimum 16px equivalent typography on desktop, 44x44pt minimum touch hit targets on iPhone Safari, and clean high-contrast gold counters.

### 10.2 Balancing Methodology & Master Tuning Knobs
All combat and economy numbers live in a single data-driven TypeScript config (`src/config/balance.ts`) so we can iterate in seconds without touching core logic:

| Tuning Knob | Default Value | What It Controls | Target Playtest KPI |
| :--- | :---: | :--- | :--- |
| `STARTING_GOLD` | `350` | Starting Whelp cushion on Night 1 | Players never die on Night 1 unless AFK. |
| `DAMAGE_VAPORIZE_RATIO` | `0.30` | % of hit damage permanently lost vs. scattered | Players reclaim ~60–75% of spilled gold. |
| `RECLAIM_WINDOW_SEC` | `14.0` | Time before Loose Gold despawns | Feels urgent without feeling unfair. |
| `GILD_PROFIT_MULT` | `1.65` | Net payout of shattering a Gilded Statue | Gilding is always +20% to +50% net gold positive. |
| `NIGHT_HP_CURVE` | `[1.0, 1.15, 1.3, 1.5, 1.75, 2.05, 2.35]` | Enemy durability per night | Average Night length stays 3.0–5.5 min. |
| `SHOP_PRICE_MULT` | `1.0` | Global Day Phase artifact/upgrade pricing | Player buys 1–2 items/day while maintaining Tier. |
| `PILFERER_SPEED_LOADED` | `0.72` | Loaded thief speed multiplier | ~80% of thieves intercepted; ~20% create tense chases. |
| `FIRST_CLEAR_WIN_RATE_TARGET` | `35% – 55%` | Intended first-run clear rate on Bounty Rank 0 | Winnable on Run 1–2 with smart builds; thrillingly close! |

---

## 11. Ten Trailer-Moment Mechanics (Clip-Worthy Footage)

Designed specifically to make 3–5 second clips that stop scrollers cold in a trailer vote:

1. **The Awakening Pile:** A tiny knight reaches for a lone coin on a mountain of gold—the entire mountain rises, opens glowing eyes, and roars as coins cascade off its wings.
2. **Molten Gold Petrification:** Sweeping a blinding beam of liquid gold across a charging squad, freezing a pompous **Banner Marshal** mid-pointing-pose into a gleaming **Gilded Statue**, then shattering him into a fountain of coins.
3. **The Coin Avalanche Slam:** Leaping high for **Bullion Slam** and crashing down with a 110ms hitstop freeze-frame as 80+ physical gold coins explode outward, flipping Shieldbearers like dominoes.
4. **Sapper Home-Run Batting:** Using **Tail Sweep** to bat a screaming, fuse-lit **Torch Sapper** backward into his own archer line, detonating them in a chain reaction.
5. **The Water-Skiing Trapper:** At **Sovereign / Calamity** tier, a **Harpoon Trapper** chains your leg—and you just casually stroll away, dragging the screaming hunter across the cavern floor behind you.
6. **Central Mound Ambush Eruption:** Diving into your gold pile (**Hoard Dive**), zipping beneath the shimmering mound as a dorsal-fin ripple of coins, and bursting straight up beneath a smug **Longbowman**.
7. **The Over-Stuffed Pilferer Sack-Pop:** Chasing down a frantically waddling thief carrying a glowing sack 3x their size and popping it at the very lip of the Cave Mouth in a slow-mo shower of gold.
8. **The Gold Vortex Vacuum:** Holding **Dragon's Greed** after a huge fight so hundreds of shimmering coins swirl in a tornado straight into your scales as you visibly swell up a full **Size Tier** with a roar.
9. **Vault Cart Wheel-Spin Crash:** Clipping a fleeing **Vault Cart** with a stalactite or Tail Sweep, snapping a wheel off so it spins out in chaotic circles spraying bullion everywhere.
10. **The Gilded King Execution:** Phase 3 of Night 7—sunlight pouring through the cracked cavern roof as you petrify **King Aldric** in molten gold and shatter his crown into a 300-coin victory eruption.

---

## 12. Vertical Slice Definition & 28-Day Cut Lines

### 12.1 First Playable Vertical Slice (Target: End of Week 1 — Jan 7)
The First Playable Slice must prove **the entire core emotional loop** in a single playable 5-minute session (Night 1 -> Day 1 -> Night 2) on both Desktop Browser and iPhone Safari:

| Priority | Included in Vertical Slice |
| :--- | :--- |
| **MUST (Core Proof)** | - Top-down angled 3D cavern with **Central Mound** (instanced visual mound scaling smoothly) + 2 **Cave Mouths**.<br>- Dragon movement + **4 Core Moves:** **Claw Rend**, **Tail Sweep**, **Molten Breath** (with Gild -> **Gilded Statue** -> Shatter), **Dragon's Greed** (vacuum).<br>- **Gold = Health / Size** across Tiers 1–4 (Hatchling -> Sovereign), 70/30 scatter, 14s Reclaim Window, pooled physics coins, Ember Core death state.<br>- **4 Starter Enemies:** **Pitchfork Peasant**, **Pilferer** (full steal-and-chase + off-screen arrow + Sack Pop), **Shieldbearer**, **Longbowman**.<br>- **Day Phase MVP:** Dawn tally, 6 starter Cursed Artifacts (1 per tag) on visible Mound Pedestals, spending gold visibly shrinks dragon.<br>- Full Desktop KB+M controls + working iPhone Safari landscape touch controls. |
| **SHOULD (Slice Polish)** | - **Hoard Dive** + **Bullion Slam** (completing the full 6-move kit).<br>- **Torch Sapper** (bat-back comedy) + **Vault Cart Crew**.<br>- Hitstop, directional camera shake, floating gold numbers, and Tier-Up Roar pulse.<br>- 2 Lair Upgrades (**Mound Pedestals**, **Stalactite Traps**). |
| **COULD (Post-Slice / Weeks 2–3)** | - Remaining 4 enemies (**Banner Marshal**, **Harpoon Trapper**, **Tax Alchemist**, **Sunblade Champion**).<br>- Full 36 Cursed Artifacts, Nights 3–7, both Mini-Bosses, and 3-phase **King Aldric** finale.<br>- Dragon Variants (4), Bounty Ranks (1–5), Endless Mode, and full Opening/Ending cinematics. |

### 12.2 28-Day Production Cut Lines (Protect Fun & Polish First)
If schedule slips during Weeks 2–4, cut strictly in this order—**never** cut core feel, coin physics, or the Night 7 ending:

1. **First Cut (Safe to Trim):** Cut **Endless Greed Mode** and reduce **Dragon Variants** from 4 down to **2** (Gilded Wyrm + Obsidian Juggernaut).
2. **Second Cut:** Trim **Cursed Artifacts** from 36 down to **24** (4 per tag, keeping every flagship combo piece from Section 8.3) and **Bounty Ranks** from 5 down to **3**.
3. **Third Cut:** Consolidate **Night 5 Mini-Boss** into an empowered dual **Sunblade Champion** elite wave (keep Night 3 **Iron Quartermaster** and full 3-phase **King Aldric** intact!).
4. **Fourth Cut (Emergency Only):** Reduce Adventurer Roster from 10 to **8** (cut **Tax Alchemist** and **Banner Marshal**; keep Peasants, Pilferers, Shieldbearers, Longbowmen, Sappers, Trappers, Vault Carts, Sunblade Champions) and Lair Upgrades from 5 to **3** (Pedestals, Stalactites, Echoing Vault).
5. **NEVER CUT (Sacred Jam-Winning Core):** Gold-as-health/size scaling, Gilded Statues & shatter profit, Pilferer steal-and-chase with Sack Pop, Coin Avalanche Bullion Slam, 7-night run with a clear beginning & 3-phase Dragonslayer King ending, 30+ min gameplay, and trailer-grade juice/audio/lighting.

---

## 13. Creative Director Alignment Addendum (Resolved Jan 1, 2027)
*(Canonical rulings synced with `DECISIONS.md`, `02_ART_DIRECTION.md`, `03_WORLD_AND_MAPS.md`, `04_AUDIO.md`, and `05_TECH_AND_PRODUCTION.md`.)*

- **Pilferer & Cart Escape Speeds (Synced to World §7.1 6–9s Target):** Empty Pilferer sprint = `6.2 m/s`; loaded Pilferer scales from `4.8 m/s` (light sack) down to `3.6 m/s` (full bulging sack, -28% penalty), producing a **5.5–7.5 s** escape on **Pickpocket Crawl** (~24 m) and **8.5–11.5 s** on **The Throat** (~40 m). Loaded **Vault Carts** retreat at `3.2 m/s` (~11–13 s).
- **Coinfall Rule (Synced to World §3.7):** The southern **Coinfall** parapet (`0.9 m` rim) bounces ordinary low-velocity Loose Gold back into the chamber. High-velocity coins blasted over the rim fall into the chasm and are lost for the night (identical to an expired Reclaim Window). **Gilded Statues** knocked over the Coinfall shatter in the abyss for `0g`.
- **Treasure Vault Secondary Piles (Night 4+, Synced to World §3.6):** **East Vault** and **West Vault** each hold `120g` bonus Loose Gold on Night 4 (`240g` total) and replenish to `80g` each on Nights 5–6 (`160g` total). They are **not Core Hoard** (stealing them never shrinks your Size Tier); uncollected vault gold sweeps into the Central Mound at the Dawn Tally.
- **Lair Upgrade Placement (Synced to World §4.2 & §9):** **Fool's Decoy** T1 installs inside **Pickpocket Crawl** mouth, T2 adds inside **The Throat**. **Stalactite Traps** T1 hang over **The Throat**, T2 adds **Pickpocket Crawl** and the West Arch / **Dragonslayer's Breach** lane. **Siege Ballistae** (Night 7) deploy on the **Siege Terrace** outside **Dragonslayer's Breach**.
- **Physics Coin Caps (Synced to Tech §3.3):** Exact per-tier Loose Gold physics caps are governed by `05_TECH_AND_PRODUCTION.md` §3.3 (**1,200 Ultra / 800 High / 350 Medium [iPhone default] / 150 Low**), with `1g / 5g / 25g / 100g` denomination bundling preserving a **100% identical economy** across every tier.
