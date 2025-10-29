import React, { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import "./Profile.css";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUser(decoded);
        fetchUserStats(decoded.id || decoded.userId);
      } catch (err) {
        console.error("Invalid token:", err);
        setLoading(false);
      }
    } else {
      setLoading(false);
    }
  }, []);

  const fetchUserStats = async (userId) => {
    try {
      const res = await fetch(`http://localhost:5000/api/scores/user/${userId}`);
      const data = await res.json();
      setScores(data);
    } catch (err) {
      console.error("Error fetching scores:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="profile-loading">Loading your profile...</p>;
  if (!user) return <p className="profile-error">You are not logged in.</p>;

  const totalGames = scores.length;
  const totalScore = scores.reduce((sum, s) => sum + (s.score || 0), 0);
  const bestScore = Math.max(...scores.map((s) => s.score || 0), 0);

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>👤 {user.username || "Player"}</h2>
        <p>Email: {user.email || "N/A"}</p>
        <hr />
        <div className="stats">
          <div className="stat-box">
            <h3>{totalGames}</h3>
            <p>Games Played</p>
          </div>
          <div className="stat-box">
            <h3>{bestScore}</h3>
            <p>Highest Score</p>
          </div>
          <div className="stat-box">
            <h3>{totalScore}</h3>
            <p>Total Points</p>
          </div>
        </div>
      </div>

      <div className="scores-section">
        <h3>Your Game Scores</h3>
        {scores.length > 0 ? (
          <table className="score-table">
            <thead>
              <tr>
                <th>Game</th>
                <th>Best Score</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {scores.map((s, i) => (
                <tr key={i}>
                  <td>{s.gameName || "Unknown"}</td>
                  <td>{s.score}</td>
                  <td>{new Date(s.updatedAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>You haven’t played any games yet.</p>
        )}
      </div>
    </div>
  );
}
