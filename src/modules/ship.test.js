import { describe, expect, test } from "vitest";
import { Ship } from "./ship";

describe("ship tests", () => {
  test("length of ship", () => {
    const ship = new Ship(4);
    expect(ship.length).toBe(4);
  });

  test("if the ship has not been hit", () => {
    const ship = new Ship(4);
    expect(ship.isSunk()).toBe(false);
  });

  test("if the ship has been hit", () => {
    const ship = new Ship(4);
    ship.hit();
    ship.hit();
    expect(ship.isSunk()).toBe(false);
  });

  test("if the ship has sunk", () => {
    const ship = new Ship(4);
    ship.hit();
    ship.hit();
    ship.hit();
    ship.hit();
    expect(ship.isSunk()).toBe(true);
  });
});
