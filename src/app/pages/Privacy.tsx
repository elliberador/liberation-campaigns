// Server component
import { I18nProvider } from "../components/I18nProvider";
import { Nav } from "../components/Nav";
import { Footer } from "../components/Footer";
import { PRIVACY_EMAIL } from "@/lib/site";

const content = {
  en: {
    title: "Privacy",
    updated: "Last updated 12 May 2026",
    intro:
      "We built this site to help you take political action — not to track you. Here's exactly what that means.",
    sections: [
      {
        h: "What we collect",
        items: [
          "Your email address, name and postcode — only when you take action on a campaign.",
          "The MP we looked up for you and which campaign you signed.",
          "Aggregate page visits via Cloudflare Web Analytics. This is cookieless and does not identify you.",
        ],
      },
      {
        h: "What we don't collect",
        items: [
          "No third-party trackers. No Google Analytics, no Facebook pixel, no ad networks.",
          "No cookies, except a single sign-in cookie if you create an account.",
          "No fingerprinting, no cross-site tracking, no data sold to anyone.",
        ],
      },
      {
        h: "How we use your data",
        items: [
          "To pre-fill the email you send to your MP.",
          "To show campaign totals (counts only — your details aren't shown publicly).",
          "To email you updates about this campaign, only if you tick the consent box.",
        ],
      },
      {
        h: "Who sees it",
        items: [
          "You, when you send the email — it goes directly from your email client to your MP.",
          "Our servers (Cloudflare Workers + D1, hosted in the EU/UK).",
          "Resend, our email provider, to deliver sign-in links and confirmation emails.",
          "Nobody else.",
        ],
      },
      {
        h: "Your rights",
        items: [
          "Email us to see, export, or delete your data. We'll do it within 30 days, no questions asked.",
          "Unsubscribe from any email by clicking the link in the footer.",
        ],
      },
      {
        h: "Contact",
        items: [
          `Questions or requests: ${PRIVACY_EMAIL}`,
        ],
      },
    ],
  },
  fr: {
    title: "Confidentialité",
    updated: "Dernière mise à jour le 12 mai 2026",
    intro:
      "Ce site existe pour vous aider à agir politiquement — pas pour vous pister. Voici exactement ce que cela signifie.",
    sections: [
      {
        h: "Ce que nous collectons",
        items: [
          "Votre adresse e-mail, votre nom et votre code postal — uniquement lorsque vous agissez sur une campagne.",
          "Le député·e que nous avons identifié·e pour vous et la campagne signée.",
          "Statistiques de fréquentation via Cloudflare Web Analytics. Sans cookies, sans identification.",
        ],
      },
      {
        h: "Ce que nous ne collectons pas",
        items: [
          "Aucun traceur tiers. Pas de Google Analytics, pas de pixel Facebook, pas de régie publicitaire.",
          "Pas de cookies, sauf un cookie de connexion si vous créez un compte.",
          "Pas d'empreinte numérique, pas de suivi inter-sites, pas de données vendues.",
        ],
      },
      {
        h: "À quoi servent vos données",
        items: [
          "À pré-remplir l'e-mail que vous envoyez à votre député·e.",
          "À afficher les compteurs de la campagne (totaux uniquement — vos coordonnées ne sont pas publiques).",
          "À vous envoyer des nouvelles de la campagne, uniquement si vous cochez la case de consentement.",
        ],
      },
      {
        h: "Qui y a accès",
        items: [
          "Vous, lorsque vous envoyez l'e-mail — il part directement de votre client e-mail vers votre député·e.",
          "Nos serveurs (Cloudflare Workers + D1, hébergés en UE/RU).",
          "Resend, notre prestataire e-mail, pour livrer les liens de connexion et confirmations.",
          "Personne d'autre.",
        ],
      },
      {
        h: "Vos droits",
        items: [
          "Écrivez-nous pour consulter, exporter ou supprimer vos données. Nous le faisons sous 30 jours, sans poser de questions.",
          "Désabonnez-vous de tout e-mail via le lien en pied de message.",
        ],
      },
      {
        h: "Contact",
        items: [
          `Questions ou demandes : ${PRIVACY_EMAIL}`,
        ],
      },
    ],
  },
};

export function PrivacyPage({ locale }: { locale: string }) {
  const c = locale === "fr" ? content.fr : content.en;

  return (
    <>
      <title>{`${c.title} — Liberation Campaigns`}</title>
      <meta name="description" content={c.intro} />

      <I18nProvider locale={locale}>
        <Nav theme="dark" />
        <main style={{ padding: "72px 0 96px" }}>
          <div className="container" style={{ maxWidth: 680 }}>
            <p style={{ fontSize: 13, color: "var(--gray-500)", marginBottom: 8 }}>
              {c.updated}
            </p>
            <h1 style={{ fontSize: "2.5rem", color: "var(--green-800)", marginBottom: 20 }}>
              {c.title}
            </h1>
            <p style={{ fontSize: "1.125rem", color: "var(--gray-700)", lineHeight: 1.7, marginBottom: 48 }}>
              {c.intro}
            </p>

            {c.sections.map((s) => (
              <section key={s.h} style={{ marginBottom: 40 }}>
                <h2 style={{ fontSize: "1.25rem", color: "var(--green-800)", marginBottom: 16 }}>
                  {s.h}
                </h2>
                <ul style={{ paddingLeft: 20, color: "var(--gray-700)", lineHeight: 1.8 }}>
                  {s.items.map((item, i) => (
                    <li key={i} style={{ marginBottom: 8 }}>{item}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </main>
        <Footer />
      </I18nProvider>
    </>
  );
}
