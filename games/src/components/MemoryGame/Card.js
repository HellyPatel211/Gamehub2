
import React from 'react';

export default function Card({content,isFlipped,onClick,matched}){
    return(
        <button className={`mcard ${isFlipped ? "flipped" : ""} ${matched ?"matched":""}`}
        onClick={onClick}
        disabled={isFlipped || matched}
        aria-pressed={isFlipped}
        >
            <div className="mcard-inner">
                <div className="mcard-front">{content}</div>
                <div className="mcard-back">❓</div>
            </div>
        </button>
    );
}