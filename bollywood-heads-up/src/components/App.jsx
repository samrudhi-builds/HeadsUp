// src/App.js
import React, { useCallback, useRef, useState } from 'react';
import Home from './Home';
import Game from './Game';
import Results from './Results';
import { songsList, getAllSongs } from './songs';
import './App.css';

const DIFFICULTY_TIMES = {
  easy: 90,
  medium: 60,
  hard: 30
};

function App() {
  const [gameState, setGameState] = useState('home'); 
  const [score, setScore] = useState(0);
  const [songs, setSongs] = useState([]);
  const [difficulty, setDifficulty] = useState('medium');
  const [category, setCategory] = useState('all');
  const [gameTime, setGameTime] = useState(DIFFICULTY_TIMES.medium);

  const [motionAllowed, setMotionAllowed] = useState(false);
  const starting = useRef(false);
  const endGame = useCallback(() => setGameState('results'), []);

  const startGame = async () => {
    if (starting.current) return;
    starting.current = true;

    const orientation = window.DeviceOrientationEvent;
    let allowed = Boolean(orientation);
    if (typeof orientation?.requestPermission === 'function') {
      try {
        allowed = (await orientation.requestPermission()) === 'granted';
      } catch {
        allowed = false;
      }
    }

    setMotionAllowed(allowed);
    setScore(0);
    const selectedSongs = category === 'all' ? getAllSongs() : songsList[category];
    setSongs(shuffleAndPick(selectedSongs, 10));
    setGameTime(DIFFICULTY_TIMES[difficulty]);
    setGameState('game');
    starting.current = false;
  };

  const shuffleAndPick = (array, num) => {
    let shuffled = [...array].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, num);
  };

  return (
    <div className="App">
      {gameState === 'home' && (
        <Home 
          startGame={startGame}
          difficulty={difficulty}
          setDifficulty={setDifficulty}
          category={category}
          setCategory={setCategory}
        />
      )}
      {gameState === 'game' && (
        <Game 
          songs={songs} 
          setScore={setScore} 
          endGame={endGame}
          motionAllowed={motionAllowed}
          initialTime={gameTime}
        />
      )}
      {gameState === 'results' && (
        <Results 
          score={score} 
          total={songs.length} 
          restartGame={() => setGameState('home')} 
        />
      )}
    </div>
  );
}

export default App;
