# Simple Tic-Tac-Toe

A lightweight, responsive **Tic-Tac-Toe** game built using vanilla HTML, CSS, and JavaScript. This project features a clean UI with a pink-and-gray color scheme and automated win detection.



## Features

* **Two-Player Gameplay:** Play locally with a friend; Player 1 starts as **X**, and Player 2 follows as **O**.
* **Win Detection:** Automatically checks for horizontal, vertical, and diagonal matches.
* **Visual Feedback:** The winning combination is highlighted in **light green** when a player wins.
* **Draw Detection:** Alerts the players if the board is full and no one has won.
* **Reset Functionality:** A dedicated button to clear the board and start a new match instantly.

---

## Technologies Used

| Technology | Purpose |
| :--- | :--- |
| **HTML5** | Structure and game board layout. |
| **CSS3** | Styling, Grid layout, and UI responsiveness. |
| **JavaScript** | Game logic, turn management, and win validation. |

---

## Project Structure

* `index.html` - The main structure and internal CSS.
* `script.js` - The engine that handles player moves and determines the winner.

---

## How to Play

1.  **Open the Game:** Launch `index.html` in any modern web browser.
2.  **Make a Move:** Click on any pink square to place your symbol.
    * The first move is always **X**.
    * Turns alternate automatically.
3.  **Winning:** The first player to align three symbols (horizontally, vertically, or diagonally) wins the game.
4.  **Restart:** Click the **"Reset game"** button at any time to refresh the board.
