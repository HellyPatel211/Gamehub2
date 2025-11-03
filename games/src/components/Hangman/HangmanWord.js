import React from 'react';
export default function HangmanWord({ wordToGuess, guessedLetters }) {
    return(
        <div style={{
            display: 'flex',
            gap: '.25em',
            fontSize: '4em',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            fontFamily: 'monospace',
            justifyContent: 'center',
            marginBottom: '1em',
        }}>
            {wordToGuess.split("").map((letter,index) => (
                <span key={index} style={{borderBottom: '.1em solid black',padding: '0 .1em',color: 'white'}}>
                    <span style={{ visibility: guessedLetters.includes(letter) ? 'visible' : 'hidden' }}>{letter}</span>
                </span>
            ))}
        </div>
    );
}