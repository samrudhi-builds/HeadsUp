import React from 'react';

function Home({ startGame, difficulty, setDifficulty, category, setCategory }) {
  return (
    <div className="Home">
      <h1>Bollywood Heads Up</h1>
      <p className="subtitle">Guess the Song</p>
      
      <div className="settings">
        <div className="setting-group">
          <label>Difficulty</label>
          <div className="button-group">
            <button 
              className={difficulty === 'easy' ? 'active' : ''} 
              onClick={() => setDifficulty('easy')}
            >
              Easy (90s)
            </button>
            <button 
              className={difficulty === 'medium' ? 'active' : ''} 
              onClick={() => setDifficulty('medium')}
            >
              Medium (60s)
            </button>
            <button 
              className={difficulty === 'hard' ? 'active' : ''} 
              onClick={() => setDifficulty('hard')}
            >
              Hard (30s)
            </button>
          </div>
        </div>

        <div className="setting-group">
          <label>Song Era</label>
          <div className="button-group">
            <button 
              className={category === 'all' ? 'active' : ''} 
              onClick={() => setCategory('all')}
            >
              All
            </button>
            <button 
              className={category === 'classic' ? 'active' : ''} 
              onClick={() => setCategory('classic')}
            >
              Before 2000
            </button>
            <button 
              className={category === 'y2k' ? 'active' : ''} 
              onClick={() => setCategory('y2k')}
            >
              2000s
            </button>
            <button 
              className={category === 'modern' ? 'active' : ''} 
              onClick={() => setCategory('modern')}
            >
              2010s+
            </button>
          </div>
        </div>
      </div>

      <div className="instructions">
        <p><strong>How to Play:</strong></p>
        <p>Hold the phone to your forehead. Tilt up for correct or down to skip.</p>
        <p>Return to neutral between tilts. You can always tap Correct or Skip.</p>
      </div>

      <button className="start-btn" onClick={startGame}>Start Game</button>
    </div>
  );
}

export default Home;
