import { defineApp } from "rwsdk/worker";
import { route, render } from "rwsdk/router";
import { env as _env } from "cloudflare:workers";

interface AppEnv {
  DB: D1Database;
  KV: KVNamespace;
  ASSETS: Fetcher;
  APP_URL: string;
  RESEND_API_KEY: string;
  JWT_SECRET: string;
  TWFY_API_KEY: string;
}

const env = _env as unknown as AppEnv;
import { eq } from "drizzle-orm";

import { Document } from "@/app/Document";
import { CampaignPage } from "@/app/pages/Campaign";
import { AuthPage } from "@/app/pages/Auth";
import { PrivacyPage } from "@/app/pages/Privacy";
import { ContactPage } from "@/app/pages/Contact";
import { getDb } from "@/db/client";
import { campaigns, contacts, actions } from "@/db/schema";
import { lookupMPByPostcode } from "@/lib/mp";
import { sendMagicLink, sendActionConfirmation } from "@/lib/email";
import { createMagicToken, verifyMagicToken, createSessionToken, sessionCookieOptions } from "@/lib/auth";
import { detectLocale } from "@/i18n";

function nanoid(len = 21) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let id = "";
  const bytes = crypto.getRandomValues(new Uint8Array(len));
  for (const b of bytes) id += chars[b % chars.length];
  return id;
}

export default defineApp([
  // ── API routes (return Response, no Document wrapper) ──────────────────────

  route("/api/mp-lookup", async ({ request }) => {
    const url = new URL(request.url);
    const postcode = url.searchParams.get("postcode");
    if (!postcode) return new Response("Missing postcode", { status: 400 });
    const mp = await lookupMPByPostcode(postcode);
    if (!mp) return new Response("MP not found", { status: 404 });
    return Response.json(mp);
  }),

  route("/api/auth/request", async ({ request }) => {
    if (request.method !== "POST") return new Response("Method Not Allowed", { status: 405 });
    const { email, locale } = await request.json() as { email: string; locale?: string };
    if (!email) return new Response("Missing email", { status: 400 });

    const token = await createMagicToken(email, env.JWT_SECRET);
    const link = `${env.APP_URL}/auth/verify?token=${token}`;
    await sendMagicLink({ to: email, link, resendApiKey: env.RESEND_API_KEY, locale });
    return Response.json({ ok: true });
  }),

  route("/api/action", async ({ request }) => {
    if (request.method !== "POST") return new Response("Method Not Allowed", { status: 405 });

    const body = await request.json() as {
      email: string;
      firstName?: string;
      lastName?: string;
      postcode?: string;
      mpName?: string;
      mpEmail?: string;
      constituency?: string;
      campaignSlug: string;
      consentMarketing?: boolean;
      referrerId?: string;
    };

    const db = getDb(env.DB);

    let contact = await db.query.contacts.findFirst({
      where: eq(contacts.email, body.email),
    });

    if (!contact) {
      const id = nanoid();
      await db.insert(contacts).values({
        id,
        email: body.email,
        firstName: body.firstName ?? null,
        lastName: body.lastName ?? null,
        postcode: body.postcode ?? null,
        mpName: body.mpName ?? null,
        mpEmail: body.mpEmail ?? null,
        constituency: body.constituency ?? null,
        consentMarketing: body.consentMarketing ?? false,
      });
      contact = (await db.query.contacts.findFirst({ where: eq(contacts.email, body.email) }))!;
    } else {
      await db.update(contacts).set({
        firstName: body.firstName ?? contact.firstName,
        lastName: body.lastName ?? contact.lastName,
        postcode: body.postcode ?? contact.postcode,
        mpName: body.mpName ?? contact.mpName,
        mpEmail: body.mpEmail ?? contact.mpEmail,
        constituency: body.constituency ?? contact.constituency,
        consentMarketing: body.consentMarketing ?? contact.consentMarketing,
      }).where(eq(contacts.id, contact.id));
    }

    const campaign = await db.query.campaigns.findFirst({
      where: eq(campaigns.slug, body.campaignSlug),
    });
    if (!campaign) return new Response("Campaign not found", { status: 404 });

    await db.insert(actions).values({
      id: nanoid(),
      contactId: contact.id,
      campaignId: campaign.id,
      referrerId: body.referrerId ?? null,
      emailSentAt: new Date(),
    });

    await db.update(campaigns)
      .set({ signatureCount: campaign.signatureCount + 1 })
      .where(eq(campaigns.id, campaign.id));

    if (body.email && body.mpName) {
      let signInLink: string | undefined;
      if (body.consentMarketing) {
        const token = await createMagicToken(body.email, env.JWT_SECRET);
        signInLink = `${env.APP_URL}/auth/verify?token=${token}`;
      }

      void sendActionConfirmation({
        to: body.email,
        mpName: body.mpName,
        campaignTitle: campaign.titleEn,
        shareUrl: `${env.APP_URL}/campaigns/${campaign.slug}`,
        signInLink,
        resendApiKey: env.RESEND_API_KEY,
      });
    }

    return Response.json({ ok: true });
  }),

  route("/auth/verify", async ({ request }) => {
    const url = new URL(request.url);
    const origin = url.origin;
    const token = url.searchParams.get("token");
    if (!token) return Response.redirect(`${origin}/auth?error=missing_token`, 302);

    const payload = await verifyMagicToken(token, env.JWT_SECRET);
    if (!payload) return Response.redirect(`${origin}/auth?error=invalid_token`, 302);

    const db = getDb(env.DB);
    let contact = await db.query.contacts.findFirst({
      where: eq(contacts.email, payload.email),
    });

    if (!contact) {
      const id = nanoid();
      await db.insert(contacts).values({ id, email: payload.email });
      contact = (await db.query.contacts.findFirst({ where: eq(contacts.email, payload.email) }))!;
    }

    const sessionToken = await createSessionToken(contact.id, contact.email, env.JWT_SECRET);
    const secure = url.protocol === "https:";

    return new Response(null, {
      status: 302,
      headers: {
        Location: `${origin}/`,
        "Set-Cookie": `lib_session=${sessionToken}; ${sessionCookieOptions(secure)}`,
      },
    });
  }),

  // ── Page routes (wrapped in Document) ─────────────────────────────────────

  render(Document, [
    route("/", async ({ request }) => {
      const db = getDb(env.DB);
      const campaign = await db.query.campaigns.findFirst({
        where: eq(campaigns.active, true),
        orderBy: (c, { asc }) => [asc(c.createdAt)],
      });
      if (campaign) {
        const origin = new URL(request.url).origin;
        return Response.redirect(`${origin}/campaigns/${campaign.slug}`, 302);
      }
      return new Response("No active campaigns.", { status: 404 });
    }),

    route("/campaigns/:slug", async ({ params, request }) => {
      const db = getDb(env.DB);
      const campaign = await db.query.campaigns.findFirst({
        where: eq(campaigns.slug, params.slug),
      });
      if (!campaign) return new Response("Campaign not found", { status: 404 });

      const locale = detectLocale(request.headers.get("accept-language"));

      return (
        <CampaignPage
          campaign={{
            slug: campaign.slug,
            titleEn: campaign.titleEn,
            titleFr: campaign.titleFr,
            emailSubject: campaign.emailSubject,
            emailBodyEn: campaign.emailBodyEn,
            emailBodyFr: campaign.emailBodyFr,
            videoUrl: campaign.videoUrl,
            ogImageUrl: campaign.ogImageUrl,
            signatureCount: campaign.signatureCount,
          }}
          locale={locale}
          appUrl={env.APP_URL}
        />
      );
    }),

    route("/auth", ({ request }) => {
      const locale = detectLocale(request.headers.get("accept-language"));
      return <AuthPage locale={locale} />;
    }),

    route("/privacy", ({ request }) => {
      const locale = detectLocale(request.headers.get("accept-language"));
      return <PrivacyPage locale={locale} />;
    }),

    route("/contact", ({ request }) => {
      const locale = detectLocale(request.headers.get("accept-language"));
      return <ContactPage locale={locale} />;
    }),
  ]),
]);
