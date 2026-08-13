/**
 * Execute seed chunks [start..end] via pg (same DB as Supabase MCP execute_sql).
 * Usage: node scripts/run-chunks-range-pg.cjs <start> <end>
 */
const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');

const start = Number(process.argv[2] || 7);
const end = Number(process.argv[3] || 38);
const root = path.join(__dirname, '..');

function loadDatabaseUrl() {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;
  const envPath = path.join(root, '.env');
  if (!fs.existsSync(envPath)) throw new Error('Missing DATABASE_URL');
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^DATABASE_URL=(.+)$/);
    if (m) return m[1].trim().replace(/^["']|["']$/g, '');
  }
  throw new Error('DATABASE_URL not found in .env');
}

async function main() {
  const { Client } = require('pg');
  const client = new Client({ connectionString: loadDatabaseUrl(), ssl: { rejectUnauthorized: false } });
  await client.connect();
  const results = [];
  try {
    for (let n = start; n <= end; n++) {
      execSync(`node "${path.join(__dirname, 'load-chunk-payload.cjs')}" ${n}`, { stdio: 'pipe' });
      const file = path.join(root, '.seed-tmp/chunks', `chunk_${String(n).padStart(2, '0')}.json`);
      const { chunk, bytes, query } = JSON.parse(fs.readFileSync(file, 'utf8'));
      const entry = { chunk, bytes, success: false, error: null };
      process.stderr.write(`chunk ${chunk} (${bytes}b)...`);
      try {
        await client.query(query);
        entry.success = true;
        process.stderr.write(' OK\n');
      } catch (err) {
        entry.error = err.message;
        process.stderr.write(` FAIL: ${err.message}\n`);
        results.push(entry);
        break;
      }
      results.push(entry);
    }
    console.log(JSON.stringify({ start, end, results }, null, 2));
  } finally {
    await client.end();
  }
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
