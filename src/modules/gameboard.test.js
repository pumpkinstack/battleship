import { describe, expect, test } from "vitest";
import { Gameboard } from "./gameboard.js";
import { Ship } from "./ship.js";

describe("gameboard", () => {
  test("placing a ship makes hasShipAt true", () => {
    const board = new Gameboard();
    const ship = new Ship(4);
    board.placeShipAt(ship, [0, 0], "vertical");
    expect(board.hasShipAt([0, 0])).toBe(true);
  });
  test("out of bounds", () => {
    const board = new Gameboard();
    const ship = new Ship(4);
    expect(() => board.placeShipAt(ship, [0, 8], "horizontal")).toThrow();
  });
  test("ships overlapping", () => {
    const board = new Gameboard();
    const ship = new Ship(4);
    board.placeShipAt(ship, [1, 3], "horizontal");
    expect(() => board.placeShipAt(ship, [1, 3], "horizontal")).toThrow();
  });
  test("ship receives a hit", () => {
    const board = new Gameboard();
    const ship = new Ship(4);
    board.placeShipAt(ship, [1, 3], "horizontal");
    board.receiveAttack([1, 3]);
    expect(ship.hits).toBe(1);
  });
  test("ship misses the hit", () => {
    const board = new Gameboard();
    const ship = new Ship(4);
    board.placeShipAt(ship, [1, 3], "horizontal");
    board.receiveAttack([4, 5]);
    expect(board.missedAttacks).toContainEqual([4, 5]);
  });
  test("not all ships have sunk", () => {
    const board = new Gameboard();
    const ship = new Ship(4);
    board.placeShipAt(ship, [1, 3], "horizontal");
    expect(board.allShipsSunk()).toBe(false);
  });

  test("all ships has sunk", () => {
    const board = new Gameboard();
    const ship = new Ship(4);
    board.placeShipAt(ship, [1, 3], "horizontal");
    board.receiveAttack([1, 3]);
    board.receiveAttack([1, 4]);
    board.receiveAttack([1, 5]);
    board.receiveAttack([1, 6]);
    expect(board.allShipsSunk()).toBe(true);
  });
});
