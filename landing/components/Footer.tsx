"use client";

const highlights = [
  "Multi-Hospital SaaS",
  "HIPAA/GDPR Design",
  "AI Rule Engine",
  "Real-Time Alerts",
  "Dual-Mode Mobile App",
];

export default function Footer() {
  return (
    <footer
      style={{
        background: "#080F1A",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        padding: "60px 24px 36px",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Top grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 40,
            marginBottom: 48,
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <img 
                src="/logo.png" 
                alt="TeleSehha Logo" 
                style={{ width: 36, height: 36, objectFit: "contain" }} 
              />
              <span style={{ fontWeight: 700, fontSize: 17, color: "white" }}>
                Tele<span className="gtext-blue">Sehha</span>
              </span>
            </div>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.38)", lineHeight: 1.75, maxWidth: 220 }}>
              Care • Connect • Recover
              <br />
              Smart post-operative monitoring.
            </p>
          </div>

          {/* Platform links */}
          <div>
            <h4
              style={{
                fontWeight: 700,
                color: "white",
                fontSize: 11,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              Platform
            </h4>
            {["Features", "Architecture", "Rule Engine", "Tech Stack", "Team"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase().replace(" ", "-")}`}
                className="nlink"
                style={{ display: "block", marginBottom: 10, fontSize: 13 }}
              >
                {l}
              </a>
            ))}
          </div>

          {/* Highlights */}
          <div>
            <h4
              style={{
                fontWeight: 700,
                color: "white",
                fontSize: 11,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              Highlights
            </h4>
            {highlights.map((l) => (
              <div
                key={l}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 13,
                  color: "rgba(255,255,255,0.42)",
                  marginBottom: 10,
                }}
              >
                <span style={{ color: "#0D5DB8", fontSize: 16, lineHeight: 1 }}>•</span>
                {l}
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 1, background: "rgba(255,255,255,0.05)", marginBottom: 22 }} />

        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 12,
          }}
        >
          <p style={{ fontSize: 12, color: "rgba(255,255,255,0.28)" }}>
            © {new Date().getFullYear()} TeleSehha, Inc. All rights reserved.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span className="dot-green anim-pulse" />
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.3)" }}>
              Next-Generation Healthcare SaaS
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
