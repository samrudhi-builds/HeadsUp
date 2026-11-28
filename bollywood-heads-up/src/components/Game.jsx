import React, { useState, useEffect, useCallback, useRef } from 'react';

const NEUTRAL_TILT = 35;
const ACTION_TILT = 70;

function Game({ songs, setScore, endGame, initialTime, motionAllowed }) {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [deadline] = useState(() => performance.now() + initialTime * 1000);
  const [feedback, setFeedback] = useState(null);
  const [hasMotion, setHasMotion] = useState(false);
  const songIndex = useRef(0);
  const roundEnded = useRef(false);
  const tiltArmed = useRef(false);
  const feedbackTimeout = useRef(null);

  const finishRound = useCallback(() => {
    if (roundEnded.current) return;
    roundEnded.current = true;
    endGame();
  }, [endGame]);

  const advanceSong = useCallback((outcome) => {
    if (roundEnded.current) return;
    if (performance.now() >= deadline) {
      finishRound();
      return;
    }

    tiltArmed.current = false;
    setFeedback(outcome);
    clearTimeout(feedbackTimeout.current);
    feedbackTimeout.current = setTimeout(() => setFeedback(null), 300);

    if (outcome === 'correct') setScore((score) => score + 1);
    songIndex.current += 1;
    if (songIndex.current >= songs.length) {
      finishRound();
      return;
    }
    setCurrentSongIndex(songIndex.current);
  }, [deadline, finishRound, setScore, songs.length]);

  useEffect(() => {
    if (!motionAllowed) return;

    const handleOrientation = ({ beta }) => {
      if (!Number.isFinite(beta)) return;
      setHasMotion(true);
      if (Math.abs(beta) <= NEUTRAL_TILT) {
        tiltArmed.current = true;
      } else if (tiltArmed.current && Math.abs(beta) >= ACTION_TILT) {
        advanceSong(beta > 0 ? 'correct' : 'skip');
      }
    };

    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, [advanceSong, motionAllowed]);

  useEffect(() => {
    const timer = setInterval(() => {
      const secondsLeft = Math.max(0, Math.ceil((deadline - performance.now()) / 1000));
      setTimeLeft(secondsLeft);
      if (secondsLeft === 0) finishRound();
    }, 100);
    return () => clearInterval(timer);
  }, [deadline, finishRound]);

  useEffect(() => () => clearTimeout(feedbackTimeout.current), []);

  const progressPercent = (timeLeft / initialTime) * 100;

  return (
    <div className={`Game ${feedback ? `feedback-${feedback}` : ''}`}>
      <div className="game-info">
        <div className="timer-bar">
          <div className="timer-fill" style={{ width: `${progressPercent}%` }}></div>
        </div>
        <p className="time-text">{timeLeft}s</p>

        <div className="song-display">
          <h2>{songs[currentSongIndex]}</h2>
          <p className="song-counter">{currentSongIndex + 1} of {songs.length}</p>
        </div>
      </div>

      <div className="control-buttons-fullscreen">
        <button className="skip-btn-full" onClick={() => advanceSong('skip')}>
          <span>SKIP</span>
        </button>
        <button className="correct-btn-full" onClick={() => advanceSong('correct')}>
          <span>CORRECT</span>
        </button>
      </div>

      <p className="hint-text">
        {hasMotion ? 'Tilt or tap. Return to neutral between tilts.' : 'Tap buttons to play'}
      </p>
    </div>
  );
}

export default Game;
