"use client";
import { useTranslations } from "./TranslationsContext";

export function WhySection() {
  const { t } = useTranslations();

  return (
    <section id="why" style={{ padding: "88px 0", background: "var(--white)" }}>
      <div className="container" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center" }}>
        <div>
          <h2 style={{ fontSize: "2rem", color: "var(--green-800)", marginBottom: 28 }}>
            {t("why.heading")}
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {(["p1", "p2", "p3"] as const).map((k) => (
              <p key={k} style={{ color: "var(--gray-700)", lineHeight: 1.8, fontSize: "1.0625rem" }}>
                {t(`why.${k}`)}
              </p>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <h3 style={{ fontSize: "1.25rem", color: "var(--green-800)", marginBottom: 8 }}>
            {t("demands.heading")}
          </h3>
          {(t("demands.items", { returnObjects: true }) as unknown as string[]).map((item, i) => (
            <div key={i} style={{
              display: "flex", gap: 16, alignItems: "flex-start",
              padding: "16px 20px",
              background: "var(--green-50)",
              border: "1px solid var(--green-100)",
              borderRadius: "var(--radius-md)",
            }}>
              <span style={{ color: "var(--green-600)", fontWeight: 700, flexShrink: 0, marginTop: 1 }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <p style={{ color: "var(--gray-700)", fontSize: "0.9375rem", lineHeight: 1.6 }}>{item}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #why .container { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  );
}
