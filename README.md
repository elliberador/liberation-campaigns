# Liberation Campaigns - Campaign Platform

A privacy-first civic campaign webapp built on [RedwoodSDK](https://rwsdk.com) + Cloudflare Workers. 
Write to your MP, track actions, share campaigns — no surveillance, no dark patterns.

---

## Stack

| Layer | Tech |
|---|---|
| Runtime | Cloudflare Workers |
| Framework | RedwoodSDK (React + Hono) |
| Database | Cloudflare D1 (SQLite) |
| ORM | Drizzle |
| KV store | Cloudflare KV |
| Email | Resend |
| Auth | Magic links (JWT, httpOnly cookie) |
| i18n | Custom React context (EN + FR) |
| Analytics | Cloudflare Web Analytics (cookieless) |

---

## Prerequisites

- Node.js 20+
- `npm i -g wrangler` and `wrangler login`
- A [Resend](https://resend.com) account (free tier fine for dev)

---

## First-time setup

### 1. Install dependencies

```bash
npm install
```

### 2. Create Cloudflare resources

```bash
# D1 database
wrangler d1 create liberation-campaigns-db

# KV namespace
wrangler kv namespace create KV
```

Paste the returned IDs into `wrangler.jsonc`:

```jsonc
"d1_databases": [
  {
    "binding": "DB",
    "database_name": "liberation-campaigns-db",
    "database_id": "<paste d1 id here>"
  }
],
"kv_namespaces": [
  {
    "binding": "KV",
    "id": "<paste kv id here>"
  }
]
```

### 3. Configure local secrets

In `.dev.vars`


```ini
RESEND_API_KEY=re_your_key_here
JWT_SECRET=a-random-string-at-least-32-chars
APP_URL=http://localhost:5173
```

Generate a strong `JWT_SECRET`:

```bash
openssl rand -base64 32
```

### 4. Run migrations and seed data

```bash
# Apply schema + seed the first campaign locally
npm run db:migrate:local
npm run db:migrate:remote
```

---

## Development

```bash
npm run dev
```

Visit [http://localhost:5173](http://localhost:5173) — you'll be redirected to the first active campaign at `/campaigns/end-non-stun-slaughter`.

### Generate TypeScript types from wrangler bindings

```bash
npm run types
```

### Database studio (visual D1 browser)

```bash
npm run db:studio
```

---

## Database

### Create a new migration

```bash
npm run db:generate
```

This compares `src/db/schema.ts` against existing migrations and writes a new SQL file to `migrations/`.


explore db:
`npm run db:studio`

after you have placed the right config in `.dev.vars`


### Apply migrations

```bash
# Local only
npm run db:migrate:local

# Production
npm run db:migrate:remote
```

### Direct D1 queries (local)

```bash
wrangler d1 execute campaigns-db --local --command "SELECT slug, signature_count FROM campaigns"
```

---

## Adding a campaign

Insert directly via D1 or add a migration file:

```sql
INSERT INTO campaigns (
  id, slug, title_en, email_subject, email_body_en, active, signature_count, created_at
) VALUES (
  'camp_xyz_001',
  'my-campaign-slug',
  'My Campaign Title',
  'Please support: My Campaign',
  'Dear {{MP_NAME}}, ...',
  1, 0, strftime(''%s'', ''now'')
);
```

Email body supports these placeholders:

| Placeholder | Replaced with |
|---|---|
| `{{MP_NAME}}` | MP's full name |
| `{{FIRST_NAME}}` | Signer's first name |
| `{{LAST_NAME}}` | Signer's last name |
| `{{POSTCODE}}` | Signer's postcode |

---

## Deployment

### Set production secrets

```bash
wrangler secret put RESEND_API_KEY
wrangler secret put JWT_SECRET
# APP_URL is a var, not a secret — edit it directly in wrangler.jsonc
```

### Apply migrations to production

```bash
npm run db:migrate:remote
```

### Deploy

```bash
npm run deploy
```

### Custom domain

In the Cloudflare dashboard: Workers & Pages → your worker → Settings → Domains & Routes → Add Custom Domain.

---

## Project structure

```
src/
├── worker.tsx                  # Entry point — routes + API handlers
├── app/
│   ├── Document.tsx            # HTML shell with OG / Twitter meta tags
│   ├── components/
│   │   ├── Nav.tsx
│   │   ├── Hero.tsx
│   │   ├── ImpactStats.tsx
│   │   ├── WhySection.tsx
│   │   ├── VideoSection.tsx    # YouTube (nocookie) or Cloudflare Stream
│   │   ├── MPEmailForm.tsx     # Postcode → MP lookup → pre-filled email
│   │   ├── ShareBar.tsx        # WhatsApp / X / copy-link
│   │   └── Footer.tsx
│   └── pages/
│       ├── Campaign.tsx
│       └── Auth.tsx
├── db/
│   ├── schema.ts               # Drizzle table definitions
│   └── client.ts
├── i18n/
│   ├── en.ts
│   ├── fr.ts
│   └── index.ts
├── lib/
│   ├── mp.ts                   # Parliament Members API + postcodes.io
│   ├── auth.ts                 # JWT magic links + session cookies
│   └── email.ts                # Resend transactional emails
└── styles/
    └── global.css
migrations/
├── 0001_init.sql
└── 0002_seed_nonstun.sql
public/
└── og-default.png              # Replace with a real 1200×630 image
```

---

## API routes

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/mp-lookup?postcode=SW1A1AA` | Returns MP name, email, constituency, party |
| `POST` | `/api/auth/request` | Sends a magic-link email |
| `GET` | `/auth/verify?token=…` | Exchanges token for a session cookie |
| `POST` | `/api/action` | Records a contact action + increments counter |

---

## Privacy

- Cloudflare Web Analytics — cookieless, no consent banner needed, no third-party data sharing. -> [here](https://dash.cloudflare.com/a7eb56d855fbe281399f40845a741f3b/web-analytics/sites)
- Auth cookie: `httpOnly`, `SameSite=Strict`, `Secure` in production
- No tracking pixels, no ad networks, no Facebook SDK
- `Referrer-Policy: strict-origin-when-cross-origin` set in Document
- Enable CF Analytics by setting `VITE_CF_ANALYTICS_TOKEN` (from the Cloudflare dashboard)

---

## Environment variables

| Variable | Where | Description |
|---|---|---|
| `RESEND_API_KEY` | Secret | Resend API key for transactional email |
| `JWT_SECRET` | Secret | Min 32-char random string for signing JWTs |
| `APP_URL` | `wrangler.jsonc` var | Base URL (used in links and OG tags) |
| `VITE_CF_ANALYTICS_TOKEN` | snippet to get cloudflare analytics when website is not on cloudflare DNS (cloudflare page isn't)