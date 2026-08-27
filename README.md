# Battleship

A browser-based implementation of the classic Battleship game, built with vanilla JavaScript and tested with Vitest. Play against a computer opponent that attacks with randomly generated coordinates.

**[Play it live](https://pumpkinstack.github.io/battleship/)**

## Features

- 10x10 grid battle between you and a computer opponent
- Random ship placement for both boards on game start
- Click-to-attack interface with visual hit/miss
- Automatic computer turns
- Win detection with a game-over message

## Built With

- Vanilla JavaScript (ES modules)
- Vite
- Vitest for unit testing
- CSS Grid for the board layout

## What I Learned

This project was built test-first: every core class (`Ship`, `Gameboard`, `Player`, `Game`) was developed with Vitest before any DOM code was written. Along the way I worked through:

- A subtle bug where `Array.prototype.every()` returns `true` on an empty array — meaning a board with no ships incorrectly reported "all ships sunk"
- Structuring game state (turn order, win conditions) separately from board/ship logic
- Wiring DOM events to a tested, framework-free game engine

## Running Locally

\`\`\`bash
git clone https://github.com/pumpkinstack/battleship.git
cd battleship
npm install
npm run dev
\`\`\`

Run tests with:

\`\`\`bash
npm run test
\`\`\`