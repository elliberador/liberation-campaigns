// Server component
import { I18nProvider } from "../components/I18nProvider";
import { ContactForm } from "../components/ContactForm";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { CONTACT_EMAIL } from "@/lib/site";

const copy = {
  en: {
    title: "Contact",
    intro:
      "Got feedback, a press enquiry, or want to propose a campaign? Drop us a line — we read every message.",
  },
  fr: {
    title: "Contact",
    intro:
      "Un retour, une demande presse, ou une idée de campagne ? Écrivez-nous — nous lisons chaque message.",
  },
};

export function ContactPage({ locale }: { locale: string }) {
  const c = locale === "fr" ? copy.fr : copy.en;

  return (
    <>
      <title>{`${c.title} — Liberation Campaigns`}</title>
      <meta name="description" content={c.intro} />

      <I18nProvider locale={locale}>
        <Nav theme="dark" />
        <main style={{ padding: "72px 0 96px" }}>
          <div className="container" style={{ maxWidth: 640 }}>
            <h1 style={{ fontSize: "2.5rem", color: "var(--green-800)", marginBottom: 16 }}>
              {c.title}
            </h1>
            <p style={{ fontSize: "1.125rem", color: "var(--gray-700)", lineHeight: 1.7, marginBottom: 12 }}>
              {c.intro}
            </p>
            <p style={{ fontSize: 15, color: "var(--gray-500)", marginBottom: 40 }}>
              <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: "var(--green-700)", fontWeight: 600 }}>
                {CONTACT_EMAIL}
              </a>
            </p>

            <ContactForm locale={locale} />
          </div>
        </main>
        <Footer />
      </I18nProvider>
    </>
  );
}
