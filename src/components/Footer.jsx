import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer bg-dark-green">
      <div className="container">
        <div className="footer-cta">
          <div className="footer-logo">
            <i className="fa-solid fa-seedling"></i> <strong>AgriMitra</strong>
            <span>YOUR FARMING PARTNER</span>
          </div>
          <h2>Ready to grow smarter?</h2>
          <p>
            Join thousands of farmers accessing real-time weather, live mandi rates, and verified government schemes every season.
          </p>
          <div className="footer-cta-btns">
            <Link to="/register" className="btn-primary">
              Get Started Free <i className="fa-solid fa-arrow-right"></i>
            </Link>
            <Link to="/about" className="btn-glass">
              Learn About Us
            </Link>
          </div>
        </div>

        <hr className="footer-divider" />

        <div className="footer-grid">
          <div>
            <h4>AgriMitra</h4>
            <p className="footer-about">
              Smart Agriculture Information &amp; Farm Management Platform empowering Indian farmers with data-driven decisions.
            </p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/#problem">The Problem</a></li>
              <li><a href="/#solution">Our Solution</a></li>
              <li><a href="/#how-it-works">How It Works</a></li>
              <li><a href="/#roadmap">Roadmap</a></li>
            </ul>
          </div>
          <div>
            <h4>Farmer Services</h4>
            <ul>
              <li><Link to="/weather">Weather Forecast</Link></li>
              <li><Link to="/mandi-prices">Live Mandi Prices</Link></li>
              <li><Link to="/schemes">Government Schemes</Link></li>
              <li><a href="/#voices">Farmer Feedback</a></li>
            </ul>
          </div>
          <div>
            <h4>Support &amp; Helpline</h4>
            <ul>
              <li><i className="fa-solid fa-phone"></i> Kisan Call Center: 1800-180-1551</li>
              <li><i className="fa-solid fa-envelope"></i> support@agrimitra.in</li>
              <li><i className="fa-solid fa-location-dot"></i> Bihar, India</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 AgriMitra. All Rights Reserved. Built for Smart Farming.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;