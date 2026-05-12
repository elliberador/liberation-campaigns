"use client";
import { useTranslations } from "./TranslationsContext";

const stats = [
  { value: "72%",     key: "sheep"    as const, icon: "🐑" },
  { value: "20–30%",  key: "chickens" as const, icon: "🐔" },
  { value: "6.5%",    key: "cattle"   as const, icon: "🕌" }, // re-purposed key holds the population fact
];

export function ImpactStats() {
  const { t } = useTranslations();

  return (
    <section style={{ padding: "72px 0", background: "var(--green-900)" }}>
      <div className="container">
        <h2 style={{ textAlign: "center", color: "var(--white)", marginBottom: 8, fontSize: "1.75rem" }}>
          {t("stats.heading")}
        </h2>
        <p style={{ textAlign: "center", color: "rgba(255,255,255,0.55)", marginBottom: 56, fontSize: 14 }}>
          {t("stats.year")}
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 24 }}>
          {stats.map(({ value, key, icon }) => (
            <div key={key} style={{
              background: "rgba(255,255,255,0.07)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "var(--radius-lg)",
              padding: "36px 28px",
              textAlign: "center",
            }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>{icon}</div>
              <div style={{ fontFamily: "Fraunces, serif", fontSize: "2.5rem", fontWeight: 900, color: "var(--amber-400)", lineHeight: 1 }}>
                {value}
              </div>
              <p style={{ color: "rgba(255,255,255,0.7)", marginTop: 8, fontSize: 14, lineHeight: 1.5 }}>
                {t(`stats.${key}`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
