export type Tag = "MIDAS" | "AVALANCHE" | "AVARICE" | "INFERNO" | "TERROR" | "COLOSSUS";

export interface ArtifactDef {
  id: string;
  name: string;
  tag: Tag;
  cost: number;
  blurb: string;
}

/** Six starter artifacts, one per synergy tag. */
export const STARTER_ARTIFACTS: readonly ArtifactDef[] = [
  { id: "kings_signet", name: "King's Signet", tag: "MIDAS", cost: 65, blurb: "Molten Breath builds Gild 35% faster." },
  { id: "loaded_dice", name: "Loaded Dice", tag: "AVALANCHE", cost: 120, blurb: "Loose Gold has a 20% chance to count double." },
  { id: "usurers_ledger", name: "Usurer's Ledger", tag: "AVARICE", cost: 75, blurb: "Dawn pays 12% interest, capped at 250g." },
  { id: "brimstone_bellows", name: "Brimstone Bellows", tag: "INFERNO", cost: 65, blurb: "Breath reaches 30% farther and costs 2g/s less." },
  { id: "cursed_ruby", name: "Cursed Ruby", tag: "TERROR", cost: 70, blurb: "Thieves that touch your gold catch fire." },
  { id: "titans_anvil", name: "Titan's Anvil", tag: "COLOSSUS", cost: 70, blurb: "Wall impacts deal +60 damage and stun." },
];

export function artifactById(id: string): ArtifactDef | undefined {
  return STARTER_ARTIFACTS.find((a) => a.id === id);
}
