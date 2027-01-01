/** Canonical tuning from docs/bible/01_MECHANICS.md and DECISIONS.md. */

export const STARTING_GOLD = 350;
export const DAMAGE_VAPORIZE_RATIO = 0.3;
export const RECLAIM_WINDOW_SEC = 14;
export const GILD_PROFIT_MULT = 1.65;
export const IFRAME_SEC = 0.3;
export const LAST_EMBER_SEC = 1.2;
export const EMBER_GATE_COOLDOWN = 15;
export const TIER_HYSTERESIS = 25;
export const SIM_DT = 1 / 60;

export const NIGHT_HP = [1, 1.15, 1.3, 1.5, 1.75, 2.05, 2.35] as const;

export type TierId = 0 | 1 | 2 | 3 | 4 | 5;

export interface TierDef {
  id: TierId;
  name: string;
  min: number;
  max: number;
  scale: number;
  hitbox: number;
  speed: number;
  reach: number;
  dmg: number;
  knock: number;
  camera: number;
  cost: number;
}

export const TIERS: readonly TierDef[] = [
  { id: 0, name: "Ember Core", min: 0, max: 0, scale: 0.6, hitbox: 0.75, speed: 11.5, reach: 1.8, dmg: 0.75, knock: 0.5, camera: 16, cost: 1 },
  { id: 1, name: "Hatchling", min: 1, max: 199, scale: 0.75, hitbox: 0.95, speed: 10.4, reach: 2.3, dmg: 0.85, knock: 0.75, camera: 17, cost: 0.8 },
  { id: 2, name: "Whelp", min: 200, max: 599, scale: 1, hitbox: 1.25, speed: 9.2, reach: 3, dmg: 1, knock: 1, camera: 19, cost: 1 },
  { id: 3, name: "Wyrm", min: 600, max: 1499, scale: 1.35, hitbox: 1.65, speed: 8.3, reach: 4, dmg: 1.3, knock: 1.35, camera: 22, cost: 1.25 },
  { id: 4, name: "Sovereign", min: 1500, max: 3499, scale: 1.75, hitbox: 2.15, speed: 7.6, reach: 5.2, dmg: 1.7, knock: 1.8, camera: 26, cost: 1.5 },
  { id: 5, name: "Calamity", min: 3500, max: 999999, scale: 2.2, hitbox: 2.75, speed: 7, reach: 6.6, dmg: 2.25, knock: 2.4, camera: 31, cost: 1.75 },
];

export const ABILITIES = {
  claw: { cost: 0, cooldown: 0 },
  tail: { cost: 15, cooldown: 2.2, spray: 10 },
  breath: { costPerSec: 12, minBurst: 10, slagPerSec: 4, cooldown: 0.6 },
  dive: { cost: 20, moundCost: 0, cooldown: 3 },
  slam: { cost: 40, cooldown: 7, sprayFrac: 0.5 },
  greed: { cost: 0, cooldown: 1, terrifyCd: 6, radius: 11 },
} as const;

export const ENEMIES = {
  peasant: { hp: 35, dmg: 8, bounty: 10, gilded: 22, speed: 3.4, radius: 0.45 },
  pilferer: { hp: 45, dmg: 0, bounty: 18, gilded: 35, speed: 6.2, radius: 0.42, scoop: 15, sack: 60 },
  shieldbearer: { hp: 120, dmg: 18, bounty: 28, gilded: 52, speed: 2.2, radius: 0.62 },
  longbowman: { hp: 55, dmg: 22, bounty: 24, gilded: 45, speed: 2.8, radius: 0.42 },
  sapper: { hp: 50, dmg: 45, bounty: 25, gilded: 48, speed: 3.6, radius: 0.5 },
} as const;

export type Archetype = keyof typeof ENEMIES;

export const PILFERER_EMPTY = 6.2;
export const PILFERER_LOADED_LIGHT = 4.8;
export const PILFERER_LOADED_FULL = 3.6;

export const CHAMBER = { rx: 22, rz: 18 };
export const MOUND = { x: 0, z: -1.2 };
export const THROAT_EXIT = { x: 0, z: -34 };
export const CRAWL_EXIT = { x: 26, z: 6 };

export type QualityTier = "ultra" | "high" | "medium" | "low";

export const QUALITY: Record<QualityTier, {
  moundCoins: number;
  physicsCoins: number;
  sparkles: number;
  pixelRatio: number;
  shadows: number;
  bloom: number;
  lights: number;
}> = {
  ultra: { moundCoins: 40000, physicsCoins: 1200, sparkles: 4000, pixelRatio: 1.5, shadows: 2048, bloom: 0.55, lights: 8 },
  high: { moundCoins: 24000, physicsCoins: 800, sparkles: 2500, pixelRatio: 1.25, shadows: 2048, bloom: 0.45, lights: 6 },
  medium: { moundCoins: 8000, physicsCoins: 350, sparkles: 1000, pixelRatio: 1.15, shadows: 1024, bloom: 0.32, lights: 4 },
  low: { moundCoins: 3000, physicsCoins: 150, sparkles: 400, pixelRatio: 0.85, shadows: 0, bloom: 0.22, lights: 2 },
};
