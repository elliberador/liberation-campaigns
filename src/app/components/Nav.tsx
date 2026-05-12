"use client";
import { useTranslations } from "./TranslationsContext";
import { LOCALES } from "@/i18n";

type Theme = "light" | "dark";

export function Nav({ theme = "light" }: { theme?: Theme }) {
  const { t, locale, setLocale } = useTranslations();
  const onDark = theme === "light"; // light foreground for dark backgrounds

  const fg = onDark ? "rgba(255,255,255,0.85)" : "var(--gray-700)";
  const fgActive = onDark ? "var(--green-900)" : "var(--white)";
  const bgActive = onDark ? "var(--white)" : "var(--green-700)";
  const border = onDark ? "rgba(255,255,255,0.3)" : "var(--gray-200)";
  const ctaBg = onDark ? "rgba(255,255,255,0.95)" : "var(--green-600)";
  const ctaFg = onDark ? "var(--green-800)" : "var(--white)";

  return (
    <nav style={{
      position: "absolute", top: 0, left: 0, right: 0, zIndex: 50,
      background: "transparent",
    }}>
      <div className="container" style={{
        display: "flex", alignItems: "center", height: 60, gap: 12,
        justifyContent: "flex-end",
      }}>
        <div role="group" aria-label="Language" style={{
          display: "inline-flex",
          border: `1px solid ${border}`,
          borderRadius: 999, padding: 2,
        }}>
          {LOCALES.map(({ code, label }) => {
            const active = locale === code;
            return (
              <button
                key={code}
                onClick={() => setLocale(code)}
                aria-pressed={active}
                style={{
                  padding: "4px 12px",
                  fontSize: 12,
                  fontWeight: active ? 700 : 500,
                  color: active ? fgActive : fg,
                  background: active ? bgActive : "transparent",
                  border: "none",
                  borderRadius: 999,
                  cursor: "pointer",
                  transition: "background 0.15s, color 0.15s",
                }}
              >
                {label}
              </button>
            );
          })}
        </div>

        <a href="/auth" style={{
          fontSize: 14, fontWeight: 600, padding: "8px 18px",
          background: ctaBg, color: ctaFg,
          borderRadius: "var(--radius-sm)",
        }}>
          {t("nav.signIn")}
        </a>
      </div>
    </nav>
  );
}
