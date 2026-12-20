import React, { useState } from "react";
import "./register.css";

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    size: "",
    unit: "",
    address: "",
    state: "",
    district: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });

  const [message, setMessage] = useState({ text: "", color: "" });

  const handleChange = (e) => {
    const { id, value, type, checked, name } = e.target;
    const fieldName = id || name;

    setFormData((prev) => ({
      ...prev,
      [fieldName]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setMessage({
        text: "Passwords do not match.",
        color: "red",
      });
      return;
    }

    setMessage({
      text: "Form validated successfully! Demo only.",
      color: "#174c2c",
    });
  };

  return (
    <section className="registration">
      {/* Left side: AgriMitra features */}
      <div className="info">
        <div className="intro">
          <h2>
            Join <span>AgriMitra</span>
            <br />
            as a Farmer
          </h2>
          <p>
            Get the latest agricultural information, manage your farm and grow
            better!
          </p>
        </div>

        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP2SLVfuQ_6CcqOUWyBDSwaVE62NbznuvX39E-lNc0-w&s=10"
          alt="Farmer standing in a green field"
          className="farmer-photo"
        />

        <div className="features">
          <ul>
            <li>🌱 Expert Farming Tips</li>
            <li>📊 Farm Management Tools</li>
            <li>🏛️ Government Schemes</li>
            <li>🌾 Crop &amp; Market Information</li>
            <li>🤝 Better Future for Farmers</li>
          </ul>
        </div>
      </div>

      {/* Right side: Registration form */}
      <div className="form-panel">
        <div className="form-heading">
          <h1>Farmer Registration</h1>
        </div>

        <form id="farmerForm" onSubmit={handleSubmit}>
          <div className="fields">
            <div>
              <label htmlFor="name">Full Name *</label>
              <input
                id="name"
                type="text"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label htmlFor="mobile">Mobile Number *</label>
              <input
                id="mobile"
                type="tel"
                pattern="[0-9]{10}"
                placeholder="Enter 10-digit number"
                value={formData.mobile}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label htmlFor="email">Email ID (Optional)</label>
              <input
                id="email"
                type="email"
                placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="size">Farm Size *</label>
              <div className="farm-size">
                <input
                  id="size"
                  type="number"
                  min="0.01"
                  step="any"
                  placeholder="Size"
                  value={formData.size}
                  onChange={handleChange}
                  required
                />
                <select
                  name="unit"
                  aria-label="Land unit"
                  value={formData.unit}
                  onChange={handleChange}
                  required
                >
                  <option value="">Unit</option>
                  <option value="Acre">Acre</option>
                  <option value="Bigha">Bigha</option>
                  <option value="Katta">Katta</option>
                  <option value="Hectare">Hectare</option>
                  <option value="Decimal">Decimal</option>
                </select>
              </div>
            </div>

            <div className="full">
              <label htmlFor="address">Address *</label>
              <textarea
                id="address"
                rows="2"
                placeholder="Enter village and address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label htmlFor="state">State *</label>
              <input
                id="state"
                type="text"
                placeholder="Enter state"
                value={formData.state}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label htmlFor="district">District *</label>
              <input
                id="district"
                type="text"
                placeholder="Enter district"
                value={formData.district}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label htmlFor="password">Password *</label>
              <input
                id="password"
                type="password"
                minLength="8"
                placeholder="Create password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <label htmlFor="confirmPassword">Confirm Password *</label>
              <input
                id="confirmPassword"
                type="password"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <label className="terms">
            <input
              type="checkbox"
              name="terms"
              checked={formData.terms}
              onChange={handleChange}
              required
            />
            I agree to the Terms &amp; Conditions and Privacy Policy
          </label>

          <button type="submit">Register</button>

          {message.text && (
            <p id="message" role="status" style={{ color: message.color }}>
              {message.text}
            </p>
          )}

          <p className="login">
            Already have an account? <a href="/login">Login Here</a>
          </p>
        </form>
      </div>
    </section>
  );
};

export default Register;
