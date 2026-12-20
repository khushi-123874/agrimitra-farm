import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="main-navbar">
      <Link to="/" className="brand" onClick={closeMenu}>
        <svg className="logo" viewBox="0 0 64 64" aria-label="AgriMitra logo">
          <path d="M7 40C7 21 18 10 43 7C43 25 31 36 13 39Z" fill="#77a936" />
          <path d="M12 36Q23 20 39 12" fill="none" stroke="#e8f3d3" strokeWidth="2.5" />
          <path d="M8 47Q27 54 53 39" fill="none" stroke="#397a35" strokeWidth="4" strokeLinecap="round" />
          <path d="M21 42V34H27V42M31 42V27H37V42M41 42V20H47V42" fill="#397a35" />
          <path d="M48 23L56 15M50 15H56V21" fill="none" stroke="#397a35" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <span>
          <strong>AgriMitra</strong>
          <small>Your Farming Partner</small>
        </span>
      </Link>

      <button
        id="menuBtn"
        className="menu-btn"
        aria-label="Open menu"
        aria-expanded={menuOpen}
        onClick={toggleMenu}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <nav id="nav" className={menuOpen ? 'open active show' : ''}>
        <Link to="/" onClick={closeMenu}>Home</Link>
        <a href="/#how-it-works" onClick={closeMenu}>How It Works</a>
        <a href="/#roadmap" onClick={closeMenu}>Features</a>
        <Link to="/weather" onClick={closeMenu}>Weather</Link>
        <Link to="/mandi-prices" onClick={closeMenu}>Mandi Prices</Link>
        <Link to="/schemes" onClick={closeMenu}>Government Schemes</Link>
        <Link to="/about" onClick={closeMenu}>About Us</Link>
        <Link to="/register" className="nav-start" onClick={closeMenu}>Get Started</Link>
        <Link to="/login" onClick={closeMenu}>Log In</Link>
        <Link to="/register" onClick={closeMenu}>Register</Link>
      </nav>
    </header>
  );
}

export default Navbar;