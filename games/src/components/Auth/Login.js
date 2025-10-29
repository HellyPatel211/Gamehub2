import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import './Auth.css';

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/api/users/login", {
                username, password
            });
            localStorage.setItem("token", res.data.token);
            navigate("/home");
        } catch (err) {
            setError(err.response?.data?.message || "Login failed");
        }
    };

    return (
        <div className="login-container">
            <div className="pixel-decoration"></div>
            <div className="pixel-decoration"></div>
            <div className="pixel-decoration"></div>
            
            <div className="auth-card">
                <h2>LOGIN</h2>
                <p className="auth-subtitle">Welcome back! Enter your credentials to continue</p>
                
                {error && <div className="error-message">{error}</div>}
                
                <form className="form-container" onSubmit={handleLogin}>
                    <div className="uiverse-pixel-input-wrapper">
                        <label className="uiverse-pixel-label">USERNAME</label>
                        <input 
                            className="uiverse-pixel-input" 
                            type="text" 
                            placeholder="Enter your username" 
                            value={username} 
                            onChange={(e) => setUsername(e.target.value)} 
                            required 
                        />
                    </div>
                    
                    <div className="uiverse-pixel-input-wrapper">
                        <label className="uiverse-pixel-label">PASSWORD</label>
                        <input 
                            className="uiverse-pixel-input" 
                            type="password" 
                            placeholder="Enter your password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                        />
                    </div>
                    
                    <button className="login-button" type="submit">
                        <span className="login-span">LET'S GO</span>
                    </button>
                </form>
                
                <div className="auth-link">
                    Don't have an account? <span onClick={() => navigate("/register")}>Register here</span>
                </div>
            </div>
        </div>
    );
}