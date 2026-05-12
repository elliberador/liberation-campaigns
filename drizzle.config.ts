import { defineConfig } from "drizzle-kit";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

// drizzle-kit does not auto-load .env. Manually merge .dev.vars into process.env
// so the CLOUDFLARE_* creds and any other secrets are picked up.
function loadDevVars() {
  const file = join(process.cwd(), ".dev.vars");
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, "utf-8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)$/);
    if (!m) continue;
    const [, key, raw] = m;
    if (process.env[key]) continue; // shell env wins
    process.env[key] = raw.trim().replace(/^["']|["']$/g, "");
  }
}
loadDevVars();

const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
const databaseId = process.env.CLOUDFLARE_DATABASE_ID;
const token = process.env.CLOUDFLARE_D1_TOKEN;
const remote = Boolean(accountId && databaseId && token);

// Helpful one-liner so you can see which mode studio is in.
console.log(`drizzle.config: ${remote ? "REMOTE (Cloudflare D1)" : "LOCAL (.wrangler sqlite)"}`);

function findLocalSqlite(): string | undefined {
  const dir = join(process.cwd(), ".wrangler/state/v3/d1/miniflare-D1DatabaseObject");
  if (!existsSync(dir)) return undefined;
  const file = readdirSync(dir).find((f) => f.endsWith(".sqlite"));
  return file ? join(dir, file) : undefined;
}

export default remote
  ? defineConfig({
      schema: "./src/db/schema.ts",
      out: "./migrations",
      dialect: "sqlite",
      driver: "d1-http",
      dbCredentials: {
        accountId: accountId!,
        databaseId: databaseId!,
        token: token!,
      },
    })
  : defineConfig({
      schema: "./src/db/schema.ts",
      out: "./migrations",
      dialect: "sqlite",
      dbCredentials: {
        url: findLocalSqlite() ?? "file:.wrangler/state/v3/d1/miniflare-D1DatabaseObject/local.sqlite",
      },
    });
