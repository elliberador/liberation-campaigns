"use client";
import { useTranslations } from "./TranslationsContext";

export function Hero({ signatureCount }: { signatureCount: number }) {
  const { t } = useTranslations();

  return (
    <section style={{
      background: "linear-gradient(135deg, var(--green-900) 0%, var(--green-700) 60%, #1d4a2e 100%)",
      color: "var(--white)",
      padding: "80px 0 96px",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Decorative background pattern */}
      <div aria-hidden style={{
        position: "absolute", inset: 0,
        backgroundImage: "radial-gradient(circle at 70% 50%, rgba(255,255,255,0.04) 0%, transparent 60%)",
        pointerEvents: "none",
      }} />

      <div className="container" style={{ position: "relative" }}>
        <div style={{ maxWidth: 680 }}>
          <span style={{
            display: "inline-block", marginBottom: 20,
            fontSize: 11, fontWeight: 700, letterSpacing: "0.12em",
            color: "var(--amber-400)", textTransform: "uppercase",
            padding: "5px 12px", border: "1px solid var(--amber-400)",
            borderRadius: 100,
          }}>
            {t("hero.label")}
          </span>

          <h1 className="fade-up" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 900, marginBottom: 24, color: "var(--white)" }}>
            {t("hero.title")}
          </h1>

          <p className="fade-up" style={{ fontSize: "1.125rem", lineHeight: 1.7, color: "rgba(255,255,255,0.82)", marginBottom: 40, animationDelay: "0.1s" }}>
            {t("hero.subtitle")}
          </p>

          <div className="fade-up" style={{ display: "flex", gap: 16, flexWrap: "wrap", animationDelay: "0.2s" }}>
            <a href="#take-action" style={{
              padding: "16px 32px", background: "var(--amber-500)", color: "var(--gray-900)",
              fontWeight: 700, fontSize: 16, borderRadius: "var(--radius-sm)",
              boxShadow: "0 4px 20px rgba(245,158,11,0.4)",
              transition: "transform 0.15s, box-shadow 0.15s",
            }}
              onMouseEnter={e => { (e.target as HTMLElement).style.transform = "translateY(-2px)"; (e.target as HTMLElement).style.boxShadow = "0 8px 28px rgba(245,158,11,0.45)"; }}
              onMouseLeave={e => { (e.target as HTMLElement).style.transform = ""; (e.target as HTMLElement).style.boxShadow = "0 4px 20px rgba(245,158,11,0.4)"; }}
            >
              {t("hero.cta")}
            </a>
            <a href="#why" style={{
              padding: "16px 28px", color: "rgba(255,255,255,0.9)",
              fontWeight: 600, fontSize: 16,
              border: "1px solid rgba(255,255,255,0.3)", borderRadius: "var(--radius-sm)",
            }}>
              {t("hero.ctaSecondary")} →
            </a>
          </div>

          {signatureCount > 0 && (
            <p className="fade-up" style={{ marginTop: 32, fontSize: 14, color: "rgba(255,255,255,0.6)", animationDelay: "0.3s" }}>
              🌿 {signatureCount.toLocaleString()} people have already taken action
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
