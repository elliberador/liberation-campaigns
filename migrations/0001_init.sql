-- Migration: initial schema
CREATE TABLE IF NOT EXISTS campaigns (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title_en TEXT NOT NULL,
  title_fr TEXT,
  description_en TEXT,
  description_fr TEXT,
  email_subject TEXT NOT NULL,
  email_body_en TEXT NOT NULL,
  email_body_fr TEXT,
  video_url TEXT,
  og_image_url TEXT,
  target_ministry TEXT,
  active INTEGER NOT NULL DEFAULT 1,
  signature_count INTEGER NOT NULL DEFAULT 0,
  created_at INTEGER
);

CREATE TABLE IF NOT EXISTS contacts (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  first_name TEXT,
  last_name TEXT,
  postcode TEXT,
  mp_name TEXT,
  mp_email TEXT,
  constituency TEXT,
  consent_marketing INTEGER NOT NULL DEFAULT 0,
  consent_analytics INTEGER NOT NULL DEFAULT 0,
  locale TEXT NOT NULL DEFAULT 'en',
  created_at INTEGER
);

CREATE INDEX IF NOT EXISTS contacts_email_idx ON contacts(email);

CREATE TABLE IF NOT EXISTS actions (
  id TEXT PRIMARY KEY,
  contact_id TEXT NOT NULL REFERENCES contacts(id),
  campaign_id TEXT NOT NULL REFERENCES campaigns(id),
  referrer_id TEXT,
  email_sent_at INTEGER,
  shared_at INTEGER,
  created_at INTEGER
);

CREATE INDEX IF NOT EXISTS actions_campaign_idx ON actions(campaign_id);
CREATE INDEX IF NOT EXISTS actions_contact_idx ON actions(contact_id);

CREATE TABLE IF NOT EXISTS magic_links (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  token TEXT NOT NULL UNIQUE,
  expires_at INTEGER NOT NULL,
  used_at INTEGER,
  created_at INTEGER
);
