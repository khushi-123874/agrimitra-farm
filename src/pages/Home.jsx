import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const slidesData = [
  {
    img: 'https://api.iref.net/uploads/India_Needs_More_Than_Rice_and_Wheat_Reviving_Native_Crops_Could_Strengthen_Protein-Security.webp',
    alt: 'Live Mandi Grain Prices',
    badge: 'Live Mandi Bhav',
    badgeClass: 'hero-badge',
    title: 'Daily APMC Mandi Prices at Your Fingertips',
    desc: 'Gehu, dhaan, makka, aalu aur pyaaz ke taaza mandi bhav apne zile aur rajya ke anusaar turant check karein.',
    btnText: 'Check Mandi Rates',
    link: '/mandi-prices',
  },
  {
    img: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=1600&q=80',
    alt: 'PM-KISAN Samman Nidhi Scheme',
    badge: 'Government Scheme',
    badgeClass: 'hero-badge scheme-badge',
    title: 'PM-KISAN Samman Nidhi & Fasal Bima Yojana',
    desc: 'Kendra sarkar ki kisan kalyan yojanaon ki patrata, kist status aur online aavedan ki poori jaankari ek hi jagah.',
    btnText: 'Explore Central Schemes',
    link: '/schemes',
  },
  {
    img: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1600&q=80',
    alt: 'Bihar Krishi Input Anudan',
    badge: 'Rajya Krishi Yojana',
    badgeClass: 'hero-badge scheme-badge',
    title: 'Krishi Input Anudan, Diesel & Beej Subsidy',
    desc: 'Bihar aur anya rajyon ke kisanon ke liye khad, beej, sinchai aur krishi yantron par milne wali sarkari subsidy ka laabh uthayein.',
    btnText: 'Apply for Subsidy',
    link: '/schemes',
  },
  {
    img: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=1600&q=80',
    alt: 'Potato and Onion Mandi Market',
    badge: 'e-NAM & Sabzi Mandi',
    badgeClass: 'hero-badge',
    title: 'Seedha Khet Se Mandi Tak Sahi Daam',
    desc: 'Aalu, pyaaz, tamatar aur hari sabziyon ke minimum, maximum aur modal price trends dekh kar sahi samay par fasal bechein.',
    btnText: 'View Commodity Trends',
    link: '/mandi-prices',
  },
  {
    img: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1600&q=80',
    alt: 'Smart Farming Weather and Advisory',
    badge: 'Smart Agriculture',
    badgeClass: 'hero-badge',
    title: 'Mausam Purvanuman Aur Fasal Suraksha',
    desc: 'Agle 7 dinon ke mausam ki sateek jaankari aur kheti ke aadhunik tareekon se apni paidawar badhayein.',
    btnText: 'Check Weather Forecast',
    link: '/weather',
  },
  {
    img: 'https://www.arivomtamil.com/wp-content/uploads/2026/02/KCC-scheme-in-Tamil-1-1000x600.png',
    alt: 'Kisan Credit Card and Harvesting',
    badge: 'Kisan Sahayata',
    badgeClass: 'hero-badge scheme-badge',
    title: 'Kisan Credit Card (KCC) & Soil Health Card',
    desc: 'Kam byaj dar par krishi loan aur mitti ki jaanch ke zariye kheti ki lagat kam karein aur munafa badhayein.',
    btnText: 'Know Eligibility',
    link: '/schemes',
  },
];

const cropsList = [
  ['🌾', 'Wheat'],
  ['🌾', 'Rice'],
  ['🌽', 'Maize'],
  ['🥔', 'Potato'],
  ['🧅', 'Onion'],
  ['🍅', 'Tomato'],
  ['🥕', 'Carrot'],
  ['🍌', 'Banana'],
  ['🥭', 'Mango'],
  ['🌱', 'Mustard'],
];

const defaultFeedbacks = [
  {
    name: 'Rameshwar Yadav',
    location: 'Maize Farmer • Katihar, Bihar',
    rating: 5,
    message:
      'Before AgriMitra, I used to sell maize to local traders without knowing district rates. Checking Purnia and Katihar mandi prices saved me ₹180 per quintal!',
  },
  {
    name: 'Sunita Devi',
    location: 'Progressive Farmer • Nalanda, Bihar',
    rating: 5,
    message:
      'The 7-day weather alert warned us two days before unseasonal rain. We harvested our wheat on time and saved our entire crop from damage.',
  },
  {
    name: 'Dr. Arvind Kumar',
    location: 'Agriculture Advisor • Samastipur',
    rating: 5,
    message:
      'Having official PM-KISAN, PMFBY, and Soil Health Card links in Hindi makes it effortless for rural farmers to apply without middlemen.',
  },
];

const faqData = [
  {
    q: 'Is AgriMitra completely free for farmers?',
    a: 'Yes! Checking weather forecasts, daily mandi prices, crop calendars, and government scheme details on AgriMitra is 100% free for all farmers.',
  },
  {
    q: 'How do I apply for Government Schemes through AgriMitra?',
    a: 'Go to the Government Schemes section, select your state and category, check the required documents list, and click "Apply Official Portal" to submit your form safely on the government website.',
  },
  {
    q: 'How accurate are the Mandi Prices and Weather updates?',
    a: 'Our weather module uses reliable meteorological data for 7-day forecasts, and Mandi prices are synced with official agricultural market feeds.',
  },
  {
    q: 'Can I use AgriMitra in Hindi or my regional language?',
    a: 'Yes, AgriMitra supports multiple Indian languages including English, Hindi, Marathi, Gujarati, Punjabi, and Bengali.',
  },
];

function Home() {
  // 1. Hero Slider State
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isSliderPaused, setIsSliderPaused] = useState(false);

  // 2. Phone Mockup Tab State
  const [activePhoneTab, setActivePhoneTab] = useState('mandi');

  // 3. Feedback Modal & Reviews State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [feedbacks, setFeedbacks] = useState(() => {
    const saved = JSON.parse(localStorage.getItem('agrimitra_feedbacks')) || [];
    return [...saved, ...defaultFeedbacks];
  });
  const [fbName, setFbName] = useState('');
  const [fbLocation, setFbLocation] = useState('');
  const [fbRating, setFbRating] = useState('5');
  const [fbMessage, setFbMessage] = useState('');

  // 4. FAQ Accordion State
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  // Auto-slide timer (4 seconds)
  useEffect(() => {
    if (isSliderPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slidesData.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isSliderPaused]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slidesData.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slidesData.length) % slidesData.length);

  // Scroll Reveal Animations (IntersectionObserver)
  useEffect(() => {
    const bottomToTopSelectors = [
      '.center-header',
      '.section-tag',
      '.section-title',
      '.section-subtitle',
      '.info-card',
      '.step-card',
      '.road-card',
      '.faq-item',
      '.feedback-cta-box',
    ];
    const leftToRightSelectors = [
      '#solution .split-left',
      '#app-section .split-left',
      '#why-agrimitra .why-card:first-child',
    ];
    const rightToLeftSelectors = [
      '#solution .split-right',
      '#app-section .center-phone',
      '#why-agrimitra .why-card:last-child',
    ];

    bottomToTopSelectors.forEach((selector) => {
      document.querySelectorAll(selector).forEach((el, idx) => {
        el.classList.add('reveal-up');
        if (
          el.classList.contains('info-card') ||
          el.classList.contains('step-card') ||
          el.classList.contains('road-card') ||
          el.classList.contains('faq-item')
        ) {
          el.style.transitionDelay = `${(idx % 5) * 0.1}s`;
        }
      });
    });

    leftToRightSelectors.forEach((selector) => {
      document.querySelectorAll(selector).forEach((el) => el.classList.add('reveal-left'));
    });

    rightToLeftSelectors.forEach((selector) => {
      document.querySelectorAll(selector).forEach((el) => el.classList.add('reveal-right'));
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          } else {
            entry.target.classList.remove('in-view');
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    const elements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    elements.forEach((el) => revealObserver.observe(el));

    return () => revealObserver.disconnect();
  }, []);

  // Handle Feedback Submit
  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    const newReview = {
      name: fbName.trim(),
      location: fbLocation.trim(),
      rating: Number(fbRating),
      message: fbMessage.trim(),
    };

    const existing = JSON.parse(localStorage.getItem('agrimitra_feedbacks')) || [];
    const updatedSaved = [newReview, ...existing];
    localStorage.setItem('agrimitra_feedbacks', JSON.stringify(updatedSaved));

    setFeedbacks([newReview, ...feedbacks]);
    setFbName('');
    setFbLocation('');
    setFbRating('5');
    setFbMessage('');
    setIsModalOpen(false);
  };

  return (
    <main>
      {/* HERO IMAGE SLIDER */}
      <section
        className="agrimitra-hero-slider"
        id="heroSlider"
        onMouseEnter={() => setIsSliderPaused(true)}
        onMouseLeave={() => setIsSliderPaused(false)}
      >
        {slidesData.map((slide, index) => (
          <div
            key={index}
            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
          >
            <img src={slide.img} alt={slide.alt} />
            <div className="hero-overlay">
              <div className="slider-content">
                <span className={slide.badgeClass}>{slide.badge}</span>
                <h1>{slide.title}</h1>
                <p>{slide.desc}</p>
                <Link to={slide.link} className="hero-btn">
                  {slide.btnText}
                </Link>
              </div>
            </div>
          </div>
        ))}

        {/* Slider Controls */}
        <button className="slider-arrow prev-arrow" onClick={prevSlide} aria-label="Previous Slide">
          &#10094;
        </button>
        <button className="slider-arrow next-arrow" onClick={nextSlide} aria-label="Next Slide">
          &#10095;
        </button>
        <div className="slider-dots" id="sliderDots">
          {slidesData.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </section>

      {/* HERO WELCOME SECTION */}
      <section id="home" className="hero">
        <div className="hero-content">
          <p className="tag">
            <span className="tag-dot" aria-hidden="true">●</span>
            Smart Agriculture &amp; Farm Management Platform
          </p>
          <h1>
            Smart Farming Solutions.<br />
            <span>Grow Smarter...</span>
          </h1>
          <p className="intro">
            AgriMitra empowers farmers with real-time crop insights,
            weather forecasts, live mandi prices, and smart farm
            management — all in one platform.
          </p>
          <div className="hero-buttons">
            <Link to="/register" className="primary">Get Started &nbsp; →</Link>
            <a href="#how-it-works" className="secondary">How It Works</a>
          </div>
        </div>
      </section>

      {/* SCROLLING CROP STRIP */}
      <div className="crop-strip">
        <div className="crop-track" id="cropTrack">
          {[0, 1].map((groupIdx) => (
            <div className="crop-group" key={groupIdx}>
              {cropsList.map(([icon, name], idx) => (
                <div className="crop-item" key={idx}>
                  <span className="icon">{icon}</span>
                  <span>{name}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 1. THE PROBLEM SECTION */}
      <section id="problem" className="section bg-light">
        <div className="container">
          <span className="section-tag">THE PROBLEM</span>
          <h2 className="section-title">
            Farming is challenging. <span>Getting the right information shouldn't be..</span>
          </h2>
          <p className="section-subtitle">
            Four major knowledge gaps prevent farmers from getting maximum yield and government support.
          </p>

          <div className="grid-4">
            <div className="info-card">
              <div className="icon-box red"><i className="fa-solid fa-landmark"></i></div>
              <h3>Scheme Unawareness</h3>
              <p>Farmers often do not know which government schemes (PM-KISAN, PMFBY, KCC) apply to them or how to apply online.</p>
            </div>
            <div className="info-card">
              <div className="icon-box orange"><i className="fa-solid fa-cloud-sun-rain"></i></div>
              <h3>Unpredictable Weather</h3>
              <p>Traditional farming without hyper-local weather alerts leads to sudden crop damage from unseasonal rain or heatwaves.</p>
            </div>
            <div className="info-card">
              <div className="icon-box yellow"><i className="fa-solid fa-indian-rupee-sign"></i></div>
              <h3>Mandi Price Blindness</h3>
              <p>Lack of real-time market rates forces farmers to sell crops at low prices to local middlemen.</p>
            </div>
            <div className="info-card">
              <div className="icon-box brown"><i className="fa-solid fa-book-open"></i></div>
              <h3>Offline &amp; Scattered Records</h3>
              <p>Sowing schedules, fertilizer costs, and soil health details are mostly unrecorded, making farm planning difficult.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE SOLUTION SECTION */}
      <section id="solution" className="section bg-white">
        <div className="container split-layout">
          <div className="split-left">
            <span className="section-tag">THE SOLUTION</span>
            <h2 className="section-title">We Bridge the <span>Digital Gap.</span></h2>
            <p className="section-desc">
              AgriMitra brings verified government schemes, live mandi prices, hyper-local weather alerts, and digital farm tracking onto one easy-to-use platform in your local language.
            </p>

            <ul className="check-list">
              <li><i className="fa-solid fa-circle-check"></i> Direct eligibility &amp; step-by-step guide for Government Schemes</li>
              <li><i className="fa-solid fa-circle-check"></i> Live district-wise Mandi Bhav updated daily</li>
              <li><i className="fa-solid fa-circle-check"></i> 7-day weather &amp; irrigation advisory alerts</li>
              <li><i className="fa-solid fa-circle-check"></i> Digital Crop Calendar &amp; expense tracker</li>
              <li><i className="fa-solid fa-circle-check"></i> Multi-language support for easy rural access</li>
            </ul>

            <Link to="/schemes" className="btn-primary">
              Explore Schemes &amp; Tools <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>

          <div className="split-right grid-2">
            <div className="feature-box">
              <i className="fa-solid fa-seedling"></i>
              <h4>Crop Planning</h4>
              <p>Season-wise sowing &amp; fertilizer schedule</p>
            </div>
            <div className="feature-box">
              <i className="fa-solid fa-file-shield"></i>
              <h4>Govt. Schemes</h4>
              <p>Direct portal links &amp; document checklists</p>
            </div>
            <div className="feature-box">
              <i className="fa-solid fa-chart-line"></i>
              <h4>Live Mandi Rates</h4>
              <p>Compare crop prices across nearby mandis</p>
            </div>
            <div className="feature-box">
              <i className="fa-solid fa-cloud-bolt"></i>
              <h4>Weather Alerts</h4>
              <p>Smart spray &amp; harvest timing forecasts</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS (DARK GREEN BACKGROUND) */}
      <section id="how-it-works" className="section bg-dark-green">
        <div className="container">
          <div className="center-header">
            <span className="section-tag dark-tag"><i className="fa-solid fa-gear"></i> PROCESS</span>
            <h2 className="section-title light-text">How It Works</h2>
            <p className="section-subtitle light-sub">Five simple steps from registration to smarter, more profitable farming.</p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <span className="step-num">01</span>
              <h3>Create Profile</h3>
              <p>Register with your basic details, state, district, and primary crops in seconds.</p>
            </div>
            <div className="step-card">
              <span className="step-num">02</span>
              <h3>Select Crop &amp; Land</h3>
              <p>Add your farm area and sown crops to get a personalized digital crop calendar.</p>
            </div>
            <div className="step-card">
              <span className="step-num">03</span>
              <h3>Track Weather &amp; Expenses</h3>
              <p>Log seed, water, and fertilizer costs while receiving daily weather warnings.</p>
            </div>
            <div className="step-card">
              <span className="step-num">04</span>
              <h3>Apply for Schemes</h3>
              <p>Check matching government subsidies and apply directly via verified official portals.</p>
            </div>
            <div className="step-card">
              <span className="step-num">05</span>
              <h3>Sell at Best Price</h3>
              <p>Check live Mandi Bhav before harvest to sell your produce at maximum profit.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. WHY AGRIMITRA SECTION */}
      <section id="why-agrimitra" className="section bg-light">
        <div className="container">
          <div className="center-header">
            <span className="section-tag">WHY AGRIMITRA</span>
            <h2 className="section-title">Built for Farmers, <span>Backed by Data.</span></h2>
            <p className="section-subtitle">Not guesswork — real-time agricultural intelligence that saves time, money, and crops.</p>
          </div>

          <div className="grid-2">
            <div className="why-card">
              <div className="why-icon"><i className="fa-solid fa-layer-group"></i></div>
              <h3>Everything in One Platform</h3>
              <p>AgriMitra brings essential agricultural information together on a single platform, making it easier for farmers to access useful information without switching between multiple sources.</p>
              <div className="mini-ledger">
                <div><span>Weather Updates</span><strong>7-Day Alerts</strong></div>
                <div><span>Mandi Prices</span><strong>Daily APMC Rates</strong></div>
                <div><span>Government Schemes</span><strong>Direct Portals</strong></div>
                <div><span>Farming Information</span><strong>Crop Advisories</strong></div>
              </div>
            </div>

            <div className="why-card">
             <div className="why-icon"><i className="fa-solid fa-compass"></i></div>
              <h3>Direct Official Portals &amp; Easy Access</h3>
              <p>Provides direct redirection to official portals like PM-KISAN, e-NAM, and Soil Health Card—helping farmers access authentic guidelines easily in their own language without middlemen.</p>
              <div className="badge-row">
              <span><i className="fa-solid fa-link"></i> Official .gov.in Links</span>
              <span><i className="fa-solid fa-language"></i> Multi-Language</span>
              <span><i className="fa-solid fa-bolt"></i> Free for Farmers</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. THE AGRIMITRA APP SECTION */}
      <section id="app-section" className="section bg-white">
        <div className="container split-layout">
          <div className="split-left">
            <span className="section-tag">THE AGRIMITRA APP</span>
            <h2 className="section-title">The whole farm, <span>in your pocket.</span></h2>
            <p className="section-desc">
              Farmers run their entire season from one simple screen. Built for real rural fields—works smoothly on every Android phone, even on slow internet connections.
            </p>

            <div className="app-points">
              <div className="app-point">
                <i className="fa-solid fa-leaf"></i>
                <div>
                  <h4>Follow your crop</h4>
                  <p>Stage-by-stage care alerts from sowing to harvesting.</p>
                </div>
              </div>
              <div className="app-point">
                <i className="fa-solid fa-store"></i>
                <div>
                  <h4>Daily Mandi Prices</h4>
                  <p>Check local &amp; district mandi rates before loading your crop.</p>
                </div>
              </div>
              <div className="app-point">
                <i className="fa-solid fa-bell"></i>
                <div>
                  <h4>Never miss a scheme</h4>
                  <p>Instant alerts for PM-KISAN installments and crop insurance deadlines.</p>
                </div>
              </div>
            </div>

            <div className="app-buttons">
              <a href="#download" className="btn-dark"><i className="fa-brands fa-android"></i> Download for Android (APK)</a>
              <a href="#waitlist" className="btn-outline">Join the waitlist for iOS <i className="fa-solid fa-arrow-right"></i></a>
            </div>
          </div>

          {/* Interactive Phone Mockup */}
          <div className="split-right center-phone">
            <div className="phone-frame">
              <div className="phone-notch"></div>
              <div className="phone-header">
                <span>AgriMitra Mobile</span>
                <span className="live-dot">● Live</span>
              </div>

              <div className="phone-body" id="phone-screen-content">
                {activePhoneTab === 'mandi' && (
                  <>
                    <h4>Mandi Prices (Today) <small style={{ color: '#16a34a' }}>● Updated</small></h4>
                    <div className="phone-card"><span>Wheat (Gehu) - Katihar</span><strong>₹2,425 / Qtl</strong></div>
                    <div className="phone-card"><span>Maize (Makka) - Purnia</span><strong>₹2,180 / Qtl</strong></div>
                    <div className="phone-card"><span>Potato (Aloo) - Patna</span><strong>₹1,650 / Qtl</strong></div>
                    <div className="phone-card"><span>Paddy (Dhan) - Bhagalpur</span><strong>₹2,310 / Qtl</strong></div>
                  </>
                )}

                {activePhoneTab === 'weather' && (
                  <>
                    <h4>7-Day Farm Weather <small style={{ color: '#ea580c' }}>29°C Clear</small></h4>
                    <div className="phone-card"><span>Today • Humidity 54%</span><strong>Sunny &amp; Dry</strong></div>
                    <div className="phone-card"><span>Tomorrow • Wind 11 km/h</span><strong>Good for Spray</strong></div>
                    <div className="phone-card"><span>Day 3 • Rain Alert (65%)</span><strong>Delay Irrigation</strong></div>
                    <div className="phone-card"><span>Soil Moisture Status</span><strong>Optimal (42%)</strong></div>
                  </>
                )}

                {activePhoneTab === 'schemes' && (
                  <>
                    <h4>Eligible Govt. Schemes <small style={{ color: '#16a34a' }}>3 Active</small></h4>
                    <div className="phone-card"><span>PM-KISAN Samman Nidhi</span><strong>₹6,000 / Yr</strong></div>
                    <div className="phone-card"><span>PM Fasal Bima Yojana</span><strong>Open Now</strong></div>
                    <div className="phone-card"><span>Kisan Credit Card (KCC)</span><strong>4% Interest</strong></div>
                    <div className="phone-card"><span>Soil Health Card Portal</span><strong>Apply Free</strong></div>
                  </>
                )}
              </div>

              <div className="phone-tabs">
                <button
                  className={`p-tab ${activePhoneTab === 'mandi' ? 'active' : ''}`}
                  onClick={() => setActivePhoneTab('mandi')}
                >
                  Mandi
                </button>
                <button
                  className={`p-tab ${activePhoneTab === 'weather' ? 'active' : ''}`}
                  onClick={() => setActivePhoneTab('weather')}
                >
                  Weather
                </button>
                <button
                  className={`p-tab ${activePhoneTab === 'schemes' ? 'active' : ''}`}
                  onClick={() => setActivePhoneTab('schemes')}
                >
                  Schemes
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ROADMAP SECTION */}
      <section id="roadmap" className="section bg-light">
        <div className="container">
          <div className="center-header">
            <span className="section-tag">ROADMAP</span>
            <h2 className="section-title">Coming Soon</h2>
            <p className="section-subtitle">We are continuously building the complete digital agricultural ecosystem.</p>
          </div>

          <div className="grid-4">
            <div className="road-card">
              <i className="fa-solid fa-robot"></i>
              <h4>AI Crop Doctor</h4>
              <p>Upload a photo of a diseased leaf to detect pests and get instant organic/chemical remedies.</p>
            </div>
            <div className="road-card">
              <i className="fa-solid fa-microchip"></i>
              <h4>Smart Crop Recommendation System</h4>
              <p>A system that suggests suitable crops based on soil type, location, season and weather conditions, helping farmers make better crop selection decisions.</p>
            </div>
            <div className="road-card">
              <i className="fa-solid fa-microphone"></i>
              <h4>Voice Assistant</h4>
              <p>Ask farming questions in Hindi, Bhojpuri, Maithili, and regional languages by speaking.</p>
            </div>
            <div className="road-card">
              <i className="fa-solid fa-calculator"></i>
              <h4>Soil Health & Fertilizer Calculator</h4>
              <p>Enter your land size, crop, and soil type to get exact NPK fertilizer dosage and organic manure recommendations.</p>
           </div>
          </div>
        </div>
      </section>

      {/* 7. VOICES FROM THE FIELD (DYNAMIC FEEDBACK) */}
      <section id="voices" className="section bg-dark-surface">
        <div className="container">
          <div className="center-header">
            <span className="section-tag dark-tag">VOICES FROM THE FIELD</span>
            <h2 className="section-title light-text">Farmers &amp; Experts, <span>Growing Together</span></h2>
            <p className="section-subtitle light-sub">Real feedback from farmers using AgriMitra. Share your experience to feature here!</p>
          </div>

          <div className="grid-3" id="feedback-list">
            {feedbacks.map((item, idx) => (
              <div className="feedback-card reveal-up in-view" key={idx}>
                <div className="fb-stars">{'⭐'.repeat(Number(item.rating) || 5)}</div>
                <p className="fb-text">"{item.message}"</p>
                <div className="fb-author">
                  <strong>{item.name}</strong>
                  <span>{item.location}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="feedback-cta-box">
            <p>Have you used AgriMitra for weather updates, mandi prices, or scheme information?</p>
            <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
              <i className="fa-solid fa-pen-to-square"></i> Write Your Feedback
            </button>
          </div>
        </div>
      </section>

      {/* FEEDBACK FORM MODAL */}
      {isModalOpen && (
        <div
          id="feedback-modal"
          className="modal-overlay active"
          onClick={(e) => {
            if (e.target.id === 'feedback-modal') setIsModalOpen(false);
          }}
        >
          <div className="modal-box">
            <div className="modal-header">
              <h3>Share Your Field Experience</h3>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}>&times;</button>
            </div>
            <form id="farmer-feedback-form" onSubmit={handleFeedbackSubmit}>
              <div className="form-group">
                <label>Your Name *</label>
                <input
                  type="text"
                  value={fbName}
                  onChange={(e) => setFbName(e.target.value)}
                  placeholder="e.g., Ramesh Kumar"
                  required
                />
              </div>
              <div className="form-group">
                <label>Role &amp; Village / District *</label>
                <input
                  type="text"
                  value={fbLocation}
                  onChange={(e) => setFbLocation(e.target.value)}
                  placeholder="e.g., Farmer - Katihar, Bihar"
                  required
                />
              </div>
              <div className="form-group">
                <label>Rating</label>
                <select value={fbRating} onChange={(e) => setFbRating(e.target.value)}>
                  <option value="5">⭐⭐⭐⭐⭐ (5/5 - Excellent)</option>
                  <option value="4">⭐⭐⭐⭐ (4/5 - Very Helpful)</option>
                  <option value="3">⭐⭐⭐ (3/5 - Good)</option>
                </select>
              </div>
              <div className="form-group">
                <label>Your Feedback Message *</label>
                <textarea
                  rows="4"
                  value={fbMessage}
                  onChange={(e) => setFbMessage(e.target.value)}
                  placeholder="How did AgriMitra help you in farming?"
                  required
                />
              </div>
              <button type="submit" className="btn-primary full-width">
                Submit &amp; Publish on Page
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 8. FREQUENTLY ASKED QUESTIONS (FAQ) */}
      <section id="faq" className="section bg-white">
        <div className="container faq-container">
          <div className="center-header">
            <span className="section-tag">FAQ</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">Everything you need to know about using AgriMitra.</p>
          </div>

          <div className="faq-list">
            {faqData.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div className={`faq-item ${isOpen ? 'active' : ''}`} key={idx}>
                  <button
                    className="faq-question"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  >
                    {faq.q} <i className="fa-solid fa-chevron-down"></i>
                  </button>
                  <div className="faq-answer">
                    <p>{faq.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;