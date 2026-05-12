import { sqliteTable, text, integer, index } from "drizzle-orm/sqlite-core";

export const campaigns = sqliteTable("campaigns", {
  id: text("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  titleEn: text("title_en").notNull(),
  titleFr: text("title_fr"),
  descriptionEn: text("description_en"),
  descriptionFr: text("description_fr"),
  emailSubject: text("email_subject").notNull(),
  emailBodyEn: text("email_body_en").notNull(),
  emailBodyFr: text("email_body_fr"),
  videoUrl: text("video_url"),
  ogImageUrl: text("og_image_url"),
  targetMinistry: text("target_ministry"), // e.g. "DEFRA"
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  signatureCount: integer("signature_count").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

export const contacts = sqliteTable(
  "contacts",
  {
    id: text("id").primaryKey(),
    email: text("email").notNull().unique(),
    firstName: text("first_name"),
    lastName: text("last_name"),
    postcode: text("postcode"),
    mpName: text("mp_name"),
    mpEmail: text("mp_email"),
    constituency: text("constituency"),
    consentMarketing: integer("consent_marketing", { mode: "boolean" }).notNull().default(false),
    consentAnalytics: integer("consent_analytics", { mode: "boolean" }).notNull().default(false),
    locale: text("locale").notNull().default("en"),
    createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  },
  (t) => [index("contacts_email_idx").on(t.email)]
);

export const actions = sqliteTable(
  "actions",
  {
    id: text("id").primaryKey(),
    contactId: text("contact_id")
      .notNull()
      .references(() => contacts.id),
    campaignId: text("campaign_id")
      .notNull()
      .references(() => campaigns.id),
    referrerId: text("referrer_id"),
    emailSentAt: integer("email_sent_at", { mode: "timestamp" }),
    sharedAt: integer("shared_at", { mode: "timestamp" }),
    createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  },
  (t) => [
    index("actions_campaign_idx").on(t.campaignId),
    index("actions_contact_idx").on(t.contactId),
  ]
);

export const magicLinks = sqliteTable("magic_links", {
  id: text("id").primaryKey(),
  email: text("email").notNull(),
  token: text("token").notNull().unique(),
  expiresAt: integer("expires_at", { mode: "timestamp" }).notNull(),
  usedAt: integer("used_at", { mode: "timestamp" }),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});
