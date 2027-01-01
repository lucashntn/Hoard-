import { describe, expect, it } from "vitest";
import { bundleGold, scatterDamage, shatterPayout, tierForGold } from "../../src/sim/economy";
import { waveCounts } from "../../src/sim/waves";
import { buyOffer, createWorld, stepWorld, emptyInput } from "../../src/sim/world";

describe("gold economy", () => {
  it("maps core hoard onto the canonical size tiers", () => {
    expect(tierForGold(0).name).toBe("Ember Core");
    expect(tierForGold(350).name).toBe("Whelp");
    expect(tierForGold(600).name).toBe("Wyrm");
    expect(tierForGold(1500).name).toBe("Sovereign");
    expect(tierForGold(3500).name).toBe("Calamity");
  });

  it("holds a tier through the 25g downward hysteresis", () => {
    expect(tierForGold(580, 3).name).toBe("Wyrm");
    expect(tierForGold(570, 3).name).toBe("Whelp");
  });

  it("splits damage 70/30 into loose gold and vaporized gold", () => {
    const s = scatterDamage(100);
    expect(s.lost).toBe(100);
    expect(s.loose).toBe(70);
    expect(s.vaporized).toBe(30);
  });

  it("pays statue shatter profit above the base bounty", () => {
    expect(shatterPayout(10)).toBe(17);
  });

  it("bundles denominations without losing value", () => {
    const parts = bundleGold(138, true);
    const total = parts.reduce((n, p) => n + p.value * p.count, 0);
    expect(total).toBe(138);
  });
});

describe("slice waves and day shop", () => {
  it("matches Night 1 and Night 2 roster counts", () => {
    expect(waveCounts(1)).toEqual({ peasant: 12, pilferer: 3, shieldbearer: 2, longbowman: 0, sapper: 0 });
    expect(waveCounts(2)).toEqual({ peasant: 10, pilferer: 5, shieldbearer: 4, longbowman: 4, sapper: 3 });
  });

  it("wakes, starts night 1, and lets a free draft shrink nothing", () => {
    const w = createWorld(7);
    const input = emptyInput();
    input.confirm = true;
    stepWorld(w, input);
    expect(w.phase).toBe("intro");
    stepWorld(w, input);
    expect(w.phase).toBe("night");
    expect(w.core).toBe(350);
    w.phase = "day";
    w.draft = true;
    w.offers = [{ id: "kings_signet", name: "King's Signet", tag: "MIDAS", cost: 65, blurb: "" }];
    const before = w.core;
    expect(buyOffer(w, 0)).toBe(true);
    expect(w.core).toBe(before);
    expect(w.artifacts).toContain("kings_signet");
  });
});
