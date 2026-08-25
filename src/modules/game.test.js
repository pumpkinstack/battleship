import { describe, expect, test } from "vitest";
import { Game } from "./game.js";
import { Player } from "./player.js";

describe("Game", () => {
  test("is an instance of Player", () => {
    const game = new Game();
    expect(game.human).toBeInstanceOf(Player);
  });
});
