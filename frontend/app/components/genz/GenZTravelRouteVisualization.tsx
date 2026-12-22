"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

type DemoTravelMode = "driving" | "transit" | "cycling" | "walking";

interface Waypoint {
  id: string;
  name: string;
  category: string;
  area: string;
  score: number;
  rating: string;
  image: string;
  distanceKm: number;
  durations: Record<DemoTravelMode, string>;
  reasons: string[];
}

const WAYPOINTS: Waypoint[] = [
  {
    id: "stop1",
    name: "Truffles Bistro",
    category: "Burger Bistro & Shakes",
    area: "St. Mark's Road",
    score: 91,
    rating: "4.6",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80",
    distanceKm: 4.8,
    durations: {
      driving: "14 mins",
      transit: "28 mins",
      cycling: "20 mins",
      walking: "58 mins",
    },
    reasons: ["Top burger consensus", "Budget friendly", "Outdoor patio"],
  },
  {
    id: "stop2",
    name: "Cubbon Park",
    category: "Botanical Nature Trail",
    area: "Central Bengaluru",
    score: 97,
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=600&q=80",
    distanceKm: 6.2,
    durations: {
      driving: "18 mins",
      transit: "34 mins",
      cycling: "26 mins",
      walking: "76 mins",
    },
    reasons: ["Main character golden hour", "300+ green acres", "Free entry"],
  },
  {
    id: "stop3",
    name: "Toit Brewpub",
    category: "Craft Microbrewery",
    area: "Indiranagar",
    score: 95,
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=600&q=80",
    distanceKm: 10.4,
    durations: {
      driving: "28 mins",
      transit: "48 mins",
      cycling: "44 mins",
      walking: "128 mins",
    },
    reasons: ["Craft beer flights", "Electric night vibe", "Wood-fired pizzas"],
  },
];

const MODE_CONFIGS: Record<
  DemoTravelMode,
  { label: string; icon: string; strokeColor: string; speedTag: string; note: string }
> = {
  driving: {
    label: "Car / Cab",
    icon: "🚗",
    strokeColor: "#c8ff29",
    speedTag: "OSRM Road Grid",
    note: "Real street-by-street arterial ETAs — no fake crow-flies miles.",
  },
  transit: {
    label: "Metro / Bus",
    icon: "🚇",
    strokeColor: "#00f5d4",
    speedTag: "Namma Metro + BMTC",
    note: "Snaps to Namma Metro corridors and rapid bus interchanges.",
  },
  cycling: {
    label: "Cycle",
    icon: "🚲",
    strokeColor: "#a855f7",
    speedTag: "Cycle Track Speed",
    note: "Paced at ~15 km/h across calm secondary & shaded streets.",
  },
  walking: {
    label: "Walk",
    icon: "🚶",
    strokeColor: "#ff4d6d",
    speedTag: "Pedestrian Pace",
    note: "Paced at ~4.5 km/h along walkable sidewalks and park loops.",
  },
};

interface TravelRouteVisualizationProps {
  primaryHref: string;
}

const ROUTE_SVG_PATH = "M 90 280 C 180 200, 260 220, 360 170 C 460 120, 560 260, 680 180 C 760 120, 830 150, 890 140";

export default function TravelRouteVisualization({ primaryHref }: TravelRouteVisualizationProps) {
  const [activeMode, setActiveMode] = useState<DemoTravelMode>("driving");
  const [selectedWaypoint, setSelectedWaypoint] = useState<number>(0);
  const [inView, setInView] = useState<boolean>(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const activeConfig = MODE_CONFIGS[activeMode];
  const activeSpot = WAYPOINTS[selectedWaypoint];

  return (
    <section
      ref={sectionRef}
      className={`route-vis-section ${inView ? "is-animated" : ""}`}
      id="travel-routes"
      aria-label="Animated Travel Route Visualization"
    >
      <div className="landing-container">
        {/* Section Header */}
        <div className="section-header-split">
          <div>
            <p className="eyebrow">🛸 Live Route Radar</p>
            <h2 className="section-heading">
              Real road ETAs. <em>Zero Silk Board surprises.</em>
            </h2>
          </div>
          <p className="section-lead">
            Other apps say &ldquo;3 km away&rdquo; and leave you stuck for an hour. Switch travel modes below to watch live OSRM road geometry and stop ETAs update in real time.
          </p>
        </div>

        {/* Interactive Travel Mode Controls */}
        <div className="route-vis-mode-bar">
          <div className="route-vis-mode-pills" role="radiogroup" aria-label="Select travel mode preview">
            {(Object.keys(MODE_CONFIGS) as DemoTravelMode[]).map((mode) => {
              const cfg = MODE_CONFIGS[mode];
              const isActive = activeMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  role="radio"
                  aria-checked={isActive}
                  className={`route-mode-btn ${isActive ? "active" : ""}`}
                  onClick={() => setActiveMode(mode)}
                >
                  <span className="route-mode-icon">{cfg.icon}</span>
                  <span className="route-mode-label">{cfg.label}</span>
                </button>
              );
            })}
          </div>

          <div className="route-mode-note">
            <span className="route-mode-speed-tag" style={{ color: activeConfig.strokeColor }}>
              {activeConfig.speedTag}
            </span>
            <span className="route-mode-note-text">{activeConfig.note}</span>
          </div>
        </div>

        {/* Main Route Visualization Canvas */}
        <div className="route-canvas-shell">
          {/* Animated SVG Map Ground */}
          <div className="route-map-backdrop" aria-hidden="true">
            {/* Cyber Neon Cartography Grid */}
            <svg className="route-map-grid-svg" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="mapGridPattern" width="44" height="44" patternUnits="userSpaceOnUse">
                  <path d="M 44 0 L 0 0 0 44" fill="none" stroke="rgba(0, 245, 212, 0.08)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#mapGridPattern)" />
            </svg>

            {/* Dynamic Road Path SVG */}
            <svg
              className="route-path-svg"
              viewBox="0 0 960 440"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <filter id="neonRouteGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Outer Glow Path */}
              <path
                d={ROUTE_SVG_PATH}
                stroke={activeConfig.strokeColor}
                strokeWidth="12"
                strokeOpacity="0.2"
                strokeLinecap="round"
                className="route-svg-glow"
              />

              {/* Main Animated Highway Stroke */}
              <path
                d={ROUTE_SVG_PATH}
                stroke={activeConfig.strokeColor}
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={activeMode === "transit" ? "10 10" : undefined}
                filter="url(#neonRouteGlow)"
                className="route-svg-main-path"
              />

              {/* Live Glowing Energy Orb Traveling Along Route */}
              <circle r="7" fill="#ffffff" filter="url(#neonRouteGlow)">
                <animateMotion dur="4.5s" repeatCount="indefinite" path={ROUTE_SVG_PATH} />
              </circle>
              <circle r="13" fill={activeConfig.strokeColor} fillOpacity="0.35">
                <animateMotion dur="4.5s" repeatCount="indefinite" path={ROUTE_SVG_PATH} />
              </circle>
            </svg>

            {/* Start Marker Pin (Koramangala) */}
            <div className="route-pin route-pin-start" style={{ left: "9%", top: "63%" }}>
              <span className="route-radar-pulse" />
              <div className="route-pin-bubble start-bubble">
                <span>📍 Start: Koramangala 4th Block</span>
              </div>
            </div>

            {/* Stop 1 Pin (Truffles) */}
            <button
              type="button"
              className={`route-pin route-pin-stop stop-1 ${selectedWaypoint === 0 ? "selected" : ""}`}
              style={{ left: "37%", top: "38%", background: "transparent", border: "none", padding: 0 }}
              onClick={() => setSelectedWaypoint(0)}
              aria-label="Inspect Stop 1: Truffles Bistro"
            >
              <div className="route-pin-badge">
                <span>1</span>
              </div>
              <span className="route-pin-tag">Truffles · {WAYPOINTS[0].durations[activeMode]}</span>
            </button>

            {/* Stop 2 Pin (Cubbon Park) */}
            <button
              type="button"
              className={`route-pin route-pin-stop stop-2 ${selectedWaypoint === 1 ? "selected" : ""}`}
              style={{ left: "70%", top: "41%", background: "transparent", border: "none", padding: 0 }}
              onClick={() => setSelectedWaypoint(1)}
              aria-label="Inspect Stop 2: Cubbon Park"
            >
              <div className="route-pin-badge">
                <span>2</span>
              </div>
              <span className="route-pin-tag">Cubbon Park · {WAYPOINTS[1].durations[activeMode]}</span>
            </button>

            {/* Stop 3 Pin (Toit Indiranagar) */}
            <button
              type="button"
              className={`route-pin route-pin-stop stop-3 ${selectedWaypoint === 2 ? "selected" : ""}`}
              style={{ left: "91%", top: "31%", background: "transparent", border: "none", padding: 0 }}
              onClick={() => setSelectedWaypoint(2)}
              aria-label="Inspect Stop 3: Toit Brewpub"
            >
              <div className="route-pin-badge">
                <span>3</span>
              </div>
              <span className="route-pin-tag">Toit · {WAYPOINTS[2].durations[activeMode]}</span>
            </button>
          </div>

          {/* Featured Waypoint Inspection Card */}
          <div className="route-waypoint-hud">
            <div className="route-hud-header">
              <span className="route-hud-eyebrow">⚡ STOP #{selectedWaypoint + 1} ON RADAR</span>
              <span className="route-hud-match">★ {activeSpot.score}% VIBE</span>
            </div>

            <div className="route-hud-body">
              <img
                src={activeSpot.image}
                alt={activeSpot.name}
                className="route-hud-thumb"
              />
              <div className="route-hud-info">
                <h4 className="route-hud-title">{activeSpot.name}</h4>
                <p className="route-hud-category">{activeSpot.category} · {activeSpot.area}</p>
                <div className="route-hud-metrics">
                  <span className="route-metric-pill">
                    📍 {activeSpot.distanceKm} km road
                  </span>
                  <span className="route-metric-pill highlight">
                    ⏱️ ~{activeSpot.durations[activeMode]} by {activeConfig.label}
                  </span>
                </div>
              </div>
            </div>

            <div className="route-hud-chips">
              {activeSpot.reasons.map((r) => (
                <span key={r} className="route-reason-chip">
                  ✦ {r}
                </span>
              ))}
            </div>

            {/* Waypoint Switcher Buttons */}
            <div className="route-hud-switcher">
              {WAYPOINTS.map((wp, idx) => (
                <button
                  key={wp.id}
                  type="button"
                  className={`route-hud-switch-btn ${selectedWaypoint === idx ? "active" : ""}`}
                  onClick={() => setSelectedWaypoint(idx)}
                >
                  <span>Stop {idx + 1}: {wp.name.split(" ")[0]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Banner linking to Planner */}
        <div className="route-vis-footer">
          <div className="route-footer-content">
            <strong>Drop your actual pickup location in 2 seconds.</strong>
            <span>Get real OSRM road travel times from anywhere in Bengaluru straight to the spot.</span>
          </div>
          <Link href={primaryHref} className="btn-hero-primary btn-shimmer" style={{ padding: "12px 22px", fontSize: "0.92rem", whiteSpace: "nowrap" }}>
            Open Route Planner →
          </Link>
        </div>
      </div>
    </section>
  );
}
