import React, { useState } from "react";
import "./RockPaperScissor.css";
import rockImg from "./rock.png";
import paperImg from "./paper.png";
import scissorsImg from "./scissors.png";

export default function RockPaperScissor({ onGameOver }) {
  const images = {
    rock: rockImg,
    paper: paperImg,
    scissors: scissorsImg,
  }
  const choices = ["rock", "paper", "scissors"];
  const [userChoice, setUserChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState("");
  const [score, setScore] = useState(0);

  const handleChoice = (choice) => {
    const compChoice = choices[Math.floor(Math.random() * choices.length)];
    setUserChoice(choice);
    setComputerChoice(compChoice);

    let outcome = "";
    if (choice === compChoice) {
      outcome = "It's a Draw!";
    } else if (
      (choice === "rock" && compChoice === "scissors") ||
      (choice === "paper" && compChoice === "rock") ||
      (choice === "scissors" && compChoice === "paper")
    ) {
      outcome = "You Win 🎉";
      setScore((prev) => prev + 1);
    } else {
      outcome = "You Lose 😔";
      setScore((prev) => (prev > 0 ? prev - 1 : 0));
    }
    setResult(outcome);

    // trigger score update in GameDetails
    if (onGameOver) onGameOver(score + (outcome === "You Win 🎉" ? 1 : 0));
  };

  const resetGame = () => {
    setUserChoice(null);
    setComputerChoice(null);
    setResult("");
    setScore(0);
  };

  return (
    <div className="rps-container">
      <h1 className="rps-title">Rock Paper Scissors</h1>

      <div className="rps-score">
        <h3>Your Score: {score}</h3>
      </div>

      <div className="rps-choices">
        {choices.map((choice) => (
          <button
            key={choice}
            className={`rps-btn ${choice}`}
            onClick={() => handleChoice(choice)}
          >
           <img src={images[choice]} alt={choice} className="rps-icon"/>
            {choice.charAt(0).toUpperCase() + choice.slice(1)}
          </button>
        ))}
      </div>

      {userChoice && (
        <div className="rps-results">
          <p>
            You chose: <strong>{userChoice}</strong>
          </p>
          <p>
            Computer chose: <strong>{computerChoice}</strong>
          </p>
          <h2 className="rps-result">{result}</h2>
        </div>
      )}

      {(result && (
        <button className="rps-reset-btn" onClick={resetGame}>
          Play Again
        </button>
      )) || null}
    </div>
  );
}
