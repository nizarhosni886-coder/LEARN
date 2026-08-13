/**
 * Execute chunks START..END via pg (same DB as Supabase MCP execute_sql).
 * Usage: DATABASE_URL=... node scripts/run-chunk-range-pg.cjs [start] [end]
 */
const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');

try {
  require('dotenv').config({ path: path.join(__dirname, '../.env') });
} catch (_) {}

const start = Number(process.argv[2] || 9);
const end = Number(process.argv[3] || 38);
const url = process.env.DATABASE_URL;
if (!url) {
  console.error('DATABASE_URL not set');
  process.exit(1);
}

async function main() {
  const { Client } = require('pg');
  const client = new Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  const results = [];
  try {
    for (let n = start; n <= end; n++) {
      execSync(`node "${path.join(__dirname, 'load-chunk-payload.cjs')}" ${n}`, { stdio: 'pipe' });
      const { query } = JSON.parse(
        fs.readFileSync(path.join(__dirname, '../.seed-tmp/mcp_payload.json'), 'utf8')
      );
      process.stderr.write(`chunk ${n} (${query.length}b)...`);
      try {
        await client.query(query);
        results.push({ chunk: n, status: 'success', bytes: query.length });
        process.stderr.write(' OK\n');
      } catch (err) {
        results.push({ chunk: n, status: 'failure', error: err.message, bytes: query.length });
        process.stderr.write(` FAIL\n`);
        console.log(JSON.stringify({ stoppedAt: n, error: err.message, results }, null, 2));
        process.exit(1);
      }
    }
    const subj = await client.query(`
      SELECT slug, name,
        (SELECT COUNT(*) FROM chapters c JOIN subjects s ON c.subject_id=s.id WHERE s.slug=subjects.slug) AS chapters
      FROM subjects ORDER BY sort_order`);
    const lessons = await client.query('SELECT COUNT(*)::int AS total_lessons FROM lessons');
    console.log(JSON.stringify({ results, subjects: subj.rows, total_lessons: lessons.rows[0].total_lessons }, null, 2));
  } finally {
    await client.end();
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
