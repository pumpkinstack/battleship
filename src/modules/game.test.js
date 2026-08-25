import { describe, expect, test } from "vitest";
import { Game } from "./game.js";
import { Player } from "./player.js";
import { Ship } from "./ship.js";

describe("Game", () => {
  test("is an instance of Player", () => {
    const game = new Game();
    expect(game.human).toBeInstanceOf(Player);
  });
  test("switches turns and allows the computer to attack", () => {
    const game = new Game();
    const ship = new Ship(4);
    game.human.board.placeShipAt(ship, [0, 0], "vertical");
    game.attack([0, 0]);
    expect(game.currentTurn).toBe("computer");
    expect(game.attack([0, 0])).toBe("hit");
  });
});
