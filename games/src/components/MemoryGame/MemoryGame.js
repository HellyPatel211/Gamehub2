import React, { useEffect, useRef, useState } from "react";
import "./Memory.css";
import Card from "./Card";
import { use } from "react";
import { clear } from "@testing-library/user-event/dist/clear";

// const EMOJIS = ["🐶", "🐱", "🦊", "🐻", "🐼", "🐨", "🐯", "🦁"];
const EMOJIS = ["🍎", "🍌", "🍇", "🍓", "🍒", "🥝", "🍍", "🍑", "🍉", "🍋"];
function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function generateDeck(pairCount = 8) {
    const items = EMOJIS.slice(0, pairCount);
    const deck = [];
    items.forEach((content, idx) => {
        deck.push({ uid: `${idx}-a`, pairId: idx, content, matched: false });
        deck.push({ uid: `${idx}-b`, pairId: idx, content, matched: false });
    });
    return shuffle(deck);
}

export default function MemoryGame({ pairCount = 8, onGameOver }) {
    const [deck, setDeck] = useState(() => generateDeck(pairCount));
    const [flipped, setFlipped] = useState([]);
    const [disabled, setDisabled] = useState(false);
    const [moves, setMoves] = useState(0);
    const [matches, setMatches] = useState(0);
    const [seconds, setSeconds] = useState(0);
    const [gameOver, setGameOver] = useState(false);
    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState(
        () => Number(localStorage.getItem("memoryHighScore")) || 0
    );

    const timerRef = useRef(null);
    const startedRef = useRef(false);

    useEffect(() => () => clearInterval(timerRef.current), []);

    useEffect(() => {
        if (flipped.length !== 2) return;
        const [i, j] = flipped;
        const a = deck[i];
        const b = deck[j];
        if (!a || !b) return;

        if (a.pairId === b.pairId) {
            setDeck(prev => prev.map((c, idx) => (idx === i || idx === j ? { ...c, matched: true } : c)));
            setFlipped([]);
            setMatches(m => m + 1);
            setMoves(m => m + 1);
        } else {
            setDisabled(true);
            setMoves(m => m + 1);
            const t = setTimeout(() => {
                setFlipped([]);
                setDisabled(false);
            }, 800);
            return () => clearTimeout(t);
        }
    }, [flipped, deck]);

    useEffect(() => {
        if (deck.length > 0 && matches === deck.length / 2) {
            clearInterval(timerRef.current);
            setGameOver(true);

            const newScore = Math.max(1000 - (seconds * 5 + moves * 10), 0);
            setScore(newScore);

            if (newScore > highScore) {
                localStorage.setItem("memoryHighScore", newScore);
                setHighScore(newScore);
            }
            console.log("GAME OVER TRIGGERED:", {
                score: newScore, time: seconds,
                moves,
       
            });
            if (onGameOver) {
                onGameOver(newScore);
            }
        }
    }, [matches, deck, moves, seconds, onGameOver]);

    function handleCardClick(index) {
        if (disabled || flipped.includes(index) || deck[index].matched) return;

        if (!startedRef.current) {
            startedRef.current = true;
            timerRef.current = setInterval(() => setSeconds(s => s + 1), 1000);
        }
        setFlipped(prev => [...prev, index]);
    }

    function resetGame() {
        clearInterval(timerRef.current);
        startedRef.current = false;
        setDeck(generateDeck(pairCount));
        setFlipped([]);
        setDisabled(false);
        setMoves(0);
        setMatches(0);
        setSeconds(0);
        setGameOver(false);
        setScore(0);
    }

    // const cols = Math.sqrt(deck.length) >= 6 ? 6 : Math.sqrt(deck.length);

    return (
        <div className="memory-container">
            <h2>Memory Match</h2>

            <div className="controls">
                <div>⏱️ Time: {seconds}s</div>
                <div>🎯 Moves: {moves}</div>
                <div>✅ Matches: {matches}/{deck.length / 2}</div>
                <div>🏆 Best: {highScore}</div>
                <button onClick={resetGame}>🔄 Restart</button>
</div>
            <div className="memory-grid">
                {deck.map((card, idx) => (
                    <Card
                        key={card.uid}
                        content={card.content}
                        isFlipped={flipped.includes(idx) || card.matched}
                        onClick={() => handleCardClick(idx)}
                        matched={card.matched}
                    />
                ))}
            </div>

            {gameOver && (
                <div className="popup-overlay">
                    <div className="popup">
                        <h3>🎉 Game Complete!</h3>
                        <p>Score: {score}</p>
                        <p>⏱️ Time: {seconds}s | 🎯 Moves: {moves}</p>
                        <p>🏆 Best Score: {highScore}</p>
                        <button onClick={resetGame}>🎮 Play Again</button>
                        </div>
                </div>
            )}
        </div>
    );
}