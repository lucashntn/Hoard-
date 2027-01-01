import { DAMAGE_VAPORIZE_RATIO, GILD_PROFIT_MULT, TIERS, TIER_HYSTERESIS, type TierDef, type TierId } from "../config/balance";

export function tierForGold(gold: number, previous: TierId = 2): TierDef {
  const g = Math.max(0, Math.floor(gold));
  if (g <= 0) return TIERS[0]!;
  let found: TierDef = TIERS[1]!;
  for (const tier of TIERS) {
    if (tier.id === 0) continue;
    if (g >= tier.min && g <= tier.max) found = tier;
  }
  // Downward hysteresis: stay in the higher tier until gold drops 25 below its floor.
  if (found.id < previous && previous > 0) {
    const prev = TIERS[previous]!;
    if (g >= prev.min - TIER_HYSTERESIS && g > 0) return prev;
  }
  return found;
}

export function lerpTierVisual(gold: number, tier: TierDef): { scale: number; camera: number } {
  if (tier.id === 0) return { scale: tier.scale, camera: tier.camera };
  const next = TIERS[Math.min(5, tier.id + 1)]!;
  const span = Math.max(1, tier.max - tier.min);
  const t = Math.min(1, Math.max(0, (gold - tier.min) / span));
  const scale = tier.scale + (next.scale - tier.scale) * t * 0.35;
  const camera = tier.camera + (next.camera - tier.camera) * t * 0.45;
  return { scale, camera };
}

export function moundShape(gold: number): { radius: number; height: number } {
  const g = Math.max(0, gold);
  const t = Math.min(1, g / 3500);
  const radius = 4.2 + t * 6.8 + Math.min(g, 600) / 600 * 0.8;
  const height = 1.15 + t * 3.4 + Math.min(g, 350) / 350 * 0.35;
  return { radius, height: g <= 0 ? 0.25 : height };
}

export interface ScatterResult {
  lost: number;
  loose: number;
  vaporized: number;
}

export function scatterDamage(rawDamage: number, vaporize = DAMAGE_VAPORIZE_RATIO): ScatterResult {
  const lost = Math.max(0, Math.round(rawDamage));
  const vaporized = Math.round(lost * vaporize);
  const loose = lost - vaporized;
  return { lost, loose, vaporized };
}

export function shatterPayout(bounty: number, mult = GILD_PROFIT_MULT): number {
  return Math.round(bounty * mult);
}

export type Denom = 1 | 5 | 25 | 100;

/** Bundle a gold amount into denominations, largest first. */
export function bundleGold(amount: number, preferLarge: boolean): { value: Denom; count: number }[] {
  let left = Math.max(0, Math.round(amount));
  const order: Denom[] = preferLarge ? [100, 25, 5, 1] : [25, 5, 1];
  const out: { value: Denom; count: number }[] = [];
  for (const d of order) {
    const count = Math.floor(left / d);
    if (count > 0) out.push({ value: d, count });
    left -= count * d;
  }
  if (left > 0) out.push({ value: 1, count: left });
  return out;
}

export function abilityCost(base: number, costMult: number): number {
  return Math.max(0, Math.round(base * costMult));
}

export function sackPopReturn(sack: number): number {
  return Math.round(sack * 1.1);
}

export function pilfererSpeed(sack: number, capacity: number): number {
  const fill = capacity <= 0 ? 0 : Math.min(1, sack / capacity);
  return 4.8 + (3.6 - 4.8) * fill;
}
