/**
 * Execute all seed chunks via pg when DATABASE_URL is set.
 * Alternative to MCP for large seed payloads.
 * Usage: set DATABASE_URL then: node scripts/run-chunks-pg.cjs
 */
const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    console.error('Set DATABASE_URL (Supabase postgres connection string)');
    process.exit(1);
  }
  const { Client } = require('pg');
  const client = new Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  const results = [];
  try {
    for (let n = 1; n <= 38; n++) {
      const q = execSync(`node "${path.join(__dirname, 'get-chunk.cjs')}" ${n}`, { encoding: 'utf8' });
      process.stderr.write(`chunk ${n} (${q.length}b)...`);
      try {
        await client.query(q);
        results.push({ chunk: n, status: 'success', bytes: q.length });
        process.stderr.write(' OK\n');
      } catch (err) {
        results.push({ chunk: n, status: 'failure', error: err.message, bytes: q.length });
        process.stderr.write(` FAIL: ${err.message}\n`);
        throw err;
      }
    }
    const { rows } = await client.query(`
      SELECT slug, name,
        (SELECT COUNT(*) FROM chapters c JOIN subjects s ON c.subject_id=s.id WHERE s.slug=subjects.slug) AS chapters
      FROM subjects ORDER BY sort_order`);
    console.log(JSON.stringify({ results, subjects: rows }, null, 2));
  } finally {
    await client.end();
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
