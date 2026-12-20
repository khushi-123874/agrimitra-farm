import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./About.css";

function About() {
  const pageRef = useRef(null);

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    // 1. Stagger transition delays for grid cards
    const cardGrids = [
      ".mv-grid",
      ".offer-grid",
      ".why-grid",
      ".values-grid",
      ".serve-grid",
    ];

    cardGrids.forEach((gridSelector) => {
      const grid = root.querySelector(gridSelector);
      if (!grid) return;

      const cards = grid.querySelectorAll(".reveal-up");
      cards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 80}ms`;
      });
    });

    // 2. IntersectionObserver for smooth scroll reveals
    const revealElements = root.querySelectorAll(
      ".reveal-up, .reveal-left, .reveal-right"
    );

    let revealObserver;
    if ("IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: "0px 0px -36px 0px",
        }
      );

      revealElements.forEach((el) => revealObserver.observe(el));
    } else {
      revealElements.forEach((el) => el.classList.add("is-visible"));
    }

    // 3. Smooth scroll for internal #hash links
    const anchors = root.querySelectorAll('a[href^="#"]');
    const handleHashClick = (event) => {
      const targetId = event.currentTarget.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetEl = root.querySelector(targetId);
      if (targetEl) {
        event.preventDefault();
        targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    anchors.forEach((anchor) =>
      anchor.addEventListener("click", handleHashClick)
    );

    return () => {
      if (revealObserver) revealObserver.disconnect();
      anchors.forEach((anchor) =>
        anchor.removeEventListener("click", handleHashClick)
      );
    };
  }, []);

  return (
    <div className="about-page" ref={pageRef}>
      {/* SECTION 1: DARK GREEN ABOUT HERO */}
      <section className="about-hero dark-section">
        <div className="hero-glow" aria-hidden="true"></div>
        <div className="container hero-grid">
          <div className="hero-content reveal-left">
            <div className="pill-badge pill-dark">
              <span className="dot"></span>
              About AgriMitra Platform
            </div>
            <h1 className="hero-title">
              Growing Together, <br />
              <span className="text-leaf">Empowering Farmers.</span>
            </h1>
            <p className="hero-subtitle">
              Your Digital Companion for Smarter Agriculture.
            </p>
            <p className="hero-desc">
              AgriMitra brings verified crop guidance, local weather alerts,
              real-time mandi rates, government scheme support, and practical
              farm record tools together in one simple, farmer-friendly digital
              platform built for Indian agriculture.
            </p>
            <div className="hero-cta-group">
              <Link to="/" className="btn btn-primary">
                Explore Platform <span aria-hidden="true">&rarr;</span>
              </Link>
              <a href="#our-story" className="btn btn-outline-light">
                Read Our Story
              </a>
            </div>
          </div>

          <div className="hero-media reveal-right">
            <div className="hero-image-card">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDIrWi4JRgW43i-KS4vMPOTjaaup3WbGTsLHBa0WgPWA&s=10"
                alt="Indian farmer smiling in a lush green agricultural field"
                loading="eager"
              />
              <div className="hero-photo-caption">
                <span className="caption-badge">Rooted in Indian Fields</span>
                <p>
                  Built to turn daily agricultural uncertainty into confident,
                  informed farm decisions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: OUR STORY – WHY WE STARTED (White Section) */}
      <section className="section-white" id="our-story">
        <div className="container story-grid">
          <div className="story-visual reveal-left">
            <div className="story-main-img">
              <img
                src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=900&q=80"
                alt="Green crop fields stretching across Indian farmland"
                loading="lazy"
              />
            </div>
            <div className="story-inset-img">
              <img
                src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=600&q=80"
                alt="Farmer checking agricultural information on a smartphone in the field"
                loading="lazy"
              />
            </div>
          </div>

          <div className="story-content reveal-right">
            <span className="section-eyebrow">OUR STORY &bull; WHY WE STARTED</span>
            <h2 className="section-title">
              Bridging the gap between{" "}
              <span className="text-green">
                hard work and right information.
              </span>
            </h2>
            <p className="body-text">
              Across Indian villages and farming districts, growers put immense
              effort into every sowing season—yet crucial decisions often suffer
              from scattered, delayed, or hard-to-understand information.
              Farmers frequently miss out on beneficial government schemes due
              to complex rules, face sudden crop loss from unpredicted weather
              shifts, or sell produce without knowing current mandi rates.
            </p>
            <p className="body-text">
              Meanwhile, day-to-day farm records—seed quantities, fertilizer
              spending, irrigation dates, and harvest yields—remain scattered on
              paper slips or memory, making it hard to measure real profit at
              the end of a season.
            </p>
            <p className="body-text">
              <strong>AgriMitra was created to change that.</strong> Our purpose
              is simple: bring reliable agricultural knowledge, timely local
              alerts, verified scheme guidance, and clean farm management tools
              onto a single accessible platform that works for every farmer.
            </p>

            <div className="story-highlights">
              <div className="highlight-item">
                <span className="check-circle" aria-hidden="true">
                  &#10003;
                </span>
                <span>Eliminates scattered &amp; unreliable farm guesswork</span>
              </div>
              <div className="highlight-item">
                <span className="check-circle" aria-hidden="true">
                  &#10003;
                </span>
                <span>Simplifies government schemes &amp; official portals</span>
              </div>
              <div className="highlight-item">
                <span className="check-circle" aria-hidden="true">
                  &#10003;
                </span>
                <span>Connects daily field records with better harvest returns</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: OUR MISSION & VISION (Light Grey Section) */}
      <section className="section-grey" id="mission-vision">
        <div className="container">
          <div className="section-header text-center reveal-up">
            <span className="section-eyebrow">PURPOSE &amp; DIRECTION</span>
            <h2 className="section-title">
              Our Mission <span className="text-green">&amp; Vision</span>
            </h2>
            <p className="section-subtitle">
              Guided by practical impact on the ground and long-term
              sustainability for farming families.
            </p>
          </div>

          <div className="mv-grid">
            <article className="mv-card reveal-up">
              <div className="mv-card-top">
                <div className="icon-box icon-leaf" aria-hidden="true">
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="12" r="6" />
                    <circle cx="12" cy="12" r="2" />
                  </svg>
                </div>
                <span className="mv-tag">OUR MISSION</span>
              </div>
              <h3>Accessible Digital Tools for Every Farmer</h3>
              <p>
                To equip Indian farmers with timely, accurate, and easy-to-use
                agricultural information—covering crop care, local weather, live
                mandi rates, verified government schemes, and organized farm
                record-keeping—so every cultivation decision is backed by
                clarity and confidence.
              </p>
            </article>

            <article className="mv-card mv-card-teal reveal-up">
              <div className="mv-card-top">
                <div className="icon-box icon-teal" aria-hidden="true">
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path d="M2 17l10 5 10-5" />
                    <path d="M2 12l10 5 10-5" />
                  </svg>
                </div>
                <span className="mv-tag tag-teal">OUR VISION</span>
              </div>
              <h3>A Resilient, Profitable &amp; Connected Rural Future</h3>
              <p>
                To build a trusted digital ecosystem where every farm—regardless
                of size or location—thrives through smart, sustainable
                agriculture, transparent market access, and modern technology
                designed with deep respect for rural India.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 4: WHAT WE OFFER – 6 CARDS (White Section) */}
      <section className="section-white" id="what-we-offer">
        <div className="container">
          <div className="section-header text-center reveal-up">
            <span className="section-eyebrow">WHAT WE OFFER</span>
            <h2 className="section-title">
              Everything Your Farm Needs,{" "}
              <span className="text-green">In One Place.</span>
            </h2>
            <p className="section-subtitle">
              Six core modules designed to support farmers across every stage of
              the crop lifecycle.
            </p>
          </div>

          <div className="offer-grid">
            <article className="feature-card reveal-up">
              <div className="icon-box icon-leaf" aria-hidden="true">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 22V10" />
                  <path d="M12 14C7.5 14 5 11.5 5 7c4.5 0 7 2.5 7 7z" />
                  <path d="M12 11c4.5 0 7-2.5 7-7-4.5 0-7 2.5-7 7z" />
                </svg>
              </div>
              <h3>Crop Information</h3>
              <p>
                Structured guidance on seasonal sowing windows, soil
                suitability, seed selection, irrigation intervals, and
                preventive pest and disease care.
              </p>
            </article>

            <article className="feature-card reveal-up">
              <div className="icon-box icon-teal" aria-hidden="true">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
                </svg>
              </div>
              <h3>Weather Updates</h3>
              <p>
                Hyper-local temperature, rainfall forecasts, humidity trends,
                and timely weather alerts to protect standing crops and plan
                spraying or harvesting.
              </p>
            </article>

            <article className="feature-card reveal-up">
              <div className="icon-box icon-amber" aria-hidden="true">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M3 21h18" />
                  <path d="M5 21V7l7-4 7 4v14" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>
              <h3>Government Schemes</h3>
              <p>
                Clear eligibility breakdowns, required document checklists, and
                direct verified links for central and state farmer welfare
                programs.
              </p>
            </article>

            <article className="feature-card reveal-up">
              <div className="icon-box icon-leaf" aria-hidden="true">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                  <polyline points="16 7 22 7 22 13" />
                </svg>
              </div>
              <h3>Market Price Information</h3>
              <p>
                District-wise mandi commodity rates and price comparisons across
                nearby markets so farmers know when and where to sell for fair
                value.
              </p>
            </article>

            <article className="feature-card reveal-up">
              <div className="icon-box icon-teal" aria-hidden="true">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              </div>
              <h3>Crop Management</h3>
              <p>
                Stage-by-stage crop calendars tracking sowing dates, fertilizer
                schedules, field activities, and growth milestones across
                multiple plots.
              </p>
            </article>

            <article className="feature-card reveal-up">
              <div className="icon-box icon-amber" aria-hidden="true">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
              </div>
              <h3>Farm Management</h3>
              <p>
                Digital logbooks for input expenses, labor costs, yield records,
                and seasonal profit calculation—replacing scattered paper notes.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY CHOOSE AGRIMITRA (Dark Forest Green Section) */}
      <section className="dark-section section-why" id="why-agrimitra">
        <div className="container">
          <div className="section-header text-center reveal-up">
            <div className="pill-badge pill-dark mx-auto">
              <span className="dot"></span>
              WHY CHOOSE AGRIMITRA
            </div>
            <h2 className="section-title text-white">
              Built for Farmers,{" "}
              <span className="text-leaf">Backed by Clarity.</span>
            </h2>
            <p className="section-subtitle text-muted-light">
              Designed around real rural workflows—simple to navigate, honest in
              data, and practical in every season.
            </p>
          </div>

          <div className="why-grid">
            <div className="why-card reveal-up">
              <span className="why-num">01</span>
              <h3>Verified &amp; Reliable Sources</h3>
              <p>
                Scheme details, advisories, and market updates are structured
                around trusted agricultural references—free from misleading
                claims.
              </p>
            </div>

            <div className="why-card reveal-up">
              <span className="why-num">02</span>
              <h3>All-in-One Farm Workspace</h3>
              <p>
                No need to juggle separate websites or notebooks—weather, mandi
                prices, schemes, and expense logs stay unified under one roof.
              </p>
            </div>

            <div className="why-card reveal-up">
              <span className="why-num">03</span>
              <h3>Simple, Clutter-Free Design</h3>
              <p>
                Clean layouts, clear typography, and intuitive navigation ensure
                first-time smartphone users feel comfortable from day one.
              </p>
            </div>

            <div className="why-card reveal-up">
              <span className="why-num">04</span>
              <h3>Regional &amp; Local Relevance</h3>
              <p>
                Focused on district-level mandi markets, localized weather
                forecasts, and multi-language accessibility for Indian farming
                communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: OUR CORE VALUES (Light Grey Section) */}
      <section className="section-grey" id="core-values">
        <div className="container">
          <div className="section-header text-center reveal-up">
            <span className="section-eyebrow">WHAT GUIDES US</span>
            <h2 className="section-title">
              Our Core <span className="text-green">Values</span>
            </h2>
            <p className="section-subtitle">
              Every feature we build is anchored in five principles that put
              farmers first.
            </p>
          </div>

          <div className="values-grid">
            <article className="value-card reveal-up">
              <div className="value-icon" aria-hidden="true">
                &#128737;
              </div>
              <h3>Trust</h3>
              <p>
                Delivering accurate, transparent, and verified agricultural
                guidance that farmers can rely on season after season.
              </p>
            </article>

            <article className="value-card reveal-up">
              <div className="value-icon" aria-hidden="true">
                &#10024;
              </div>
              <h3>Simplicity</h3>
              <p>
                Turning complex data, scheme rules, and farm tracking into
                clear, jargon-free steps anyone can use effortlessly.
              </p>
            </article>

            <article className="value-card reveal-up">
              <div className="value-icon" aria-hidden="true">
                &#127793;
              </div>
              <h3>Innovation</h3>
              <p>
                Applying modern digital tools thoughtfully to solve practical
                everyday problems in crop planning and farm management.
              </p>
            </article>

            <article className="value-card reveal-up">
              <div className="value-icon" aria-hidden="true">
                &#127760;
              </div>
              <h3>Accessibility</h3>
              <p>
                Ensuring smooth mobile responsiveness, low-friction navigation,
                and regional language readiness for rural users.
              </p>
            </article>

            <article className="value-card reveal-up">
              <div className="value-icon" aria-hidden="true">
                &#129309;
              </div>
              <h3>Farmer Empowerment</h3>
              <p>
                Putting knowledge, market awareness, and financial clarity
                directly into the hands of the people who feed the nation.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 7: WHO WE SERVE (White Section) */}
      <section className="section-white" id="who-we-serve">
        <div className="container">
          <div className="section-header text-center reveal-up">
            <span className="section-eyebrow">WHO WE SERVE</span>
            <h2 className="section-title">
              Designed for Every Scale of{" "}
              <span className="text-green">Indian Agriculture.</span>
            </h2>
            <p className="section-subtitle">
              Whether cultivating a small family plot or managing diverse
              multi-acre crops, AgriMitra adapts to your journey.
            </p>
          </div>

          <div className="serve-grid">
            <article className="serve-card reveal-up">
              <div className="serve-img-wrap">
                <img
                  src="https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=800&q=80"
                  alt="Indian farmer couple working together on their farmland"
                  loading="lazy"
                />
              </div>
              <div className="serve-body">
                <span className="serve-badge">Small &amp; Marginal Farmers</span>
                <h3>Protecting Every Acre &amp; Input</h3>
                <p>
                  Helps smallholding farming families access government
                  subsidies, avoid weather-related crop shocks, and make every
                  rupee spent on seeds and fertilizers count.
                </p>
              </div>
            </article>

            <article className="serve-card reveal-up">
              <div className="serve-img-wrap">
                <img
                  src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80"
                  alt="Golden wheat and green crop fields during harvest season"
                  loading="lazy"
                />
              </div>
              <div className="serve-body">
                <span className="serve-badge">Medium-Scale Farmers</span>
                <h3>Optimizing Yields &amp; Mandi Timing</h3>
                <p>
                  Supports multi-crop planning, organized expense tracking
                  across seasons, and district mandi rate comparisons to
                  maximize net farm returns.
                </p>
              </div>
            </article>

            <article className="serve-card reveal-up">
              <div className="serve-img-wrap">
                <img
                  src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=800&q=80"
                  alt="Expansive cultivated farmland under clear skies"
                  loading="lazy"
                />
              </div>
              <div className="serve-body">
                <span className="serve-badge">
                  Large &amp; Commercial Farmers
                </span>
                <h3>Structured Multi-Plot Management</h3>
                <p>
                  Centralizes crop calendars, input cost logs, and market price
                  intelligence across larger landholdings for data-backed
                  operational discipline.
                </p>
              </div>
            </article>

            <article className="serve-card reveal-up">
              <div className="serve-img-wrap">
                <img
                  src="https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=800&q=80"
                  alt="Young agriculture enthusiast examining healthy green crops with smartphone"
                  loading="lazy"
                />
              </div>
              <div className="serve-body">
                <span className="serve-badge">
                  Agri-Enthusiasts &amp; New Growers
                </span>
                <h3>Learning Modern Farming Practices</h3>
                <p>
                  Ideal for young agri-entrepreneurs, agriculture students, and
                  anyone interested in understanding seasonal crops, schemes,
                  and smart farm workflows.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
