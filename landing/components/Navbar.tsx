"use client";

import { useState, useEffect } from "react";

const links = [
  { label: "Features", href: "#features" },
  { label: "Architecture", href: "#architecture" },
  { label: "Rule Engine", href: "#rule-engine" },
  { label: "Tech Stack", href: "#tech" },
  { label: "Team", href: "#team" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "all 0.3s ease",
        background: scrolled ? "rgba(15,23,42,0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        padding: scrolled ? "12px 0" : "20px 0",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        {/* Logo */}
        <a href="#" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", flexShrink: 0 }}>
          <img 
            src="/logo.png" 
            alt="TeleSehha Logo" 
            style={{ width: 38, height: 38, objectFit: "contain" }} 
          />
          <span style={{ fontWeight: 700, fontSize: 19, letterSpacing: "-0.02em", color: "white" }}>
            Tele<span className="gtext-blue">Sehha</span>
          </span>
        </a>

        {/* Desktop links */}
        <div
          style={{
            display: "none",
            alignItems: "center",
            gap: 32,
          }}
          className="desktop-nav"
        >
          {links.map((l) => (
            <a key={l.href} href={l.href} className="nlink">
              {l.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="desktop-nav" style={{ display: "none", flexShrink: 0 }}>
          <a href="#features" className="btn-p" style={{ padding: "9px 20px", fontSize: 14 }}>
            Explore Platform
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="mobile-menu-btn"
          style={{
            background: "none",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: 8,
            padding: "8px 10px",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            gap: 5,
            color: "white",
          }}
          aria-label="Toggle navigation"
        >
          <span style={{ display: "block", width: 20, height: 2, background: "rgba(255,255,255,0.75)", borderRadius: 1, transition: "all 0.2s" }} />
          <span style={{ display: "block", width: 20, height: 2, background: "rgba(255,255,255,0.75)", borderRadius: 1, transition: "all 0.2s" }} />
          <span style={{ display: "block", width: 20, height: 2, background: "rgba(255,255,255,0.75)", borderRadius: 1, transition: "all 0.2s" }} />
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          className="glass-dark"
          style={{
            padding: "16px 24px",
            borderTop: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="nlink"
              onClick={() => setMenuOpen(false)}
              style={{ display: "block", padding: "12px 0" }}
            >
              {l.label}
            </a>
          ))}
          <a href="#features" className="btn-p" style={{ marginTop: 12, justifyContent: "center", width: "100%" }}>
            Explore Platform
          </a>
        </div>
      )}

      {/* Inline responsive style — shows desktop nav on md+ screens */}
      <style>{`
        @media (min-width: 768px) {
          .desktop-nav { display: flex !important; }
          .mobile-menu-btn { display: none !important; }
        }
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
