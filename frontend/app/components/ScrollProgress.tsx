"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function ScrollProgress() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const pathname = usePathname();
  const isGenZ = pathname === "/genz";

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        height: "3px",
        width: `${scrollProgress}%`,
        background: isGenZ
          ? "linear-gradient(90deg, #c8ff29 0%, #00f5d4 45%, #8b5cf6 78%, #ff4d6d 100%)"
          : "linear-gradient(90deg, #087F73 0%, #13A89E 50%, #d96b43 100%)",
        zIndex: 9999,
        transition: "width 80ms ease-out",
        boxShadow: isGenZ
          ? "0 0 12px rgba(0, 245, 212, 0.7)"
          : "0 0 8px rgba(19, 168, 158, 0.6)",
        pointerEvents: "none",
      }}
      aria-hidden="true"
    />
  );
}
