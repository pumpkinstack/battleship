import { describe, expect, test } from "vitest";
import { Player } from "./player.js";

describe("Player", () => {
  test("it generates a random attack cordinates", () => {
    const player = new Player("comp");
    const [row, col] = player.generateAttack();
    expect(row).toBeGreaterThanOrEqual(0);
    expect(row).toBeLessThan(10);
    expect(col).toBeGreaterThanOrEqual(0);
    expect(col).toBeLessThan(10);
  });
});
