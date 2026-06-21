"use client";

const stats = [
  { value: "4", label: "Core Services", desc: "Backend · Mobile · Web · Storage" },
  { value: "2", label: "Databases", desc: "Operational + Clinical (PHI)" },
  { value: "3", label: "Admin Roles", desc: "Super · Hospital · Dept." },
  { value: "∞", label: "Hospitals", desc: "Fully multi-tenant SaaS" },
];

export default function Stats() {
  return (
    <section
      style={{
        padding: "56px 24px",
        background: "linear-gradient(180deg, #0F172A 0%, #0D1829 100%)",
        borderTop: "1px solid rgba(255,255,255,0.04)",
        borderBottom: "1px solid rgba(255,255,255,0.04)",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div className="grid-stats">
          {stats.map((s, i) => (
            <div key={i} className="scard">
              <div
                className="gtext-blue"
                style={{ fontSize: "clamp(34px, 6vw, 54px)", fontWeight: 900, lineHeight: 1, marginBottom: 6 }}
              >
                {s.value}
              </div>
              <div style={{ fontWeight: 700, color: "white", fontSize: 14, marginBottom: 4 }}>
                {s.label}
              </div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.38)", lineHeight: 1.4 }}>
                {s.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
