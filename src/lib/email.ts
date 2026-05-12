import { Resend } from "resend";

export async function sendMagicLink(opts: {
  to: string;
  link: string;
  resendApiKey: string;
  locale?: string;
}) {
  const resend = new Resend(opts.resendApiKey);
  const isFr = opts.locale === "fr";

  const subject = isFr ? "Votre lien de connexion — Liberation Campaigns" : "Your sign-in link — Liberation Campaigns";
  const greeting = isFr
    ? `Cliquez sur le lien ci-dessous pour vous connecter (valable 15 minutes) :`
    : `Click the link below to sign in (valid for 15 minutes):`;

  await resend.emails.send({
    from: "Liberation Campaigns <noreply@liberation-campaigns.org>",
    to: opts.to,
    subject,
    html: `
      <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:32px 16px">
        <h2 style="color:#166534;margin-bottom:8px">Liberation Campaigns</h2>
        <p style="color:#374151">${greeting}</p>
        <a href="${opts.link}"
           style="display:inline-block;margin:24px 0;padding:14px 28px;background:#16a34a;color:#fff;border-radius:8px;text-decoration:none;font-weight:600">
          ${isFr ? "Se connecter" : "Sign in"}
        </a>
        <p style="color:#9ca3af;font-size:13px">
          ${isFr
            ? "Si vous n'avez pas demandé ce lien, ignorez cet e-mail."
            : "If you didn't request this, you can safely ignore this email."}
        </p>
      </div>
    `,
  });
}

export async function sendActionConfirmation(opts: {
  to: string;
  mpName: string;
  campaignTitle: string;
  shareUrl: string;
  signInLink?: string;
  resendApiKey: string;
  locale?: string;
}) {
  const resend = new Resend(opts.resendApiKey);
  const isFr = opts.locale === "fr";

  const signupBlock = opts.signInLink
    ? `
      <hr style="border:none;border-top:1px solid #e5e7eb;margin:32px 0">
      <p style="color:#374151">
        ${isFr
          ? `Vous êtes inscrit·e pour suivre les prochaines campagnes. Connectez-vous à tout moment pour gérer vos préférences (lien valable 15 minutes) :`
          : `You're signed up to hear about future campaigns. Sign in any time to manage your preferences (link valid for 15 minutes):`}
      </p>
      <a href="${opts.signInLink}"
         style="display:inline-block;margin:12px 0;padding:12px 24px;background:#fff;color:#15803d;border:1.5px solid #16a34a;border-radius:8px;text-decoration:none;font-weight:600">
        ${isFr ? "Se connecter" : "Sign in"}
      </a>
    `
    : "";

  await resend.emails.send({
    from: "Liberation Campaigns <noreply@liberation-campaigns.org>",
    to: opts.to,
    subject: isFr
      ? `Merci ! Votre message a été préparé pour ${opts.mpName}`
      : `Thank you! Your message to ${opts.mpName} is ready`,
    html: `
      <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:32px 16px">
        <h2 style="color:#166534">Liberation Campaigns</h2>
        <p style="color:#374151">
          ${isFr
            ? `Merci d'avoir agi pour <strong>${opts.campaignTitle}</strong>. Partagez avec vos amis pour amplifier l'impact.`
            : `Thank you for taking action on <strong>${opts.campaignTitle}</strong>. Share with friends to amplify the impact.`}
        </p>
        <a href="${opts.shareUrl}"
           style="display:inline-block;margin:24px 0;padding:14px 28px;background:#16a34a;color:#fff;border-radius:8px;text-decoration:none;font-weight:600">
          ${isFr ? "Partager la campagne" : "Share the campaign"}
        </a>
        ${signupBlock}
      </div>
    `,
  });
}
