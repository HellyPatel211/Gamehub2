//MAIN FILE FOR MANAGING HANGMAN GAME
import React, { useCallback, useEffect, useState } from 'react';
import HangmanKeyboard from './HangmanKeyboard.js';
import HangmanWord from './HangmanWord.js';
import HangmanDrawing from './HangmanDrawing.js';
import { Words } from './words.js';
import './Hangman.css';

export default function Hang_man({ onGameOver }) {
    const [wordToGuess, setWordToGuess] = useState("");//words to guess
    const [guessedLetters, setGuessedLetters] = useState([]);//letters guessed by the user
    const [incorrectGuesses, setIncorrectGuesses] = useState(0);//number of incorrect guesses
    const [gameStatus, setGameStatus] = useState("playing"); // game status: playing, won, lost
    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState(0);

    const maxIncorrectGuesses = 6;

    const isWinner = wordToGuess && wordToGuess.split('').every(letter => guessedLetters.includes(letter));
    const isLoser = wordToGuess && incorrectGuesses >= maxIncorrectGuesses;



    const handleGuess = (letter) => {
        const normalizedLetter = letter.toUpperCase();
        if (gameStatus !== "playing" || guessedLetters.includes(normalizedLetter) || isLoser || isWinner) {
            return;
        }

        setGuessedLetters(prevGuessedLetters => [...prevGuessedLetters, normalizedLetter]);
        if (wordToGuess.includes(normalizedLetter)) {
            setScore((prev) => prev + 5);
        } else {
            setScore((prev) => prev - 2)
            setIncorrectGuesses(prevIncorrectGuesses => prevIncorrectGuesses + 1);
        }
    };



    useEffect(() => {
        if (wordToGuess === '') {
            const randomWord = Words[Math.floor(Math.random() * Words.length)];
            setWordToGuess(randomWord.toUpperCase());
        }
    }, [wordToGuess]);


    useEffect(() => {
        const handler = (e) => {
            const key = e.key.toUpperCase();
            if (key.length === 1 && key >= 'A' && key <= 'Z') {
                e.preventDefault();
                handleGuess(key);
            }
        };
        document.addEventListener("keydown", handler);
        return () => {
            document.removeEventListener('keydown', handler);
        };
    }, [handleGuess]);


    useEffect(() => {
        if(!wordToGuess) return;
        if (isWinner && gameStatus === "playing") {
            setGameStatus("won");

            let finalScore = score;
            if (incorrectGuesses === 0){
                finalScore +=10
                setScore(finalScore);
            }
            if(onGameOver){
                onGameOver(finalScore);
            }
            // setHighScore(prev => Math.max(prev, score));
        } else if (isLoser) {
            setGameStatus("lost");
            if(onGameOver){
                onGameOver(score);
            }
            // setHighScore(prev => Math.max(prev, score));
        }
    }, [isWinner, isLoser, score, onGameOver]);


    return (
        <div className="hangman-container">
            <h1>Hangman Game</h1>

            <HangmanWord wordToGuess={wordToGuess} guessedLetters={guessedLetters} />

            <p id='mess-1'>Incorrect Gusses: {incorrectGuesses}</p>

            {wordToGuess && isWinner && (<p id='mess-2'>Congratulations! 😎 You guessed the word: {wordToGuess}</p>)}
            {wordToGuess && isLoser && (<p id='mess-3'>Game Over! 😔 The word was: {wordToGuess}</p>)}
            <HangmanDrawing incorrectGuesses={incorrectGuesses} />
            <HangmanKeyboard
                guessedLetters={guessedLetters}
                onLetterClick={handleGuess}
                disabled={(!wordToGuess) || gameStatus !== "playing"} />

            {(gameStatus === "won" || gameStatus === "lost") && (
                <button className='btn-hangman' onClick={() => {
                    setGuessedLetters([]);
                    setIncorrectGuesses(0);
                    setScore(0);
                    setGameStatus("playing");
                    const randomWord = Words[Math.floor(Math.random() * Words.length)];
                    setWordToGuess(randomWord.toUpperCase());
                }}> Play Again </button>
            )}
        </div>
    );
}
