"use client";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      className="mesh-bg"
      style={{
        position: "relative",
        minHeight: "100svh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        padding: "100px 24px 80px",
      }}
    >
      {/* Animated background orbs */}
      <div
        className="anim-float"
        style={{
          position: "absolute",
          width: "min(600px, 60vw)",
          height: "min(600px, 60vw)",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(13,93,184,0.18) 0%, transparent 70%)",
          top: "5%",
          left: "-10%",
          filter: "blur(50px)",
          pointerEvents: "none",
        }}
      />
      <div
        className="anim-float-2"
        style={{
          position: "absolute",
          width: "min(500px, 50vw)",
          height: "min(500px, 50vw)",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(8,145,178,0.14) 0%, transparent 70%)",
          bottom: "5%",
          right: "-5%",
          filter: "blur(50px)",
          pointerEvents: "none",
        }}
      />

      {/* Decorative rings */}
      <div
        className="ring"
        style={{
          width: "min(700px, 90vw)",
          height: "min(700px, 90vw)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />
      <div
        className="ring"
        style={{
          width: "min(1000px, 130vw)",
          height: "min(1000px, 130vw)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          opacity: 0.4,
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          textAlign: "center",
          maxWidth: 760,
          width: "100%",
          margin: "0 auto",
        }}
      >
        {/* Badge */}
        <div className="hero-enter-1" style={{ marginBottom: 28 }}>
          <span className="badge">
            <span className="dot-green anim-pulse" />
            Next-Generation Healthcare SaaS
          </span>
        </div>

        {/* Logo and Title */}
        <div className="hero-enter-2" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 22 }}>
          <img 
            src="/logo.png" 
            alt="TeleSehha Logo" 
            style={{ width: 120, height: 120, objectFit: "contain", marginBottom: 16 }} 
          />
          <h1 className="hero-title">
            <span className="gtext">Tele</span><span className="gtext" style={{ color: "#0891B2" }}>Sehha</span>
          </h1>
        </div>

        {/* Subtitle */}
        <p
          className="hero-enter-3"
          style={{
            fontSize: "clamp(16px, 2.2vw, 22px)",
            color: "rgba(255,255,255,0.58)",
            fontWeight: 400,
            marginBottom: 10,
            letterSpacing: "0.1em",
            textTransform: "uppercase"
          }}
        >
          Care • Connect • Recover
        </p>

        {/* Tagline */}
        <p
          className="hero-enter-4"
          style={{
            fontSize: "clamp(18px, 2.8vw, 28px)",
            fontWeight: 700,
            background: "linear-gradient(90deg, #2E8FE8, #0891B2)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            marginBottom: 36,
          }}
        >
          Smart Post-Operative Monitoring
        </p>

        {/* Description */}
        <p
          className="hero-enter-5"
          style={{
            fontSize: "clamp(14px, 1.6vw, 16px)",
            color: "rgba(255,255,255,0.42)",
            maxWidth: 580,
            margin: "0 auto 44px",
            lineHeight: 1.75,
          }}
        >
          A multi-hospital, multi-specialty SaaS platform that continuously monitors
          post-operative patients through AI-powered clinical rule engines, real-time
          alerts, and secure doctor–patient communication.
        </p>

        {/* CTA buttons */}
        <div
          className="hero-enter-6"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 14,
            justifyContent: "center",
          }}
        >
          <a href="#features" className="btn-p">
            <svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
            Explore Platform
          </a>
          <a href="#architecture" className="btn-s">
            <svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
            </svg>
            View Architecture
          </a>
        </div>
      </div>

      {/* Scroll hint */}
      <div
        className="anim-float"
        style={{
          position: "absolute",
          bottom: 28,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          color: "rgba(255,255,255,0.25)",
        }}
      >
        <span style={{ fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase" }}>
          Scroll
        </span>
        <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
