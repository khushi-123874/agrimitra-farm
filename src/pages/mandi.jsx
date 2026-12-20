import React, { useState, useRef } from "react";
import "./mandi.css";

// Sample APMC Mandi Dataset
const MANDI_DATA = [
  { mandi: "Azadpur APMC", city: "Azadpur", state: "Delhi", commodity: "Potato (Aloo)", min: 1350, max: 1850, modal: 1620, trend: "+4.2%", up: true },
  { mandi: "Azadpur APMC", city: "Azadpur", state: "Delhi", commodity: "Onion (Pyaj)", min: 1900, max: 2550, modal: 2280, trend: "+2.8%", up: true },
  { mandi: "Lasalgaon / Nashik APMC", city: "Nashik", state: "Maharashtra", commodity: "Onion (Red Pyaj)", min: 1850, max: 2480, modal: 2190, trend: "+5.1%", up: true },
  { mandi: "Nashik APMC", city: "Nashik", state: "Maharashtra", commodity: "Potato (Aloo)", min: 1400, max: 1780, modal: 1600, trend: "-1.1%", up: false },
  { mandi: "Pune Gultekdi Market", city: "Pune", state: "Maharashtra", commodity: "Tomato (Tamatar)", min: 1200, max: 1750, modal: 1500, trend: "+6.4%", up: true },
  { mandi: "Pune Gultekdi Market", city: "Pune", state: "Maharashtra", commodity: "Green Chilli & Veg", min: 2400, max: 3200, modal: 2850, trend: "+1.9%", up: true },
  { mandi: "Indore Laxmibai Mandi", city: "Indore", state: "Madhya Pradesh", commodity: "Wheat (Lokwan Gehun)", min: 2480, max: 2790, modal: 2640, trend: "+1.5%", up: true },
  { mandi: "Indore APMC", city: "Indore", state: "Madhya Pradesh", commodity: "Soybean / Paddy", min: 4350, max: 4720, modal: 4540, trend: "-0.8%", up: false },
  { mandi: "Jaipur Muhana Mandi", city: "Jaipur", state: "Rajasthan", commodity: "Mustard (Sarson)", min: 5450, max: 5920, modal: 5710, trend: "+3.3%", up: true },
  { mandi: "Jaipur Muhana Mandi", city: "Jaipur", state: "Rajasthan", commodity: "Chana Dalhan", min: 5800, max: 6250, modal: 6040, trend: "+2.1%", up: true },
  { mandi: "Bangalore Binny Mill APMC", city: "Bangalore", state: "Karnataka", commodity: "Banana (Yelakki)", min: 2800, max: 3600, modal: 3250, trend: "+3.0%", up: true },
  { mandi: "Bangalore APMC", city: "Bangalore", state: "Karnataka", commodity: "Dry Chilli & Spices", min: 13500, max: 16800, modal: 15200, trend: "+4.7%", up: true },
  { mandi: "Katihar Gulabbagh Mandi", city: "Katihar", state: "Bihar", commodity: "Maize (Makka) & Paddy", min: 2150, max: 2420, modal: 2310, trend: "+2.4%", up: true },
];

const POPULAR_CITIES = ["Azadpur", "Pune", "Nashik", "Indore", "Jaipur", "Bangalore"];

const CROP_CIRCLES = [
  {
    city: "Nashik",
    crop: "Onion",
    tag: "Azadpur • Nashik",
    title: "Aloo & Pyaj Mandi",
    sub: "Potato & Onion Hub",
    img1: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=400&q=80",
    alt1: "Aloo Potato",
    img2: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=400&q=80",
    alt2: "Pyaj Onion",
  },
  {
    city: "Indore",
    crop: "Wheat",
    tag: "Indore • Karnal",
    title: "Gehun & Dhan Mandi",
    sub: "Grains & Cereals",
    img1: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=400&q=80",
    alt1: "Gehun Wheat",
    img2: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&q=80",
    alt2: "Dhan Rice",
  },
  {
    city: "Pune",
    crop: "Tomato",
    tag: "Pune • Kolar",
    title: "Sabzi & Tamatar Mandi",
    sub: "Fresh Daily Vegetables",
    img1: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400&q=80",
    alt1: "Tamatar Tomato",
    img2: "https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?auto=format&fit=crop&w=400&q=80",
    alt2: "Fresh Vegetables",
  },
  {
    city: "Jaipur",
    crop: "Mustard",
    tag: "Jaipur • Latur",
    title: "Sarson & Dalhan Mandi",
    sub: "Oilseeds & Pulses",
    img1: "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=400&q=80",
    alt1: "Sarson Mustard",
    img2: "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=400&q=80",
    alt2: "Pulses Dal",
  },
  {
    city: "Bangalore",
    crop: "Banana",
    tag: "Bangalore • Guntur",
    title: "Phal & Masale Mandi",
    sub: "Horticulture & Spices",
    img1: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=400&q=80",
    alt1: "Fruits",
    img2: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=400&q=80",
    alt2: "Spices",
  },
];

const Mandi = () => {
  const [activeMode, setActiveMode] = useState("both");
  const [locationQuery, setLocationQuery] = useState("");
  const [commodityQuery, setCommodityQuery] = useState("");
  const [stateQuery, setStateQuery] = useState("");
  const [dateFilter, setDateFilter] = useState("latest");
  const [activePill, setActivePill] = useState("");

  const resultsRef = useRef(null);

  // Dynamic Filter Logic
  const locQ = locationQuery.trim().toLowerCase();
  const cropQ = commodityQuery.trim().toLowerCase();
  const stateQ = stateQuery.trim().toLowerCase();

  const filteredData = MANDI_DATA.filter((row) => {
    const matchLoc =
      locQ.length < 2 ||
      (activeMode === "city" && row.city.toLowerCase().includes(locQ)) ||
      (activeMode === "mandi" && row.mandi.toLowerCase().includes(locQ)) ||
      (activeMode === "both" &&
        (row.city.toLowerCase().includes(locQ) || row.mandi.toLowerCase().includes(locQ)));

    const matchCrop = !cropQ || row.commodity.toLowerCase().includes(cropQ);
    const matchState = !stateQ || row.state.toLowerCase().includes(stateQ);

    return matchLoc && matchCrop && matchState;
  });

  const isFiltered = locQ.length >= 2 || Boolean(cropQ) || Boolean(stateQ);

  const scrollToResults = () => {
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    scrollToResults();
  };

  const handlePillClick = (city) => {
    setActivePill(city);
    setLocationQuery(city);
    setCommodityQuery("");
    setStateQuery("");
    scrollToResults();
  };

  const handleCircleClick = (city, crop) => {
    setActivePill("");
    setLocationQuery(city);
    setCommodityQuery(crop);
    setStateQuery("");
    scrollToResults();
  };

  const getLocLabelAndPlaceholder = () => {
    if (activeMode === "city") {
      return { label: "City name", placeholder: "Search city (e.g. Pune)..." };
    }
    if (activeMode === "mandi") {
      return { label: "Mandi name", placeholder: "Search mandi (e.g. Azadpur APMC)..." };
    }
    return { label: "City or mandi name", placeholder: "Search city or mandi..." };
  };

  const { label: locLabel, placeholder: locPlaceholder } = getLocLabelAndPlaceholder();

  return (
    <div className="mandi-page">
      <div className="page-wrapper">
        {/* Top Header */}
        <header className="top-bar">
          <div className="brand-title">
            <h1>AgriMitra Mandi Prices</h1>
            <p>Today's crop prices from APMC mandis across India</p>
          </div>
        </header>

        {/* Main Search Panel */}
        <section className="search-card">
          <span className="search-by-label">Search by</span>

          <div className="search-tabs" role="tablist">
            <button
              type="button"
              className={`tab-btn ${activeMode === "both" ? "active" : ""}`}
              onClick={() => setActiveMode("both")}
            >
              City &amp; mandi
            </button>
            <button
              type="button"
              className={`tab-btn ${activeMode === "city" ? "active" : ""}`}
              onClick={() => setActiveMode("city")}
            >
              City
            </button>
            <button
              type="button"
              className={`tab-btn ${activeMode === "mandi" ? "active" : ""}`}
              onClick={() => setActiveMode("mandi")}
            >
              Mandi
            </button>
          </div>

          <form onSubmit={handleSubmit} className="search-fields">
            <div className="field-group">
              <label htmlFor="locationInput">{locLabel}</label>
              <div className="input-wrap">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <input
                  type="text"
                  id="locationInput"
                  className="field-input has-icon"
                  placeholder={locPlaceholder}
                  autoComplete="off"
                  value={locationQuery}
                  onChange={(e) => {
                    setLocationQuery(e.target.value);
                    setActivePill("");
                  }}
                />
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="commodityInput">
                Commodity <span className="opt">(optional)</span>
              </label>
              <input
                type="text"
                id="commodityInput"
                className="field-input"
                placeholder="e.g. Onion"
                autoComplete="off"
                value={commodityQuery}
                onChange={(e) => setCommodityQuery(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label htmlFor="stateInput">
                State <span className="opt">(optional)</span>
              </label>
              <input
                type="text"
                id="stateInput"
                className="field-input"
                placeholder="e.g. Maharashtra"
                autoComplete="off"
                value={stateQuery}
                onChange={(e) => setStateQuery(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label htmlFor="dateSelect">Date</label>
              <select
                id="dateSelect"
                className="field-select"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
              >
                <option value="latest">Latest available</option>
                <option value="today">Today (01 Dec 2026)</option>
                <option value="yesterday">Yesterday (30 Nov 2026)</option>
              </select>
            </div>

            <button type="submit" className="search-submit-btn">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <span>Search</span>
            </button>
          </form>

          {/* Popular Quick Pills */}
          <div className="popular-row">
            <span className="pop-title">Popular:</span>
            {POPULAR_CITIES.map((city) => (
              <button
                key={city}
                type="button"
                className={`pill-btn ${activePill === city ? "active-pill" : ""}`}
                onClick={() => handlePillClick(city)}
              >
                {city}
              </button>
            ))}
          </div>

          <p className="helper-hint" style={{ color: locQ.length === 1 ? "#b45309" : "#526071" }}>
            {locQ.length === 1
              ? "Please type at least 2 letters of a city or mandi name."
              : "Type at least 2 letters of a city or mandi name."}
          </p>
        </section>

        {/* 5 Grouped Mandi Circles */}
        <section className="mandi-circles-section" aria-label="Grouped Mandi Commodities">
          <div className="section-header-inline">
            <h2>Major Mandi Crop Groups</h2>
            <span>Click any circle to load live mandi rates</span>
          </div>

          <div className="circles-showcase">
            {CROP_CIRCLES.map((item) => (
              <div
                key={item.title}
                className="mandi-circle-card"
                onClick={() => handleCircleClick(item.city, item.crop)}
              >
                <div className="circle-orb">
                  <img src={item.img1} alt={item.alt1} />
                  <img src={item.img2} alt={item.alt2} />
                  <span className="orb-center-tag">{item.tag}</span>
                </div>
                <div className="circle-title">{item.title}</div>
                <div className="circle-sub">{item.sub}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Live Mandi Price Results Table */}
        <section className="results-section" ref={resultsRef}>
          <div className="results-header">
            <h3>
              {isFiltered
                ? `Filtered APMC Mandi Rates (${filteredData.length} results)`
                : "Today's APMC Mandi Rates (₹ / Quintal)"}
            </h3>
            <span className="live-badge">
              <span className="live-dot"></span>
              <span>AGMARKNET / e-NAM Synced</span>
            </span>
          </div>

          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Mandi &amp; City</th>
                  <th>State</th>
                  <th>Commodity</th>
                  <th>Min Price</th>
                  <th>Max Price</th>
                  <th>Modal Price</th>
                  <th>24h Trend</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.length === 0 ? (
                  <tr>
                    <td colSpan="7" style={{ textAlign: "center", padding: "24px", color: "#526071" }}>
                      No matching APMC records found for this filter. Try searching{" "}
                      <strong>Azadpur</strong>, <strong>Nashik</strong>, <strong>Pune</strong>,{" "}
                      <strong>Indore</strong>, <strong>Jaipur</strong>, or <strong>Katihar</strong>.
                    </td>
                  </tr>
                ) : (
                  filteredData.map((item, idx) => (
                    <tr key={`${item.mandi}-${item.commodity}-${idx}`}>
                      <td>
                        <strong>{item.mandi}</strong>
                        <br />
                        <small style={{ color: "#526071" }}>{item.city}</small>
                      </td>
                      <td>{item.state}</td>
                      <td>
                        <strong>{item.commodity}</strong>
                      </td>
                      <td>₹{item.min.toLocaleString("en-IN")}</td>
                      <td>₹{item.max.toLocaleString("en-IN")}</td>
                      <td className="price-modal">₹{item.modal.toLocaleString("en-IN")} / Qtl</td>
                      <td className={item.up ? "trend-up" : "trend-down"}>
                        {item.up ? "▲" : "▼"} {item.trend}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Process Guide */}
        <section className="process-section">
          <h2>How to Check Mandi Prices Anywhere in India (Step-by-Step Process)</h2>
          <p>
            Follow this 4-step workflow to verify real-time APMC wholesale rates before selling your
            harvest:
          </p>

          <div className="process-grid">
            <div className="step-card">
              <div className="step-num">1</div>
              <h4>Select Search Mode</h4>
              <p>
                Choose <strong>City &amp; mandi</strong>, <strong>City</strong>, or{" "}
                <strong>Mandi</strong> above, and enter at least 2 letters of your nearest APMC
                market.
              </p>
            </div>

            <div className="step-card">
              <div className="step-num">2</div>
              <h4>Filter Crop &amp; State</h4>
              <p>
                Optionally type your crop (e.g., <em>Aloo, Pyaj, Wheat, Tomato</em>) or click one of
                the 5 circular crop hubs to filter instantly.
              </p>
            </div>

            <div className="step-card">
              <div className="step-num">3</div>
              <h4>Compare Min, Max &amp; Modal</h4>
              <p>
                Check the <strong>Modal Price</strong> (most common trading rate per 100 kg Quintal)
                across nearby mandis to pick the highest-paying market.
              </p>
            </div>

            <div className="step-card">
              <div className="step-num">4</div>
              <h4>Verify Official e-NAM / Agmarknet</h4>
              <p>
                Cross-check arrival volume and generate an e-gate pass via official portals or call
                the Kisan Call Centre at <strong>1800-180-1551</strong>.
              </p>
            </div>
          </div>

          <div className="official-links">
            <span>Official Verification Portals:</span>
            <a href="https://agmarknet.gov.in/" target="_blank" rel="noopener noreferrer">
              AGMARKNET Portal ↗
            </a>
            <a href="https://enam.gov.in/web/" target="_blank" rel="noopener noreferrer">
              e-NAM National Market ↗
            </a>
            <a href="https://farmer.gov.in/" target="_blank" rel="noopener noreferrer">
              mKisan Farmer Portal ↗
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Mandi;
