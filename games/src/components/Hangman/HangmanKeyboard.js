import React from 'react';
import './Hangman.css'; 

const alphabet = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];

export default function HangmanKeyboard({ guessedLetters, onLetterClick, disabled = false }) {
    // Split alphabet into two rows of 13 letters each
    const firstRow = alphabet.slice(0, 13);  // A-M
    const secondRow = alphabet.slice(13, 26); // N-Z

    return (
        <div className="keyboard-container">
            <div className="keyboard-row">
                {firstRow.map(letter => {
                    const isActive = guessedLetters.includes(letter);
                    return (
                        <button 
                            className="btn-keyboard" 
                            key={letter} 
                            onClick={() => onLetterClick(letter)}
                            disabled={isActive || disabled}
                        >
                            {letter}
                        </button>
                    );
                })}
            </div>
            <div className="keyboard-row">
                {secondRow.map(letter => {
                    const isActive = guessedLetters.includes(letter);
                    return (
                        <button 
                            className="btn-keyboard" 
                            key={letter} 
                            onClick={() => onLetterClick(letter)}
                            disabled={isActive || disabled}
                        >
                            {letter}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}