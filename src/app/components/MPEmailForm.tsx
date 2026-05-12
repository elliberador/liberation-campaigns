"use client";
import { useState } from "react";
import { useTranslations } from "./TranslationsContext";
import type { MPInfo } from "@/lib/mp";

interface Props {
  campaignSlug: string;
  emailSubject: string;
  emailBodyTemplate: string;
}

type Step = "postcode" | "finding" | "compose" | "sent";

export function MPEmailForm({ campaignSlug, emailSubject, emailBodyTemplate }: Props) {
  const { t } = useTranslations();

  const [step, setStep] = useState<Step>("postcode");
  const [postcode, setPostcode] = useState("");
  const [mp, setMp] = useState<MPInfo | null>(null);
  const [error, setError] = useState("");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [consentMarketing, setConsentMarketing] = useState(false);
  const [copied, setCopied] = useState(false);

  async function handleFindMP(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setStep("finding");

    const res = await fetch(`/api/mp-lookup?postcode=${encodeURIComponent(postcode)}`);
    if (!res.ok) {
      setError(t("action.notFound"));
      setStep("postcode");
      return;
    }
    const data = await res.json() as MPInfo;
    setMp(data);
    setStep("compose");
  }

  function buildEmailBody() {
    return emailBodyTemplate
      .replaceAll("{{MP_NAME}}", mp?.name ?? "")
      .replaceAll("{{FIRST_NAME}}", firstName)
      .replaceAll("{{LAST_NAME}}", lastName)
      .replaceAll("{{POSTCODE}}", postcode.toUpperCase())
      .replaceAll("{{EMAIL}}", email);
  }

  function handleOpenEmail(e: React.FormEvent) {
    e.preventDefault();
    const body = buildEmailBody();
    const mailto = `mailto:${mp?.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(body)}`;
    window.open(mailto, "_blank");
    void recordAction();
    setStep("sent");
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(buildEmailBody());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function recordAction() {
    if (!email) return;
    await fetch("/api/action", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email, firstName, lastName, postcode,
        mpName: mp?.name, mpEmail: mp?.email,
        constituency: mp?.constituency,
        campaignSlug, consentMarketing,
      }),
    });
  }

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "12px 16px", fontSize: 15,
    border: "1.5px solid var(--gray-200)", borderRadius: "var(--radius-sm)",
    outline: "none", transition: "border-color 0.15s",
    background: "var(--white)",
  };

  const btnPrimary: React.CSSProperties = {
    padding: "14px 28px", background: "var(--green-600)", color: "var(--white)",
    fontWeight: 700, fontSize: 15, borderRadius: "var(--radius-sm)", width: "100%",
    transition: "background 0.15s",
  };

  return (
    <section id="take-action" style={{ padding: "88px 0", background: "var(--green-50)" }}>
      <div className="container" style={{ maxWidth: 640 }}>
        <h2 style={{ fontSize: "2rem", color: "var(--green-800)", marginBottom: 12 }}>
          {t("action.heading")}
        </h2>
        <p style={{ color: "var(--gray-700)", marginBottom: 40, lineHeight: 1.7 }}>
          {t("action.subheading")}
        </p>

        {step === "postcode" && (
          <form onSubmit={handleFindMP} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div>
              <label htmlFor="postcode" style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--gray-700)", marginBottom: 6 }}>
                {t("action.postcodeLabel")}
              </label>
              <input
                id="postcode" name="postal-code" type="text" required
                autoComplete="postal-code"
                inputMode="text" autoCapitalize="characters"
                value={postcode} onChange={e => setPostcode(e.target.value)}
                placeholder={t("action.postcodePlaceholder")}
                style={{ ...inputStyle, textTransform: "uppercase", maxWidth: 220 }}
              />
            </div>
            {error && <p style={{ color: "#dc2626", fontSize: 14 }}>{error}</p>}
            <button type="submit" style={{ ...btnPrimary, width: "auto", alignSelf: "flex-start" }}>
              {t("action.findMp")}
            </button>
          </form>
        )}

        {step === "finding" && (
          <p style={{ color: "var(--green-700)", fontWeight: 500 }}>{t("action.finding")}</p>
        )}

        {step === "compose" && mp && (
          <form onSubmit={handleOpenEmail} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{
              display: "flex", gap: 14, alignItems: "center",
              padding: "16px 20px", background: "var(--white)",
              border: "1.5px solid var(--green-100)", borderRadius: "var(--radius-md)",
            }}>
              {mp.photoUrl && (
                <img src={mp.photoUrl} alt={mp.name} width={56} height={56}
                  style={{ borderRadius: "50%", objectFit: "cover", flexShrink: 0 }} />
              )}
              <div>
                <p style={{ fontSize: 13, color: "var(--gray-500)" }}>{t("action.found")}</p>
                <p style={{ fontWeight: 700, fontSize: 17, color: "var(--green-800)" }}>{mp.name}</p>
                <p style={{ fontSize: 13, color: "var(--gray-500)" }}>{mp.constituency} · {mp.party}</p>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--gray-700)", marginBottom: 6 }}>
                  {t("action.firstNameLabel")}
                </label>
                <input
                  type="text" name="given-name" autoComplete="given-name"
                  autoCapitalize="words"
                  placeholder={t("action.firstNamePlaceholder")}
                  required value={firstName}
                  onChange={e => setFirstName(e.target.value)} style={inputStyle}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--gray-700)", marginBottom: 6 }}>
                  {t("action.lastNameLabel")}
                </label>
                <input
                  type="text" name="family-name" autoComplete="family-name"
                  autoCapitalize="words"
                  placeholder={t("action.lastNamePlaceholder")}
                  required value={lastName}
                  onChange={e => setLastName(e.target.value)} style={inputStyle}
                />
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--gray-700)", marginBottom: 6 }}>
                {t("action.emailLabel")}
              </label>
              <input
                type="email" name="email" autoComplete="email" inputMode="email"
                placeholder={t("action.emailPlaceholder")}
                required value={email}
                onChange={e => setEmail(e.target.value)} style={inputStyle}
              />
            </div>

            <div>
              <textarea
                readOnly rows={10}
                value={buildEmailBody()}
                style={{ ...inputStyle, resize: "vertical", fontFamily: "monospace", fontSize: 13, lineHeight: 1.7 }}
              />
            </div>

            <label style={{ display: "flex", gap: 10, alignItems: "flex-start", cursor: "pointer", fontSize: 14, color: "var(--gray-700)" }}>
              <input type="checkbox" checked={consentMarketing} onChange={e => setConsentMarketing(e.target.checked)}
                style={{ marginTop: 2, accentColor: "var(--green-600)" }} />
              {t("action.consentMarketing")}
            </label>

            <div style={{ display: "flex", gap: 12 }}>
              <button type="submit" style={btnPrimary}>{t("action.sendEmail")}</button>
              <button type="button" onClick={handleCopy}
                style={{ ...btnPrimary, background: "var(--white)", color: "var(--green-700)", border: "1.5px solid var(--green-600)", flex: "none" }}>
                {copied ? t("action.copied") : t("action.copyEmail")}
              </button>
            </div>
          </form>
        )}

        {step === "sent" && (
          <div style={{ textAlign: "center", padding: "48px 0" }}>
            <div style={{ fontSize: 64, marginBottom: 20 }}>✅</div>
            <h3 style={{ fontSize: "1.5rem", color: "var(--green-800)", marginBottom: 12 }}>Your email is ready</h3>
            <p style={{ color: "var(--gray-700)", marginBottom: 32 }}>
              Now share the campaign so others can act too.
            </p>
            <a href="#share" style={{ ...btnPrimary, display: "inline-block", width: "auto", textDecoration: "none" }}>
              Share this campaign
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
