"use client";

const team = [
  {
    name: "Hamane Aziz",
    role: "Co-Founder & CTO",
    bio: "Architecture design, backend API, mobile app, and admin web portal.",
    initials: "HA",
    gradient: "linear-gradient(135deg, #0D5DB8, #0891B2)",
  },
  {
    name: "Belkadi Mohammed Youcef",
    role: "Co-Founder & CEO",
    bio: "Clinical rule engine, database schema design, DevOps, and security.",
    initials: "BMY",
    gradient: "linear-gradient(135deg, #0891B2, #6366F1)",
  },
];

export default function Team() {
  return (
    <section id="team" style={{ padding: "96px 24px", background: "#0F172A" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span className="badge" style={{ marginBottom: 16, display: "inline-flex" }}>
            The Founders
          </span>
          <h2 className="section-title" style={{ color: "white", marginBottom: 14 }}>
            Meet the <span className="gtext-blue">Team</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.46)", fontSize: 16, maxWidth: 460, margin: "0 auto" }}>
            The visionaries behind TeleSehha&apos;s intelligent platform.
          </p>
          <div className="sdiv" />
        </div>

        {/* Team cards */}
        <div className="grid-2col" style={{ marginBottom: 40 }}>
          {team.map((m, i) => (
            <div
              key={i}
              className="fcard"
              style={{ padding: "32px 24px", textAlign: "center" }}
            >
              {/* Avatar */}
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 18,
                  background: m.gradient,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 18px",
                  fontSize: 18,
                  fontWeight: 800,
                  color: "white",
                  boxShadow: "0 8px 28px rgba(13,93,184,0.35)",
                }}
              >
                {m.initials}
              </div>

              <h3 style={{ fontSize: 16, fontWeight: 700, color: "white", marginBottom: 6 }}>
                {m.name}
              </h3>

              <span
                style={{
                  display: "inline-block",
                  padding: "3px 12px",
                  borderRadius: 100,
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: "0.07em",
                  textTransform: "uppercase",
                  background: "rgba(13,93,184,0.15)",
                  color: "#94C5F8",
                  marginBottom: 14,
                }}
              >
                {m.role}
              </span>

              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.46)", lineHeight: 1.7 }}>
                {m.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
