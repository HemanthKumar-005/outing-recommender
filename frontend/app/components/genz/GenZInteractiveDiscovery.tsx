"use client";

import { useState } from "react";
import Link from "next/link";
import { getPlaceImageUrl } from "../../utils/placeImages";

export type PreviewScenario = "friends" | "couple" | "family";

export type PreviewSpot = {
  name: string;
  category: string;
  score: number;
  meta: string;
  travel: string;
  price: string;
  reasons: string[];
  bookingUrl?: string;
  verified: boolean;
};

export const SCENARIOS: Record<
  PreviewScenario,
  { label: string; icon: string; tag: string; context: string; weather: string; spots: PreviewSpot[] }
> = {
  friends: {
    label: "Squad Night Out",
    icon: "🥂",
    tag: "Chaotic & Lively",
    context: "Koramangala → Indiranagar",
    weather: "🌙 Fri 8 PM · 22°C Clear Sky",
    spots: [
      {
        name: "Toit Brewpub",
        category: "Craft Brewery",
        score: 95,
        meta: "Indiranagar · ★ 4.7 (620+)",
        travel: "🚗 5.2 km · ~16 mins",
        price: "₹800 – ₹1,400 · $$$",
        reasons: ["Top squad consensus", "Open until 1 AM", "Iconic craft taps"],
        bookingUrl: "https://toit.in/indiranagar-reservations",
        verified: true,
      },
      {
        name: "Truffles",
        category: "Burger Bistro",
        score: 91,
        meta: "St. Mark's Road · ★ 4.6 (850+)",
        travel: "🚗 4.8 km · ~14 mins",
        price: "₹350 – ₹600 · $$",
        reasons: ["Wallet-friendly favorites", "5 min walk from Metro", "Elite burgers & shakes"],
        bookingUrl: "https://www.zomato.com/bangalore/truffles-st-marks-road/book",
        verified: true,
      },
      {
        name: "Third Wave Coffee",
        category: "Specialty Cafe",
        score: 88,
        meta: "Koramangala 4th · ★ 4.6",
        travel: "🚗 1.1 km · ~4 mins",
        price: "₹250 – ₹450 · $$",
        reasons: ["Aesthetic outdoor seats", "Midnight coffee runs", "Fast Wi-Fi & vibes"],
        verified: true,
      },
    ],
  },
  couple: {
    label: "Aesthetic Date Night",
    icon: "💘",
    tag: "Main Character Energy",
    context: "Jayanagar → Whitefield / Central",
    weather: "✨ Sat 7 PM · 21°C Breeze",
    spots: [
      {
        name: "Windmills Craftworks",
        category: "Jazz Lounge & Dining",
        score: 97,
        meta: "Whitefield · ★ 4.8",
        travel: "🚗 18.2 km · ~42 mins",
        price: "₹1,800+ · $$$$",
        reasons: ["Live acoustic jazz", "Moody craft aesthetic", "Fine dining menu"],
        bookingUrl: "https://craftworks.windmills.in/reserve",
        verified: true,
      },
      {
        name: "National Gallery of Modern Art",
        category: "Heritage Museum & Garden",
        score: 91,
        meta: "Palace Road · ★ 4.6",
        travel: "🚗 6.8 km · ~20 mins",
        price: "₹50 entry · $",
        reasons: ["Dreamy courtyard cafe", "Sculpture gardens", "Golden-hour photo spots"],
        verified: true,
      },
      {
        name: "Blue Tokai Coffee Roasters",
        category: "Artisan Cafe",
        score: 87,
        meta: "Indiranagar · ★ 4.5",
        travel: "🚗 8.4 km · ~24 mins",
        price: "₹300 – ₹550 · $$",
        reasons: ["Sourdough & pour-overs", "Warm ambient lighting", "Zero awkward silence"],
        verified: true,
      },
    ],
  },
  family: {
    label: "Touch Grass & Culture",
    icon: "🌿",
    tag: "Chill & Heritage",
    context: "Electronic City → Central BLR",
    weather: "☀️ Sun 10 AM · 24°C Sunny",
    spots: [
      {
        name: "Cubbon Park",
        category: "Botanical Park",
        score: 98,
        meta: "Central BLR · ★ 4.7",
        travel: "🚗 16.5 km · ~35 mins",
        price: "Free Entry",
        reasons: ["Traffic-free Sunday loops", "300+ leafy green acres", "Picnic & dog friendly"],
        verified: true,
      },
      {
        name: "Visvesvaraya Industrial & Tech Museum",
        category: "Science Museum",
        score: 93,
        meta: "Kasturba Road · ★ 4.6",
        travel: "🚗 16.8 km · ~36 mins",
        price: "₹85 / person · $",
        reasons: ["Hands-on exhibits", "Rain-proof indoor gem", "Nostalgic BLR classic"],
        verified: true,
      },
      {
        name: "Mavalli Tiffin Room (MTR)",
        category: "Heritage Restaurant",
        score: 92,
        meta: "Lalbagh Road · ★ 4.5",
        travel: "🚗 15.1 km · ~32 mins",
        price: "₹200 – ₹400 · $$",
        reasons: ["Iconic dosa & filter kaapi", "Pure vegetarian", "100-year legacy"],
        verified: true,
      },
    ],
  },
};

interface InteractiveDiscoveryProps {
  primaryHref: string;
}

export default function InteractiveDiscovery({ primaryHref }: InteractiveDiscoveryProps) {
  const [scenario, setScenario] = useState<PreviewScenario>("friends");
  const currentScenario = SCENARIOS[scenario];

  return (
    <section id="preview" className="landing-section landing-section-dark-alt" aria-label="Interactive Destination Discovery">
      <div className="landing-container">
        {/* Section Header */}
        <div className="section-header-split">
          <div>
            <p className="eyebrow">🎛️ Live Vibe Switcher</p>
            <h2 className="section-heading">
              Different crew? <em>Instant vibe shift.</em>
            </h2>
          </div>
          <p className="section-lead">
            Tap any mood preset to preview how Nearby reranks venues, travel ETAs, pricing tiers, and direct reservations in real time.
          </p>
        </div>

        {/* Discovery Shell */}
        <div className="discovery-shell">
          {/* Mode Switcher Sidebar */}
          <div className="discovery-sidebar">
            <div className="discovery-sidebar-top">
              <span className="eyebrow" style={{ marginBottom: "12px", display: "block" }}>
                Pick Your Vibe
              </span>
              <div className="discovery-tab-list" role="tablist" aria-label="Outing scenarios">
                {(Object.keys(SCENARIOS) as PreviewScenario[]).map((key) => {
                  const s = SCENARIOS[key];
                  const isActive = scenario === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`discovery-tab-btn ${isActive ? "active" : ""}`}
                      onClick={() => setScenario(key)}
                    >
                      <div className="discovery-tab-icon">{s.icon}</div>
                      <div className="discovery-tab-text">
                        <span className="discovery-tab-title">{s.label}</span>
                        <span className="discovery-tab-tag">{s.tag}</span>
                      </div>
                      <span className="discovery-tab-arrow" aria-hidden="true">→</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="discovery-sidebar-footer">
              <p className="discovery-sidebar-tip">
                Every pick is cross-checked against live day-of-week hours, weather radar, and real OSRM routes.
              </p>
              <Link href={primaryHref} className="btn-hero-primary btn-shimmer" style={{ width: "100%", justifyContent: "center", padding: "12px 18px", fontSize: "0.92rem" }}>
                Lock In This Vibe →
              </Link>
            </div>
          </div>

          {/* Cards Stage */}
          <div className="discovery-cards-stage">
            {/* Live Scenario Context Pill */}
            <div className="discovery-context-banner">
              <div className="discovery-context-route">
                <span>📍 {currentScenario.context}</span>
              </div>
              <div className="discovery-context-weather">
                <span>{currentScenario.weather}</span>
              </div>
            </div>

            {/* Staggered Recommendations List */}
            <div key={scenario} className="discovery-cards-grid stagger-children is-visible">
              {currentScenario.spots.map((spot, idx) => {
                const img = getPlaceImageUrl(spot.name, spot.category);
                return (
                  <article
                    key={spot.name}
                    className="discovery-ticket-card anim-card"
                    style={{ "--i": idx } as React.CSSProperties}
                  >
                    {/* Visual Banner */}
                    <div className="discovery-ticket-thumb-wrap">
                      <img
                        src={img}
                        alt={spot.name}
                        className="discovery-ticket-thumb"
                        loading="lazy"
                      />
                      <div className="discovery-ticket-scrim" />
                      <span className="discovery-score-badge">
                        ⚡ {spot.score}% VIBE
                      </span>
                    </div>

                    {/* Content Details */}
                    <div className="discovery-ticket-body">
                      <div className="discovery-ticket-header">
                        <div>
                          <h4 className="discovery-ticket-title">{spot.name}</h4>
                          <p className="discovery-ticket-meta">{spot.category} · {spot.meta}</p>
                        </div>
                        {spot.verified && (
                          <span className="discovery-verified-pill">
                            ✓ Open
                          </span>
                        )}
                      </div>

                      <div className="discovery-ticket-travel-price">
                        <span className="discovery-travel-pill">{spot.travel}</span>
                        <span className="discovery-price-pill">{spot.price}</span>
                      </div>

                      <div className="discovery-reason-chips">
                        {spot.reasons.map((r) => (
                          <span key={r} className="discovery-reason-chip">
                            {r}
                          </span>
                        ))}
                      </div>

                      <div className="discovery-ticket-actions">
                        {spot.bookingUrl ? (
                          <a
                            href={spot.bookingUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="discovery-reserve-btn"
                          >
                            Reserve →
                          </a>
                        ) : (
                          <span className="discovery-walkin-pill">Walk-ins chill</span>
                        )}
                        <Link href={primaryHref} className="discovery-plan-link">
                          + Plan
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
