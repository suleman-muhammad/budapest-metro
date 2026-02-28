# Budapest Metro Network Game 🚇

A browser-based strategy game where you build metro lines across a 10x10 grid map of Budapest. Connect stations, cross the Danube, and maximize your score across 4 rounds.

## 🎮 Live Demo

[Play the Game](https://suleman-muhammad.github.io/budapest-metro)

## 🎯 Game Objective

Build 4 metro lines (M1, M2, M3, M4) by connecting stations on the grid. Each round you draw a card that determines which station type you can connect next. Maximize your score by covering districts, crossing the Danube, and hitting railway stations.

## ⚙️ Technical Architecture

- **Language:** Vanilla JavaScript (ES6+)
- **Rendering:** DOM manipulation with SVG overlay for drawing metro lines
- **Game State:** Managed entirely in memory using JavaScript arrays and objects
- **Persistence:** Top 5 high scores saved across sessions via `localStorage`
- **Event Handling:** Event delegation on the game board — single listener manages all 100 grid cells

## 🧠 Engineering Decisions

- **Grid Path Validation** — Before drawing a line segment, the game checks all intermediate cells between two selected stations across horizontal, vertical, and diagonal directions, rejecting moves that pass through other stations or already visited cells.
- **Event Delegation** — Instead of attaching click listeners to each of the 100 grid cells individually, a single delegated listener on the parent board handles all interactions using `event.target.closest()`.
- **Multi-Category Scoring** — Score is computed across four independent categories: district connections (PK), max stations per district (PM), Danube river crossings (PD), and interchange bonuses (CP2/CP3/CP4) for stations shared between multiple lines.
- **Danube Crossing Detection** — The Danube river boundary shifts depending on the row, so crossing detection uses zone-based coordinate thresholds rather than a single fixed column.

## 🗺️ Scoring System

| Category | Description |
|----------|-------------|
| PK | Number of distinct districts connected |
| PM | Maximum stations in a single district |
| PD | Danube river crossings |
| PP | Railway station bonus points |
| CP2/CP3/CP4 | Interchange bonuses for stations on 2/3/4 lines |

**Round Score (FP)** = (PK × PM) + PD

**Total Score** = Sum(FP) + PP + (2×CP2) + (5×CP3) + (9×CP4)

## 🚀 How to Run Locally

No build tools or dependencies needed.

```bash
git clone https://github.com/suleman-muhammad/budapest-metro
cd budapest-metro
```

Open `index.html` in your browser and start playing.

## 🗂️ Project Structure

```
/
├── index.html        - Main menu
├── gameplay.html     - Game screen
├── scores.html       - High scores screen
├── rules.html        - Game rules
├── gameplay.js       - Core game logic, grid, scoring, validation
├── menu.js           - Menu interactions
├── scores.js         - High score display
├── style.css         - Styling
└── media/            - Station card images
```