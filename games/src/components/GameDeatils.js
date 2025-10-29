import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Snake_Game from "./SnakeGame/Snake_Game";
import Hangman_Game from "./Hangman/Hangman_Game";
import MemoryGame from "./MemoryGame/MemoryGame";
import RockPaperScissor from "./RockPaperScissor/RockPaperScissor";
import ReactionTime_Game from "./ReactiontimeGame/ReactionTime_Game";
import Flappy_Bird from "./FlappyBird/Flappy_Bird";
import TicTacToe from "./TicTacToe/TicTacToe";
import Avoidwall from "./AvoidWall/Avoidwall";
import { jwtDecode } from "jwt-decode";
import "./GameDeatils.css";

export default function GameDetails() {
    const { gameId } = useParams();
    const [game, setGame] = useState(null);
    const [leaderboard, setLeaderboard] = useState([]);
    const [userScore, setUserScore] = useState(0);
    const [userHighScore, setUserHighScore] = useState(0);
    const [userId, setuserId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const gameComponents = {
        "Snake Game": Snake_Game,
        "Hangman": Hangman_Game,
        "Memory Game": MemoryGame,
        "Flappy Bird": Flappy_Bird,
        "Tic Tac Toe": TicTacToe,
        "Rock Paper Scissor": RockPaperScissor,
        "Avoid Wall": Avoidwall,
        "Reaction time": ReactionTime_Game
    };

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            try {
                const decoded = jwtDecode(token);
                setuserId(decoded.id || decoded.userId);
            } catch (err) {
                console.error("Invalid token:", err);
            }
        }
    }, []);

    // Fetch game details
    useEffect(() => {
        if (!gameId) {
            console.error("No game ID found in URL parameters.");
            setLoading(false);
            return;
        }
        const token = localStorage.getItem('token');
        fetch(`http://localhost:5000/api/games/${gameId}`, {
            headers: {
                "content-type": "application/json",
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => {
                if (!res.ok) {
                    if (res.status === 400) {
                        throw new Error("Invalid Game Id format from backend.");
                    }
                    throw new Error(`HTTP error! status: ${res.status}`);
                }
                return res.json();
            })
            .then(data => {
                console.log("Fetched game:", data);
                setGame(data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching game details:", err);
                setLoading(false);
                setError(err.message);
            });
    }, [gameId]);

    // Fetch leaderboard and user scores
    useEffect(() => {
        if (!userId || !gameId) return;
        
        // Fetch leaderboard
        fetch(`http://localhost:5000/api/leaderboard/${gameId}`)
            .then(res => res.json())
            .then(data => setLeaderboard(data))
            .catch(err => console.error("Error fetching leaderboard:", err));
        
        // Fetch user score
        fetch(`http://localhost:5000/api/scores/user/${userId}/game/${gameId}`)
            .then(res => res.json())
            .then(data => {
                const scoreValue = Array.isArray(data) ? (data[0]?.score || 0) : (data?.score || 0);
                setUserScore(scoreValue);
                setUserHighScore(scoreValue);
            })
            .catch(err => console.error("Error fetching user score:", err));
    }, [gameId, userId]);

    // Handle game over and score update
    const handleGameOver = (data) => {
        const token = localStorage.getItem("token");
        if (!token) return console.error("No token found");

        let decoded;
        try {
            decoded = jwtDecode(token);
        } catch (err) {
            console.error("Invalid token:", err);
            return;
        }

        const userId = decoded.id || decoded.userId;
        if (!userId || !gameId) {
            console.error("Missing userId or gameId");
            return;
        }

        // Normalize score data
        let scoreValue = 0;
        let payload;
        if (typeof data === "number") {
            scoreValue = data;
            payload = { userId, gameId, score: data };
        } else {
            scoreValue = data.score;
            payload = {
                userId,
                gameId,
                score: data.score,
                time: data.time,
                moves: data.moves,
            };
        }
        
        setUserScore(scoreValue);

        // Save score to backend
        fetch(`http://localhost:5000/api/scores`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify(payload),
        })
            .then(async (res) => {
                const response = await res.json();
                console.log("Score saved response:", response);
                if (!res.ok) throw new Error(response.message || "Failed to save score");
                
                if (scoreValue > userHighScore) setUserHighScore(scoreValue);

                // Refresh leaderboard after saving
                fetch(`http://localhost:5000/api/leaderboard/${gameId}`)
                    .then((res) => res.json())
                    .then((data) => setLeaderboard(data))
                    .catch(err => console.error("Error refreshing leaderboard:", err));
            })
            .catch((err) => console.error("Error saving score:", err));
    };

    if (loading) {
        return (
            <div className="game-details">
                <p style={{ color: '#fff', textAlign: 'center', padding: '100px 20px' }}>
                    ⏳ Loading game...
                </p>
            </div>
        );
    }
    
    if (error) {
        return (
            <div className="game-details">
                <p style={{ color: '#ff6b35', textAlign: 'center', padding: '100px 20px' }}>
                    ⚠️ {error}
                </p>
            </div>
        );
    }
    
    if (!game) {
        return (
            <div className="game-details">
                <p style={{ color: '#fff', textAlign: 'center', padding: '100px 20px' }}>
                    🎮 Game not found
                </p>
            </div>
        );
    }

    const SelectedGame = gameComponents[game.name];

    return (
        <div className="game-details">
            <div className="game-info">
                <h2>{game.name}</h2>
                <p>{game.description}</p>

                <div className="stats">
                    <p id='score' data-score={userScore?.toLocaleString() || '0'}>
                        Your Current Score
                    </p>
                    <p id='highScore' data-highscore={userHighScore?.toLocaleString() || '0'}>
                        Your High Score
                    </p>
                </div>

                {/* Leaderboard */}
                <h3 id="leaderBoard">Leaderboard</h3>
                <div className="leaderboard-container">
                    <ul>
                        {leaderboard.length > 0 ? (
                            leaderboard.map((entry, i) => (
                                <li 
                                    key={i} 
                                    data-rank={i + 1}
                                    data-score={entry.score?.toLocaleString() || '0'}
                                >
                                    {entry.username}
                                </li>
                            ))
                        ) : (
                            <></>
                        )}
                    </ul>
                </div>
            </div>
            
            <div className="game-body">
                {/* Dynamically load the right game */}
                {SelectedGame ? (
                    <SelectedGame onGameOver={handleGameOver} />
                ) : (
                    <p>🎮 Game component not available</p>
                )}
            </div>
        </div>
    );
}