import React from "react";

const Board = ({ game, handleClick }) => {
  return (
    <>
      <div className="card-grid">
        {game.map((item) => (
          <div
            onClick={() => handleClick(item)}
            key={item.id}
            className={`card ${item.isFlipped ? "flip" : "flip-back"}`}
          >
            {item.isFlipped && <div className="back">{item.value}</div>}
            {!item.isFlipped && <div className="front ">❓</div>}
          </div>
        ))}
      </div>
    </>
  );
};

export default Board;
