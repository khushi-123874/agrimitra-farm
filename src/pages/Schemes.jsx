import React, { useState } from "react";
import "./Schemes.css";

const SCHEMES_DATA = [
  {
    id: 1,
    level: "central",
    category: "financial",
    farmerTypes: ["landowner"],
    url: "https://pmkisan.gov.in/",
    badge: "Central Scheme",
    title: "PM-KISAN Samman Nidhi",
    benefit: "₹6,000/year directly into bank account (3 installments of ₹2,000)",
    eligibility: "All landholding farmer families with cultivable land records.",
    docs: "Aadhaar Card, Land Ownership Papers (Khasra/Khatauni/7-12), NPCI-linked Bank Account.",
    steps:
      'Visit pmkisan.gov.in -> Click "New Farmer Registration" -> Enter Aadhaar & State -> Fill land details and submit (or visit CSC).',
  },
  {
    id: 2,
    level: "central",
    category: "insurance",
    farmerTypes: ["landowner", "tenant"],
    url: "https://pmfby.gov.in/",
    badge: "Central Scheme",
    title: "PM Fasal Bima Yojana (PMFBY)",
    benefit:
      "Comprehensive crop insurance against floods, drought, hailstorm & pests",
    eligibility:
      "All farmers including sharecroppers (bataidar) and tenant farmers growing notified crops.",
    docs: "Aadhaar Card, Bank Passbook, Land Record / Sowing Certificate.",
    steps:
      'Visit pmfby.gov.in -> Click "Farmer Corner" -> Register as Guest Farmer -> Select crop season (Kharif/Rabi) & upload documents.',
  },
  {
    id: 3,
    level: "state",
    category: "machinery",
    farmerTypes: ["landowner"],
    url: "https://dbtagriculture.bihar.gov.in/",
    badge: "State Scheme",
    title: "State Krishi Yantra (Farm Machinery) Subsidy",
    benefit: "40% to 80% subsidy on purchasing modern farm machinery & tractors",
    eligibility:
      "Registered farmers of the respective state with valid DBT Agriculture ID.",
    docs: "State DBT Farmer Registration ID, Land Receipt (LPC), Aadhaar, Bank Passbook.",
    steps:
      "Visit your State Agriculture DBT portal -> Select Krishi Yantrikaran -> Choose equipment & submit online application.",
  },
  {
    id: 4,
    level: "central",
    category: "soil",
    farmerTypes: ["landowner", "tenant"],
    url: "https://soilhealth.dac.gov.in/",
    badge: "Central Scheme",
    title: "Soil Health Card Scheme",
    benefit:
      "Free soil nutrient testing & crop-wise fertilizer dosage recommendation",
    eligibility: "All farmers across India can get their farm soil tested.",
    docs: "Aadhaar Card, Mobile Number, Farm Location / Khasra Number.",
    steps:
      "Contact local Krishi Vigyan Kendra (KVK) or register on soilhealth.dac.gov.in to submit soil sample and download card.",
  },
  {
    id: 5,
    level: "central",
    category: "financial",
    farmerTypes: ["landowner", "tenant"],
    url: "https://www.jansamarth.in/",
    badge: "Central Scheme",
    title: "Kisan Credit Card (KCC) via JanSamarth",
    benefit:
      "Short-term crop loan up to ₹3 Lakh at effective 4% annual interest",
    eligibility:
      "Individual/joint owner cultivators, tenant farmers, and SHGs.",
    docs: "Aadhaar Card, PAN Card, Land Records, Passport Size Photo.",
    steps:
      'Visit jansamarth.in -> Select "Agri Loan / KCC" -> Check eligibility online -> Choose bank branch & apply.',
  },
  {
    id: 6,
    level: "central",
    category: "irrigation",
    farmerTypes: ["landowner"],
    url: "https://pmksy.gov.in/",
    badge: "Central Scheme",
    title: "PM Krishi Sinchayee Yojana (Per Drop More Crop)",
    benefit:
      "45% to 55% subsidy on Drip & Sprinkler micro-irrigation systems",
    eligibility: "Farmers owning cultivable land with an assured water source.",
    docs: "Aadhaar Card, Land Records, Bank Passbook, Caste Certificate (if applicable).",
    steps:
      "Apply through your State Agriculture / Horticulture portal linked via pmksy.gov.in.",
  },
];

const CATEGORIES = [
  { key: "all", label: "All Schemes" },
  { key: "financial", label: "Financial Support" },
  { key: "insurance", label: "Crop Insurance" },
  { key: "machinery", label: "Equipment Subsidy" },
  { key: "irrigation", label: "Irrigation" },
  { key: "soil", label: "Soil Health" },
];

const Schemes = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [stateFilter, setStateFilter] = useState("all");
  const [farmerTypeFilter, setFarmerTypeFilter] = useState("all");
  const [sortFilter, setSortFilter] = useState("default");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Modal States
  const [activeScheme, setActiveScheme] = useState(null);
  const [showEligibilityModal, setShowEligibilityModal] = useState(false);
  const [eligState, setEligState] = useState("all");
  const [eligFarmerType, setEligFarmerType] = useState("landowner");

  // Filter & Sort Logic
  const filteredSchemes = SCHEMES_DATA.filter((item) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesCat =
      selectedCategory === "all" || item.category === selectedCategory;
    const matchesState = stateFilter === "all" || item.level === stateFilter;
    const matchesFarmer =
      farmerTypeFilter === "all" || item.farmerTypes.includes(farmerTypeFilter);
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.benefit.toLowerCase().includes(q);

    return matchesCat && matchesState && matchesFarmer && matchesSearch;
  }).sort((a, b) => {
    if (sortFilter === "az") return a.title.localeCompare(b.title);
    return a.id - b.id;
  });

  const applyEligibilityFilter = () => {
    setStateFilter(eligState);
    setFarmerTypeFilter(eligFarmerType);
    setShowEligibilityModal(false);
  };

  return (
    <div className="schemes-page">
      {/* 1. HERO BANNER */}
      <section className="hero-banner">
        <div className="hero-text">
          <h1>Government Schemes for Farmers</h1>
          <p className="hero-intro">
            Government agricultural schemes provide direct financial support,
            crop insurance, low-interest KCC loans, and heavy subsidies on
            tractors, seeds, and irrigation equipment. AgriMitra brings verified
            Central and State schemes together so every farmer can check
            eligibility and apply directly on official portals without
            middlemen.
          </p>
          <div className="hero-stats">
            <div className="stat-card">
              <strong>{filteredSchemes.length}</strong>
              <span>Active Schemes</span>
            </div>
            <div className="stat-card">
              <strong>100%</strong>
              <span>Official Govt Links</span>
            </div>
          </div>
        </div>

        <div className="farmer-visual-box">
          <img
            src="https://c8.alamy.com/comp/2HW83MG/focus-on-man-happy-village-couples-showing-green-screen-mobile-phone-by-looking-at-camera-at-meadow-concept-of-advertisement-app-or-application-2HW83MG.jpg"
            alt="Indian Farmer in Agricultural Field"
          />
          <div className="farmer-quote">
            <h4>Empowering Every Indian Farmer</h4>
            <p>
              Check scheme benefits and apply directly through verified
              government portals or your nearest CSC center.
            </p>
          </div>
        </div>
      </section>

      {/* 2. HOW IT WORKS */}
      <section className="how-it-works">
        <div className="how-header">
          <h2>📋 How It Works: Step-by-Step Procedure to Apply for Schemes</h2>
          <span style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
            Simple 4-step process for farmers
          </span>
        </div>
        <div className="steps-grid">
          <div className="step-item">
            <span className="step-num">Step 1</span>
            <h4>Select State &amp; Category</h4>
            <p>Filter schemes by your State scope or category below.</p>
          </div>
          <div className="step-item">
            <span className="step-num">Step 2</span>
            <h4>Check Eligibility &amp; Documents</h4>
            <p>
              Click &quot;View Details&quot; on any scheme card to verify
              eligibility criteria and keep Aadhaar, Land Record &amp; Bank
              Passbook ready.
            </p>
          </div>
          <div className="step-item">
            <span className="step-num">Step 3</span>
            <h4>Click &quot;Apply Now&quot;</h4>
            <p>
              AgriMitra redirects you safely to the official Government portal
              (e.g., PM-KISAN, PMFBY, State DBT) in a new tab.
            </p>
          </div>
          <div className="step-item">
            <span className="step-num">Step 4</span>
            <h4>OTP Verification &amp; Track Status</h4>
            <p>
              Complete Aadhaar OTP authentication online (or visit nearest CSC
              center) and save your registration number to track DBT status.
            </p>
          </div>
        </div>
      </section>

      {/* 3. SEARCH & MULTI-FILTER BAR */}
      <section className="filter-container">
        <div className="filter-row-top">
          <input
            type="text"
            placeholder="Search scheme by name or benefit..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
          >
            <option value="all">State: All India &amp; State Schemes</option>
            <option value="central">Central Govt Only</option>
            <option value="state">State Specific Schemes</option>
          </select>
          <select
            value={farmerTypeFilter}
            onChange={(e) => setFarmerTypeFilter(e.target.value)}
          >
            <option value="all">Farmer Type: All Farmers</option>
            <option value="landowner">Landowner Farmer</option>
            <option value="tenant">Tenant / Bataidar Farmer</option>
          </select>
          <select
            value={sortFilter}
            onChange={(e) => setSortFilter(e.target.value)}
          >
            <option value="default">Sort: Featured</option>
            <option value="az">Name: A to Z</option>
          </select>
        </div>

        <div className="category-pills">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              type="button"
              className={`pill ${selectedCategory === cat.key ? "active" : ""}`}
              onClick={() => setSelectedCategory(cat.key)}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* 4. MAIN DASHBOARD */}
      <main className="main-wrapper">
        <section className="schemes-grid">
          {filteredSchemes.length === 0 ? (
            <div
              style={{
                gridColumn: "1 / -1",
                background: "var(--card-bg, #fff)",
                padding: "36px",
                borderRadius: "12px",
                textAlign: "center",
                border: "1px dashed var(--border-color, #ccc)",
              }}
            >
              <h3>No matching schemes found</h3>
              <p style={{ color: "var(--text-muted)", marginTop: "6px" }}>
                Try changing your filter or selecting &quot;All Schemes&quot;.
              </p>
            </div>
          ) : (
            filteredSchemes.map((item) => (
              <article className="scheme-card" key={item.id}>
                <div>
                  <div className="card-top-meta">
                    <span
                      className={item.level === "state" ? "badge state" : "badge"}
                    >
                      {item.badge}
                    </span>
                    <span className="status-dot">● Active</span>
                  </div>
                  <h2 className="scheme-title">{item.title}</h2>
                  <p className="scheme-benefit">{item.benefit}</p>
                  <div className="scheme-meta-list">
                    <span>
                      <strong>Eligibility:</strong> {item.eligibility}
                    </span>
                  </div>
                </div>
                <div className="card-actions">
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setActiveScheme(item)}
                  >
                    View Details
                  </button>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    Apply Now ↗
                  </a>
                </div>
              </article>
            ))
          )}
        </section>

        {/* Right: Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-box">
            <h3>Quick Eligibility Check</h3>
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: "100%", marginBottom: "10px" }}
              onClick={() => setShowEligibilityModal(true)}
            >
              Check Your Eligible Schemes
            </button>
            <p style={{ fontSize: "0.84rem", color: "var(--text-muted)" }}>
              Filter schemes based on your state and agricultural land
              ownership.
            </p>
          </div>

          <div className="sidebar-box">
            <h3>Official Govt Portals</h3>
            <ul className="portal-links-list">
              <li>
                <a
                  href="https://pmkisan.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>PM-KISAN Portal</span>
                  <span>↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://pmfby.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>PM Fasal Bima (PMFBY)</span>
                  <span>↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://dbtagriculture.bihar.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>DBT Agriculture Bihar</span>
                  <span>↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.myscheme.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>myScheme National Portal</span>
                  <span>↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://enam.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>e-NAM Mandi Portal</span>
                  <span>↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://soilhealth.dac.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Soil Health Card</span>
                  <span>↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.jansamarth.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>JanSamarth (KCC Loan)</span>
                  <span>↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://agriinfra.dac.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Agri Infrastructure Fund</span>
                  <span>↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://pmksy.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>PM Krishi Sinchayee</span>
                  <span>↗</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="sidebar-box">
            <h3>Kisan Helpline Numbers</h3>
            <div className="helpline-item">
              📞 Kisan Call Centre:{" "}
              <a href="tel:18001801551">
                <strong>1800-180-1551</strong>
              </a>
            </div>
            <div className="helpline-item">
              📞 PM-KISAN Helpdesk:{" "}
              <a href="tel:155261">
                <strong>155261</strong>
              </a>
            </div>
          </div>
        </aside>
      </main>

      {/* 5. SCHEME DETAILS MODAL */}
      {activeScheme && (
        <div
          className="modal-overlay"
          style={{ display: "flex" }}
          onClick={() => setActiveScheme(null)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{activeScheme.title}</h3>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setActiveScheme(null)}
              >
                ✕
              </button>
            </div>
            <div className="modal-section">
              <strong>1. Benefits: </strong>
              <span>{activeScheme.benefit}</span>
            </div>
            <div className="modal-section">
              <strong>2. Eligibility: </strong>
              <span>{activeScheme.eligibility}</span>
            </div>
            <div className="modal-section">
              <strong>3. Required Documents: </strong>
              <span>{activeScheme.docs}</span>
            </div>
            <div className="modal-section">
              <strong>4. How to Apply: </strong>
              <span>{activeScheme.steps}</span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
                marginTop: "14px",
              }}
            >
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setActiveScheme(null)}
              >
                Close
              </button>
              <a
                href={activeScheme.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Apply on Official Portal ↗
              </a>
            </div>
          </div>
        </div>
      )}

      {/* 6. ELIGIBILITY CHECKER MODAL */}
      {showEligibilityModal && (
        <div
          className="modal-overlay"
          style={{ display: "flex" }}
          onClick={() => setShowEligibilityModal(false)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Check Your Eligible Schemes</h3>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setShowEligibilityModal(false)}
              >
                ✕
              </button>
            </div>
            <div className="form-group">
              <label htmlFor="eligState">Select Scheme Scope:</label>
              <select
                id="eligState"
                value={eligState}
                onChange={(e) => setEligState(e.target.value)}
              >
                <option value="all">All India (Central + State Schemes)</option>
                <option value="central">Central Government Schemes</option>
                <option value="state">State Specific Schemes</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="eligFarmerType">
                Do you own cultivable agricultural land?
              </label>
              <select
                id="eligFarmerType"
                value={eligFarmerType}
                onChange={(e) => setEligFarmerType(e.target.value)}
              >
                <option value="landowner">Yes, I am a Landowner Farmer</option>
                <option value="tenant">
                  No, I am a Tenant / Sharecropper (Bataidar)
                </option>
              </select>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
                marginTop: "16px",
              }}
            >
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setShowEligibilityModal(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={applyEligibilityFilter}
              >
                Show Matching Schemes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Schemes;
