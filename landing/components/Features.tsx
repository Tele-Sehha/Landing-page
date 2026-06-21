"use client";

const features = [
  {
    icon: "🔬",
    title: "AI-Powered Rule Engine",
    desc: "Deterministic clinical pipeline that scores post-op questionnaires with severity multipliers to detect WARNING and CRITICAL risks in real time.",
    tag: "Clinical AI",
  },
  {
    icon: "📱",
    title: "Dual-Mode Mobile App",
    desc: "React Native / Expo app serving both Patients (reports, medication, vitals) and Doctors (risk queues, live alerts, patient dossiers).",
    tag: "React Native",
  },
  {
    icon: "🏥",
    title: "Multi-Tenant SaaS",
    desc: "Each hospital is an isolated tenant with its own specialties, protocols, and clinical staff — all managed from one platform.",
    tag: "Architecture",
  },
  {
    icon: "🔒",
    title: "HIPAA/GDPR Privacy",
    desc: "PHI lives in a completely separate PostgreSQL instance. No DB-level cross-references — integrity enforced at the application layer.",
    tag: "Data Privacy",
  },
  {
    icon: "⚡",
    title: "Real-Time Alerts",
    desc: "Event-driven pipeline: report submission → async rule eval → Socket.IO push to the doctor's device — all within seconds.",
    tag: "Real-Time",
  },
  {
    icon: "🖥️",
    title: "3-Portal Admin Web",
    desc: "Next.js 15 App Router with three scoped portals: Super Admin (global), Hospital Admin (tenant), and Department Chief.",
    tag: "Next.js 15",
  },
  {
    icon: "🩺",
    title: "Second Opinion System",
    desc: "Doctors can securely forward complex patient reports to specialists in other departments with a full linked history.",
    tag: "Collaboration",
  },
  {
    icon: "📦",
    title: "Secure Object Storage",
    desc: "MinIO S3-compatible storage for wound photos, prescriptions, and lab reports — all via signed URLs with strict access controls.",
    tag: "MinIO",
  },
];

export default function Features() {
  return (
    <section id="features" style={{ padding: "96px 24px", background: "#0F172A" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span className="badge" style={{ marginBottom: 16, display: "inline-flex" }}>
            Platform Capabilities
          </span>
          <h2 className="section-title" style={{ color: "white", marginBottom: 14 }}>
            Everything a{" "}
            <span className="gtext-blue">Post-Op Platform</span> Needs
          </h2>
          <p style={{ color: "rgba(255,255,255,0.46)", fontSize: 16, maxWidth: 520, margin: "0 auto" }}>
            From clinical risk assessment to real-time notifications — built for hospitals, designed for patients.
          </p>
          <div className="sdiv" />
        </div>

        {/* Responsive auto-fill grid */}
        <div className="grid-features">
          {features.map((f, i) => (
            <div key={i} className="fcard" style={{ padding: "24px 22px" }}>
              <div style={{ fontSize: 30, marginBottom: 12, filter: "drop-shadow(0 0 10px rgba(13,93,184,0.35))" }}>
                {f.icon}
              </div>

              <span
                style={{
                  display: "inline-block",
                  padding: "2px 10px",
                  borderRadius: 100,
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: "0.07em",
                  textTransform: "uppercase",
                  background: "rgba(13,93,184,0.16)",
                  color: "#94C5F8",
                  marginBottom: 10,
                }}
              >
                {f.tag}
              </span>

              <h3 style={{ fontSize: 15, fontWeight: 700, color: "white", marginBottom: 8, letterSpacing: "-0.01em" }}>
                {f.title}
              </h3>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.48)", lineHeight: 1.7 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
