import React from "react";

const Header = ({ score, moves, resetGame }) => {
  return (
    <>
      <div className="card-header">
        <h1>
          {score === 8
            ? "Congratulations! You won!"
            : "Welcome to the Memory Card"}
        </h1>
        <div className="score-container">
          <span className="score-label">Score: </span>
          <span id="score-value">{score}</span>
        </div>
        <div className="move-container">
          <span className="move-label">Moves: </span>
          <span id="move-value">{moves}</span>
        </div>
        {score === 8 && (
          <button className="resetBtn" onClick={resetGame}>
            Reset Games
          </button>
        )}
      </div>
    </>
  );
};

export default Header;
