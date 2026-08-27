import { Game } from "./modules/game.js";
import { Ship } from "./modules/ship.js";
import "./style.css";

const humanBoardEl = document.getElementById("humanBoard");
const computerBoardEl = document.getElementById("computerBoard");
const statusEl = document.getElementById("status");

function placeShipsRandomly(player) {
  const shipLengths = [5, 4, 3, 3, 2];
  shipLengths.forEach((length) => {
    let placed = false;
    while (!placed) {
      const row = Math.floor(Math.random() * 10);
      const col = Math.floor(Math.random() * 10);
      const direction = Math.random() < 0.5 ? "horizontal" : "vertical";
      const ship = new Ship(length);
      try {
        player.board.placeShipAt(ship, [row, col], direction);
        placed = true;
      } catch {}
    }
  });
}

const game = new Game();
placeShipsRandomly(game.human);
placeShipsRandomly(game.computer);

const attacked = {
  human: new Map(),
  computer: new Map(),
};

function key(row, col) {
  return `${row},${col}`;
}

function renderBoard(board, container, isOpponent, attackedMap) {
  container.innerHTML = "";
  for (let row = 0; row < 10; row++) {
    for (let col = 0; col < 10; col++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.dataset.row = row;
      cell.dataset.col = col;
      const result = attackedMap.get(key(row, col));
      if (result) {
        cell.classList.add(result);
      }
      if (!isOpponent && board.hasShipAt([row, col])) {
        cell.classList.add("ship");
      }
      if (isOpponent) {
        cell.addEventListener("click", handleCellClick);
      }
      container.appendChild(cell);
    }
  }
}

function renderAll() {
  renderBoard(game.human.board, humanBoardEl, false, attacked.human);
  renderBoard(game.computer.board, computerBoardEl, true, attacked.computer);
}

function handleCellClick(e) {
  if (game.isOver() || game.currentTurn !== "human") return;

  const row = Number(e.target.dataset.row);
  const col = Number(e.target.dataset.col);

  const result = game.attack([row, col]);
  attacked.computer.set(key(row, col), result);
  renderAll();

  if (game.isOver()) {
    statusEl.textContent = `Game over — ${game.getWinner()}`;
    return;
  }
  setTimeout(computerTurn, 600);
}

function computerTurn() {
  let [row, col] = game.computer.generateAttack();

  const result = game.attack([row, col]);
  attacked.human.set(key(row, col), result);
  renderAll();

  if (game.isOver()) {
    statusEl.textContent = `Game over — ${game.getWinner()}`;
  }
}

renderAll();
