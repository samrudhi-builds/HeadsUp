// src/components/Game.js
import React, { useState, useEffect, useCallback, useRef } from 'react';

function Game({ songs, setScore, endGame, initialTime }) {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [feedback, setFeedback] = useState(null);
  const [hasGyroscope, setHasGyroscope] = useState(true);
  const feedbackTimeoutRef = useRef(null);

  const showFeedback = useCallback((type) => {
    setFeedback(type);
    if (feedbackTimeoutRef.current) {
      clearTimeout(feedbackTimeoutRef.current);
    }
    feedbackTimeoutRef.current = setTimeout(() => setFeedback(null), 300);
  }, []);

  const handleCorrect = useCallback(() => {
    showFeedback('correct');
    setScore((prev) => prev + 1);
    if (currentSongIndex + 1 < songs.length) {
      setCurrentSongIndex(currentSongIndex + 1);
    } else {
      endGame();
    }
  }, [currentSongIndex, songs.length, setScore, endGame, showFeedback]);

  const handleSkip = useCallback(() => {
    showFeedback('skip');
    if (currentSongIndex + 1 < songs.length) {
      setCurrentSongIndex(currentSongIndex + 1);
    } else {
      endGame();
    }
  }, [currentSongIndex, songs.length, endGame, showFeedback]);

  useEffect(() => {
    if (!window.DeviceOrientationEvent) {
      setHasGyroscope(false);
    }
  }, []);

  useEffect(() => {
    const handleOrientation = (event) => {
      const { beta } = event;
      if (beta === null) {
        setHasGyroscope(false);
        return;
      }
      if (beta > 70) {
        handleCorrect();
      } else if (beta < -70) {
        handleSkip();
      }
    };

    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, [handleCorrect, handleSkip]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev === 1) {
          clearInterval(timer);
          endGame();
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [endGame]);

  useEffect(() => {
    return () => {
      if (feedbackTimeoutRef.current) {
        clearTimeout(feedbackTimeoutRef.current);
      }
    };
  }, []);

  const progressPercent = (timeLeft / initialTime) * 100;

  return (
    <div className={`Game ${feedback ? `feedback-${feedback}` : ''}`}>
      <div className="game-info">
        <div className="timer-bar">
          <div 
            className="timer-fill" 
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
        <p className="time-text">{timeLeft}s</p>

        <div className="song-display">
          <h2>{songs[currentSongIndex]}</h2>
          <p className="song-counter">{currentSongIndex + 1} of {songs.length}</p>
        </div>
      </div>

      <div className="control-buttons-fullscreen">
        <button className="skip-btn-full" onClick={handleSkip}>
          <span>SKIP</span>
        </button>
        <button className="correct-btn-full" onClick={handleCorrect}>
          <span>CORRECT</span>
        </button>
      </div>

      <p className="hint-text">
        {hasGyroscope ? 'Tilt phone or tap buttons' : 'Tap buttons to play'}
      </p>
    </div>
  );
}

export default Game;
