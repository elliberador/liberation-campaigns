"use client";
import { useTranslations } from "./TranslationsContext";

export function Footer() {
  const { t } = useTranslations();
  const year = new Date().getFullYear();

  return (
    <footer style={{
      padding: "48px 0", background: "var(--gray-900)", color: "rgba(255,255,255,0.55)",
    }}>
      <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
        <div>
          <p style={{ fontFamily: "Fraunces, serif", color: "var(--white)", fontWeight: 900, fontSize: 18, marginBottom: 4 }}>
            Liberation Campaigns
          </p>
          <p style={{ fontSize: 13 }}>{t("footer.tagline")}</p>
        </div>
        <div style={{ display: "flex", gap: 24, fontSize: 13 }}>
          <a href="/privacy" style={{ color: "rgba(255,255,255,0.55)" }}>{t("footer.privacy")}</a>
          <a href="/contact" style={{ color: "rgba(255,255,255,0.55)" }}>{t("footer.contact")}</a>
        </div>
        <p style={{ fontSize: 12, width: "100%", textAlign: "right" }}>
          {t("footer.rights", { year })}
        </p>
      </div>
    </footer>
  );
}
