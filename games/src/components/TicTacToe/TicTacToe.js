import React, { useEffect, useState } from "react";
import "./TicTacToe.css";

export default function TicTacToe({ onGameOver }) {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [winner, setWinner] = useState(null);
  const [score, setScore] = useState(0);

  // calculate winner helper
  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (let [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  // main game logic
  const handleClick = (index) => {
    if (board[index] || winner || !isPlayerTurn) return;

    const newBoard = [...board];
    newBoard[index] = "X";
    setBoard(newBoard);
    setIsPlayerTurn(false);
  };

  // computer move
  useEffect(() => {
    const currentWinner = calculateWinner(board);
    if (currentWinner || !board.includes(null)) {
      if (currentWinner) {
        setWinner(currentWinner);
        if (currentWinner === "X") {
          setScore((prev) => prev + 1);
          if (onGameOver) onGameOver(score + 1);
        } else {
          if (onGameOver) onGameOver(score);
        }
      } else {
        setWinner("Draw");
        if (onGameOver) onGameOver(score);
      }
      return;
    }

    if (!isPlayerTurn) {
      const timer = setTimeout(() => {
        makeComputerMove();
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [board, isPlayerTurn]);

  const makeComputerMove = () => {
    const availableMoves = board
      .map((cell, index) => (cell === null ? index : null))
      .filter((i) => i !== null);

    // try to win
    for (let move of availableMoves) {
      const testBoard = [...board];
      testBoard[move] = "O";
      if (calculateWinner(testBoard) === "O") {
        updateBoard(move);
        return;
      }
    }

    // try to block player
    for (let move of availableMoves) {
      const testBoard = [...board];
      testBoard[move] = "X";
      if (calculateWinner(testBoard) === "X") {
        updateBoard(move);
        return;
      }
    }

    // otherwise random move
    const randomMove = availableMoves[Math.floor(Math.random() * availableMoves.length)];
    updateBoard(randomMove);
  };

  const updateBoard = (move) => {
    const newBoard = [...board];
    newBoard[move] = "O";
    setBoard(newBoard);
    setIsPlayerTurn(true);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setIsPlayerTurn(true);
  };

  return (
    <div className="ttt-container">
      <h1 className="ttt-title">Tic Tac Toe</h1>
      <div className="ttt-score">Your Score: {score}</div>

      <div className="ttt-board">
        {board.map((cell, index) => (
          <button
            key={index}
            className={`ttt-cell ${cell ? "filled" : ""}`}
            onClick={() => handleClick(index)}
          >
            {cell}
          </button>
        ))}
      </div>

      {winner && (
        <div className="ttt-result">
          {winner === "Draw" ? (
            <h2>It's a Draw! 🤝</h2>
          ) : winner === "X" ? (
            <h2>You Win 🎉</h2>
          ) : (
            <h2>Computer Wins 💻</h2>
          )}
          <button className="ttt-reset-btn" onClick={resetGame}>
            Play Again
          </button>
        </div>
      )}
    </div>
  );
}
