"use client";

const layers = [
  {
    label: "Entry Point",
    items: ["Nginx Reverse Proxy", "SSL Termination", "Rate Limiting"],
    color: "#64748B",
    icon: "🌐",
  },
  {
    label: "Frontend Layer",
    items: ["Admin Web (Next.js 15)", "Mobile App (Expo / React Native)"],
    color: "#0D5DB8",
    icon: "🖥️",
  },
  {
    label: "Backend API",
    items: ["Node.js + Express + TypeScript", "REST · WebSockets · Event Bus"],
    color: "#0891B2",
    icon: "⚙️",
  },
  {
    label: "Data Layer",
    items: ["Operational DB (PostgreSQL)", "Clinical DB — PHI (PostgreSQL)", "MinIO Object Storage"],
    color: "#6366F1",
    icon: "🗄️",
  },
];

const decisions = [
  {
    icon: "🔐",
    title: "Dual Database Privacy",
    desc: "PHI lives in a separate PostgreSQL instance. No SQL foreign keys cross the boundary — integrity enforced at the app service layer.",
  },
  {
    icon: "⚡",
    title: "Event-Driven Pipeline",
    desc: "Report submission triggers async evaluation via Node.js EventEmitter, decoupling API response from heavy rule computation.",
  },
  {
    icon: "🌐",
    title: "Edge-First Auth",
    desc: "Next.js Edge Middleware intercepts admin requests, decoding JWTs before any page renders — zero wasted server resources.",
  },
  {
    icon: "📡",
    title: "Fault-Tolerant Alerts",
    desc: "Alerts are persisted to DB before WebSocket delivery. If the doctor is offline, they see it on next login — zero notifications lost.",
  },
];

export default function Architecture() {
  return (
    <section
      id="architecture"
      style={{
        padding: "96px 24px",
        background: "linear-gradient(180deg, #0F172A 0%, #0D1829 50%, #0F172A 100%)",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span className="badge" style={{ marginBottom: 16, display: "inline-flex" }}>
            System Design
          </span>
          <h2 className="section-title" style={{ color: "white", marginBottom: 14 }}>
            <span className="gtext-blue">Architecture</span> Overview
          </h2>
          <p style={{ color: "rgba(255,255,255,0.46)", fontSize: 16, maxWidth: 520, margin: "0 auto" }}>
            A layered, privacy-first distributed system with strict separation between operational and clinical data.
          </p>
          <div className="sdiv" />
        </div>

        {/* 2-col layout */}
        <div className="grid-2col">
          {/* Layer stack */}
          <div className="glass" style={{ borderRadius: 20, padding: 28 }}>
            {layers.map((layer, i) => (
              <div key={i}>
                <div
                  style={{
                    borderRadius: 12,
                    padding: "16px 18px",
                    background: `${layer.color}0E`,
                    border: `1px solid ${layer.color}2A`,
                    transition: "all 0.25s ease",
                    cursor: "default",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.borderColor = `${layer.color}70`;
                    el.style.background = `${layer.color}1A`;
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.borderColor = `${layer.color}2A`;
                    el.style.background = `${layer.color}0E`;
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <span style={{ fontSize: 18 }}>{layer.icon}</span>
                    <span style={{ fontWeight: 700, color: "white", fontSize: 13 }}>{layer.label}</span>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {layer.items.map((item, j) => (
                      <span
                        key={j}
                        style={{
                          padding: "3px 10px",
                          borderRadius: 6,
                          fontSize: 12,
                          fontWeight: 500,
                          background: `${layer.color}1E`,
                          color: "rgba(255,255,255,0.72)",
                          border: `1px solid ${layer.color}2A`,
                        }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {i < layers.length - 1 && (
                  <div style={{ display: "flex", justifyContent: "center", margin: "8px 0" }}>
                    <div style={{ width: 2, height: 24, background: "linear-gradient(180deg, rgba(13,93,184,0.55), rgba(8,145,178,0.55))", borderRadius: 1 }} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Design decisions */}
          <div>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: "white", marginBottom: 28 }}>
              Key Design Decisions
            </h3>
            {decisions.map((d, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  gap: 16,
                  paddingBottom: i < decisions.length - 1 ? 22 : 0,
                  marginBottom: i < decisions.length - 1 ? 22 : 0,
                  borderBottom: i < decisions.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                }}
              >
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 10,
                    background: "rgba(13,93,184,0.14)",
                    border: "1px solid rgba(13,93,184,0.22)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 18,
                    flexShrink: 0,
                  }}
                >
                  {d.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: "white", fontSize: 15, marginBottom: 5 }}>{d.title}</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.46)", lineHeight: 1.7 }}>{d.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
