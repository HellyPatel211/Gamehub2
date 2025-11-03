import React, { useCallback, useState, useRef, useEffect } from 'react';
import './snakeGame.css';

export default function Snake_Game({ onGameOver }) {
  const boardSize = { rows: 24, cols: 32 };
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState('');
  const [gameOver, setGameover] = useState(false);
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const gameSpeed = 150;
  const gameIntervalRef = useRef(null);

  // Generate random food position
  const randomFood = (snake) => {
    let newFood;
    do {
      newFood = {
        x: Math.floor(Math.random() * boardSize.cols),
        y: Math.floor(Math.random() * boardSize.rows),
      };
    } while (snake.some(segment => segment.x === newFood.x && segment.y === newFood.y));
    return newFood;
  };

  // Handle snake movement
  const moveSnake = useCallback(() => {
    if (gameOver || !direction) return;
    
    setSnake((prevSnake) => {
      const newSnake = [...prevSnake];
      const head = { ...newSnake[0] };

      switch (direction) {
        case 'UP':
          head.y--;
          break;
        case 'DOWN':
          head.y++;
          break;
        case 'LEFT':
          head.x--;
          break;
        case 'RIGHT':
          head.x++;
          break;
        default:
          return prevSnake;
      }

      // Wall collision
      if (head.x < 0 || head.x >= boardSize.cols || head.y < 0 || head.y >= boardSize.rows) {
        setGameover(true);
        return prevSnake;
      }

      // Self-collision
      if (newSnake.some((segment, index) => index !== 0 && segment.x === head.x && segment.y === head.y)) {
        setGameover(true);
        return prevSnake;
      }

      newSnake.unshift(head);

      // Food collision
      if (head.x === food.x && head.y === food.y) {
        setScore(prevScore => prevScore + 1);
        setFood(randomFood(newSnake));
      } else {
        newSnake.pop();
      }
      
      return newSnake;
    });
  }, [direction, food, gameOver, boardSize]);

  // Handle game over
  useEffect(() => {
    if (gameOver && gameStarted) {
      clearInterval(gameIntervalRef.current);
      if (onGameOver) {
        onGameOver(score);
      }
    }
    return () => clearInterval(gameIntervalRef.current);
  }, [gameOver, score, onGameOver, gameStarted]);

  // Game loop
  useEffect(() => {
    if (!gameOver && direction) {
      setGameStarted(true);
      gameIntervalRef.current = setInterval(moveSnake, gameSpeed);
    } else {
      clearInterval(gameIntervalRef.current);
    }
    return () => clearInterval(gameIntervalRef.current);
  }, [gameOver, moveSnake, direction]);

  // Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (e) => {
      e.preventDefault();
      
      switch (e.key) {
        case 'ArrowUp':
          if (direction !== 'DOWN') setDirection('UP');
          break;
        case 'ArrowDown':
          if (direction !== 'UP') setDirection('DOWN');
          break;
        case 'ArrowLeft':
          if (direction !== 'RIGHT') setDirection('LEFT');
          break;
        case 'ArrowRight':
          if (direction !== 'LEFT') setDirection('RIGHT');
          break;
        default:
          break;
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood(randomFood([{ x: 10, y: 10 }]));
    setDirection('');
    setGameover(false);
    setScore(0);
    setGameStarted(false);
  };

  return (
    <div className='game-container'>
      <h1 className='snake-title'>🐍 SNAKE GAME</h1>
      
      <div className='board-wrapper'>
        <div className='board'>
          {Array.from({ length: boardSize.rows * boardSize.cols }).map((_, index) => {
            const x = index % boardSize.cols;
            const y = Math.floor(index / boardSize.cols);

            const isSnake = snake.some((segment) => segment.x === x && segment.y === y);
            const isHead = snake.length > 0 && snake[0].x === x && snake[0].y === y;
            const isFood = food.x === x && food.y === y;

            let className = 'grid-cell';
            if (isSnake) className += ' snake';
            if (isHead) className += ' head';
            if (isFood) className += ' food';

            return <div key={`${x}-${y}`} className={className}></div>;
          })}
        </div>
      </div>

      {/* {!gameStarted && !gameOver && (
        <div className='instructions'>
          <h3>🎮 How to Play</h3>
          <p>
            Use arrow keys <span>↑</span> <span>↓</span> <span>←</span> <span>→</span> to move the snake
          </p>
          <p style={{ marginTop: '10px', fontSize: '0.9em', opacity: '0.8' }}>
            Press any arrow key to start!
          </p>
        </div>
      )} */}

      {gameOver && (
        <div className='gameOver-overlay'>
          <div className='gameOver'>
            <h2>Game Over!</h2>
            <p>Score: {score}</p>
            <button onClick={resetGame}>🎮 Play Again</button>
          </div>
        </div>
      )}
    </div>
  );
}