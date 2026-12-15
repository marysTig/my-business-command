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

const sql = readFileSync("supabase/velora_orders_client_name.sql", "utf8");
await managementQuery(sql);
console.log("velora_orders.client_name added");

await new Promise((r) => setTimeout(r, 2000));

const cols = await managementQuery(
  "select column_name from information_schema.columns where table_schema = 'public' and table_name = 'velora_orders' order by ordinal_position;",
);
console.log("columns:", Array.isArray(cols) ? cols.map((c) => c.column_name).join(", ") : cols);
