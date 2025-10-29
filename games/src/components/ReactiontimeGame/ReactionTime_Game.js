import React, { useState, useEffect, useRef } from "react";
import "./ReactionTime.css";

export default function ReactionTime_Game({ onGameOver }) {
  const [gameState, setGameState] = useState("waiting"); // waiting | ready | clicked
  const [message, setMessage] = useState("Click 'Start' to begin!");
  const [reactionTime, setReactionTime] = useState(null);
  const [bestTime, setBestTime] = useState(null);
  const [startTime, setStartTime] = useState(null);
  const timeoutRef = useRef(null);

  const startGame = () => {
    setReactionTime(null);
    setGameState("waiting");
    setMessage("Wait for green...");
    const delay = Math.floor(Math.random() * 3000) + 2000; // 2–5 sec random delay
    timeoutRef.current = setTimeout(() => {
      setGameState("ready");
      setMessage("CLICK NOW!");
      setStartTime(Date.now());
    }, delay);
  };

  const handleClick = () => {
    if (gameState === "waiting") {
      clearTimeout(timeoutRef.current);
      setMessage("Too soon! Wait for green next time.");
      setGameState("clicked");
    } else if (gameState === "ready") {
      const time = Date.now() - startTime;
      setReactionTime(time);
      setGameState("clicked");
      setMessage(`Your reaction time: ${time} ms`);
      setBestTime((prev) => (prev === null || time < prev ? time : prev));
      if (onGameOver) {
        onGameOver(time);
      }
    }
  };

  const resetGame = () => {
    clearTimeout(timeoutRef.current);
    setGameState("waiting");
    setReactionTime(null);
    setMessage("Click 'Start' to begin!");
  };

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  return (
    <div className="reaction-container">
      <h1 className="reaction-title">Reaction Time Game ⚡</h1>
      <div
        className={`reaction-box ${
          gameState === "ready"
            ? "green"
            : gameState === "waiting"
            ? "red"
            : "gray"
        }`}
        onClick={handleClick}
      >
        <p>{message}</p>
      </div>

      {reactionTime && (
        <div className="reaction-stats">
          <p>⏱ Reaction Time: {reactionTime} ms</p>
          <p>🏆 Best: {bestTime} ms</p>
        </div>
      )}

      <div className="reaction-buttons">
        <button onClick={startGame}>Start</button>
        <button onClick={resetGame}>Reset</button>
      </div>
    </div>
  );
}
