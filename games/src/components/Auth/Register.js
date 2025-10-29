import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import './Auth.css';

export default function Register() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:5000/api/users/register", { 
                username, 
                email, 
                password 
            });
            navigate("/login");
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed");
        }
    };

    return (
        <div className="login-container">
            <div className="pixel-decoration"></div>
            <div className="pixel-decoration"></div>
            <div className="pixel-decoration"></div>
            
            <div className="auth-card">
                <h2>REGISTER</h2>
                <p className="auth-subtitle">Create your account to get started</p>
                
                {error && <div className="error-message">{error}</div>}
                
                <form className="form-container" onSubmit={handleRegister}>
                    <div className="uiverse-pixel-input-wrapper">
                        <label className="uiverse-pixel-label">USERNAME</label>
                        <input 
                            className="uiverse-pixel-input" 
                            type="text" 
                            placeholder="Choose a username" 
                            value={username} 
                            onChange={(e) => setUsername(e.target.value)} 
                            required 
                        />
                    </div>
                    
                    <div className="uiverse-pixel-input-wrapper">
                        <label className="uiverse-pixel-label">EMAIL</label>
                        <input 
                            className="uiverse-pixel-input" 
                            type="email" 
                            placeholder="Enter your email" 
                            value={email} 
                            onChange={(e) => setEmail(e.target.value)} 
                            required 
                        />
                    </div>
                    
                    <div className="uiverse-pixel-input-wrapper">
                        <label className="uiverse-pixel-label">PASSWORD</label>
                        <input 
                            className="uiverse-pixel-input" 
                            type="password" 
                            placeholder="Create a password" 
                            value={password} 
                            onChange={(e) => setPassword(e.target.value)} 
                            required 
                        />
                    </div>
                    
                    <button className="login-button" type="submit">
                        <span className="login-span">REGISTER</span>
                    </button>
                </form>
                
                <div className="auth-link">
                    Already have an account? <span onClick={() => navigate("/login")}>Login here</span>
                </div>
            </div>
        </div>
    );
}