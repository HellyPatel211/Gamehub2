import React from 'react';

export default function HangmanDrawing({ incorrectGuesses }) {
    return (
        <svg height="220" width="220" style={{ margin: '0 auto', display: 'block' }}>
            {/* Base */}
            <line x1="30" y1="200" x2="190" y2="200" stroke="#60a5fa" strokeWidth="5" strokeLinecap="round" />
            
            {/* Pole */}
            <line x1="70" y1="200" x2="70" y2="30" stroke="#60a5fa" strokeWidth="5" strokeLinecap="round" />
            
            {/* Top Bar */}
            <line x1="70" y1="30" x2="140" y2="30" stroke="#60a5fa" strokeWidth="5" strokeLinecap="round" />
            
            {/* Rope */}
            <line x1="140" y1="30" x2="140" y2="50" stroke="#60a5fa" strokeWidth="3" strokeLinecap="round" />
            
            {/* Head */}
            {incorrectGuesses > 0 && (
                <circle 
                    cx="140" 
                    cy="65" 
                    r="15" 
                    stroke="#f87171" 
                    strokeWidth="4" 
                    fill="none"
                >
                    <animate 
                        attributeName="r" 
                        values="0;15" 
                        dur="0.3s" 
                        fill="freeze" 
                    />
                </circle>
            )}
            
            {/* Body */}
            {incorrectGuesses > 1 && (
                <line 
                    x1="140" 
                    y1="80" 
                    x2="140" 
                    y2="130" 
                    stroke="#f87171" 
                    strokeWidth="4" 
                    strokeLinecap="round"
                >
                    <animate 
                        attributeName="y2" 
                        values="80;130" 
                        dur="0.3s" 
                        fill="freeze" 
                    />
                </line>
            )}
            
            {/* Left Arm */}
            {incorrectGuesses > 2 && (
                <line 
                    x1="140" 
                    y1="90" 
                    x2="115" 
                    y2="110" 
                    stroke="#f87171" 
                    strokeWidth="4" 
                    strokeLinecap="round"
                >
                    <animate 
                        attributeName="x2" 
                        values="140;115" 
                        dur="0.3s" 
                        fill="freeze" 
                    />
                    <animate 
                        attributeName="y2" 
                        values="90;110" 
                        dur="0.3s" 
                        fill="freeze" 
                    />
                </line>
            )}
            
            {/* Right Arm */}
            {incorrectGuesses > 3 && (
                <line 
                    x1="140" 
                    y1="90" 
                    x2="165" 
                    y2="110" 
                    stroke="#f87171" 
                    strokeWidth="4" 
                    strokeLinecap="round"
                >
                    <animate 
                        attributeName="x2" 
                        values="140;165" 
                        dur="0.3s" 
                        fill="freeze" 
                    />
                    <animate 
                        attributeName="y2" 
                        values="90;110" 
                        dur="0.3s" 
                        fill="freeze" 
                    />
                </line>
            )}
            
            {/* Left Leg */}
            {incorrectGuesses > 4 && (
                <line 
                    x1="140" 
                    y1="130" 
                    x2="120" 
                    y2="165" 
                    stroke="#f87171" 
                    strokeWidth="4" 
                    strokeLinecap="round"
                >
                    <animate 
                        attributeName="x2" 
                        values="140;120" 
                        dur="0.3s" 
                        fill="freeze" 
                    />
                    <animate 
                        attributeName="y2" 
                        values="130;165" 
                        dur="0.3s" 
                        fill="freeze" 
                    />
                </line>
            )}
            
            {/* Right Leg */}
            {incorrectGuesses > 5 && (
                <line 
                    x1="140" 
                    y1="130" 
                    x2="160" 
                    y2="165" 
                    stroke="#f87171" 
                    strokeWidth="4" 
                    strokeLinecap="round"
                >
                    <animate 
                        attributeName="x2" 
                        values="140;160" 
                        dur="0.3s" 
                        fill="freeze" 
                    />
                    <animate 
                        attributeName="y2" 
                        values="130;165" 
                        dur="0.3s" 
                        fill="freeze" 
                    />
                </line>
            )}
        </svg>
    );
}