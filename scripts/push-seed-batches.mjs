/**
 * Push curriculum seed batches to Supabase via DATABASE_URL (service role postgres).
 * Usage: set DATABASE_URL=postgresql://... && node scripts/push-seed-batches.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import pg from 'pg';

const { Client } = pg;
const url = process.env.DATABASE_URL;
if (!url) {
  console.error('Set DATABASE_URL to your Supabase postgres connection string');
  process.exit(1);
}

const dir = path.join(process.cwd(), 'supabase/seed_batches');
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.sql')).sort();
const client = new Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
await client.connect();

try {
  for (const file of files) {
    const sql = fs.readFileSync(path.join(dir, file), 'utf8');
    process.stderr.write(`Running ${file}...\n`);
    await client.query(sql);
    process.stderr.write(`  OK\n`);
  }
  const { rows } = await client.query(
    "SELECT slug, name FROM subjects ORDER BY sort_order",
  );
  console.log(JSON.stringify(rows, null, 2));
} finally {
  await client.end();
}
