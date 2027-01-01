import { describe, expect, it } from "vitest";
import { createWorld, emptyInput, stepWorld } from "../../src/sim/world";

describe("night spawning", () => {
  it("spawns the Night 1 opening pack", () => {
    const w = createWorld(3);
    const input = emptyInput();
    input.confirm = true;
    stepWorld(w, input);
    stepWorld(w, input);
    expect(w.phase).toBe("night");
    for (let i = 0; i < 60 * 6; i++) {
      input.confirm = false;
      input.claw = false;
      input.clawPressed = false;
      stepWorld(w, input);
    }
    const alive = w.enemies.filter((e) => e.alive);
    expect(w.enemies.length).toBeGreaterThan(5);
    expect(alive.length).toBeGreaterThan(3);
  });
});
