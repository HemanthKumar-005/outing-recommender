"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SiteFooter() {
  const pathname = usePathname();
  const isLanding = pathname === "/genz";

  return (
    <footer
      className={isLanding ? "site-footer-genz" : "site-footer-default"}
      style={
        isLanding
          ? {
              textAlign: "center",
              padding: "2.25rem clamp(20px, 3.5vw, 40px)",
              fontSize: "0.84rem",
              color: "#94a3b8",
              borderTop: "1px solid rgba(255, 255, 255, 0.08)",
              background: "#07070d",
            }
          : {
              textAlign: "center",
              padding: "2rem clamp(20px, 3.5vw, 40px)",
              fontSize: "0.82rem",
              color: "var(--on-paper-muted)",
              borderTop: "1px solid var(--hairline-paper)",
              background: "var(--surface-soft)",
            }
      }
    >
      <div
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <Link href="/" style={isLanding ? { color: "#e2e8f0", textDecoration: "none", fontWeight: 500 } : undefined}>
          Home
        </Link>
        <span>·</span>
        <Link href="/planner" style={isLanding ? { color: "#c8ff29", textDecoration: "none", fontWeight: 600 } : undefined}>
          Planner
        </Link>
        <span>·</span>
        <Link href="/model-card" style={isLanding ? { color: "#e2e8f0", textDecoration: "none", fontWeight: 500 } : undefined}>
          Model Card
        </Link>
        <span>·</span>
        <Link href="/privacy" style={isLanding ? { color: "#94a3b8", textDecoration: "none" } : undefined}>
          Privacy Policy
        </Link>
        <span>·</span>
        <Link href="/terms" style={isLanding ? { color: "#94a3b8", textDecoration: "none" } : undefined}>
          Terms of Service
        </Link>
        <span>·</span>
        <span>
          Venue data ©{" "}
          <a
            href="https://www.openstreetmap.org/copyright"
            target="_blank"
            rel="noopener noreferrer"
            style={isLanding ? { color: "#00f5d4" } : undefined}
          >
            OpenStreetMap
          </a>{" "}
          contributors (ODbL)
        </span>
      </div>
    </footer>
  );
}
