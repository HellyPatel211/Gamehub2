import React, { useState, useEffect, useRef } from 'react';

const FlappyBird = ({ onGameOver, userHighScore = 0 }) => {
  const [birdY, setBirdY] = useState(300);
  const [birdVelocity, setBirdVelocity] = useState(0);
  const [pipes, setPipes] = useState([]);
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [highScore, setHighScore] = useState(0);
  
  const gameAreaRef = useRef(null);

  const GRAVITY = 0.6;
  const JUMP_STRENGTH = -10;
  const PIPE_WIDTH = 80;
  const PIPE_GAP = 200;
  const BIRD_SIZE = 45;
  const GAME_HEIGHT = 600;
  const GAME_WIDTH = 1000;

  // Main game loop
  useEffect(() => {
    if (!gameStarted || gameOver) return;

    const gameInterval = setInterval(() => {
      // Update bird physics
      setBirdVelocity(v => {
        const newVelocity = v + GRAVITY;
        return newVelocity;
      });

      setBirdY(y => {
        const newY = y + birdVelocity;
        
        // Check ceiling and floor collision
        if (newY <= 0 || newY >= GAME_HEIGHT - BIRD_SIZE - 80) {
          endGame();
          return y;
        }
        
        return newY;
      });

      // Update pipes
      setPipes(prevPipes => {
        const updatedPipes = prevPipes
          .map(pipe => ({ ...pipe, x: pipe.x - 4 }))
          .filter(pipe => pipe.x > -PIPE_WIDTH);

        // Check collision and score
        updatedPipes.forEach(pipe => {
          if (!pipe.passed && pipe.x + PIPE_WIDTH < 100) {
            pipe.passed = true;
            setScore(s => s + 1);
          }

          // Collision detection
          const birdLeft = 100;
          const birdRight = 100 + BIRD_SIZE;
          const birdTop = birdY;
          const birdBottom = birdY + BIRD_SIZE;
          
          const pipeLeft = pipe.x;
          const pipeRight = pipe.x + PIPE_WIDTH;
          
          if (birdRight > pipeLeft && birdLeft < pipeRight) {
            if (birdTop < pipe.height || birdBottom > pipe.height + PIPE_GAP) {
              endGame();
            }
          }
        });

        return updatedPipes;
      });
    }, 1000 / 60);

    return () => clearInterval(gameInterval);
  }, [gameStarted, gameOver, birdY, birdVelocity]);

  // Pipe generation
  useEffect(() => {
    if (!gameStarted || gameOver) return;

    const pipeTimer = setInterval(() => {
      addPipe();
    }, 2000);

    return () => clearInterval(pipeTimer);
  }, [gameStarted, gameOver]);

  const addPipe = () => {
    const height = Math.random() * (GAME_HEIGHT - PIPE_GAP - 240) + 80;
    setPipes(prev => [...prev, { x: GAME_WIDTH, height, passed: false }]);
  };

  const jump = () => {
    if (!gameStarted) {
      setGameStarted(true);
      return;
    }
    
    if (gameOver) return;
    
    setBirdVelocity(JUMP_STRENGTH);
  };

  const endGame = () => {
    setGameOver(true);
    if (score > highScore) {
      setHighScore(score);
    }
    if (onGameOver){
      onGameOver(score);
    }
  };

  const resetGame = () => {
    setBirdY(300);
    setBirdVelocity(0);
    setPipes([]);
    setScore(0);
    setGameOver(false);
    setGameStarted(false);
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(to bottom, #38bdf8, #7dd3fc)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    gameArea: {
      position: 'relative',
      background: 'linear-gradient(to bottom, #7dd3fc, #bae6fd)',
      borderRadius: '12px',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
      cursor: 'pointer',
      overflow: 'hidden',
      border: '6px solid #d97706',
      width: `${GAME_WIDTH}px`,
      height: `${GAME_HEIGHT}px`
    },
    cloud: {
      position: 'absolute',
      backgroundColor: 'white',
      borderRadius: '50%',
      opacity: 0.6,
      pointerEvents: 'none'
    },
    bird: {
      position: 'absolute',
      left: '100px',
      width: `${BIRD_SIZE}px`,
      height: `${BIRD_SIZE}px`,
      transition: 'transform 0.1s'
    },
    birdBody: {
      position: 'absolute',
      width: '100%',
      height: '100%',
      backgroundColor: '#facc15',
      borderRadius: '50%',
      border: '3px solid #ca8a04'
    },
    birdEye: {
      position: 'absolute',
      top: '10px',
      right: '10px',
      width: '14px',
      height: '14px',
      backgroundColor: 'white',
      borderRadius: '50%',
      border: '2px solid #1f2937'
    },
    birdPupil: {
      position: 'absolute',
      top: '4px',
      right: '2px',
      width: '7px',
      height: '7px',
      backgroundColor: 'black',
      borderRadius: '50%'
    },
    birdBeak: {
      position: 'absolute',
      top: '18px',
      right: '-10px',
      width: '0',
      height: '0',
      borderTop: '5px solid transparent',
      borderBottom: '5px solid transparent',
      borderLeft: '14px solid #f97316'
    },
    birdWing: {
      position: 'absolute',
      top: '22px',
      left: '5px',
      width: '18px',
      height: '14px',
      backgroundColor: '#eab308',
      borderRadius: '50%',
      transform: 'rotate(-45deg)'
    },
    pipe: {
      position: 'absolute',
      width: `${PIPE_WIDTH}px`,
      background: 'linear-gradient(to right, #16a34a, #22c55e)',
      border: '5px solid #15803d'
    },
    pipeTop: {
      borderBottomLeftRadius: '10px',
      borderBottomRightRadius: '10px'
    },
    pipeBottom: {
      borderTopLeftRadius: '10px',
      borderTopRightRadius: '10px'
    },
    pipeCap: {
      position: 'absolute',
      left: '0',
      right: '0',
      height: '40px',
      backgroundColor: '#16a34a'
    },
    ground: {
      position: 'absolute',
      bottom: '0',
      left: '0',
      right: '0',
      height: '80px',
      background: 'linear-gradient(to bottom, #92400e, #78350f)',
      borderTop: '5px solid #451a03',
      display: 'flex'
    },
    groundSegment: {
      flex: '1',
      borderRight: '1px solid #451a03'
    },
    score: {
      position: 'absolute',
      top: '40px',
      left: '50%',
      transform: 'translateX(-50%)',
      fontSize: '72px',
      fontWeight: 'bold',
      color: 'white',
      textShadow: '0 5px 8px rgba(0, 0, 0, 0.4)',
      zIndex: 10
    },
    overlay: {
      position: 'absolute',
      inset: '0',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.4)'
    },
    title: {
      fontSize: '64px',
      fontWeight: 'bold',
      color: 'white',
      marginBottom: '20px',
      textShadow: '0 6px 10px rgba(0, 0, 0, 0.5)'
    },
    subtitle: {
      fontSize: '28px',
      color: 'white',
      marginBottom: '40px',
      textShadow: '0 3px 6px rgba(0, 0, 0, 0.5)'
    },
    gameOverBox: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '48px 64px',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
      textAlign: 'center'
    },
    gameOverTitle: {
      fontSize: '48px',
      fontWeight: 'bold',
      color: '#dc2626',
      marginBottom: '24px'
    },
    gameOverScore: {
      fontSize: '32px',
      color: '#374151',
      marginBottom: '12px'
    },
    gameOverHighScore: {
      fontSize: '24px',
      color: '#6b7280',
      marginBottom: '32px'
    },
    button: {
      backgroundColor: '#22c55e',
      color: 'white',
      fontWeight: 'bold',
      padding: '16px 48px',
      borderRadius: '10px',
      border: 'none',
      cursor: 'pointer',
      fontSize: '20px',
      boxShadow: '0 6px 10px rgba(0, 0, 0, 0.2)',
      transition: 'background-color 0.2s'
    },
    instructions: {
      marginTop: '24px',
      textAlign: 'center',
      color: '#374151',
      backgroundColor: 'white',
      borderRadius: '10px',
      padding: '20px 32px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      maxWidth: `${GAME_WIDTH}px`
    },
    instructionsTitle: {
      fontWeight: '600',
      fontSize: '18px',
      marginBottom: '6px'
    },
    instructionsText: {
      fontSize: '15px',
      color: '#6b7280'
    }
  };

  return (
    <div style={styles.container}>
      <div>
        {/* Game Container */}
        <div
          ref={gameAreaRef}
          onClick={jump}
          style={styles.gameArea}
        >
          {/* Background clouds */}
          <div style={{...styles.cloud, top: '80px', left: '100px', width: '120px', height: '60px'}}></div>
          <div style={{...styles.cloud, top: '140px', right: '200px', width: '150px', height: '70px', opacity: 0.5}}></div>
          <div style={{...styles.cloud, top: '280px', left: '350px', width: '130px', height: '60px'}}></div>
          <div style={{...styles.cloud, top: '200px', right: '500px', width: '110px', height: '55px', opacity: 0.4}}></div>
          <div style={{...styles.cloud, top: '360px', right: '150px', width: '140px', height: '65px'}}></div>

          {/* Bird */}
          <div
            style={{
              ...styles.bird,
              top: `${birdY}px`,
              transform: `rotate(${Math.min(Math.max(birdVelocity * 3, -30), 90)}deg)`
            }}
          >
            <div style={{position: 'relative', width: '100%', height: '100%'}}>
              <div style={styles.birdBody}></div>
              <div style={styles.birdEye}>
                <div style={styles.birdPupil}></div>
              </div>
              <div style={styles.birdBeak}></div>
              <div style={styles.birdWing}></div>
            </div>
          </div>

          {/* Pipes */}
          {pipes.map((pipe, index) => (
            <React.Fragment key={index}>
              {/* Top pipe */}
              <div
                style={{
                  ...styles.pipe,
                  ...styles.pipeTop,
                  left: `${pipe.x}px`,
                  top: '0',
                  height: `${pipe.height}px`
                }}
              >
                <div style={{...styles.pipeCap, bottom: '0', borderTop: '5px solid #15803d'}}></div>
              </div>
              
              {/* Bottom pipe */}
              <div
                style={{
                  ...styles.pipe,
                  ...styles.pipeBottom,
                  left: `${pipe.x}px`,
                  top: `${pipe.height + PIPE_GAP}px`,
                  height: `${GAME_HEIGHT - pipe.height - PIPE_GAP}px`
                }}
              >
                <div style={{...styles.pipeCap, top: '0', borderBottom: '5px solid #15803d'}}></div>
              </div>
            </React.Fragment>
          ))}

          {/* Ground */}
          <div style={styles.ground}>
            {[...Array(20)].map((_, i) => (
              <div key={i} style={styles.groundSegment}></div>
            ))}
          </div>

          {/* Score Display */}
          <div style={styles.score}>{score}</div>

          {/* Start Screen */}
          {!gameStarted && !gameOver && (
            <div style={styles.overlay}>
              <h1 style={styles.title}>Flappy Bird</h1>
              <p style={styles.subtitle}>Click to Start!</p>
            </div>
          )}

          {/* Game Over Screen */}
          {gameOver && (
            <div style={styles.overlay}>
              <div style={styles.gameOverBox}>
                <h2 style={styles.gameOverTitle}>Game Over!</h2>
                <p style={styles.gameOverScore}>Score: {score}</p>
                <p style={styles.gameOverHighScore}>High Score: {highScore}</p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    resetGame();
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = '#16a34a'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = '#22c55e'}
                  style={styles.button}
                >
                  Play Again
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Instructions */}
        <div style={styles.instructions}>
          <p style={styles.instructionsTitle}>Click or tap to make the bird fly!</p>
          <p style={styles.instructionsText}>Avoid the pipes and stay in the air</p>
        </div>
      </div>
    </div>
  );
};

export default FlappyBird;