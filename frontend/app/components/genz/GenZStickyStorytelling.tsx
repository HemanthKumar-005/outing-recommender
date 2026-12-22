"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

interface StoryStage {
  id: string;
  step: string;
  tag: string;
  headline: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  locationName: string;
  locationArea: string;
  rating: string;
  vibeScore: string;
}

const STORY_STAGES: StoryStage[] = [
  {
    id: "discover",
    step: "01",
    tag: "SCOUT",
    headline: "Spots worth leaving your room for.",
    subtitle: "790+ verified cafes, breweries, parks & hidden heritage gems across BLR.",
    description:
      "Stop opening 14 browser tabs or trusting 2-year-old reels. Nearby filters for places that are actually open right now, trending in Bengaluru, and matched to your exact energy.",
    highlights: ["790+ Curated BLR Spots", "★ 4.6+ Verified Gems", "Live Open-Hours Guard"],
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1000&q=85",
    locationName: "Lalbagh Botanical Garden",
    locationArea: "South BLR · Golden Hour & Trails",
    rating: "4.8",
    vibeScore: "97%",
  },
  {
    id: "personalize",
    step: "02",
    tag: "VIBE CHECK",
    headline: "Zero mid suggestions. Strictly your aesthetic.",
    subtitle: "Adapts instantly to solo coffee runs, date nights, or chaotic squad hangs.",
    description:
      "Late-night taproom energy with the crew? Low-key acoustic jazz & cocktails? Budget pocket-friendly street food crawl? Our ranker locks onto your mood, budget tier, and company.",
    highlights: ["Mood & Aesthetic Filter", "4 Real Budget Tiers", "Squad / Date / Solo Modes"],
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=85",
    locationName: "Toit Brewpub & Taproom",
    locationArea: "Indiranagar · Craft & Nightlife",
    rating: "4.7",
    vibeScore: "95%",
  },
  {
    id: "balance",
    step: "03",
    tag: "SQUAD SYNC",
    headline: "No more 'idk u pick' in the group chat.",
    subtitle: "Anti-veto consensus math so nobody gets stuck at a spot they hate.",
    description:
      "Got 4 friends with wildly different budgets and cravings? Our Least Misery + Borda Count consensus engine balances everyone's preferences in milliseconds so the whole squad pulls up happy.",
    highlights: ["Zero-Veto Consensus", "Shared Budget Balance", "Fair Travel Time"],
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=85",
    locationName: "Third Wave Coffee Roasters",
    locationArea: "Koramangala · Late-Night Espresso",
    rating: "4.6",
    vibeScore: "94%",
  },
  {
    id: "explore",
    step: "04",
    tag: "SEND IT",
    headline: "Real ETAs. Live weather. One tap out the door.",
    subtitle: "Actual road network routing + weather-proof filtering + instant nav.",
    description:
      "No fake '2 km away' air-miles that take 50 minutes in Silk Board traffic. Nearby calculates real OSRM road times across car, metro/bus, cycle, or walk and switches indoors if it pours.",
    highlights: ["Real OSRM Road ETAs", "Rain / Heat Smart", "1-Tap Maps & Booking"],
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85",
    locationName: "Windmills Craftworks",
    locationArea: "Whitefield · Live Jazz & Craft",
    rating: "4.8",
    vibeScore: "98%",
  },
];

interface StickyStorytellingProps {
  primaryHref: string;
}

export default function StickyStorytelling({ primaryHref }: StickyStorytellingProps) {
  const [activeStage, setActiveStage] = useState<number>(0);
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const isMobile = window.innerWidth < 1024;
    if (isMobile) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-stage-index"));
            if (!Number.isNaN(index)) {
              setActiveStage(index);
            }
          }
        });
      },
      {
        threshold: 0.48,
        rootMargin: "-10% 0px -25% 0px",
      }
    );

    stageRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const currentStage = STORY_STAGES[activeStage] || STORY_STAGES[0];
  const progressPct = ((activeStage + 1) / STORY_STAGES.length) * 100;

  return (
    <section className="sticky-story-section" aria-label="Interactive Destination Storytelling">
      <div className="landing-container">
        {/* Section Header */}
        <div className="section-header-split">
          <div>
            <p className="eyebrow">⚡ Scroll-Synced Story</p>
            <h2 className="section-heading">
              How Nearby upgrades <em>your entire weekend.</em>
            </h2>
          </div>
          <p className="section-lead">
            Scroll through the live engine stages—watch venue curation, consensus math, and road routing lock in your next main-character plan.
          </p>
        </div>

        {/* Storytelling Grid */}
        <div className="sticky-story-grid">
          {/* Left Column: Sticky Destination Visual Composition */}
          <div className="sticky-story-visual-wrap">
            <div className="sticky-story-visual-stage">
              {/* Progress Bar */}
              <div className="story-neon-progress-track" aria-hidden="true">
                <div className="story-neon-progress-fill" style={{ width: `${progressPct}%` }} />
              </div>

              {/* Progress Indicator Dots */}
              <div className="story-stage-indicator-bar" role="tablist" aria-label="Story stages">
                {STORY_STAGES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`story-stage-dot-btn ${activeStage === idx ? "active" : ""}`}
                    onClick={() => {
                      setActiveStage(idx);
                      stageRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "center" });
                    }}
                    aria-label={`Jump to stage ${idx + 1}: ${s.tag}`}
                  >
                    <span className="story-stage-dot-number">{s.step}</span>
                    <span className="story-stage-dot-label">{s.tag}</span>
                  </button>
                ))}
              </div>

              {/* Layered Image Display with Smooth Crossfade & Ken Burns */}
              <div className="story-image-canvas">
                {STORY_STAGES.map((stage, idx) => (
                  <div
                    key={stage.id}
                    className={`story-image-layer ${activeStage === idx ? "active" : ""}`}
                    aria-hidden={activeStage !== idx}
                  >
                    <img
                      src={stage.image}
                      alt={stage.locationName}
                      className="story-image"
                      loading={idx === 0 ? "eager" : "lazy"}
                    />
                    <div className="story-image-overlay" />
                  </div>
                ))}

                {/* Floating Live Vibe Pill Top Left */}
                <div className="story-top-vibe-pill" key={`vibe-${currentStage.id}`}>
                  <span className="story-live-dot" />
                  <span>{currentStage.vibeScore} VIBE MATCH</span>
                </div>

                {/* Floating Destination Detail Card */}
                <div className="story-floating-badge" key={currentStage.id}>
                  <div className="story-floating-badge-top">
                    <span className="story-badge-pill">{currentStage.tag}</span>
                    <span className="story-rating-pill">★ {currentStage.rating}</span>
                  </div>
                  <h4 className="story-floating-title">{currentStage.locationName}</h4>
                  <p className="story-floating-sub">{currentStage.locationArea}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative Scrolling Stages */}
          <div className="sticky-story-narrative-column">
            {STORY_STAGES.map((stage, index) => (
              <div
                key={stage.id}
                ref={(el) => {
                  stageRefs.current[index] = el;
                }}
                data-stage-index={index}
                onClick={() => setActiveStage(index)}
                className={`story-narrative-card ${activeStage === index ? "active" : ""}`}
              >
                <div className="story-step-eyebrow">
                  <span className="story-step-badge">STAGE {stage.step}</span>
                  <span className="story-step-tag">{stage.tag}</span>
                </div>

                <h3 className="story-narrative-title">{stage.headline}</h3>
                <h4 className="story-narrative-sub">{stage.subtitle}</h4>
                <p className="story-narrative-desc">{stage.description}</p>

                <div className="story-highlight-list">
                  {stage.highlights.map((h) => (
                    <div key={h} className="story-highlight-item">
                      <span className="story-highlight-dot" aria-hidden="true">✦</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Mobile-only inline preview image */}
                <div className="story-mobile-image-preview">
                  <img
                    src={stage.image}
                    alt={stage.locationName}
                    className="story-mobile-img"
                    loading="lazy"
                  />
                  <div className="story-mobile-badge">
                    <strong>{stage.locationName}</strong> · ★ {stage.rating} · {stage.vibeScore} Match
                  </div>
                </div>

                {index === STORY_STAGES.length - 1 && (
                  <div style={{ marginTop: "22px" }}>
                    <Link href={primaryHref} className="btn-hero-primary btn-shimmer" style={{ padding: "12px 24px", fontSize: "0.95rem" }}>
                      Launch Outing Planner →
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
