// Adds the missing "status" column to public.cars on the app's Supabase project
// and checks it end to end: read, save, filter data and the API used by the bot.
//
// Needs SUPABASE_ACCESS_TOKEN in .env.local (personal access token, see
// https://supabase.com/dashboard/account/tokens). The token is a secret: keep it
// in .env.local only and never commit it.
//
// Run: node scripts/apply-cars-status.mjs
import { readFileSync } from "node:fs";

const PROJECT_REF = "urkumpgexcdszbdtybmi";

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

async function managementQuery(sql) {
  const token = env("SUPABASE_ACCESS_TOKEN");
  if (!token) {
    console.error("Missing SUPABASE_ACCESS_TOKEN in .env.local. Add it and run again.");
    process.exit(1);
  }
  const res = await fetch(`https://api.supabase.com/v1/projects/${PROJECT_REF}/database/query`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ query: sql }),
  });
  const body = await res.text();
  if (!res.ok) {
    console.error(`Management API -> HTTP ${res.status} ${body}`);
    process.exit(1);
  }
  try {
    return JSON.parse(body);
  } catch {
    return body;
  }
}

const url = env("VITE_SUPABASE_URL") ?? env("SUPABASE_URL");
const key = env("VITE_SUPABASE_PUBLISHABLE_KEY") ?? env("SUPABASE_PUBLISHABLE_KEY");

async function rest(path, init = {}) {
  const res = await fetch(`${String(url).replace(/\/$/, "")}/rest/v1/${path}`, {
    ...init,
    headers: { apikey: key, ...(init.headers ?? {}) },
  });
  return { status: res.status, body: await res.text() };
}

const before = await managementQuery(
  "select column_name from information_schema.columns where table_schema = 'public' and table_name = 'cars' and column_name = 'status';",
);
console.log("before:", Array.isArray(before) ? before.length ? "status exists" : "status missing" : before);

if (!Array.isArray(before) || before.length === 0) {
  console.log("adding the status column...");
  await managementQuery(`
alter table public.cars add column if not exists status text default 'Not sold';
update public.cars set status = 'Not sold' where status is null or status = '';
alter table public.cars alter column status set default 'Not sold';
notify pgrst, 'reload schema';
`);
  // The API reloads its schema cache on the next request; give it a moment.
  await new Promise((r) => setTimeout(r, 2000));
}

const after = await managementQuery(
  "select column_name from information_schema.columns where table_schema = 'public' and table_name = 'cars' and column_name = 'status';",
);
console.log("after:", Array.isArray(after) && after.length ? "status exists" : "status STILL missing");

console.log("read status:", await rest("cars?select=name,status&order=created_at.desc"));
console.log("filter Not sold:", await rest("cars?select=name&status=eq.Not%20sold"));
// Same write the dashboard and the bot send; a fake id changes no data.
console.log(
  "write status (fake id):",
  await rest("cars?id=eq.00000000-0000-0000-0000-000000000000&select=*", {
    method: "PATCH",
    headers: { "Content-Type": "application/json", Prefer: "return=representation" },
    body: JSON.stringify({ status: "Sold" }),
  }),
);
