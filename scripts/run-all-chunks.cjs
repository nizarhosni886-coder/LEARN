/**
 * Execute all curriculum seed chunks (1-38) via Supabase MCP-compatible SQL.
 * Reads pre-generated chunk JSON from .seed-tmp/chunks/chunk_NN.json
 * Requires DATABASE_URL in env or .env (same Postgres as MCP execute_sql).
 *
 * Usage: node scripts/run-all-chunks.cjs
 */
const fs = require('node:fs');
const path = require('node:path');
const pg = require('pg');

const root = path.join(__dirname, '..');
const chunksDir = path.join(root, '.seed-tmp/chunks');
const reportPath = path.join(root, '.seed-tmp/chunk_results.json');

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
  const url = loadDatabaseUrl();
  const client = new pg.Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();

  const results = [];
  try {
    for (let n = 1; n <= 38; n++) {
      const file = path.join(chunksDir, `chunk_${String(n).padStart(2, '0')}.json`);
      const { chunk, bytes, query } = JSON.parse(fs.readFileSync(file, 'utf8'));
      const entry = { chunk, bytes, success: false, error: null };
      process.stderr.write(`chunk ${chunk} (${bytes} bytes)...`);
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

    let subjects = [];
    let totalChapters = null;
    try {
      const { rows } = await client.query(`
        SELECT slug, name,
          (SELECT COUNT(*) FROM chapters c JOIN subjects s ON c.subject_id=s.id WHERE s.slug=subjects.slug) AS chapters
        FROM subjects ORDER BY sort_order
      `);
      subjects = rows;
      const { rows: tc } = await client.query('SELECT COUNT(*)::int AS total_chapters FROM chapters');
      totalChapters = tc[0]?.total_chapters ?? null;
    } catch (err) {
      subjects = [{ error: err.message }];
    }

    const report = { results, subjects, totalChapters };
    fs.mkdirSync(path.dirname(reportPath), { recursive: true });
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report, null, 2));
  } finally {
    await client.end();
  }
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
