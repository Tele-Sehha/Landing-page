"use client";

const steps = [
  {
    num: "01",
    title: "Rule Loader",
    desc: "Fetches active clinical rules matching the protocol and current post-operative recovery day range [minDay, maxDay].",
    color: "#0D5DB8",
  },
  {
    num: "02",
    title: "Rule Evaluator",
    desc: "Recursively parses JSON condition trees against report answers. Supports: AND, OR, NOT, eq, gt, lt, in, not_in.",
    color: "#0891B2",
  },
  {
    num: "03",
    title: "Score Aggregator",
    desc: "Sums weights of triggered rules with severity multipliers: LOW ×1.0 · WARNING ×1.2 · CRITICAL ×1.5.",
    color: "#6366F1",
  },
  {
    num: "04",
    title: "Risk Classifier",
    desc: "Maps score to a clinical tier: NONE (0) · LOW (1–29) · WARNING (30–59) · CRITICAL (≥60). Triggers alert pipeline if ≥ WARNING.",
    color: "#EC4899",
  },
];

const riskLevels = [
  { label: "NONE", range: "Score: 0", color: "#22C55E", desc: "No abnormalities detected" },
  { label: "LOW", range: "Score: 1–29", color: "#EAB308", desc: "Minor indicators — monitor" },
  { label: "WARNING", range: "Score: 30–59", color: "#F97316", desc: "Doctor review within 24h" },
  { label: "CRITICAL", range: "Score: ≥ 60", color: "#EF4444", desc: "Immediate review required" },
];

export default function RuleEngine() {
  return (
    <section id="rule-engine" style={{ padding: "96px 24px", background: "#0F172A" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <span className="badge" style={{ marginBottom: 16, display: "inline-flex" }}>
            Clinical Intelligence
          </span>
          <h2 className="section-title" style={{ color: "white", marginBottom: 14 }}>
            The <span className="gtext-blue">Rule Engine</span>
          </h2>
          <p style={{ color: "rgba(255,255,255,0.46)", fontSize: 16, maxWidth: 560, margin: "0 auto" }}>
            A deterministic 4-stage evaluation pipeline that transforms patient answers into risk-stratified medical decisions.
          </p>
          <div className="sdiv" />
        </div>

        {/* Pipeline steps — auto-fill 4 cols */}
        <div className="grid-4col" style={{ marginBottom: 32 }}>
          {steps.map((s, i) => (
            <div key={i} className="fcard" style={{ padding: "24px 22px" }}>
              <div
                style={{
                  fontSize: 38,
                  fontWeight: 900,
                  lineHeight: 1,
                  marginBottom: 12,
                  background: `linear-gradient(135deg, ${s.color}, ${s.color}77)`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {s.num}
              </div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "white", marginBottom: 8 }}>
                {s.title}
              </h3>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.48)", lineHeight: 1.7 }}>
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Risk classification output */}
        <div className="glass" style={{ borderRadius: 20, padding: "28px 24px" }}>
          <h3 style={{ fontWeight: 700, color: "white", fontSize: 17, textAlign: "center", marginBottom: 20 }}>
            Risk Classification Output
          </h3>
          <div className="grid-4col">
            {riskLevels.map((r, i) => (
              <div
                key={i}
                style={{
                  borderRadius: 14,
                  padding: "18px 14px",
                  textAlign: "center",
                  background: `${r.color}0D`,
                  border: `1px solid ${r.color}2E`,
                  transition: "all 0.25s ease",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = `${r.color}60`;
                  el.style.background = `${r.color}1A`;
                  el.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.borderColor = `${r.color}2E`;
                  el.style.background = `${r.color}0D`;
                  el.style.transform = "translateY(0)";
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    padding: "3px 12px",
                    borderRadius: 100,
                    fontSize: 11,
                    fontWeight: 800,
                    background: r.color,
                    color: "white",
                    letterSpacing: "0.06em",
                    marginBottom: 8,
                  }}
                >
                  {r.label}
                </span>
                <div style={{ fontFamily: "monospace", fontSize: 12, color: r.color, marginBottom: 6 }}>
                  {r.range}
                </div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.46)", lineHeight: 1.4 }}>
                  {r.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
