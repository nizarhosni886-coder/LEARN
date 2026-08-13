/**
 * Execute all 15 seed batches against Supabase Postgres using DATABASE_URL.
 * Falls back to reading .env for connection if set elsewhere.
 * Usage: DATABASE_URL=postgresql://... node scripts/run-all-seed-batches.cjs
 */
const fs = require('node:fs');
const path = require('node:path');

async function main() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    console.error('DATABASE_URL required');
    process.exit(1);
  }
  let pg;
  try {
    pg = require('pg');
  } catch {
    console.error('pg package not installed');
    process.exit(1);
  }
  const { Client } = pg;
  const dir = path.join(__dirname, '../supabase/seed_batches');
  const client = new Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  const results = [];
  try {
    for (let i = 1; i <= 15; i++) {
      const batch = String(i).padStart(2, '0');
      const file = path.join(dir, `batch_${batch}.sql`);
      const sql = fs.readFileSync(file, 'utf8');
      process.stderr.write(`batch_${batch} (${sql.length} bytes)...`);
      try {
        await client.query(sql);
        results.push({ batch, status: 'success', bytes: sql.length });
        process.stderr.write(' OK\n');
      } catch (err) {
        results.push({ batch, status: 'failure', error: err.message, bytes: sql.length });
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

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
