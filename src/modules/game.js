import { Player } from "./player";

export class Game {
  constructor() {
    this.human = new Player("human");
    this.computer = new Player("computer");
    this.currentTurn = "human";
  }
}
