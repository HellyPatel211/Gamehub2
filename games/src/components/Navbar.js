import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Home, User, LogOut } from "lucide-react";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar-container">
      <div className="navbar-left">
        <Link to="/home" className="logo">
          🎮 GameHub
        </Link>
      </div>

      <div className="navbar-right">
        <Link to="/home" className="nav-link">
          <Home size={18} />
          <span>Home</span>
        </Link>

        <Link to="/profile" className="nav-link">
          <User size={18} />
          <span>Profile</span>
        </Link>

        <button className="logout-btn" onClick={handleLogout}>
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </nav>
  );
}
