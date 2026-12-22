import "./globals.css";
import type { Metadata } from "next";
import ServiceWorkerRegistration from "./components/ServiceWorkerRegistration";
import { AuthProvider } from "./context/AuthContext";
import Header from "./components/layout/Header";
import SiteFooter from "./components/layout/SiteFooter";
import ScrollProgress from "./components/ScrollProgress";
import CursorBlob from "./components/CursorBlob";

export const metadata: Metadata = {
  title: "Nearby & Co. — Outing Concierge",
  description: "Drop the pin, match the vibe, and go outside. Context-aware outing planner for Bengaluru.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0f766e" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Nearby" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
        <meta name="mobile-web-app-capable" content="yes" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500;1,9..144,600&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@500;600;700&family=Syne:wght@700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ScrollProgress />
        <CursorBlob />
        <AuthProvider>
          <Header />
          {children}
        </AuthProvider>
        <SiteFooter />
        <ServiceWorkerRegistration />
      </body>
    </html>
  );
}
