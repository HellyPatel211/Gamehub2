import React, { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import "./Profile.css";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      setError("You are not logged in.");
      return;
    }

    try {
      const decoded = jwtDecode(token);
      fetchUserData(decoded.id || decoded.userId, token);
      fetchUserStats(decoded.id || decoded.userId, token);
    } catch (err) {
      console.error("Invalid token:", err);
      setError("Invalid or expired login session.");
      setLoading(false);
    }
  }, []);

  // ✅ Fetch user details from backend
  const fetchUserData = async (userId, token) => {
    try {
      const res = await fetch(`http://localhost:5000/api/users/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch user details");
      const data = await res.json();
      setUser(data);
    } catch (err) {
      console.error("User fetch error:", err);
      setError("Unable to fetch profile info.");
    }
  };

  // ✅ Fetch user scores from backend
  const fetchUserStats = async (userId, token) => {
    try {
      const res = await fetch(`http://localhost:5000/api/scores/user/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Failed to fetch scores");
      const data = await res.json();
      setScores(data);
    } catch (err) {
      console.error("Error fetching scores:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="profile-loading">Loading your profile...</p>;
  if (error) return <p className="profile-error">{error}</p>;

  const totalGames = scores.length;
  const totalScore = scores.reduce((sum, s) => sum + (s.score || 0), 0);
  const bestScore = Math.max(...scores.map((s) => s.score || 0), 0);

  return (
    <div className="profile-container">
      <div className="profile-card">
        <h2>👤 {user?.username || "Player"}</h2>
        <p>Email: {user?.email || "N/A"}</p>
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
