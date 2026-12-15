// Applique un fichier SQL au projet Supabase : node scripts/apply-sql.mjs chemin.sql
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

const file = process.argv[2];
if (!file) {
  console.error("Usage: node scripts/apply-sql.mjs <file.sql>");
  process.exit(1);
}

const token = env("SUPABASE_ACCESS_TOKEN");
if (!token) {
  console.error("Missing SUPABASE_ACCESS_TOKEN in .env.local.");
  process.exit(1);
}

const res = await fetch(`https://api.supabase.com/v1/projects/${PROJECT_REF}/database/query`, {
  method: "POST",
  headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
  body: JSON.stringify({ query: readFileSync(file, "utf8") }),
});
const body = await res.text();
if (!res.ok) {
  console.error(`Management API -> HTTP ${res.status} ${body}`);
  process.exit(1);
}
console.log("ok:", body);
