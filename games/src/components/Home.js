import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';
export default function Home() {
    const [games, setGames] = useState([]);
    

    useEffect(() => {
        // We are no longer sending the token for this public route
        fetch("http://localhost:5000/api/games")
            .then(res => res.json())
            .then(data => {
                if (data.message) { // Check for an error message from the server
                    console.error("Server error:", data.message);
                    return;
                }
                setGames(data);
            })
            .catch(err => console.error("Fetch error:", err));
    }, []);

    return (
        <div className="container">
            <h1 className='home'>Featured Games</h1>
            <div className='main'>
                {games.map((game) => {
                    console.log("Game image URL:", game.image);
                    return(
                    <div key={game._id} className="card">
                        <Link to={`/game/${game._id}`}>
                            <img src={game.image} alt={game.name} />
                            <span className="game-name">{game.name}</span>
                        </Link>
                    </div>
                    )
                })}
            </div>
        </div>
    )
}

