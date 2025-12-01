# Bollywood Heads Up

A fun party game where players guess Bollywood songs while holding their phone on their forehead. Friends give hints and the player tilts the phone to indicate correct guesses or skip.

## Hosted on

https://headsupforu.netlify.app/

## How to Play

1. Select difficulty level (Easy/Medium/Hard)
2. Choose a song era (80s-90s, 2000s, 2010s+, or All)
3. Hold phone on your forehead with the screen facing outward
4. Your friends see the song name and give you hints
5. Tilt UP or tap the green button when you guess correctly
6. Tilt DOWN or tap the red button to skip
7. Try to guess as many songs as possible before time runs out

## Features

- 250+ Bollywood songs across different eras
- Three difficulty levels with different time limits
- Song categories by era (Classic, Y2K, Modern)
- Device orientation support for hands-free play
- Large touch buttons for easy tapping without looking
- Visual feedback for correct/skip actions
- Score tracking with percentage

## Tech Stack

- React 18
- CSS3 with responsive design
- Device Orientation API

## Getting Started

### Prerequisites

- Node.js installed on your machine

### Installation

```bash
cd bollywood-heads-up
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) to play the game.

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
  components/
    App.jsx       - Main app component with game state
    Home.jsx      - Home screen with settings
    Game.jsx      - Game screen with timer and controls
    Results.jsx   - Results screen with score
    songs.jsx     - Song database by era
    App.css       - All styles
```

## Song Categories

- **Classic (80s-90s)**: Retro Bollywood hits
- **Y2K (2000s)**: Songs from the 2000s decade  
- **Modern (2010s+)**: Recent Bollywood songs
