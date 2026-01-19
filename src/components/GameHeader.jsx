

export const GameHeader = ({ score, moves, onReset }) => {
   
  return (
    <div className="game-header">
      <h1>🎮 Memory Card Game</h1>
      <div className="stats">
        <div className="state-item"><span className="state-label">Score:</span><span className="state-value">{score}</span></div>
        <div className="state-item"><span className="state-label">Moves:</span><span className="state-value">{moves}</span></div>
      </div>
      <button className="reset-button" onClick={onReset}>
        New Game
      </button>
    </div>
    
  );
};
