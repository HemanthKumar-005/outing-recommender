"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { useAuth } from "../context/AuthContext";
import GenZStickyStorytelling from "../components/genz/GenZStickyStorytelling";
import GenZTravelRouteVisualization from "../components/genz/GenZTravelRouteVisualization";
import GenZInteractiveDiscovery from "../components/genz/GenZInteractiveDiscovery";

const FAQS = [
  {
    q: "How do you calculate travel time without fake straight-line miles?",
    a: "We plug directly into real road-network routing (OSRM) so your car, metro/bus, cycle, or walking ETAs reflect actual Bengaluru roads—no getting catfished by a '2 km away' spot that takes 45 minutes.",
  },
  {
    q: "Can my broke friend and my boujee friend actually agree on one place?",
    a: "100%. Turn on Squad Mode and our anti-veto consensus engine (Least Misery & Borda Count) balances everyone's budget tier, cravings, and dislikes so nobody ends up miserable.",
  },
  {
    q: "Do I have to share live GPS or know coordinates?",
    a: "Nope. Just type a neighborhood, metro station, or landmark (like Indiranagar 100ft Rd or Church Street) and our autocomplete locks onto it instantly.",
  },
  {
    q: "Will it send us somewhere that's already closed or rained out?",
    a: "Never. Every venue is checked against live day-of-week operating hours and current Bengaluru weather—pushing rooftops when it's breezy and cozy indoor cafes/museums if it starts pouring.",
  },
  {
    q: "Is Nearby actually free to use?",
    a: "Zero paywalls, zero subscriptions. Explore spots, run squad consensus, and grab routes completely free. You only pay for whatever you order at the spot.",
  },
];

const HERO_TAGLINES = [
  "Skip the \"idk u pick\".",
  "Drop the pin.",
  "Vibe check passed.",
  "Zero FOMO tonight.",
];

const MARQUEE_ITEMS = [
  "⚡ STOP ASKING \"WHERE WE GOING?\"",
  "🚗 REAL OSRM ROAD ETAS",
  "💸 BUDGET-LOCKED PICKS",
  "🫶 ZERO-VETO SQUAD MATH",
  "🏛️ 790+ BLR SPOTS & HIDDEN GEMS",
  "🌦️ WEATHER-PROOF NIGHTS",
  "🕒 LIVE OPEN-HOURS GUARD",
];

const STEP1_HUBS = [
  { label: "✨ Indiranagar", query: "Indiranagar, Bengaluru", count: "210+ neon cafes & taprooms" },
  { label: "🌳 Cubbon Park", query: "Cubbon Park, Central BLR", count: "145+ leafy walks & museums" },
  { label: "☕ Koramangala", query: "Koramangala 4th Block", count: "180+ late-night hangouts" },
];

const STEP2_MODES = [
  { id: "car", icon: "🚗", time: "16m", route: "6.8 km · 100ft Rd" },
  { id: "metro", icon: "🚇", time: "24m", route: "Purple Line + Walk" },
  { id: "bike", icon: "🚲", time: "28m", route: "Tree-lined backroads" },
  { id: "walk", icon: "🚶", time: "45m", route: "Pedestrian pathway" },
];

const STEP3_VIBES = [
  { id: "friends", label: "🎉 Squad Hang", harmony: "96% Harmony", budget: "₹400 – ₹750 / head" },
  { id: "date", label: "💘 Date Night", harmony: "98% Vibe Match", budget: "₹800 – ₹1,500 / head" },
];

export default function LandingPage() {
  const { isAuthenticated } = useAuth();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Cycling kinetic hero taglines
  const [taglineIdx, setTaglineIdx] = useState(0);
  const [taglineFade, setTaglineFade] = useState(true);

  // Interactive micro-mockup states inside Step cards
  const [step1Hub, setStep1Hub] = useState(0);
  const [step2Mode, setStep2Mode] = useState(0);
  const [step3Vibe, setStep3Vibe] = useState(0);

  // Interactive mouse spotlight for hero
  const [heroSpot, setHeroSpot] = useState({ x: 65, y: 35 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineFade(false);
      setTimeout(() => {
        setTaglineIdx((prev) => (prev + 1) % HERO_TAGLINES.length);
        setTaglineFade(true);
      }, 280);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const primaryHref = isAuthenticated ? "/planner" : "/login";

  // Intersection Observer for scroll-reveal staggered animations
  const revealRefs = useRef<(Element | null)[]>([]);

  const registerRef = useCallback((el: Element | null) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el);
    }
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      revealRefs.current.forEach((el) => {
        if (el) el.classList.add("is-visible");
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    revealRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setHeroSpot({ x, y });
  };

  const activeHub = STEP1_HUBS[step1Hub];
  const activeMode = STEP2_MODES[step2Mode];
  const activeVibe = STEP3_VIBES[step3Vibe];

  return (
    <div className="landing-page genz-landing">
      {/* 1. HERO SECTION — Kinetic Neon Editorial */}
      <section
        className="landing-hero"
        onMouseMove={handleHeroMouseMove}
        style={
          {
            "--spot-x": `${heroSpot.x}%`,
            "--spot-y": `${heroSpot.y}%`,
          } as React.CSSProperties
        }
      >
        {/* Ambient Cyber Grid & Kinetic Aurora Orbs */}
        <div className="hero-cyber-grid" aria-hidden="true" />
        <div className="hero-aurora-orb orb-lime" aria-hidden="true" />
        <div className="hero-aurora-orb orb-violet" aria-hidden="true" />
        <div className="hero-aurora-orb orb-coral" aria-hidden="true" />
        <div className="hero-mouse-spotlight" aria-hidden="true" />

        <div className="landing-container landing-hero-grid">
          {/* Left Column: Hero Content & Kinetic CTAs */}
          <div className="hero-content">
            <div className="hero-eyebrow-pill hero-animate-eyebrow">
              <span className="hero-eyebrow-dot" />
              <span>LIVE IN BENGALURU · ZERO BORING NIGHTS</span>
            </div>

            <h1 className="landing-hero-title hero-animate-title">
              Touch grass.
              <br />
              <span
                className={`accent-text hero-dynamic-tagline ${taglineFade ? "is-in" : "is-out"}`}
              >
                {HERO_TAGLINES[taglineIdx]}
              </span>
            </h1>

            <p className="landing-hero-sub hero-animate-sub">
              No more 45-minute group chat debates that end with everyone staying home. Nearby locks in trending cafes, breweries, parks &amp; heritage gems matched to your crew&apos;s exact budget, weather, and real road ETA.
            </p>

            <div className="landing-hero-actions hero-animate-actions">
              <Link href={primaryHref} className="btn-hero-primary btn-shimmer">
                <span>Drop the Pin &amp; Plan</span>
                <span className="btn-arrow" aria-hidden="true">→</span>
              </Link>
              <a href="#how-it-works" className="btn-hero-secondary">
                <span>See How It Works</span>
                <span aria-hidden="true">✨</span>
              </a>
            </div>

            {/* Live Gen-Z Telemetry Stat Pills */}
            <div className="hero-feature-pills hero-animate-pills">
              <div className="hero-feature-item">
                <span className="hero-feature-icon">🚗</span>
                <span>OSRM Road ETAs</span>
              </div>
              <div className="hero-feature-item">
                <span className="hero-feature-icon">🫶</span>
                <span>Anti-Veto Squad Sync</span>
              </div>
              <div className="hero-feature-item">
                <span className="hero-feature-icon">💸</span>
                <span>4 Budget Tiers</span>
              </div>
              <div className="hero-feature-item">
                <span className="hero-feature-icon">🕒</span>
                <span>790+ Verified Spots</span>
              </div>
            </div>
          </div>

          {/* Right Column: Flashy 3D Kinetic Collage Stage */}
          <div className="hero-visual-stage hero-animate-visual">
            {/* Animated Neon Laser SVG Route */}
            <svg
              className="hero-route-svg"
              viewBox="0 0 500 500"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="heroLaserGrad" x1="60" y1="420" x2="430" y2="70" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#c8ff29" />
                  <stop offset="50%" stopColor="#00f5d4" />
                  <stop offset="100%" stopColor="#ff4d6d" />
                </linearGradient>
                <filter id="heroGlow" x="-30%" y="-30%" width="160%" height="160%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <path
                d="M 60 420 C 120 380, 160 300, 250 250 C 340 200, 380 120, 430 70"
                stroke="url(#heroLaserGrad)"
                strokeWidth="3"
                strokeDasharray="600"
                strokeDashoffset="600"
                filter="url(#heroGlow)"
                style={{ animation: "drawRoute 2s cubic-bezier(0.16, 1, 0.3, 1) forwards 0.3s" }}
              />
              <circle r="6" fill="#c8ff29" filter="url(#heroGlow)">
                <animateMotion
                  dur="3.6s"
                  repeatCount="indefinite"
                  path="M 60 420 C 120 380, 160 300, 250 250 C 340 200, 380 120, 430 70"
                />
              </circle>
              <circle cx="60" cy="420" r="6" fill="#c8ff29" />
              <circle cx="250" cy="250" r="5" fill="#00f5d4" />
              <circle cx="430" cy="70" r="7" fill="#ff4d6d" />
            </svg>

            {/* Card 1 - Main Centerpiece */}
            <div className="hero-photo-card hero-photo-main">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=700&q=85"
                alt="Windmills Craftworks Dining"
                className="hero-photo-img"
              />
              <div className="hero-photo-overlay" />
              <div className="hero-photo-top-chip">🔥 TRENDING TONIGHT</div>
              <div className="hero-photo-caption">
                <span className="hero-photo-tag">98% VIBE MATCH</span>
                <span className="hero-photo-title">Windmills Craftworks</span>
              </div>
            </div>

            {/* Card 2 - Social Taproom */}
            <div className="hero-photo-card hero-photo-social">
              <img
                src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=500&q=80"
                alt="Toit Brewpub"
                className="hero-photo-img"
              />
              <div className="hero-photo-overlay" />
              <div className="hero-photo-caption">
                <span className="hero-photo-tag">CRAFT &amp; SQUAD</span>
                <span className="hero-photo-title">Toit Indiranagar</span>
              </div>
            </div>

            {/* Card 3 - Botanical Nature */}
            <div className="hero-photo-card hero-photo-park">
              <img
                src="https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=500&q=80"
                alt="Cubbon Park trails"
                className="hero-photo-img"
              />
              <div className="hero-photo-overlay" />
              <div className="hero-photo-caption">
                <span className="hero-photo-tag">TOUCH GRASS</span>
                <span className="hero-photo-title">Cubbon Park</span>
              </div>
            </div>

            {/* Floating Neon Glass HUD Cards */}
            <div className="hero-float-card hero-float-card-1">
              <div className="float-card-icon">⚡</div>
              <div>
                <p className="float-card-title">
                  <span className="hud-live-ping" />
                  16m Road ETA
                </p>
                <p className="float-card-sub">Koramangala → Indiranagar</p>
              </div>
            </div>

            <div className="hero-float-card hero-float-card-2">
              <div className="float-card-icon">🫶</div>
              <div>
                <p className="float-card-title">Squad Harmony 96%</p>
                <p className="float-card-sub">4 friends locked in · 0 vetoes</p>
              </div>
            </div>

            <div className="hero-float-card hero-float-card-3">
              <div className="float-card-icon">🌤️</div>
              <div>
                <p className="float-card-title">22°C · Rooftop Szn</p>
                <p className="float-card-sub">Outdoor seats unlocked</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KINETIC MARQUEE TICKER TAPE */}
      <div className="genz-marquee-strip" aria-hidden="true">
        <div className="genz-marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="genz-marquee-item">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* 2. HOW IT WORKS — Interactive 4-Stage Neon Pipeline */}
      <section id="how-it-works" className="landing-section landing-section-dark-alt">
        <div className="landing-container">
          <div className="section-header-split">
            <div className="reveal" ref={registerRef}>
              <div className="steps-flow-eyebrow">
                <span className="steps-pulse-dot" />
                <span>⚡ 4-Step Speedrun</span>
              </div>
              <h2 className="section-heading">
                From dead group chat to <em>outside in 30 seconds.</em>
              </h2>
            </div>
            <p className="section-lead reveal" ref={registerRef}>
              Tap the interactive previews below—set your vibe, lock your budget, and watch Nearby compute real routes &amp; consensus.
            </p>
          </div>

          <div className="steps-flow-wrapper">
            {/* Glowing Laser Pipeline Bar on Desktop */}
            <div className="steps-flow-pipeline" aria-hidden="true">
              <div className="steps-pipeline-line" />
              <div className="steps-pipeline-beam" />
            </div>

            <div className="steps-grid stagger-children" ref={registerRef}>
              {/* STEP 1 */}
              <div className="step-card step-accent-lime" style={{ "--i": 0 } as React.CSSProperties}>
                <div className="step-header">
                  <div className="step-badge">
                    <span className="step-icon">📍</span>
                    <span className="step-num">01</span>
                  </div>
                  <span className="step-stage-pill">Drop Zone</span>
                </div>

                <h3 className="step-card-title">Pick Your Neighborhood</h3>
                <p className="step-card-desc">
                  Search any BLR hub or landmark—no awkward lat/lng math. Tap a hub below to preview:
                </p>

                <div className="step-mockup">
                  <div className="mockup-search-bar">
                    <span className="mockup-search-icon">🔍</span>
                    <span className="mockup-search-text">{activeHub.query}</span>
                    <span className="mockup-search-cursor" />
                  </div>
                  <div className="mockup-chips-row">
                    {STEP1_HUBS.map((hub, idx) => (
                      <button
                        key={hub.label}
                        type="button"
                        onClick={() => setStep1Hub(idx)}
                        className={`mockup-chip ${step1Hub === idx ? "active" : ""}`}
                      >
                        {hub.label}
                      </button>
                    ))}
                  </div>
                  <div className="mockup-stat-note">
                    <span className="mockup-live-dot" />
                    <span>{activeHub.count}</span>
                  </div>
                </div>

                <div className="step-tag-row">
                  <span className="step-mini-tag">⚡ Instant Autocomplete</span>
                  <span className="step-mini-tag">🏛️ Hidden Gems</span>
                </div>
              </div>

              {/* STEP 2 */}
              <div className="step-card step-accent-cyan" style={{ "--i": 1 } as React.CSSProperties}>
                <div className="step-header">
                  <div className="step-badge">
                    <span className="step-icon">🛸</span>
                    <span className="step-num">02</span>
                  </div>
                  <span className="step-stage-pill">Road Radar</span>
                </div>

                <h3 className="step-card-title">Lock Mode &amp; Real ETAs</h3>
                <p className="step-card-desc">
                  Driving, metro, cycle, or walk? Tap any mode to switch live OSRM road travel calculations:
                </p>

                <div className="step-mockup">
                  <div className="mockup-mode-switch">
                    {STEP2_MODES.map((m, idx) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setStep2Mode(idx)}
                        className={`mockup-mode-btn ${step2Mode === idx ? "active" : ""}`}
                      >
                        {m.icon} {m.time}
                      </button>
                    ))}
                  </div>
                  <div className="mockup-route-preview">
                    <div className="mockup-route-line">
                      <span className="mockup-route-dot start" />
                      <span className="mockup-route-dash" />
                      <span className="mockup-car-icon">{activeMode.icon}</span>
                      <span className="mockup-route-dash" />
                      <span className="mockup-route-dot end" />
                    </div>
                    <div className="mockup-route-labels">
                      <span>Start</span>
                      <span className="mockup-route-dist">{activeMode.route}</span>
                      <span>Dest</span>
                    </div>
                  </div>
                </div>

                <div className="step-tag-row">
                  <span className="step-mini-tag">🛣️ OSRM Geometry</span>
                  <span className="step-mini-tag">⏱️ 4 Transit Modes</span>
                </div>
              </div>

              {/* STEP 3 */}
              <div className="step-card step-accent-violet" style={{ "--i": 2 } as React.CSSProperties}>
                <div className="step-header">
                  <div className="step-badge">
                    <span className="step-icon">🫶</span>
                    <span className="step-num">03</span>
                  </div>
                  <span className="step-stage-pill">Squad Sync</span>
                </div>

                <h3 className="step-card-title">Vibe Check &amp; Budget</h3>
                <p className="step-card-desc">
                  Match your aesthetic and wallet. Multi-agent consensus prevents vetoes across the crew:
                </p>

                <div className="step-mockup">
                  <div className="mockup-vibe-chips">
                    {STEP3_VIBES.map((v, idx) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setStep3Vibe(idx)}
                        className={`mockup-vibe-tag ${step3Vibe === idx ? "active" : ""}`}
                      >
                        {v.label}
                      </button>
                    ))}
                  </div>
                  <div className="mockup-group-status">
                    <div className="mockup-avatar-stack">
                      <span className="mockup-avatar" title="You">🧑</span>
                      <span className="mockup-avatar" title="Priya">👩</span>
                      <span className="mockup-avatar" title="Rahul">👨</span>
                      <span className="mockup-avatar-count">+2</span>
                    </div>
                    <div className="mockup-harmony-metric">
                      <span className="mockup-harmony-pct">{activeVibe.harmony}</span>
                      <span className="mockup-harmony-desc">Zero Vetoes</span>
                    </div>
                  </div>
                  <div className="mockup-budget-preview">
                    <span>💸 Budget Target:</span>
                    <span className="mockup-budget-pill">{activeVibe.budget}</span>
                  </div>
                </div>

                <div className="step-tag-row">
                  <span className="step-mini-tag">⚖️ Least Misery AI</span>
                  <span className="step-mini-tag">🪙 Budget Guard</span>
                </div>
              </div>

              {/* STEP 4 */}
              <div className="step-card step-accent-coral" style={{ "--i": 3 } as React.CSSProperties}>
                <div className="step-header">
                  <div className="step-badge">
                    <span className="step-icon">🗺️</span>
                    <span className="step-num">04</span>
                  </div>
                  <span className="step-stage-pill">Send It</span>
                </div>

                <h3 className="step-card-title">Pin, Reserve &amp; Pull Up</h3>
                <p className="step-card-desc">
                  Inspect match breakdowns on the interactive map, check live hours, and navigate in one tap:
                </p>

                <div className="step-mockup mockup-spot-card">
                  <div className="mockup-spot-header">
                    <div className="mockup-spot-thumb">
                      <span>🍺</span>
                    </div>
                    <div className="mockup-spot-info">
                      <div className="mockup-spot-name">Toit Brewpub</div>
                      <div className="mockup-spot-meta">⭐ 4.8 · Indiranagar</div>
                    </div>
                    <span className="mockup-match-pill">98%</span>
                  </div>
                  <div className="mockup-spot-status">
                    <span className="mockup-open-dot" />
                    <span>Open Now · Closes 1:00 AM</span>
                  </div>
                  <div className="mockup-spot-actions">
                    <span className="mockup-action-btn primary">🧭 Directions</span>
                    <span className="mockup-action-btn">📅 Reserve</span>
                  </div>
                </div>

                <div className="step-tag-row">
                  <span className="step-mini-tag">🗺️ Live Map Pins</span>
                  <span className="step-mini-tag">📲 1-Tap Maps</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE EXPERIENCE 1: Scroll-Synced Sticky Storytelling */}
      <GenZStickyStorytelling primaryHref={primaryHref} />

      {/* 4. SIGNATURE EXPERIENCE 2: Live Neon Travel Route Radar */}
      <GenZTravelRouteVisualization primaryHref={primaryHref} />

      {/* 5. SIGNATURE EXPERIENCE 3: Interactive Vibe Switcher */}
      <GenZInteractiveDiscovery primaryHref={primaryHref} />

      {/* 6. TRAVEL-SMART NEON BENTO GRID */}
      <section id="travel-smart" className="landing-section landing-section-dark">
        <div className="landing-container">
          <div className="section-header reveal" ref={registerRef}>
            <p className="eyebrow">🧠 Under The Hood</p>
            <h2 className="section-heading">
              Six live signals. <em>Zero basic lists.</em>
            </h2>
            <p className="section-lead">
              Most apps dump generic ads and sponsored pins. Nearby runs an XGBoost + context-aware scoring pipeline built for real life in Bengaluru.
            </p>
          </div>

          <div className="bento-grid stagger-children" ref={registerRef}>
            <div className="bento-card bento-glow-lime" style={{ "--i": 0 } as React.CSSProperties}>
              <div className="bento-kicker">OSRM Road Routing</div>
              <h3 className="bento-title">Real Travel ETAs</h3>
              <p className="bento-desc">
                Actual driving, walking, cycling, and transit times from your exact pickup neighborhood—never misleading straight-line air miles.
              </p>
            </div>

            <div className="bento-card bento-glow-cyan" style={{ "--i": 1 } as React.CSSProperties}>
              <div className="bento-kicker">Interactive Map</div>
              <h3 className="bento-title">Drop Pins &amp; Go</h3>
              <p className="bento-desc">
                Explore scored spots on an interactive map, inspect breakdown badges, and launch Google Maps turn-by-turn navigation in one tap.
              </p>
            </div>

            <div className="bento-card bento-glow-coral" style={{ "--i": 2 } as React.CSSProperties}>
              <div className="bento-kicker">Weather Radar</div>
              <h3 className="bento-title">Rain-Proof Plans</h3>
              <p className="bento-desc">
                Breezy golden hour? Open-air gardens and rooftops. Sudden BLR downpour? Cozy cafes, indoor breweries, and museums jump to #1.
              </p>
            </div>

            <div className="bento-card wide bento-glow-violet" style={{ "--i": 3 } as React.CSSProperties}>
              <div className="bento-kicker">Anti-Veto Consensus</div>
              <h3 className="bento-title">Squad Harmony Engine</h3>
              <p className="bento-desc">
                Four friends, four budgets, zero agreement? Least Misery consensus computes a spot everyone genuinely likes without anyone taking an L.
              </p>
              <div className="signal-bar-row">
                <span>Vibe &amp; Category Match</span>
                <div className="signal-track">
                  <div className="signal-fill signal-fill-animated" style={{ width: "95%" }} />
                </div>
                <span className="signal-pct">95%</span>
              </div>
              <div className="signal-bar-row">
                <span>Road Distance &amp; ETA</span>
                <div className="signal-track">
                  <div className="signal-fill signal-fill-animated" style={{ width: "92%", animationDelay: "0.4s" }} />
                </div>
                <span className="signal-pct">92%</span>
              </div>
              <div className="signal-bar-row">
                <span>Weather &amp; Hours Fit</span>
                <div className="signal-track">
                  <div className="signal-fill signal-fill-animated" style={{ width: "88%", animationDelay: "0.6s" }} />
                </div>
                <span className="signal-pct">88%</span>
              </div>
            </div>

            <div className="bento-card bento-glow-lime" style={{ "--i": 4 } as React.CSSProperties}>
              <div className="bento-kicker">Zero Locked Doors</div>
              <h3 className="bento-title">Verified Hours Guard</h3>
              <p className="bento-desc">
                Every venue is filtered against real day-of-week operating hours so your squad never pulls up to a shuttered gate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ ACCORDION */}
      <section id="faq" className="landing-section landing-section-dark-alt">
        <div className="landing-container faq-grid">
          <div className="section-header reveal" ref={registerRef}>
            <p className="eyebrow">💬 Real Talk</p>
            <h2 className="section-heading">
              Got <em>questions?</em>
            </h2>
            <p className="section-lead">
              No fluff, just straight answers about how Nearby plans your outings.
            </p>
          </div>

          <div className="stagger-children" ref={registerRef}>
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div className={`faq-item ${isOpen ? "faq-open" : ""}`} key={item.q} style={{ "--i": idx } as React.CSSProperties}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-toggle-icon" aria-hidden="true">
                      +
                    </span>
                  </button>
                  <div
                    className="faq-accordion-body"
                    style={{
                      maxHeight: isOpen ? "400px" : "0",
                      opacity: isOpen ? 1 : 0,
                      overflow: "hidden",
                      transition: "max-height 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease, margin 0.3s ease",
                      marginBottom: isOpen ? "16px" : "0",
                    }}
                  >
                    <p className="faq-answer">{item.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. CLOSING HYPER-CTA BANNER */}
      <section className="closing-band">
        <div className="closing-plasma-glow" aria-hidden="true" />
        <div className="landing-container reveal" ref={registerRef} style={{ position: "relative", zIndex: 2 }}>
          <p className="eyebrow">🚀 Tonight&apos;s Move</p>
          <h2 className="section-heading" style={{ fontSize: "clamp(2.2rem, 4.4vw, 3.6rem)" }}>
            Make the plan. <em>Not the excuses.</em>
          </h2>
          <p className="section-lead" style={{ margin: "14px auto 30px", maxWidth: "48ch" }}>
            Drop your neighborhood, pick your budget &amp; vibe, and get curated BLR spots with real road ETAs in seconds.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
            <Link href={primaryHref} className="btn-hero-primary btn-shimmer" style={{ fontSize: "1.08rem", padding: "15px 32px" }}>
              Plan Your Outing Now →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
