import React, { useState, useEffect, useRef } from 'react';

const FlappyBird = ({ onGameOver, userHighScore = 0 }) => {
  const [birdY, setBirdY] = useState(250);
  const [birdVelocity, setBirdVelocity] = useState(0);
  const [pipes, setPipes] = useState([]);
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [highScore, setHighScore] = useState(0);
  
  const gameAreaRef = useRef(null);

  const GRAVITY = 0.6;
  const JUMP_STRENGTH = -10;
  const PIPE_WIDTH = 60;
  const PIPE_GAP = 180;
  const BIRD_SIZE = 40;
  const GAME_HEIGHT = 600;
  const GAME_WIDTH = 400;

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
        if (newY <= 0 || newY >= GAME_HEIGHT - BIRD_SIZE - 64) {
          endGame();
          return y;
        }
        
        return newY;
      });

      // Update pipes
      setPipes(prevPipes => {
        const updatedPipes = prevPipes
          .map(pipe => ({ ...pipe, x: pipe.x - 3 }))
          .filter(pipe => pipe.x > -PIPE_WIDTH);

        // Check collision and score
        updatedPipes.forEach(pipe => {
          if (!pipe.passed && pipe.x + PIPE_WIDTH < 50) {
            pipe.passed = true;
            setScore(s => s + 1);
          }

          // Collision detection
          const birdLeft = 50;
          const birdRight = 50 + BIRD_SIZE;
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
    const height = Math.random() * (GAME_HEIGHT - PIPE_GAP - 200) + 50;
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
    setBirdY(250);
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
      borderRadius: '8px',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
      cursor: 'pointer',
      overflow: 'hidden',
      border: '4px solid #d97706',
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
      left: '50px',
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
      border: '2px solid #ca8a04'
    },
    birdEye: {
      position: 'absolute',
      top: '8px',
      right: '8px',
      width: '12px',
      height: '12px',
      backgroundColor: 'white',
      borderRadius: '50%',
      border: '1px solid #1f2937'
    },
    birdPupil: {
      position: 'absolute',
      top: '4px',
      right: '2px',
      width: '6px',
      height: '6px',
      backgroundColor: 'black',
      borderRadius: '50%'
    },
    birdBeak: {
      position: 'absolute',
      top: '16px',
      right: '-8px',
      width: '0',
      height: '0',
      borderTop: '4px solid transparent',
      borderBottom: '4px solid transparent',
      borderLeft: '12px solid #f97316'
    },
    birdWing: {
      position: 'absolute',
      top: '20px',
      left: '4px',
      width: '16px',
      height: '12px',
      backgroundColor: '#eab308',
      borderRadius: '50%',
      transform: 'rotate(-45deg)'
    },
    pipe: {
      position: 'absolute',
      width: `${PIPE_WIDTH}px`,
      background: 'linear-gradient(to right, #16a34a, #22c55e)',
      border: '4px solid #15803d'
    },
    pipeTop: {
      borderBottomLeftRadius: '8px',
      borderBottomRightRadius: '8px'
    },
    pipeBottom: {
      borderTopLeftRadius: '8px',
      borderTopRightRadius: '8px'
    },
    pipeCap: {
      position: 'absolute',
      left: '0',
      right: '0',
      height: '32px',
      backgroundColor: '#16a34a'
    },
    ground: {
      position: 'absolute',
      bottom: '0',
      left: '0',
      right: '0',
      height: '64px',
      background: 'linear-gradient(to bottom, #92400e, #78350f)',
      borderTop: '4px solid #451a03',
      display: 'flex'
    },
    groundSegment: {
      flex: '1',
      borderRight: '1px solid #451a03'
    },
    score: {
      position: 'absolute',
      top: '32px',
      left: '50%',
      transform: 'translateX(-50%)',
      fontSize: '60px',
      fontWeight: 'bold',
      color: 'white',
      textShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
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
      fontSize: '48px',
      fontWeight: 'bold',
      color: 'white',
      marginBottom: '16px',
      textShadow: '0 4px 6px rgba(0, 0, 0, 0.5)'
    },
    subtitle: {
      fontSize: '20px',
      color: 'white',
      marginBottom: '32px',
      textShadow: '0 2px 4px rgba(0, 0, 0, 0.5)'
    },
    highScoreBox: {
      fontSize: '18px',
      color: 'white',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      padding: '8px 16px',
      borderRadius: '4px'
    },
    gameOverBox: {
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '32px',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
      textAlign: 'center'
    },
    gameOverTitle: {
      fontSize: '36px',
      fontWeight: 'bold',
      color: '#dc2626',
      marginBottom: '16px'
    },
    gameOverScore: {
      fontSize: '24px',
      color: '#374151',
      marginBottom: '8px'
    },
    gameOverHighScore: {
      fontSize: '20px',
      color: '#6b7280',
      marginBottom: '24px'
    },
    button: {
      backgroundColor: '#22c55e',
      color: 'white',
      fontWeight: 'bold',
      padding: '12px 32px',
      borderRadius: '8px',
      border: 'none',
      cursor: 'pointer',
      fontSize: '16px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.2)',
      transition: 'background-color 0.2s'
    },
    instructions: {
      marginTop: '16px',
      textAlign: 'center',
      color: '#374151',
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '16px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
    },
    instructionsTitle: {
      fontWeight: '600',
      marginBottom: '4px'
    },
    instructionsText: {
      fontSize: '14px',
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
          <div style={{...styles.cloud, top: '80px', left: '40px', width: '96px', height: '48px'}}></div>
          <div style={{...styles.cloud, top: '160px', right: '80px', width: '128px', height: '56px', opacity: 0.5}}></div>
          <div style={{...styles.cloud, top: '320px', left: '128px', width: '112px', height: '48px'}}></div>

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
                <div style={{...styles.pipeCap, bottom: '0', borderTop: '4px solid #15803d'}}></div>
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
                <div style={{...styles.pipeCap, top: '0', borderBottom: '4px solid #15803d'}}></div>
              </div>
            </React.Fragment>
          ))}

          {/* Ground */}
          <div style={styles.ground}>
            {[...Array(10)].map((_, i) => (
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
              {/* <div style={styles.highScoreBox}>
                High Score: {highScore}
              </div> */}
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