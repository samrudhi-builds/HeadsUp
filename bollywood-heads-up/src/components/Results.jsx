// src/components/Results.js
import React from 'react';

function Results({ score, total, restartGame }) {
  const percentage = Math.round((score / total) * 100);
  
  const getMessage = () => {
    if (percentage >= 80) return 'Amazing! You really know your Bollywood songs!';
    if (percentage >= 60) return 'Great job! You have good taste in music.';
    if (percentage >= 40) return 'Not bad! Keep listening to more songs.';
    return 'Time to watch more Bollywood movies!';
  };

  return (
    <div className="Results">
      <h1>Game Over</h1>
      <div className="score-box">
        <p className="score-number">{score} / {total}</p>
        <p className="score-percent">{percentage}%</p>
      </div>
      <p className="result-message">{getMessage()}</p>
      <button onClick={restartGame}>Play Again</button>
    </div>
  );
}

export default Results;