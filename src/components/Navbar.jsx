import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">🤖 AI Interview Coach</Link>
      </div>

      <button
        className={`nav-toggle ${open ? "open" : ""}`}
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle menu"
      >
        <span className="hamburger" />
      </button>

      <div className={`nav-links ${open ? "open" : ""}`}>
        <Link to="/">Home</Link>
        <Link to="/setup">Setup</Link>
        <Link to="/interview">Interview</Link>
        <Link to="/resume">Resume</Link>
        <Link to="/result">Result</Link>

        <Link to="/login" className="login-btn">Login</Link>
      </div>
    </nav>
  );
}

export default Navbar;