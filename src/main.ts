import { SIM_DT } from "./config/balance";
import { AudioEngine } from "./audio/engine";
import { Controls } from "./input/controls";
import { CoinPhysics } from "./physics/coins";
import { detectTier, GameView } from "./render/view";
import { buyOffer, createWorld, startNextNight, stepWorld, type World } from "./sim/world";
import { Hud } from "./ui/hud";

const canvas = document.getElementById("view") as HTMLCanvasElement;
const boot = document.getElementById("boot")!;
const params = new URLSearchParams(location.search);
const capture = params.get("capture") === "1";
const forceGL = params.get("gl") === "1";
const seed = Number(params.get("seed") ?? "1827") || 1827;

const errors: string[] = [];
window.addEventListener("error", (e) => errors.push(String(e.message)));
window.addEventListener("unhandledrejection", (e) => errors.push(String(e.reason)));

async function main(): Promise<void> {
  const tierParam = params.get("tier");
  const tier = tierParam === "ultra" || tierParam === "high" || tierParam === "medium" || tierParam === "low"
    ? tierParam
    : detectTier();
  const view = new GameView(canvas, tier, forceGL);
  await view.init();
  const hud = new Hud(document.getElementById("hud")!);
  const controls = new Controls(canvas);
  const audio = new AudioEngine();
  const world = createWorld(seed);
  const coins = await CoinPhysics.create(tier);
  world.externalCoins = true;

  const unlock = async () => {
    await audio.unlock();
    await audio.load("./");
  };
  window.addEventListener("pointerdown", () => { void unlock(); }, { once: true });
  window.addEventListener("keydown", () => { void unlock(); }, { once: true });

  hud.onBuy = (i) => {
    buyOffer(world, i);
    audio.play("ui_confirm", "ui", 0.7);
  };
  hud.onStartNight = () => startNextNight(world);
  hud.onResume = () => { world.paused = !world.paused; };
  hud.onMute = () => audio.setMuted(!audio.muted);

  if (capture) setupCapture(world, params.get("scene") ?? "night1");

  const coarse = matchMedia("(pointer: coarse)").matches || navigator.maxTouchPoints > 0;
  if (coarse || Math.min(window.innerWidth, window.innerHeight) < 500) hud.setTouch(true);
  boot.classList.add("hidden");
  view.refreshMound(world.core);

  let last = performance.now();
  let acc = 0;
  let mood: "night" | "day" | "off" = "off";

  const frame = (now: number) => {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    if (!capture) acc += dt;
    const input = controls.sample();
    if (controls.pausePressed && (world.phase === "night" || world.phase === "day")) world.paused = !world.paused;
    if (controls.usingTouch) hud.setTouch(true);

    const aim = view.aimPoint(controls.aimNdc.x, controls.aimNdc.y);
    input.aimX = aim.x;
    input.aimZ = aim.z;
    if (controls.usingTouch) {
      // Touch aim assist: face the nearest threat when the stick is steering.
      const threat = nearestThreat(world);
      if (threat) {
        input.aimX = threat.x;
        input.aimZ = threat.z;
      }
    }

    let steps = 0;
    while (acc >= SIM_DT && steps < 5) {
      if (!capture) {
        stepWorld(world, input);
        coins.step(world);
      }
      playEvents(world, audio);
      acc -= SIM_DT;
      steps++;
    }
    if (capture) {
      // Keep the scripted scene alive without advancing combat.
      view.refreshMound(world.core);
    }

    const nextMood = world.phase === "night" ? "night" : world.phase === "day" || world.phase === "dawn" ? "day" : "off";
    if (nextMood !== mood && audio.ready) {
      mood = nextMood;
      audio.setMood(mood);
    }

    view.sync(world, dt);
    view.refreshMound(world.core);
    hud.update(world, (x, y, z) => view.project(x, y, z));
    view.render();
    publish(world, view, errors);
    requestAnimationFrame(frame);
  };

  window.addEventListener("resize", () => view.resize());
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && world.phase === "night") world.paused = true;
    if (!document.hidden && audio.ctx && audio.ctx.state !== "running") void audio.unlock();
  });
  requestAnimationFrame(frame);
}

function nearestThreat(world: World): { x: number; z: number } | null {
  let best: { x: number; z: number } | null = null;
  let bestD = 14;
  for (const e of world.enemies) {
    if (!e.alive) continue;
    const d = Math.hypot(e.x - world.dragon.x, e.z - world.dragon.z);
    const priority = e.kind === "pilferer" && e.state === "flee" ? d * 0.6 : d;
    if (priority < bestD) {
      bestD = priority;
      best = e;
    }
  }
  return best;
}

function playEvents(world: World, audio: AudioEngine): void {
  for (const ev of world.events) {
    if (ev.type === "reclaim") audio.coin("reclaim");
    else if (ev.type === "spend") audio.coin("spend");
    else if (ev.type === "hurt") audio.coin("scatter");
    else if (ev.type === "claw" || ev.type === "bite") audio.play("slice", "sfx", 0.5, 0.9);
    else if (ev.type === "hit") audio.play("punch", "sfx", 0.45, 1);
    else if (ev.type === "shatter" || ev.type === "slam") audio.play("impact_metal", "sfx", 0.8, 0.85);
    else if (ev.type === "gild") audio.play("bell", "sfx", 0.4, 1.2);
    else if (ev.type === "tail") audio.play("draw", "sfx", 0.5, 0.8);
    else if (ev.type === "breath") audio.play("thud", "sfx", 0.08, 0.6);
    else if (ev.type === "denied") audio.play("metal_click", "ui", 0.4, 0.7);
    else if (ev.type === "dawn" || ev.type === "tierup") audio.play("bell", "sfx", 0.6, 1);
  }
}

function setupCapture(world: World, scene: string): void {
  world.phase = "night";
  world.night = scene.includes("night2") ? 2 : 1;
  world.crawlOpen = world.night === 2;
  world.callout = "";
  world.calloutT = 0;
  world.core = scene.includes("sovereign") ? 1800 : scene.includes("wyrm") ? 800 : 350;
  world.dragon.x = 0.4;
  world.dragon.z = 3.4;
  world.dragon.facing = -1.2;
  const kinds = scene.includes("night2")
    ? (["peasant", "pilferer", "shieldbearer", "longbowman", "sapper"] as const)
    : (["peasant", "peasant", "shieldbearer", "pilferer"] as const);
  kinds.forEach((kind, i) => {
    world.enemies.push({
      id: 100 + i,
      kind,
      x: -4 + i * 2.2,
      z: -6 - (i % 2),
      vx: 0, vz: 0, facing: 1.2,
      hp: 40, maxHp: 40, gild: kind === "shieldbearer" ? 100 : 20, statue: kind === "shieldbearer" ? 6 : 0,
      sack: kind === "pilferer" ? 36 : 0,
      state: kind === "pilferer" ? "flee" : "fight",
      timer: 0, attackCd: 1, flash: 0, alive: true, mouth: "throat",
    });
  });
  for (let i = 0; i < 40; i++) {
    world.coins.push({
      id: 500 + i,
      x: Math.sin(i) * 4,
      y: 0.2,
      z: 3 + Math.cos(i * 1.7) * 3,
      vx: 0, vy: 0, vz: 0,
      value: 1,
      age: 1,
      alive: true,
    });
  }
  if (scene === "day") {
    world.phase = "day";
    world.offers = [
      { id: "kings_signet", name: "King's Signet", tag: "MIDAS", cost: 65, blurb: "Molten Breath builds Gild 35% faster." },
      { id: "loaded_dice", name: "Loaded Dice", tag: "AVALANCHE", cost: 120, blurb: "Loose Gold has a 20% chance to count double." },
      { id: "usurers_ledger", name: "Usurer's Ledger", tag: "AVARICE", cost: 75, blurb: "Dawn interest." },
    ];
  }
  if (scene === "title") world.phase = "title";
}

function publish(world: World, view: GameView, errs: string[]): void {
  (window as unknown as { __HOARD__: unknown }).__HOARD__ = {
    phase: world.phase,
    core: world.core,
    night: world.night,
    enemies: world.enemies.filter((e) => e.alive).length,
    backend: view.backend,
    tier: view.tier,
    errors: errs,
    ready: true,
  };
}

main().catch((err) => {
  boot.textContent = `Failed to wake: ${err instanceof Error ? err.message : String(err)}`;
  console.error(err);
});
