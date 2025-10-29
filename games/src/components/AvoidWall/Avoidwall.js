import React, { useState, useEffect, useRef } from 'react';
import { Gamepad2, RotateCcw, Play } from 'lucide-react';
import { jwtDecode } from 'jwt-decode'; // ✅ added for backend auth

// Game configuration
const GAME_CONFIG = {
  width: 800,
  height: 600,
  playerSize: 30,
  wallWidth: 80,
  wallSpeed: 3,
  gapSize: 180,
  playerSpeed: 6,
};

// Styles (same as before)
const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #1e293b 0%, #581c87 50%, #1e293b 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  gameCanvas: {
    position: 'relative',
    backgroundColor: '#1e293b',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
  },
  player: {
    position: 'absolute',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    boxShadow: '0 0 20px rgba(102, 126, 234, 0.6)',
    transition: 'all 0.075s',
  },
  wallTop: {
    position: 'absolute',
    background: 'linear-gradient(to bottom, #ef4444, #dc2626)',
    boxShadow: '0 0 15px rgba(239, 68, 68, 0.5)',
  },
  wallBottom: {
    position: 'absolute',
    background: 'linear-gradient(to top, #ef4444, #dc2626)',
    boxShadow: '0 0 15px rgba(239, 68, 68, 0.5)',
  },
  scoreDisplay: {
    position: 'absolute',
    top: '20px',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: '8px 24px',
    borderRadius: '9999px',
  },
  scoreText: {
    color: 'white',
    fontSize: '24px',
    fontWeight: 'bold',
    margin: 0,
  },
  overlay: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    zIndex: 20,
  },
  menuContainer: {
    textAlign: 'center',
  },
  title: {
    fontSize: '48px',
    fontWeight: 'bold',
    color: 'white',
    marginBottom: '20px',
    marginTop: '20px',
  },
  subtitle: {
    color: '#d1d5db',
    fontSize: '18px',
    marginBottom: '20px',
  },
  highScore: {
    color: '#fbbf24',
    fontSize: '20px',
    marginBottom: '20px',
  },
  button: {
    background: 'linear-gradient(to right, #a855f7, #ec4899)',
    color: 'white',
    padding: '16px 32px',
    borderRadius: '9999px',
    fontWeight: 'bold',
    fontSize: '20px',
    border: 'none',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'all 0.3s',
    marginBottom: '10px',
  },
  buttonSecondary: {
    background: '#4b5563',
    color: 'white',
    padding: '12px 24px',
    borderRadius: '9999px',
    fontWeight: 'bold',
    border: 'none',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    transition: 'all 0.3s',
    marginTop: '10px',
  },
  gameOverTitle: {
    fontSize: '48px',
    fontWeight: 'bold',
    color: '#ef4444',
    marginBottom: '20px',
  },
  gameOverScore: {
    color: 'white',
    fontSize: '32px',
    marginBottom: '20px',
  },
  newHighScore: {
    color: '#fbbf24',
    fontSize: '20px',
    marginBottom: '20px',
    animation: 'pulse 2s infinite',
  },
  instructions: {
    marginTop: '20px',
    textAlign: 'center',
    color: '#d1d5db',
  },
  iconContainer: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '20px',
  },
};

// Player Component
const Player = ({ x, y, size }) => (
  <div
    style={{
      ...styles.player,
      left: `${x}px`,
      top: `${y}px`,
      width: `${size}px`,
      height: `${size}px`,
    }}
  />
);

// Wall Component
const Wall = ({ x, gapY, gapSize, width, height }) => (
  <>
    <div
      style={{
        ...styles.wallTop,
        left: `${x}px`,
        top: 0,
        width: `${width}px`,
        height: `${gapY}px`,
      }}
    />
    <div
      style={{
        ...styles.wallBottom,
        left: `${x}px`,
        top: `${gapY + gapSize}px`,
        width: `${width}px`,
        height: `${height - (gapY + gapSize)}px`,
      }}
    />
  </>
);

// Game Component
const AvoidWallGame = ({ onGameOver, userHighScore = 0, gameId }) => {
  const [gameState, setGameState] = useState('menu'); // menu, playing, gameOver
  const [playerY, setPlayerY] = useState(GAME_CONFIG.height / 2);
  const [walls, setWalls] = useState([]);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(userHighScore);
  const [userId, setUserId] = useState(null);

  const keysPressed = useRef({});
  const gameLoopRef = useRef(null);
  const wallSpawnRef = useRef(null);

  // ✅ Get userId from JWT
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUserId(decoded.id || decoded.userId);
      } catch (err) {
        console.error("Invalid token:", err);
      }
    }
  }, []);

  // Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (["ArrowUp", "w", "W"].includes(e.key)) keysPressed.current.up = true;
      if (["ArrowDown", "s", "S"].includes(e.key)) keysPressed.current.down = true;
    };
    const handleKeyUp = (e) => {
      if (["ArrowUp", "w", "W"].includes(e.key)) keysPressed.current.up = false;
      if (["ArrowDown", "s", "S"].includes(e.key)) keysPressed.current.down = false;
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Game loop
  useEffect(() => {
    if (gameState !== 'playing') return;

    gameLoopRef.current = setInterval(() => {
      setPlayerY((prevY) => {
        let newY = prevY;
        if (keysPressed.current.up) newY = Math.max(0, prevY - GAME_CONFIG.playerSpeed);
        if (keysPressed.current.down)
          newY = Math.min(GAME_CONFIG.height - GAME_CONFIG.playerSize, prevY + GAME_CONFIG.playerSpeed);
        return newY;
      });

      setWalls((prevWalls) => {
        const newWalls = prevWalls
          .map((wall) => ({ ...wall, x: wall.x - GAME_CONFIG.wallSpeed }))
          .filter((wall) => wall.x > -GAME_CONFIG.wallWidth);

        const playerX = 50;
        const playerRight = playerX + GAME_CONFIG.playerSize;
        const playerBottom = playerY + GAME_CONFIG.playerSize;

        for (const wall of newWalls) {
          const wallRight = wall.x + GAME_CONFIG.wallWidth;
          if (playerRight > wall.x && playerX < wallRight) {
            if (playerY < wall.gapY || playerBottom > wall.gapY + GAME_CONFIG.gapSize) {
              handleGameOver();
            }
          }
          if (!wall.scored && wall.x + GAME_CONFIG.wallWidth < playerX) {
            wall.scored = true;
            setScore((s) => s + 1);
          }
        }
        return newWalls;
      });
    }, 1000 / 60);

    return () => clearInterval(gameLoopRef.current);
  }, [gameState, playerY]);

  // Wall spawning
  useEffect(() => {
    if (gameState !== 'playing') return;
    wallSpawnRef.current = setInterval(() => {
      const gapY = Math.random() * (GAME_CONFIG.height - GAME_CONFIG.gapSize - 100) + 50;
      setWalls((prevWalls) => [...prevWalls, { x: GAME_CONFIG.width, gapY, gapSize: GAME_CONFIG.gapSize, scored: false }]);
    }, 2000);
    return () => clearInterval(wallSpawnRef.current);
  }, [gameState]);

  const startGame = () => {
    setGameState('playing');
    setPlayerY(GAME_CONFIG.height / 2);
    setWalls([]);
    setScore(0);
  };

  const resetGame = () => {
    setGameState('menu');
    setPlayerY(GAME_CONFIG.height / 2);
    setWalls([]);
    setScore(0);
  };

  // ✅ Handle game over with backend sync
  const handleGameOver = () => {
    setGameState('gameOver');
    if (score > highScore) setHighScore(score);

    // 🔹 Notify backend (through GameDetails.js)
    if (onGameOver) {
      onGameOver(score);
    }

    // 🔹 Or post directly if you prefer:
    if (userId && gameId) {
      fetch(`http://localhost:5000/api/scores`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, gameId, score }),
      }).catch((err) => console.error("Error saving score:", err));
    }
  };

  return (
    <div style={styles.container}>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        button:hover { transform: scale(1.05); }
      `}</style>
      <div>
        <div style={{ ...styles.gameCanvas, width: `${GAME_CONFIG.width}px`, height: `${GAME_CONFIG.height}px` }}>
          {gameState === 'playing' && (
            <div style={styles.scoreDisplay}><p style={styles.scoreText}>{score}</p></div>
          )}
          {gameState === 'menu' && (
            <div style={styles.overlay}>
              <div style={styles.menuContainer}>
                <div style={styles.iconContainer}><Gamepad2 size={80} color="#c084fc" /></div>
                <h1 style={styles.title}>Avoid Wall</h1>
                <p style={styles.subtitle}>Use Arrow Keys or W/S to move</p>
                {highScore > 0 && <p style={styles.highScore}>High Score: {highScore}</p>}
                <button onClick={startGame} style={styles.button}>
                  <Play size={24} /> Start Game
                </button>
              </div>
            </div>
          )}
          {gameState === 'gameOver' && (
            <div style={styles.overlay}>
              <div style={styles.menuContainer}>
                <h2 style={styles.gameOverTitle}>Game Over!</h2>
                <p style={styles.gameOverScore}>Score: {score}</p>
                {score === highScore && score > 0 && (
                  <p style={styles.newHighScore}>New High Score!</p>
                )}
                {highScore > 0 && score !== highScore && (
                  <p style={styles.subtitle}>High Score: {highScore}</p>
                )}
                <button onClick={startGame} style={{ ...styles.button, background: 'linear-gradient(to right, #10b981, #059669)' }}>
                  <RotateCcw size={24} /> Try Again
                </button>
                <br />
                <button onClick={resetGame} style={styles.buttonSecondary}>Back to Menu</button>
              </div>
            </div>
          )}
          {gameState === 'playing' && <Player x={50} y={playerY} size={GAME_CONFIG.playerSize} />}
          {gameState === 'playing' && walls.map((wall, index) => (
            <Wall key={index} x={wall.x} gapY={wall.gapY} gapSize={wall.gapSize} width={GAME_CONFIG.wallWidth} height={GAME_CONFIG.height} />
          ))}
        </div>
        <div style={styles.instructions}>
          <p style={{ fontSize: '14px', margin: 0 }}>Navigate through the gaps and avoid hitting the walls!</p>
        </div>
      </div>
    </div>
  );
};

export default AvoidWallGame;
