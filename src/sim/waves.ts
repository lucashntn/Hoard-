import type { Archetype } from "../config/balance";

export interface SpawnSpec {
  kind: Archetype;
  mouth: "throat" | "crawl";
  delay: number;
}

export interface WaveDef {
  name: string;
  spawns: SpawnSpec[];
}

function pack(kind: Archetype, count: number, mouth: "throat" | "crawl", start: number, gap: number): SpawnSpec[] {
  return Array.from({ length: count }, (_, i) => ({ kind, mouth, delay: start + i * gap }));
}

/** Night 1 tutorial militia and Night 2 guild expedition. Counts match the mechanics bible. */
export const NIGHT_WAVES: Record<1 | 2, WaveDef[]> = {
  1: [
    {
      name: "The Local Militia",
      spawns: [
        ...pack("peasant", 8, "throat", 0.4, 0.35),
        ...pack("shieldbearer", 2, "throat", 2.2, 0.8),
      ],
    },
    {
      name: "Sack and Pitchfork",
      spawns: [
        ...pack("peasant", 4, "throat", 0.3, 0.4),
        ...pack("pilferer", 3, "throat", 1.2, 0.7),
      ],
    },
  ],
  2: [
    {
      name: "Guild Vanguard",
      spawns: [
        ...pack("peasant", 6, "throat", 0.3, 0.3),
        ...pack("shieldbearer", 2, "throat", 1.6, 0.6),
        ...pack("longbowman", 2, "throat", 2.4, 0.5),
      ],
    },
    {
      name: "Crawl Thieves",
      spawns: [
        ...pack("pilferer", 3, "crawl", 0.4, 0.55),
        ...pack("sapper", 2, "throat", 1.0, 0.8),
        ...pack("peasant", 4, "throat", 1.4, 0.35),
      ],
    },
    {
      name: "Contract Close",
      spawns: [
        ...pack("shieldbearer", 2, "throat", 0.4, 0.7),
        ...pack("longbowman", 2, "crawl", 0.6, 0.5),
        ...pack("pilferer", 2, "crawl", 1.2, 0.6),
        ...pack("sapper", 1, "throat", 2.0, 0.5),
      ],
    },
  ],
};

export function waveCounts(night: 1 | 2): Record<Archetype, number> {
  const counts: Record<Archetype, number> = { peasant: 0, pilferer: 0, shieldbearer: 0, longbowman: 0, sapper: 0 };
  for (const wave of NIGHT_WAVES[night]) {
    for (const s of wave.spawns) counts[s.kind] += 1;
  }
  return counts;
}
