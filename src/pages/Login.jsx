import React, { useState } from "react";
import "./Login.css";

const Login = () => {
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Login Submitted for: ${loginId}`);
  };

  return (
    <div className="login-page-wrapper">
      <div className="login-auth-card">
        {/* Left Info Panel */}
        <div className="login-left-panel">
          <div className="login-left-top">
            <h1>
              Welcome Back to <span>AgriMitra</span>
            </h1>
            <p>
              Access the latest agricultural information, manage your farm and
              grow better!
            </p>
          </div>

          <div className="login-farmer-photo-box">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP2SLVfuQ_6CcqOUWyBDSwaVE62NbznuvX39E-lNc0-w&s=10"
              alt="Indian Farmer in Field"
            />
          </div>

          <div className="login-left-bottom">
            <ul className="login-feature-list">
              <li>🌱 Expert Farming Tips</li>
              <li>📊 Farm Management Tools</li>
              <li>🏛️ Government Schemes</li>
              <li>🌾 Crop &amp; Market Information</li>
              <li>🤝 Better Future for Farmers</li>
            </ul>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="login-right-panel">
          <div className="login-form-header">
            <h2>Farmer Login</h2>
          </div>

          <form onSubmit={handleSubmit} className="login-form">
            <div className="login-form-group">
              <label htmlFor="loginId">
                Mobile Number or Email ID <span>*</span>
              </label>
              <input
                type="text"
                id="loginId"
                name="loginId"
                placeholder="Enter 10-digit mobile number or email"
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                required
              />
            </div>

            <div className="login-form-group">
              <label htmlFor="password">
                Password <span>*</span>
              </label>
              <div className="login-password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="login-toggle-btn"
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="login-form-options">
              <label className="login-checkbox-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Remember me</span>
              </label>
              <a href="#" className="login-forgot-link">
                Forgot Password?
              </a>
            </div>

            <button type="submit" className="login-submit-btn">
              Login
            </button>

            <p className="login-switch-auth">
              Don't have an account? <a href="/register">Register Here</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;

