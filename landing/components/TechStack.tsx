"use client";

const groups = [
  {
    label: "Backend",
    color: "#22C55E",
    techs: [
      { name: "Node.js", icon: "🟩" },
      { name: "Express", icon: "⚡" },
      { name: "TypeScript", icon: "🔷" },
      { name: "Socket.IO", icon: "📡" },
      { name: "Prisma ORM", icon: "🔺" },
      { name: "EventEmitter", icon: "🔄" },
    ],
  },
  {
    label: "Mobile",
    color: "#0D5DB8",
    techs: [
      { name: "React Native", icon: "📱" },
      { name: "Expo", icon: "🚀" },
      { name: "Expo Router", icon: "🗺️" },
      { name: "Zustand", icon: "🐻" },
      { name: "React Query", icon: "🔁" },
    ],
  },
  {
    label: "Admin Web",
    color: "#6366F1",
    techs: [
      { name: "Next.js 15", icon: "▲" },
      { name: "App Router", icon: "📂" },
      { name: "Tailwind CSS", icon: "🎨" },
      { name: "Edge Middleware", icon: "🌐" },
      { name: "Server Components", icon: "🖥️" },
    ],
  },
  {
    label: "Infrastructure",
    color: "#F97316",
    techs: [
      { name: "PostgreSQL", icon: "🐘" },
      { name: "MinIO (S3)", icon: "📦" },
      { name: "Nginx", icon: "🌀" },
      { name: "Docker", icon: "🐳" },
      { name: "JWT Auth", icon: "🔑" },
    ],
  },
];

export default function TechStack() {
  return (
    <section
      id="tech"
      style={{
        padding: "96px 24px",
        background: "linear-gradient(180deg, #0F172A 0%, #0D1829 100%)",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span className="badge" style={{ marginBottom: 16, display: "inline-flex" }}>
            Built With
          </span>
          <h2 className="section-title" style={{ color: "white", marginBottom: 14 }}>
            Modern <span className="gtext-blue">Tech Stack</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.46)", fontSize: 16, maxWidth: 500, margin: "0 auto" }}>
            Production-grade technologies chosen for scalability, developer experience, and clinical reliability.
          </p>
          <div className="sdiv" />
        </div>

        {/* 2-col responsive grid */}
        <div className="grid-tech">
          {groups.map((g, i) => (
            <div
              key={i}
              className="glass"
              style={{ borderRadius: 18, padding: "24px 22px" }}
            >
              {/* Group label */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: g.color,
                    boxShadow: `0 0 12px ${g.color}99`,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontWeight: 700,
                    color: "white",
                    fontSize: 12,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                  }}
                >
                  {g.label}
                </span>
              </div>

              {/* Pills */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {g.techs.map((t, j) => (
                  <span key={j} className="tpill">
                    <span>{t.icon}</span>
                    {t.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
