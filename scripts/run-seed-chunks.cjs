/**
 * Execute chunks via MCP by printing each chunk's mcp_args path for agent loop,
 * OR via pg when DATABASE_URL is set.
 * Usage: node scripts/run-seed-chunks.cjs [start] [end]
 */
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

try {
  require('dotenv').config({ path: path.join(__dirname, '../.env') });
} catch (_) {}

const start = Number(process.argv[2] || 13);
const end = Number(process.argv[3] || 38);
const tmp = path.join(__dirname, '../.seed-tmp');

function loadQuery(n) {
  const file = path.join(tmp, `mcp_args_${String(n).padStart(2, '0')}.json`);
  return JSON.parse(fs.readFileSync(file, 'utf8')).query;
}

async function viaPg() {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  const { Client } = require('pg');
  const client = new Client({ connectionString: url, ssl: { rejectUnauthorized: false } });
  await client.connect();
  const results = [];
  try {
    for (let n = start; n <= end; n++) {
      const query = loadQuery(n);
      process.stderr.write(`chunk ${n} (${query.length}b)...`);
      try {
        await client.query(query);
        results.push({ chunk: n, status: 'success', bytes: query.length });
        process.stderr.write(' OK\n');
      } catch (err) {
        results.push({ chunk: n, status: 'failure', error: err.message, bytes: query.length });
        process.stderr.write(` FAIL: ${err.message}\n`);
        return { stoppedAt: n, error: err.message, results };
      }
    }
    const subj = await client.query(`
      SELECT slug, name,
        (SELECT COUNT(*) FROM chapters c JOIN subjects s ON c.subject_id=s.id WHERE s.slug=subjects.slug) AS chapters
      FROM subjects ORDER BY sort_order`);
    const lessons = await client.query('SELECT COUNT(*)::int AS total_lessons FROM lessons');
    return { results, subjects: subj.rows, total_lessons: lessons.rows[0].total_lessons };
  } finally {
    await client.end();
  }
}

async function main() {
  const pgResult = await viaPg();
  if (pgResult) {
    console.log(JSON.stringify(pgResult, null, 2));
    if (pgResult.stoppedAt) process.exit(1);
    return;
  }

  // Fallback: write SQL files for MCP agent loop
  for (let n = start; n <= end; n++) {
    const query = loadQuery(n);
    const sqlFile = path.join(tmp, `_exec_${String(n).padStart(2, '0')}.sql`);
    fs.writeFileSync(sqlFile, query, 'utf8');
    console.log(JSON.stringify({ chunk: n, bytes: query.length, sqlFile }));
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
