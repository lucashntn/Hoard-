# Visual critique log — vertical slice, Jan 1 2027

Compared against `docs/concept-art/03_gameplay_night_raid.jpg`, `01_key_art_dragon_hoard.jpg`, and the HUD mockups.

## Round 1 — first boot, desktop 1920×1080

- The mound read as a smooth brown dome. Instanced coins were buried in the shell.
- The dragon was a black blob. Procedural fallback had no readable silhouette.
- Orange floor cracks stretched into long streaks across the foreground.
- HUD numbers were readable, but the scene did not say "gold hoard" at a glance.

Fixes: larger coins, brighter gold, shorter cracks, custom dragon GLB, stronger key light.

## Round 2 — mound and Rapier

- Coins appeared, but only as a rim and a spiral. Unused instance matrices sat at the origin, and the shell still covered the pile.
- Rapier failed in Vite with a wasm bindgen error, which froze the wake click.
- Click-to-wake missed short taps because the button was released between frames.

Fixes: exclude Rapier from dependency prebundle, latch pointer presses, fill the mound in stacked coin layers, hide the smooth shell.

## Round 3 — desktop, iPhone landscape, iPhone portrait

- The coin pile now reads as gold and blooms. The dragon reads as a winged quadruped with crimson wings.
- The cavern is still sparse and darker than the concept art. Pillars and torches are placeholders.
- The dragon sits low in the pile and is darker than the key art. Gold crust is only a small chest plate.
- Landscape phone still showed the desktop hotbar until touch layout was forced on coarse pointers.
- Portrait correctly asks to rotate.
- Coins read as a disc more than a tall treasure mountain. Height should grow more aggressively in the next pass.

## Honest gap

This slice proves the loop and the gold silhouette. It does not yet match the concept art's cavern density, dragon ornament, or HUD filigree.
