import { Gameboard } from "./gameboard.js";

export class Player {
  constructor(type) {
    this.board = new Gameboard();
    this.type = type;
  }
  generateAttack() {
    const row = Math.floor(Math.random() * 10);
    const col = Math.floor(Math.random() * 10);

    return [row, col];
  }
}
