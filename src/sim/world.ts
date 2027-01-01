import {
  ABILITIES,
  CHAMBER,
  CRAWL_EXIT,
  ENEMIES,
  IFRAME_SEC,
  LAST_EMBER_SEC,
  MOUND,
  NIGHT_HP,
  RECLAIM_WINDOW_SEC,
  SIM_DT,
  STARTING_GOLD,
  THROAT_EXIT,
  type Archetype,
  type TierId,
} from "../config/balance";
import { Rng } from "../core/rng";
import { STARTER_ARTIFACTS, artifactById, type ArtifactDef } from "./artifacts";
import {
  abilityCost,
  bundleGold,
  lerpTierVisual,
  moundShape,
  pilfererSpeed,
  sackPopReturn,
  scatterDamage,
  shatterPayout,
  tierForGold,
} from "./economy";
import { NIGHT_WAVES, type SpawnSpec } from "./waves";

export type Phase = "title" | "intro" | "night" | "dawn" | "day" | "slice" | "defeat";

export interface InputFrame {
  moveX: number;
  moveZ: number;
  aimX: number;
  aimZ: number;
  claw: boolean;
  clawPressed: boolean;
  tail: boolean;
  breath: boolean;
  dive: boolean;
  slam: boolean;
  greed: boolean;
  confirm: boolean;
  pause: boolean;
}

export interface Coin {
  id: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  value: number;
  age: number;
  alive: boolean;
}

export interface Enemy {
  id: number;
  kind: Archetype;
  x: number;
  z: number;
  vx: number;
  vz: number;
  facing: number;
  hp: number;
  maxHp: number;
  gild: number;
  statue: number;
  sack: number;
  state: "enter" | "fight" | "scoop" | "flee" | "aim" | "fuse" | "dead";
  timer: number;
  attackCd: number;
  flash: number;
  alive: boolean;
  mouth: "throat" | "crawl";
}

export interface Floater {
  x: number;
  z: number;
  text: string;
  life: number;
  color: string;
}

export interface GameEvent {
  type: string;
  x?: number;
  z?: number;
  amount?: number;
  text?: string;
}

export interface Dragon {
  x: number;
  z: number;
  facing: number;
  vx: number;
  vz: number;
  clawStep: number;
  clawTimer: number;
  action: string;
  actionT: number;
  tailCd: number;
  breathCd: number;
  diveCd: number;
  slamCd: number;
  greedCd: number;
  terrifyCd: number;
  iframe: number;
  emberGrace: number;
  emberGate: number;
  breathSpent: number;
  submerged: boolean;
}

export interface World {
  seed: number;
  rng: Rng;
  phase: Phase;
  night: 1 | 2;
  time: number;
  core: number;
  peak: number;
  vaporized: number;
  stolen: number;
  reclaimed: number;
  shattered: number;
  tierId: TierId;
  dragon: Dragon;
  enemies: Enemy[];
  coins: Coin[];
  floaters: Floater[];
  events: GameEvent[];
  nextId: number;
  waveIndex: number;
  waveTime: number;
  pending: SpawnSpec[];
  crawlOpen: boolean;
  artifacts: string[];
  pedestals: (string | null)[];
  offers: ArtifactDef[];
  draft: boolean;
  shopBought: boolean;
  hitstop: number;
  shake: number;
  paused: boolean;
  callout: string;
  calloutT: number;
  tutorial: number;
  dayBonusApplied: boolean;
  /** When true, Rapier owns Loose Gold motion and the sim skips its own integrator. */
  externalCoins: boolean;
}

const emptyInput = (): InputFrame => ({
  moveX: 0, moveZ: 0, aimX: 0, aimZ: -1,
  claw: false, clawPressed: false, tail: false, breath: false,
  dive: false, slam: false, greed: false, confirm: false, pause: false,
});

export function createWorld(seed = 1): World {
  const world: World = {
    seed,
    rng: new Rng(seed),
    phase: "title",
    night: 1,
    time: 0,
    core: STARTING_GOLD,
    peak: STARTING_GOLD,
    vaporized: 0,
    stolen: 0,
    reclaimed: 0,
    shattered: 0,
    tierId: 2,
    dragon: {
      x: MOUND.x, z: MOUND.z + 2.4, facing: 0, vx: 0, vz: 0,
      clawStep: 0, clawTimer: 0, action: "idle", actionT: 0,
      tailCd: 0, breathCd: 0, diveCd: 0, slamCd: 0, greedCd: 0, terrifyCd: 0,
      iframe: 0, emberGrace: 0, emberGate: 0, breathSpent: 0, submerged: false,
    },
    enemies: [],
    coins: [],
    floaters: [],
    events: [],
    nextId: 1,
    waveIndex: 0,
    waveTime: 0,
    pending: [],
    crawlOpen: false,
    artifacts: [],
    pedestals: [null, null, null, null, null],
    offers: [],
    draft: true,
    shopBought: false,
    hitstop: 0,
    shake: 0,
    paused: false,
    callout: "CLICK TO WAKE",
    calloutT: 999,
    tutorial: 0,
    dayBonusApplied: false,
    externalCoins: false,
  };
  return world;
}

export function beginRun(world: World): void {
  world.phase = "intro";
  world.callout = "CLICK TO WAKE";
  world.calloutT = 99;
  world.events.push({ type: "intro" });
}

function tier(world: World) {
  return tierForGold(world.core, world.tierId);
}

function has(world: World, id: string): boolean {
  return world.artifacts.includes(id);
}

function say(world: World, text: string, t = 2.4): void {
  world.callout = text;
  world.calloutT = t;
}

function floater(world: World, x: number, z: number, text: string, color = "#FFE08A"): void {
  world.floaters.push({ x, z, text, life: 0.9, color });
}

function spawnCoins(world: World, x: number, z: number, amount: number, power: number): void {
  const preferLarge = amount >= 40;
  const bundles = bundleGold(amount, preferLarge);
  for (const b of bundles) {
    for (let i = 0; i < b.count; i++) {
      const ang = world.rng.range(0, Math.PI * 2);
      const spd = world.rng.range(power * 0.45, power);
      world.coins.push({
        id: world.nextId++,
        x, y: 0.6, z,
        vx: Math.cos(ang) * spd,
        vy: world.rng.range(3.2, 6.5),
        vz: Math.sin(ang) * spd,
        value: b.value,
        age: 0,
        alive: true,
      });
    }
  }
}

function addCore(world: World, amount: number, x: number, z: number): void {
  if (amount <= 0) return;
  let gain = amount;
  if (has(world, "loaded_dice") && world.rng.next() < 0.2) {
    gain *= 2;
    floater(world, x, z, "DOUBLE", "#FFF6C8");
  }
  const before = tier(world).id;
  world.core += gain;
  world.peak = Math.max(world.peak, world.core);
  world.reclaimed += amount;
  if (world.dragon.emberGrace > 0 || world.tierId === 0) {
    world.dragon.emberGrace = 0;
  }
  const after = tierForGold(world.core, world.tierId);
  world.tierId = after.id;
  if (after.id > before) {
    world.events.push({ type: "tierup", amount: after.id });
    world.shake = Math.max(world.shake, 0.35);
    say(world, after.name.toUpperCase(), 1.8);
  }
  world.events.push({ type: "reclaim", x, z, amount: gain });
}

function spend(world: World, amount: number): boolean {
  if (amount <= 0) return true;
  if (world.core < amount) {
    world.events.push({ type: "denied" });
    return false;
  }
  world.core -= amount;
  world.tierId = tierForGold(world.core, world.tierId).id;
  spawnCoins(world, world.dragon.x, world.dragon.z, Math.min(amount, 18), 4.5);
  world.events.push({ type: "spend", amount });
  return true;
}

function hurtDragon(world: World, raw: number): void {
  const d = world.dragon;
  if (d.iframe > 0 || d.submerged || world.phase !== "night") return;
  if (world.core <= 0) {
    if (d.emberGrace > 0) return;
    world.phase = "defeat";
    world.events.push({ type: "defeat" });
    say(world, "THE HOARD FALLS", 8);
    return;
  }
  const scatter = scatterDamage(raw);
  const lost = Math.min(world.core, scatter.lost);
  const ratio = scatter.lost > 0 ? lost / scatter.lost : 0;
  const loose = Math.round(scatter.loose * ratio);
  const vapor = lost - loose;
  world.core -= lost;
  world.vaporized += vapor;
  d.iframe = IFRAME_SEC;
  spawnCoins(world, d.x, d.z, loose, 6.2);
  world.shake = Math.max(world.shake, 0.28);
  world.events.push({ type: "hurt", amount: lost });
  floater(world, d.x, d.z, `-${lost}g`, "#FF8A6A");
  if (world.core <= 0) {
    world.core = 0;
    world.tierId = 0;
    d.emberGrace = LAST_EMBER_SEC;
    d.emberGate = 15;
    world.events.push({ type: "ember" });
    say(world, "EMBER CORE", 2);
  } else {
    world.tierId = tierForGold(world.core, world.tierId).id;
  }
}

function inChamber(x: number, z: number, pad = 0): boolean {
  const nx = x / (CHAMBER.rx - pad);
  const nz = z / (CHAMBER.rz - pad);
  return nx * nx + nz * nz <= 1;
}

function clampChamber(e: { x: number; z: number }, pad = 0.6): void {
  const rx = CHAMBER.rx - pad;
  const rz = CHAMBER.rz - pad;
  const nx = e.x / rx;
  const nz = e.z / rz;
  const m = nx * nx + nz * nz;
  if (m > 1) {
    const s = 1 / Math.sqrt(m);
    e.x *= s;
    e.z *= s;
  }
  // Throat corridor north, crawl east when open.
  if (e.z < -CHAMBER.rz + 1 && Math.abs(e.x) < 4.2) {
    e.x = Math.max(-4.2, Math.min(4.2, e.x));
    e.z = Math.max(-36, e.z);
  }
}

function mouthPos(mouth: "throat" | "crawl"): { x: number; z: number } {
  return mouth === "crawl" ? { x: 22.5, z: 5.2 } : { x: 0, z: -20.5 };
}

function exitPos(world: World, mouth: "throat" | "crawl"): { x: number; z: number } {
  if (mouth === "crawl" && world.crawlOpen) return CRAWL_EXIT;
  return THROAT_EXIT;
}

function spawnEnemy(world: World, spec: SpawnSpec): void {
  const def = ENEMIES[spec.kind];
  const hpMul = NIGHT_HP[world.night - 1] ?? 1;
  const mouth = spec.mouth === "crawl" && world.crawlOpen ? "crawl" : "throat";
  const p = mouthPos(mouth);
  const hp = Math.round(def.hp * hpMul);
  world.enemies.push({
    id: world.nextId++,
    kind: spec.kind,
    x: p.x + world.rng.range(-1.2, 1.2),
    z: p.z + world.rng.range(-0.6, 0.6),
    vx: 0, vz: 0, facing: 0,
    hp, maxHp: hp, gild: 0, statue: 0, sack: 0,
    state: "enter", timer: 0, attackCd: world.rng.range(0.2, 0.8), flash: 0,
    alive: true, mouth,
  });
  world.events.push({ type: "spawn", text: spec.kind });
}

function damageEnemy(world: World, e: Enemy, dmg: number, kx: number, kz: number): void {
  if (!e.alive) return;
  if (e.statue > 0) {
    shatterStatue(world, e);
    return;
  }
  let dealt = dmg;
  if (e.kind === "shieldbearer") {
    const dx = world.dragon.x - e.x;
    const dz = world.dragon.z - e.z;
    const facingDot = Math.cos(e.facing) * dx + Math.sin(e.facing) * dz;
    if (facingDot > 0 && world.dragon.action !== "slam" && world.dragon.action !== "tail") dealt *= 0.2;
  }
  e.hp -= dealt;
  e.flash = 0.08;
  e.x += kx;
  e.z += kz;
  world.events.push({ type: "hit", x: e.x, z: e.z });
  if (e.kind === "pilferer" && e.sack > 0 && dealt > 8) {
    const drop = Math.round(e.sack * 0.4);
    e.sack -= drop;
    spawnCoins(world, e.x, e.z, drop, 4);
  }
  if (e.hp <= 0) killEnemy(world, e, false);
}

function killEnemy(world: World, e: Enemy, popped: boolean): void {
  if (!e.alive) return;
  e.alive = false;
  e.state = "dead";
  const def = ENEMIES[e.kind];
  if (e.sack > 0) {
    const back = sackPopReturn(e.sack);
    spawnCoins(world, e.x, e.z, back, 7);
    floater(world, e.x, e.z, `SACK +${back}`, "#FFE08A");
    world.hitstop = Math.max(world.hitstop, 0.05);
    world.events.push({ type: "sackpop", x: e.x, z: e.z, amount: back });
    e.sack = 0;
  } else if (!popped) {
    spawnCoins(world, e.x, e.z, def.bounty, 3.4);
    floater(world, e.x, e.z, `+${def.bounty}`, "#FFC837");
  }
  world.events.push({ type: "kill", x: e.x, z: e.z });
}

function shatterStatue(world: World, e: Enemy): void {
  const pay = shatterPayout(ENEMIES[e.kind].bounty);
  e.alive = false;
  e.statue = 0;
  e.state = "dead";
  world.shattered += 1;
  spawnCoins(world, e.x, e.z, pay, 7.5);
  floater(world, e.x, e.z, `+${pay}`, "#FFF6C8");
  world.hitstop = Math.max(world.hitstop, 0.075);
  world.shake = Math.max(world.shake, 0.4);
  world.events.push({ type: "shatter", x: e.x, z: e.z, amount: pay });
}

function gildEnemy(world: World, e: Enemy): void {
  if (e.statue > 0 || !e.alive) return;
  e.statue = 8;
  e.gild = 100;
  e.vx = 0;
  e.vz = 0;
  world.hitstop = Math.max(world.hitstop, 0.04);
  world.events.push({ type: "gild", x: e.x, z: e.z });
  say(world, "GILDED", 1.1);
}

function nearestEnemy(world: World, x: number, z: number, maxR: number): Enemy | null {
  let best: Enemy | null = null;
  let bestD = maxR;
  for (const e of world.enemies) {
    if (!e.alive) continue;
    const d = Math.hypot(e.x - x, e.z - z);
    if (d < bestD) {
      bestD = d;
      best = e;
    }
  }
  return best;
}

function coneHit(world: World, range: number, arc: number, dmg: number, knock: number): number {
  const d = world.dragon;
  let hits = 0;
  for (const e of world.enemies) {
    if (!e.alive) continue;
    const dx = e.x - d.x;
    const dz = e.z - d.z;
    const dist = Math.hypot(dx, dz);
    if (dist > range + ENEMIES[e.kind].radius) continue;
    const ang = Math.atan2(dz, dx);
    let diff = ang - d.facing;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    if (Math.abs(diff) > arc) continue;
    const nx = dist > 0.01 ? dx / dist : Math.cos(d.facing);
    const nz = dist > 0.01 ? dz / dist : Math.sin(d.facing);
    damageEnemy(world, e, dmg, nx * knock, nz * knock);
    hits++;
  }
  return hits;
}

function updateDragon(world: World, input: InputFrame, dt: number): void {
  const d = world.dragon;
  const t = tier(world);
  d.tailCd = Math.max(0, d.tailCd - dt);
  d.breathCd = Math.max(0, d.breathCd - dt);
  d.diveCd = Math.max(0, d.diveCd - dt);
  d.slamCd = Math.max(0, d.slamCd - dt);
  d.greedCd = Math.max(0, d.greedCd - dt);
  d.terrifyCd = Math.max(0, d.terrifyCd - dt);
  d.iframe = Math.max(0, d.iframe - dt);
  d.emberGrace = Math.max(0, d.emberGrace - dt);
  d.emberGate = Math.max(0, d.emberGate - dt);
  d.clawTimer = Math.max(0, d.clawTimer - dt);
  d.actionT = Math.max(0, d.actionT - dt);
  if (d.actionT <= 0 && d.action !== "breath" && d.action !== "greed") d.action = "idle";

  const aimDx = input.aimX - d.x;
  const aimDz = input.aimZ - d.z;
  if (Math.hypot(aimDx, aimDz) > 0.2) d.facing = Math.atan2(aimDz, aimDx);

  let speed = t.speed;
  if (input.greed) speed *= 0.55;
  if (d.action === "slam" || d.action === "dive") speed *= 0.15;
  const mx = input.moveX;
  const mz = input.moveZ;
  const mag = Math.hypot(mx, mz);
  if (mag > 0.08 && !d.submerged) {
    d.vx = (mx / mag) * speed;
    d.vz = (mz / mag) * speed;
    if (Math.hypot(aimDx, aimDz) < 0.4) d.facing = Math.atan2(d.vz, d.vx);
  } else {
    d.vx *= 0.72;
    d.vz *= 0.72;
  }
  d.x += d.vx * dt;
  d.z += d.vz * dt;
  clampChamber(d, 1.1);
  if (d.z < -CHAMBER.rz + 0.4 && Math.abs(d.x) < 4.6) d.z = Math.max(d.z, -32);
  if (world.crawlOpen && d.x > CHAMBER.rx - 1 && Math.abs(d.z - 6) < 3) d.x = Math.min(d.x, 28);

  const reach = t.reach;
  const dmgMul = t.dmg;

  if (input.clawPressed || (input.claw && d.clawTimer <= 0 && d.action !== "breath")) {
    if (d.clawTimer <= 0) {
      d.clawStep = d.clawStep >= 3 ? 1 : d.clawStep + 1;
      d.clawTimer = d.clawStep === 3 ? 0.42 : 0.28;
      d.action = d.clawStep === 3 ? "bite" : "claw";
      d.actionT = d.clawTimer;
      const heavy = d.clawStep === 3;
      const hits = coneHit(world, reach + (heavy ? 0.6 : 0), heavy ? 1.3 : 1.05, (heavy ? 42 : 22) * dmgMul, (heavy ? 1.6 : 0.7) * t.knock);
      if (hits > 0) {
        world.hitstop = Math.max(world.hitstop, heavy ? 0.075 : 0.035);
        world.shake = Math.max(world.shake, heavy ? 0.4 : 0.15);
      }
      world.events.push({ type: heavy ? "bite" : "claw" });
      if (world.tutorial < 1) {
        world.tutorial = 1;
        say(world, "BREATH GILDS THEM", 2.2);
      }
    }
  }

  if (input.tail && d.tailCd <= 0) {
    const cost = abilityCost(ABILITIES.tail.cost, t.cost);
    if (spend(world, cost)) {
      d.tailCd = ABILITIES.tail.cooldown;
      d.action = "tail";
      d.actionT = 0.4;
      const hits = coneHit(world, reach + 1.4, 2.4, 36 * dmgMul, 2.4 * t.knock);
      spawnCoins(world, d.x, d.z, ABILITIES.tail.spray, 5);
      if (hits > 0) {
        world.hitstop = Math.max(world.hitstop, 0.055);
        world.shake = Math.max(world.shake, 0.45);
      }
      world.events.push({ type: "tail" });
    }
  }

  if (input.breath && d.breathCd <= 0 && world.core > 0) {
    d.action = "breath";
    d.actionT = 0.2;
    const rate = has(world, "brimstone_bellows") ? ABILITIES.breath.costPerSec - 2 : ABILITIES.breath.costPerSec;
    const cost = Math.max(1, Math.round(rate * t.cost * dt * 8)) / 8;
    d.breathSpent += rate * t.cost * dt;
    if (d.breathSpent >= 1) {
      const whole = Math.floor(d.breathSpent);
      d.breathSpent -= whole;
      if (!spend(world, whole)) {
        d.action = "idle";
      }
    }
    const range = (7.5 + t.id * 1.3) * (has(world, "brimstone_bellows") ? 1.3 : 1);
    const gildRate = 45 * (has(world, "kings_signet") ? 1.35 : 1);
    for (const e of world.enemies) {
      if (!e.alive || e.statue > 0) continue;
      const dx = e.x - d.x;
      const dz = e.z - d.z;
      const dist = Math.hypot(dx, dz);
      if (dist > range) continue;
      const ang = Math.atan2(dz, dx);
      let diff = ang - d.facing;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      if (Math.abs(diff) > 0.42) continue;
      let breathDmg = 28 * dmgMul * dt;
      if (e.kind === "shieldbearer") {
        const facingDot = Math.cos(e.facing) * (d.x - e.x) + Math.sin(e.facing) * (d.z - e.z);
        if (facingDot > 0) breathDmg *= 0.2;
      }
      e.hp -= breathDmg;
      e.gild += gildRate * dt;
      e.flash = 0.05;
      if (e.gild >= 100) gildEnemy(world, e);
      else if (e.hp <= 0) killEnemy(world, e, false);
    }
    world.events.push({ type: "breath" });
  } else if (d.action === "breath") {
    d.breathCd = ABILITIES.breath.cooldown;
    d.action = "idle";
  }

  if (input.dive && d.diveCd <= 0) {
    const onMound = Math.hypot(d.x - MOUND.x, d.z - MOUND.z) < moundShape(world.core).radius;
    const cost = onMound ? 0 : abilityCost(ABILITIES.dive.cost, t.cost);
    if (spend(world, cost)) {
      d.diveCd = ABILITIES.dive.cooldown;
      d.action = "dive";
      d.actionT = 0.42;
      d.submerged = true;
      const dist = Math.min(9, Math.hypot(input.aimX - d.x, input.aimZ - d.z));
      const ang = Math.atan2(input.aimZ - d.z, input.aimX - d.x);
      d.x += Math.cos(ang) * Math.max(3.5, dist);
      d.z += Math.sin(ang) * Math.max(3.5, dist);
      clampChamber(d, 1.1);
      d.submerged = false;
      coneHit(world, 2.6, Math.PI, 30 * dmgMul, 1.8 * t.knock);
      spawnCoins(world, d.x, d.z, 12, 6);
      world.shake = Math.max(world.shake, 0.55);
      world.hitstop = Math.max(world.hitstop, 0.06);
      world.events.push({ type: "dive", x: d.x, z: d.z });
    }
  }

  if (input.slam && d.slamCd <= 0) {
    const cost = abilityCost(ABILITIES.slam.cost, t.cost);
    if (spend(world, cost)) {
      d.slamCd = ABILITIES.slam.cooldown;
      d.action = "slam";
      d.actionT = 0.55;
      const radius = 5.5 + t.id * 0.9;
      for (const e of world.enemies) {
        if (!e.alive) continue;
        const dist = Math.hypot(e.x - d.x, e.z - d.z);
        if (dist > radius) continue;
        const nx = (e.x - d.x) / Math.max(0.01, dist);
        const nz = (e.z - d.z) / Math.max(0.01, dist);
        damageEnemy(world, e, 85 * dmgMul, nx * 3.2 * t.knock, nz * 3.2 * t.knock);
      }
      spawnCoins(world, d.x, d.z, Math.round(cost * ABILITIES.slam.sprayFrac), 8);
      world.hitstop = Math.max(world.hitstop, 0.11);
      world.shake = Math.max(world.shake, 0.9);
      world.events.push({ type: "slam", x: d.x, z: d.z });
    }
  }

  if (input.greed) {
    d.action = "greed";
    d.actionT = 0.15;
    if (d.terrifyCd <= 0) {
      d.terrifyCd = ABILITIES.greed.terrifyCd;
      world.events.push({ type: "roar" });
      for (const e of world.enemies) {
        if (!e.alive || e.statue > 0) continue;
        if (Math.hypot(e.x - d.x, e.z - d.z) > 8) continue;
        if (e.kind === "peasant") {
          e.state = "flee";
          e.timer = 2.5;
        }
        if (e.kind === "pilferer" && e.sack > 0) {
          const drop = Math.round(e.sack * 0.25);
          e.sack -= drop;
          spawnCoins(world, e.x, e.z, drop, 3.5);
        }
      }
    }
    const radius = ABILITIES.greed.radius * (1 + t.id * 0.06);
    for (const c of world.coins) {
      if (!c.alive) continue;
      const dx = d.x - c.x;
      const dz = d.z - c.z;
      const dist = Math.hypot(dx, dz);
      if (dist < radius && dist > 0.05) {
        c.vx += (dx / dist) * 28 * dt * 8;
        c.vz += (dz / dist) * 28 * dt * 8;
      }
    }
    world.events.push({ type: "greed" });
  }

  // Passive pickup and greed pickup.
  const pickup = t.hitbox * 1.35 + (input.greed ? 1.4 : 0);
  for (const c of world.coins) {
    if (!c.alive) continue;
    if (Math.hypot(c.x - d.x, c.z - d.z) <= pickup && c.y < 1.6) {
      c.alive = false;
      addCore(world, c.value, c.x, c.z);
    }
  }
}

function stepCoins(world: World, dt: number): void {
  const mound = moundShape(world.core);
  for (const c of world.coins) {
    if (!c.alive) continue;
    c.age += dt;
    if (world.externalCoins) {
      const md = Math.hypot(c.x - MOUND.x, c.z - MOUND.z);
      if (md < mound.radius * 0.92 && c.y < mound.height * (1 - md / Math.max(0.1, mound.radius)) + 0.35) {
        c.alive = false;
        addCore(world, c.value, c.x, c.z);
        continue;
      }
      if (c.z > CHAMBER.rz + 0.6 && Math.abs(c.x) < 12) {
        c.alive = false;
        world.vaporized += c.value;
        world.events.push({ type: "coinfall", amount: c.value });
        continue;
      }
      if (c.age > RECLAIM_WINDOW_SEC) {
        c.alive = false;
        world.vaporized += c.value;
      }
      continue;
    }
    c.vy -= 18 * dt;
    c.x += c.vx * dt;
    c.y += c.vy * dt;
    c.z += c.vz * dt;
    c.vx *= 0.985;
    c.vz *= 0.985;
    if (c.y < 0.12) {
      c.y = 0.12;
      if (c.vy < 0) c.vy *= -0.32;
      c.vx *= 0.72;
      c.vz *= 0.72;
    }
    const md = Math.hypot(c.x - MOUND.x, c.z - MOUND.z);
    if (md < mound.radius * 0.92 && c.y < mound.height * (1 - md / mound.radius) + 0.2) {
      c.alive = false;
      addCore(world, c.value, c.x, c.z);
      continue;
    }
    // Coinfall: south rim. Slow coins bounce; fast coins are lost.
    if (c.z > CHAMBER.rz - 1.3 && Math.abs(c.x) < 12) {
      const speed = Math.hypot(c.vx, c.vz);
      if (speed < 5.5) {
        c.z = CHAMBER.rz - 1.4;
        c.vz = -Math.abs(c.vz) * 0.4;
      } else if (c.z > CHAMBER.rz + 0.4) {
        c.alive = false;
        world.vaporized += c.value;
        world.events.push({ type: "coinfall", amount: c.value });
      }
    }
    if (c.age > RECLAIM_WINDOW_SEC) {
      c.alive = false;
      world.vaporized += c.value;
    }
  }
  if (world.coins.length > 900) world.coins = world.coins.filter((c) => c.alive);
}

function moveToward(e: Enemy, x: number, z: number, speed: number, dt: number): void {
  const dx = x - e.x;
  const dz = z - e.z;
  const dist = Math.hypot(dx, dz) || 1;
  e.vx = (dx / dist) * speed;
  e.vz = (dz / dist) * speed;
  e.facing = Math.atan2(e.vz, e.vx);
  e.x += e.vx * dt;
  e.z += e.vz * dt;
}

function updateEnemies(world: World, dt: number): void {
  const d = world.dragon;
  const t = tier(world);
  for (const e of world.enemies) {
    if (!e.alive) continue;
    e.flash = Math.max(0, e.flash - dt);
    e.attackCd = Math.max(0, e.attackCd - dt);
    if (e.statue > 0) {
      e.statue -= dt;
      if (e.statue <= 0) {
        // Statue expires back to flesh, profit window closed.
        e.statue = 0;
        e.gild = 0;
      }
      continue;
    }
    const def = ENEMIES[e.kind];
    if (e.kind === "pilferer") {
      updatePilferer(world, e, dt);
      continue;
    }
    if (e.kind === "longbowman") {
      updateBow(world, e, dt);
      continue;
    }
    if (e.kind === "sapper") {
      updateSapper(world, e, dt);
      continue;
    }
    // Peasant and shieldbearer close and strike.
    const dist = Math.hypot(d.x - e.x, d.z - e.z);
    if (e.state === "flee") {
      e.timer -= dt;
      moveToward(e, e.x + (e.x - d.x), e.z + (e.z - d.z), def.speed * 1.3, dt);
      if (e.timer <= 0) e.state = "fight";
    } else {
      if (dist > t.hitbox + def.radius + 0.35) moveToward(e, d.x, d.z, def.speed, dt);
      else {
        e.facing = Math.atan2(d.z - e.z, d.x - e.x);
        if (e.attackCd <= 0) {
          e.attackCd = e.kind === "shieldbearer" ? 1.35 : 1.05;
          hurtDragon(world, def.dmg);
        }
      }
    }
    // Peasants trip on dense coin patches.
    if (e.kind === "peasant" && e.state !== "flee") {
      let near = 0;
      for (const c of world.coins) if (c.alive && Math.hypot(c.x - e.x, c.z - e.z) < 0.8) near++;
      if (near >= 4 && world.rng.next() < 0.015) {
        e.state = "flee";
        e.timer = 0.7;
        world.events.push({ type: "trip", x: e.x, z: e.z });
      }
    }
    clampChamber(e, 0.5);
  }
}

function updatePilferer(world: World, e: Enemy, dt: number): void {
  const cap = ENEMIES.pilferer.sack;
  const d = world.dragon;
  if (e.sack >= 20 && (e.state === "flee" || e.sack >= cap * 0.85)) e.state = "flee";
  if (e.state === "flee") {
    const ex = exitPos(world, world.crawlOpen && e.mouth === "crawl" ? "crawl" : e.mouth);
    const spd = e.sack > 4 ? pilfererSpeed(e.sack, cap) : 6.2;
    moveToward(e, ex.x, ex.z, spd, dt);
    if (Math.hypot(e.x - ex.x, e.z - ex.z) < 1.6) {
      world.stolen += e.sack;
      world.core = Math.max(0, world.core); // sack came from loose/mound already deducted
      world.events.push({ type: "escape", amount: e.sack });
      floater(world, e.x, e.z, `-${e.sack}g STOLEN`, "#FF5A4A");
      e.alive = false;
      say(world, "THIEF ESCAPED", 1.6);
    }
    return;
  }
  // Prefer nearby loose gold, else the mound rim.
  let tx = MOUND.x;
  let tz = MOUND.z;
  let best = 99;
  for (const c of world.coins) {
    if (!c.alive) continue;
    const dist = Math.hypot(c.x - e.x, c.z - e.z);
    if (dist < best) {
      best = dist;
      tx = c.x;
      tz = c.z;
    }
  }
  if (best > 7) {
    const ang = Math.atan2(e.z - MOUND.z, e.x - MOUND.x);
    const r = moundShape(world.core).radius + 0.4;
    tx = MOUND.x + Math.cos(ang) * r;
    tz = MOUND.z + Math.sin(ang) * r;
  }
  const dist = Math.hypot(tx - e.x, tz - e.z);
  if (dist > 0.7) moveToward(e, tx, tz, 5.4, dt);
  else {
    e.state = "scoop";
    // Scoop loose first.
    let scooped = 0;
    for (const c of world.coins) {
      if (!c.alive) continue;
      if (Math.hypot(c.x - e.x, c.z - e.z) < 1.1 && e.sack < cap) {
        c.alive = false;
        const take = Math.min(c.value, cap - e.sack);
        e.sack += take;
        scooped += take;
      }
    }
    if (scooped === 0 && Math.hypot(e.x - MOUND.x, e.z - MOUND.z) < moundShape(world.core).radius + 1.1 && world.core > 0) {
      const take = Math.min(ENEMIES.pilferer.scoop * dt, cap - e.sack, world.core);
      world.core -= take;
      e.sack += take;
      world.tierId = tierForGold(world.core, world.tierId).id;
    }
    if (has(world, "cursed_ruby") && e.sack > 0) {
      e.hp -= 22 * dt;
      if (e.hp <= 0) killEnemy(world, e, false);
    }
    if (e.sack >= cap) e.state = "flee";
    if (Math.hypot(d.x - e.x, d.z - e.z) < 3.2 && e.sack > 8) e.state = "flee";
  }
  if (world.tutorial < 3 && e.sack > 12) {
    world.tutorial = 3;
    say(world, "CATCH THE THIEF", 2.2);
  }
  clampChamber(e, 0.4);
}

function updateBow(world: World, e: Enemy, dt: number): void {
  const d = world.dragon;
  const dist = Math.hypot(d.x - e.x, d.z - e.z);
  if (dist < 8) moveToward(e, e.x + (e.x - d.x), e.z + (e.z - d.z), ENEMIES.longbowman.speed, dt);
  else if (dist > 13) moveToward(e, d.x, d.z, ENEMIES.longbowman.speed * 0.8, dt);
  e.facing = Math.atan2(d.z - e.z, d.x - e.x);
  if (e.state !== "aim" && e.attackCd <= 0 && dist < 16) {
    e.state = "aim";
    e.timer = 1.1;
  }
  if (e.state === "aim") {
    e.timer -= dt;
    if (e.timer <= 0) {
      e.state = "fight";
      e.attackCd = 1.8;
      // Tail sweep recently deflects; otherwise the shot lands.
      if (d.action === "tail" && d.actionT > 0.05) {
        e.hp = 0;
        killEnemy(world, e, false);
        world.events.push({ type: "deflect", x: e.x, z: e.z });
      } else {
        hurtDragon(world, ENEMIES.longbowman.dmg);
        world.events.push({ type: "arrow", x: e.x, z: e.z });
      }
    }
  }
  clampChamber(e, 0.5);
}

function updateSapper(world: World, e: Enemy, dt: number): void {
  const d = world.dragon;
  const dist = Math.hypot(d.x - e.x, d.z - e.z);
  if (e.state !== "fuse") {
    moveToward(e, d.x, d.z, ENEMIES.sapper.speed, dt);
    if (dist < 4) {
      e.state = "fuse";
      e.timer = 1.4;
      world.events.push({ type: "fuse", x: e.x, z: e.z });
    }
  } else {
    e.timer -= dt;
    if (d.action === "tail" && dist < tier(world).reach + 1.6) {
      // Batted away: fuse travels with the sapper.
      const nx = (e.x - d.x) / Math.max(0.1, dist);
      const nz = (e.z - d.z) / Math.max(0.1, dist);
      e.x += nx * 6 * dt * 8;
      e.z += nz * 6 * dt * 8;
    }
    if (e.timer <= 0) {
      world.events.push({ type: "boom", x: e.x, z: e.z });
      world.shake = Math.max(world.shake, 0.55);
      if (Math.hypot(d.x - e.x, d.z - e.z) < 4.2) hurtDragon(world, ENEMIES.sapper.dmg);
      for (const o of world.enemies) {
        if (!o.alive || o.id === e.id) continue;
        if (Math.hypot(o.x - e.x, o.z - e.z) < 3.4) damageEnemy(world, o, 30, 0, 0);
      }
      spawnCoins(world, e.x, e.z, 24, 7);
      e.alive = false;
    }
  }
  clampChamber(e, 0.5);
}

function startNight(world: World, night: 1 | 2): void {
  world.phase = "night";
  world.night = night;
  world.crawlOpen = night >= 2;
  world.waveIndex = 0;
  world.waveTime = 0;
  world.enemies = [];
  world.pending = [...NIGHT_WAVES[night][0]!.spawns];
  world.time = 0;
  say(world, night === 1 ? "THE LOCAL MILITIA" : "THE GUILD EXPEDITION", 2.4);
  world.events.push({ type: "night", amount: night });
  if (night === 1) say(world, "CLAW THE RAIDERS", 2.6);
}

function living(world: World): number {
  return world.enemies.filter((e) => e.alive).length;
}

function advanceWaves(world: World, dt: number): void {
  world.waveTime += dt;
  const ready = world.pending.filter((s) => s.delay <= world.waveTime);
  world.pending = world.pending.filter((s) => s.delay > world.waveTime);
  for (const s of ready) spawnEnemy(world, s);
  const waves = NIGHT_WAVES[world.night];
  if (world.pending.length === 0 && living(world) === 0) {
    if (world.waveIndex + 1 < waves.length) {
      world.waveIndex += 1;
      world.waveTime = 0;
      world.pending = [...waves[world.waveIndex]!.spawns];
      say(world, waves[world.waveIndex]!.name.toUpperCase(), 2);
      world.events.push({ type: "wave" });
    } else {
      finishNight(world);
    }
  }
}

function finishNight(world: World): void {
  // Dawn tally: remaining loose gold returns to the mound.
  let tally = 0;
  for (const c of world.coins) {
    if (!c.alive) continue;
    tally += c.value;
    c.alive = false;
  }
  world.core += tally;
  world.core += 40;
  if (has(world, "usurers_ledger")) {
    const interest = Math.min(250, Math.round(world.core * 0.12));
    world.core += interest;
  }
  world.peak = Math.max(world.peak, world.core);
  world.tierId = tierForGold(world.core, world.tierId).id;
  world.phase = "dawn";
  world.events.push({ type: "dawn", amount: tally + 40 });
  say(world, "DAWN TALLY", 2);
  rollOffers(world);
}

function rollOffers(world: World): void {
  const owned = new Set(world.artifacts);
  const pool = STARTER_ARTIFACTS.filter((a) => !owned.has(a.id));
  const picks: ArtifactDef[] = [];
  const bag = [...pool];
  while (picks.length < 3 && bag.length) {
    const i = Math.floor(world.rng.next() * bag.length);
    picks.push(bag.splice(i, 1)[0]!);
  }
  world.offers = picks;
}

export function buyOffer(world: World, index: number): boolean {
  if (world.phase !== "day" && world.phase !== "dawn") return false;
  const offer = world.offers[index];
  if (!offer) return false;
  const slot = world.pedestals.findIndex((p) => p === null);
  if (slot < 0) return false;
  const price = world.draft ? 0 : offer.cost;
  if (world.core < price + 1) return false;
  world.core -= price;
  world.tierId = tierForGold(world.core, world.tierId).id;
  world.pedestals[slot] = offer.id;
  world.artifacts.push(offer.id);
  world.offers.splice(index, 1);
  world.draft = false;
  world.events.push({ type: "buy", text: offer.name, amount: price });
  return true;
}

export function startNextNight(world: World): void {
  if (world.night === 1) startNight(world, 2);
  else {
    world.phase = "slice";
    say(world, "SLICE COMPLETE", 20);
    world.events.push({ type: "slice" });
  }
}

export function stepWorld(world: World, input: InputFrame, dt = SIM_DT): void {
  world.events = [];
  if (world.paused) return;
  if (world.hitstop > 0) {
    world.hitstop -= dt;
    return;
  }
  world.time += dt;
  world.shake = Math.max(0, world.shake - dt * 1.8);
  world.calloutT = Math.max(0, world.calloutT - dt);
  for (const f of world.floaters) f.life -= dt;
  world.floaters = world.floaters.filter((f) => f.life > 0);

  if (world.phase === "title") {
    if (input.confirm || input.clawPressed) beginRun(world);
    return;
  }
  if (world.phase === "intro") {
    if (input.confirm || input.clawPressed) startNight(world, 1);
    return;
  }
  if (world.phase === "dawn") {
    world.phase = "day";
    world.events.push({ type: "day" });
    return;
  }
  if (world.phase === "day") {
    if (input.confirm) startNextNight(world);
    return;
  }
  if (world.phase !== "night") return;

  updateDragon(world, input, dt);
  updateEnemies(world, dt);
  stepCoins(world, dt);
  advanceWaves(world, dt);
  world.tierId = tier(world).id;
}

export function livingEnemies(world: World): Enemy[] {
  return world.enemies.filter((e) => e.alive);
}

export function fleeingThieves(world: World): Enemy[] {
  return world.enemies.filter((e) => e.alive && e.kind === "pilferer" && e.state === "flee" && e.sack > 0);
}

export function visualScale(world: World): { scale: number; camera: number } {
  const t = tier(world);
  return lerpTierVisual(world.core, t);
}

export { emptyInput, tier as currentTier, moundShape };
