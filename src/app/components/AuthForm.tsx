"use client";
import { useState } from "react";

type Step = "email" | "sent";

export function AuthForm() {
  const [email, setEmail] = useState("");
  const [step, setStep] = useState<Step>("email");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await fetch("/api/auth/request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    setStep("sent");
    setLoading(false);
  }

  if (step === "sent") {
    return (
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 56, marginBottom: 20 }}>📬</div>
        <h2 style={{ fontSize: "1.5rem", color: "var(--green-800)", marginBottom: 12 }}>
          Check your inbox
        </h2>
        <p style={{ color: "var(--gray-500)", lineHeight: 1.7 }}>
          We've sent a sign-in link to <strong>{email}</strong>. It expires in 15 minutes.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1 style={{ fontSize: "2rem", color: "var(--green-800)", marginBottom: 8 }}>
        Sign in to Liberation Campaigns
      </h1>
      <p style={{ color: "var(--gray-500)", marginBottom: 32, lineHeight: 1.7 }}>
        Enter your email and we'll send you a magic link — no password needed.
      </p>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <input
          type="email" name="email" autoComplete="email" inputMode="email"
          required value={email} onChange={e => setEmail(e.target.value)}
          placeholder="you@example.com"
          style={{
            padding: "14px 16px", fontSize: 15,
            border: "1.5px solid var(--gray-200)", borderRadius: "var(--radius-sm)",
            outline: "none",
          }}
        />
        <button type="submit" disabled={loading} style={{
          padding: "14px", background: "var(--green-600)", color: "#fff",
          fontWeight: 700, fontSize: 15, borderRadius: "var(--radius-sm)",
          opacity: loading ? 0.7 : 1,
        }}>
          {loading ? "Sending…" : "Send magic link"}
        </button>
      </form>
    </div>
  );
}
