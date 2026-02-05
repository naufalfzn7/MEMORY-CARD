import React from "react";
import Header from "./components/Header";
import Board from "./components/Board";

const initialArray = [
  "🍉",
  "🍎",
  "🍌",
  "🍇",
  "🍓",
  "🍒",
  "🥝",
  "🍍",
  "🍉",
  "🍎",
  "🍌",
  "🍇",
  "🍓",
  "🍒",
  "🥝",
  "🍍",
];

const shuffle = (arr) => {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

const App = () => {
  const initializeGame = () => {
    const shuffeledArr = shuffle([...initialArray]);
    const newArr = shuffeledArr.map((item, index) => ({
      id: index,
      value: item,
      isFlipped: false,
      isMatched: false,
    }));

    return newArr;
  };

  const [game, setGame] = React.useState(() => initializeGame());
  const [itemValues, setItemValues] = React.useState([]);
  const [score, setScore] = React.useState(0);
  const [onlyTwoCardOpen, setOnlyTwoCardOpen] = React.useState(0);
  const [moves, setMoves] = React.useState(0);

  const handleClick = (item) => {
    if (onlyTwoCardOpen === 2) return;
    if (item.isFlipped || item.isMatched) return;

    const updatedGame = game.map((card) => {
      if (card.id === item.id) {
        return { ...card, isFlipped: true };
      }
      return card;
    });
    setGame(updatedGame);
    setOnlyTwoCardOpen((prev) => prev + 1);
    setMoves((prev) => prev + 1);

    setItemValues((prev) => [...prev, item]);
    if (itemValues.length === 1) {
      const [firstItem] = itemValues;
      if (firstItem.value === item.value) {
        setOnlyTwoCardOpen(0);
        const matchedGame = updatedGame.map((card) => {
          if (card.value === item.value) {
            return { ...card, isMatched: true };
          }
          return card;
        });
        setGame(matchedGame);
        setItemValues([]);
        setScore((prev) => prev + 1);
      } else {
        setTimeout(() => {
          const resetGame = updatedGame.map((card) => {
            if (card.id === firstItem.id || card.id === item.id) {
              return { ...card, isFlipped: false };
            }
            return card;
          });
          setGame(resetGame);
          setItemValues([]);
          setOnlyTwoCardOpen(0);
        }, 1000);
      }
    }
  };

  const handleReset = () => {
    setGame(initializeGame());
    setItemValues([]);
    setScore(0);
    setOnlyTwoCardOpen(0);
    setMoves(0);
  };

  return (
    <div className="app-container">
      <div
        className={`card-container ${score === initialArray.length / 2 ? "winner" : ""}`}
      >
        <Header score={score} moves={moves} resetGame={handleReset} />
        {/* Other components will go here */}
        <Board game={game} handleClick={handleClick} />
      </div>
    </div>
  );
};

export default App;
