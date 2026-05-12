"use client";
import { useEffect, useState } from "react";
import { useTranslations } from "./TranslationsContext";

type TabKey = "legality" | "halal" | "kosher" | "welfare" | "countries";
const ORDER: TabKey[] = ["legality", "halal", "kosher", "welfare", "countries"];

export function InfoTabs() {
  const { t } = useTranslations();
  const [active, setActive] = useState<TabKey>("legality");
  const [copied, setCopied] = useState(false);

  // Deep-link sync: read hash on mount → set active tab + scroll into view.
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if ((ORDER as string[]).includes(hash)) {
      setActive(hash as TabKey);
      setTimeout(() => {
        document.getElementById("info-tabs")?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    }
  }, []);

  function selectTab(key: TabKey) {
    setActive(key);
    if (typeof history !== "undefined") {
      history.replaceState(null, "", `#${key}`);
    }
  }

  // Panel-aware copy
  const legalityBody = t("tabs.legality.body", { returnObjects: true }) as unknown as string[];
  const legalityQuotes = t("tabs.legality.quotes", { returnObjects: true }) as unknown as string[];
  const halalBullets = t("tabs.halal.bullets", { returnObjects: true }) as unknown as string[];
  const kosherBullets = t("tabs.kosher.bullets", { returnObjects: true }) as unknown as string[];
  const welfareBody = t("tabs.welfare.body", { returnObjects: true }) as unknown as string[];
  const countriesList = t("tabs.countries.list", { returnObjects: true }) as unknown as Array<{ flag: string; name: string }>;

  // Per-tab share row
  function ShareRow({ tabKey, heading }: { tabKey: TabKey; heading: string }) {
    const url = typeof window !== "undefined" ? `${window.location.origin}${window.location.pathname}#${tabKey}` : "";
    const message = `${t("shareSection.message")} ${heading}`;
    const waUrl = `https://wa.me/?text=${encodeURIComponent(`${message}\n${url}`)}`;
    const xUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}&url=${encodeURIComponent(url)}`;

    async function copy() {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }

    const iconBtn: React.CSSProperties = {
      display: "inline-flex", alignItems: "center", gap: 8,
      padding: "8px 14px", fontSize: 13, fontWeight: 500,
      color: "var(--gray-700)", background: "var(--gray-50)",
      border: "1px solid var(--gray-200)", borderRadius: 999,
      textDecoration: "none", cursor: "pointer",
    };

    return (
      <div style={{
        marginTop: 32, paddingTop: 24,
        borderTop: "1px solid var(--gray-100)",
        display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap",
      }}>
        <span style={{ fontSize: 13, color: "var(--gray-500)", marginRight: 4 }}>
          {t("shareSection.label")}
        </span>
        <a href={waUrl} target="_blank" rel="noopener noreferrer" style={iconBtn} aria-label="WhatsApp">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347Z"/>
          </svg>
          WhatsApp
        </a>
        <a href={xUrl} target="_blank" rel="noopener noreferrer" style={iconBtn} aria-label="X">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.736-8.867L1.254 2.25H8.08l4.259 5.631 5.905-5.631Z"/>
          </svg>
          X
        </a>
        <button type="button" onClick={copy} style={iconBtn} aria-label="Copy link">
          {copied ? "✓ " + t("share.linkCopied") : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
              </svg>
              {t("share.copyLink")}
            </>
          )}
        </button>
      </div>
    );
  }

  return (
    <section id="info-tabs" style={{ padding: "88px 0", background: "var(--white)", scrollMarginTop: 16 }}>
      <div className="container" style={{ maxWidth: 880 }}>
        <h2 style={{ fontSize: "2rem", color: "var(--green-800)", marginBottom: 32 }}>
          {t("tabs.heading")}
        </h2>

        {/* Tab strip */}
        <div role="tablist" aria-label="Topics" style={{
          display: "flex", gap: 4, borderBottom: "1px solid var(--gray-200)",
          marginBottom: 32, flexWrap: "wrap",
        }}>
          {ORDER.map((key) => {
            const isActive = active === key;
            return (
              <button
                key={key}
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${key}`}
                id={`tab-${key}`}
                onClick={() => selectTab(key)}
                style={{
                  padding: "12px 18px",
                  fontSize: 14,
                  fontWeight: 600,
                  color: isActive ? "var(--green-800)" : "var(--gray-500)",
                  background: "transparent",
                  border: "none",
                  borderBottom: isActive ? "3px solid var(--green-600)" : "3px solid transparent",
                  marginBottom: -1,
                  cursor: "pointer",
                  transition: "color 0.15s, border-color 0.15s",
                  whiteSpace: "nowrap",
                }}
              >
                {t(`tabs.${key}.label`)}
              </button>
            );
          })}
        </div>

        {/* Panels */}
        {active === "legality" && (
          <div role="tabpanel" id="panel-legality" aria-labelledby="tab-legality">
            <h3 style={{ fontSize: "1.5rem", color: "var(--green-800)", marginBottom: 20 }}>
              {t("tabs.legality.h")}
            </h3>
            {legalityBody.map((p, i) => (
              <p key={i} style={{ color: "var(--gray-700)", lineHeight: 1.8, marginBottom: 16, fontSize: "1.0625rem" }}>
                {p}
              </p>
            ))}
            <div style={{ margin: "24px 0", padding: "20px 24px", borderLeft: "3px solid var(--green-600)", background: "var(--green-50)" }}>
              {legalityQuotes.map((q, i) => (
                <p key={i} style={{ color: "var(--gray-700)", lineHeight: 1.7, marginBottom: i < legalityQuotes.length - 1 ? 12 : 0, fontStyle: "italic" }}>
                  {q}
                </p>
              ))}
            </div>
            <p style={{ color: "var(--gray-700)", lineHeight: 1.8, fontSize: "1.0625rem" }}>
              {t("tabs.legality.footer")}
            </p>
            <ShareRow tabKey="legality" heading={t("tabs.legality.h")} />
          </div>
        )}

        {active === "halal" && (
          <div role="tabpanel" id="panel-halal" aria-labelledby="tab-halal">
            <h3 style={{ fontSize: "1.5rem", color: "var(--green-800)", marginBottom: 20 }}>
              {t("tabs.halal.h")}
            </h3>
            <ul style={{ paddingLeft: 20, color: "var(--gray-700)", lineHeight: 1.8 }}>
              {halalBullets.map((b, i) => (
                <li key={i} style={{ marginBottom: 12, fontSize: "1.0625rem" }}>{b}</li>
              ))}
            </ul>
            <ShareRow tabKey="halal" heading={t("tabs.halal.h")} />
          </div>
        )}

        {active === "kosher" && (
          <div role="tabpanel" id="panel-kosher" aria-labelledby="tab-kosher">
            <h3 style={{ fontSize: "1.5rem", color: "var(--green-800)", marginBottom: 20 }}>
              {t("tabs.kosher.h")}
            </h3>
            <ul style={{ paddingLeft: 20, color: "var(--gray-700)", lineHeight: 1.8 }}>
              {kosherBullets.map((b, i) => (
                <li key={i} style={{ marginBottom: 12, fontSize: "1.0625rem" }}>{b}</li>
              ))}
            </ul>
            <ShareRow tabKey="kosher" heading={t("tabs.kosher.h")} />
          </div>
        )}

        {active === "welfare" && (
          <div role="tabpanel" id="panel-welfare" aria-labelledby="tab-welfare">
            <h3 style={{ fontSize: "1.5rem", color: "var(--green-800)", marginBottom: 20 }}>
              {t("tabs.welfare.h")}
            </h3>
            {welfareBody.map((p, i) => (
              <p key={i} style={{ color: "var(--gray-700)", lineHeight: 1.8, marginBottom: 16, fontSize: "1.0625rem" }}>
                {p}
              </p>
            ))}
            <ShareRow tabKey="welfare" heading={t("tabs.welfare.h")} />
          </div>
        )}

        {active === "countries" && (
          <div role="tabpanel" id="panel-countries" aria-labelledby="tab-countries">
            <h3 style={{ fontSize: "1.5rem", color: "var(--green-800)", marginBottom: 16 }}>
              {t("tabs.countries.h")}
            </h3>
            <p style={{ color: "var(--gray-700)", lineHeight: 1.8, fontSize: "1.0625rem", marginBottom: 28 }}>
              {t("tabs.countries.intro")}
            </p>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
              gap: 12,
            }}>
              {countriesList.map(({ flag, name }) => (
                <div key={name} style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "14px 18px",
                  background: "var(--green-50)",
                  border: "1px solid var(--green-100)",
                  borderRadius: "var(--radius-md)",
                }}>
                  <span style={{ fontSize: 28, lineHeight: 1 }}>{flag}</span>
                  <span style={{ color: "var(--gray-700)", fontWeight: 500, fontSize: 15 }}>
                    {name}
                  </span>
                </div>
              ))}
            </div>
            <ShareRow tabKey="countries" heading={t("tabs.countries.h")} />
          </div>
        )}
      </div>
    </section>
  );
}
