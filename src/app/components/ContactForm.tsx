"use client";
import { useState } from "react";
import { CONTACT_EMAIL } from "@/lib/site";

const labels = {
  en: {
    nameLabel: "Your name",
    emailLabel: "Your email",
    subjectLabel: "Subject",
    messageLabel: "Message",
    send: "Open email",
    copy: "Copy message",
    copied: "Copied!",
    or: "or",
    fallback: `Prefer to write directly? Email ${CONTACT_EMAIL}.`,
  },
  fr: {
    nameLabel: "Votre nom",
    emailLabel: "Votre e-mail",
    subjectLabel: "Objet",
    messageLabel: "Message",
    send: "Ouvrir l'e-mail",
    copy: "Copier le message",
    copied: "Copié !",
    or: "ou",
    fallback: `Vous préférez écrire directement ? Envoyez à ${CONTACT_EMAIL}.`,
  },
};

export function ContactForm({ locale }: { locale: string }) {
  const t = locale === "fr" ? labels.fr : labels.en;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  function buildBody() {
    return `${message}\n\n— ${name}${email ? ` (${email})` : ""}`;
  }

  function handleSend(e: React.FormEvent) {
    e.preventDefault();
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildBody())}`;
    window.open(mailto, "_blank");
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(
      `To: ${CONTACT_EMAIL}\nSubject: ${subject}\n\n${buildBody()}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "12px 16px", fontSize: 15,
    border: "1.5px solid var(--gray-200)", borderRadius: "var(--radius-sm)",
    outline: "none", background: "var(--white)",
  };
  const btnPrimary: React.CSSProperties = {
    padding: "14px 28px", background: "var(--green-600)", color: "var(--white)",
    fontWeight: 700, fontSize: 15, borderRadius: "var(--radius-sm)",
  };
  const btnSecondary: React.CSSProperties = {
    ...btnPrimary, background: "var(--white)", color: "var(--green-700)",
    border: "1.5px solid var(--green-600)",
  };

  return (
    <form onSubmit={handleSend} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--gray-700)", marginBottom: 6 }}>
            {t.nameLabel}
          </label>
          <input
            type="text" name="name" autoComplete="name"
            required value={name} onChange={e => setName(e.target.value)} style={inputStyle}
          />
        </div>
        <div>
          <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--gray-700)", marginBottom: 6 }}>
            {t.emailLabel}
          </label>
          <input
            type="email" name="email" autoComplete="email" inputMode="email"
            value={email} onChange={e => setEmail(e.target.value)} style={inputStyle}
          />
        </div>
      </div>

      <div>
        <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--gray-700)", marginBottom: 6 }}>
          {t.subjectLabel}
        </label>
        <input
          type="text" name="subject" autoComplete="off"
          required value={subject} onChange={e => setSubject(e.target.value)} style={inputStyle}
        />
      </div>

      <div>
        <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--gray-700)", marginBottom: 6 }}>
          {t.messageLabel}
        </label>
        <textarea required rows={8} name="message" autoComplete="off" value={message} onChange={e => setMessage(e.target.value)}
          style={{ ...inputStyle, resize: "vertical", lineHeight: 1.7 }} />
      </div>

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        <button type="submit" style={btnPrimary}>{t.send}</button>
        <span style={{ color: "var(--gray-400)", fontSize: 13 }}>{t.or}</span>
        <button type="button" onClick={handleCopy} style={btnSecondary}>
          {copied ? t.copied : t.copy}
        </button>
      </div>

      <p style={{ marginTop: 16, fontSize: 13, color: "var(--gray-500)" }}>
        {t.fallback}
      </p>
    </form>
  );
}
