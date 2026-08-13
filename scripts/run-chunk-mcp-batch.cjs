/**
 * Execute chunks START..END sequentially via Supabase MCP execute_sql.
 * Reads exact query from .seed-tmp/mcp_args_NN.json (Option A).
 * Writes per-chunk report to .seed-tmp/chunk_mcp_run_report.json
 *
 * This script prepares payloads; the agent must CallMcpTool execute_sql per chunk
 * unless DATABASE_URL is set (then uses pg directly).
 */
const fs = require('node:fs');
const path = require('node:path');

try {
  require('dotenv').config({ path: path.join(__dirname, '../.env') });
} catch (_) {}

const start = Number(process.argv[2] || 17);
const end = Number(process.argv[3] || 38);
const tmp = path.join(__dirname, '../.seed-tmp');
const url = process.env.DATABASE_URL;

function loadQuery(n) {
  const file = path.join(tmp, `mcp_args_${String(n).padStart(2, '0')}.json`);
  return JSON.parse(fs.readFileSync(file, 'utf8')).query;
}

async function runPg() {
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
        const out = { stoppedAt: n, results };
        fs.writeFileSync(path.join(tmp, 'chunk_mcp_run_report.json'), JSON.stringify(out, null, 2));
        console.log(JSON.stringify(out, null, 2));
        process.exit(1);
      }
    }
    const subj = await client.query(`
      SELECT slug, name,
        (SELECT COUNT(*) FROM chapters c JOIN subjects s ON c.subject_id=s.id WHERE s.slug=subjects.slug) AS chapters
      FROM subjects ORDER BY sort_order`);
    const lessons = await client.query('SELECT COUNT(*)::int AS total_lessons FROM lessons');
    const out = { results, subjects: subj.rows, total_lessons: lessons.rows[0].total_lessons };
    fs.writeFileSync(path.join(tmp, 'chunk_mcp_run_report.json'), JSON.stringify(out, null, 2));
    console.log(JSON.stringify(out, null, 2));
  } finally {
    await client.end();
  }
}

if (url) {
  runPg().catch((e) => {
    console.error(e.message || e);
    process.exit(1);
  });
} else {
  const plan = [];
  for (let n = start; n <= end; n++) {
    const query = loadQuery(n);
    const payload = path.join(tmp, `_exec_chunk_${n}.json`);
    fs.writeFileSync(payload, JSON.stringify({ query }), 'utf8');
    plan.push({ chunk: n, bytes: query.length, payload });
  }
  fs.writeFileSync(path.join(tmp, 'chunk_mcp_run_plan.json'), JSON.stringify({ start, end, plan }, null, 2));
  console.log(JSON.stringify({ mode: 'mcp_required', start, end, count: plan.length, planFile: path.join(tmp, 'chunk_mcp_run_plan.json') }, null, 2));
}
