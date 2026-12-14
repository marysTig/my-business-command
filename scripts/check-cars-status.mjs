// Reports whether the "status" column of public.cars is visible through the
// Supabase REST API (PostgREST). Run: node scripts/check-cars-status.mjs
import { readFileSync } from "node:fs";

function env(name) {
  for (const file of [".env.local", ".env"]) {
    try {
      const line = readFileSync(file, "utf8")
        .split(/\r?\n/)
        .find((l) => l.startsWith(`${name}=`));
      if (line) return line.slice(name.length + 1).trim().replace(/^["']|["']$/g, "");
    } catch {
      /* file missing */
    }
  }
  return process.env[name];
}

const url = env("VITE_SUPABASE_URL") ?? env("SUPABASE_URL");
const key = env("VITE_SUPABASE_PUBLISHABLE_KEY") ?? env("SUPABASE_PUBLISHABLE_KEY");
if (!url || !key) {
  console.error("Missing Supabase URL or key.");
  process.exit(1);
}

const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/cars?select=status&limit=1`, {
  headers: { apikey: key, Authorization: `Bearer ${key}` },
});
const body = await res.text();
console.log(`select status -> HTTP ${res.status} ${body}`);

const spec = await fetch(`${url.replace(/\/$/, "")}/rest/v1/`, {
  headers: { apikey: key, Authorization: `Bearer ${key}` },
}).then((r) => r.json());
const cols = Object.keys(spec.definitions?.cars?.properties ?? {});
console.log("cars columns (schema cache):", cols.sort().join(", ") || "(none)");
console.log(cols.includes("status") ? "OK: status column is present." : "MISSING: status column is not in the schema cache.");
