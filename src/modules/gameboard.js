export class Gameboard {
  constructor() {
    this.grid = Array.from({ length: 10 }, () =>
      Array.from({ length: 10 }, () => null),
    );
    this.missedAttacks = [];
  }

  hasShipAt([row, col]) {
    return !!this.grid[row][col];
  }

  placeShipAt(ship, [row, col], direction) {
    const endRow = direction === "vertical" ? row + ship.length - 1 : row;
    const endCol = direction === "horizontal" ? col + ship.length - 1 : col;

    if (
      row < 0 ||
      col < 0 ||
      endRow > this.grid.length - 1 ||
      endCol > this.grid.length - 1
    )
      throw "Ship is out of bounds";

    for (let i = 0; i < ship.length; i++) {
      const currentRow = direction === "vertical" ? row + i : row;
      const currentCol = direction === "horizontal" ? col + i : col;

      if (this.hasShipAt([currentRow, currentCol])) throw "ships overlap";
    }

    for (let i = 0; i < ship.length; i++) {
      switch (direction) {
        case "vertical":
          this.grid[row + i][col] = ship;
          break;
        case "horizontal":
          this.grid[row][col + i] = ship;
          break;
      }
    }
  }
  receiveAttack([row, col]) {
    const ship = this.grid[row][col];

    if (this.hasShipAt([row, col])) {
      ship.hit();
      return "hit";
    }

    this.missedAttacks.push([row, col]);
    return "miss";
  }

  allShipsSunk() {
    const ships = this.grid.flat().filter((cell) => cell != null);
    return ships.length > 0 && ships.every((ship) => ship.isSunk());
  }
}
