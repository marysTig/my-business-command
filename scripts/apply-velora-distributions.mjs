import { readFileSync } from "node:fs";

const PROJECT_REF = "urkumpgexcdszbdtybmi";

function env(name) {
  for (const file of [".env.local", ".env"]) {
    try {
      const line = readFileSync(file, "utf8")
        .split(/\r?\n/)
        .find((l) => l.startsWith(`${name}=`));
      if (line) return line.slice(name.length + 1).trim().replace(/^[\"']|[\"']$/g, "");
    } catch {
      /* file missing */
    }
  }
  return process.env[name];
}

async function managementQuery(sql) {
  const token = env("SUPABASE_ACCESS_TOKEN");
  if (!token) {
    console.error("Missing SUPABASE_ACCESS_TOKEN in .env.local.");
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

const sql = readFileSync("supabase/velora_distributions.sql", "utf8");
await managementQuery(sql);
console.log("table created");

await new Promise((r) => setTimeout(r, 2000));

const cols = await managementQuery(
  "select column_name from information_schema.columns where table_schema = 'public' and table_name = 'velora_distributions' order by ordinal_position;",
);
console.log("columns:", Array.isArray(cols) ? cols.map((c) => c.column_name).join(", ") : cols);

console.log("read:", await rest("velora_distributions?select=*&limit=1"));
// Write test with a clearly named row, then delete it.
const created = await rest("velora_distributions", {
  method: "POST",
  headers: { "Content-Type": "application/json", Prefer: "return=representation" },
  body: JSON.stringify({ name: "ZZ UI test distribution", quantity: 1, price: 100 }),
});
console.log("create:", created);
let id = null;
try {
  const parsed = JSON.parse(created.body);
  id = Array.isArray(parsed) ? parsed[0]?.id : parsed?.id;
} catch {}
if (id) {
  console.log("delete:", await rest(`velora_distributions?id=eq.${id}`, { method: "DELETE" }));
}
