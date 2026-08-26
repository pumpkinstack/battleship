import { Player } from "./player";

export class Game {
  constructor() {
    this.human = new Player("human");
    this.computer = new Player("computer");
    this.currentTurn = "human";
  }
  attack([row, col]) {
    const opponent = this.currentTurn === "human" ? this.computer : this.human;
    const result = opponent.board.receiveAttack([row, col]);
    this.currentTurn = this.currentTurn === "human" ? "computer" : "human";
    return result;
  }
  isOver() {
    return (
      this.human.board.allShipsSunk() || this.computer.board.allShipsSunk()
    );
  }

  getWinner() {
    if (this.human.board.allShipsSunk()) {
      return "computer wins";
    }

    if (this.computer.board.allShipsSunk()) {
      return "player wins";
    }

    return null;
  }
}
