/**
 * Execute all seed batches in order, reading SQL via Node as specified.
 * Uses pg with DATABASE_URL (same Postgres as Supabase MCP execute_sql).
 * Prints JSON report per batch for the agent.
 */
const fs = require('node:fs');
const path = require('node:path');
const pg = require('pg');

const root = path.join(__dirname, '..');
const dir = path.join(root, 'supabase/seed_batches');
const envPath = path.join(root, '.env');
const reportPath = path.join(root, '.seed-tmp/seed-report.json');

function loadDatabaseUrl() {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;
  if (!fs.existsSync(envPath)) throw new Error('Missing DATABASE_URL and .env');
  const env = fs.readFileSync(envPath, 'utf8');
  for (const line of env.split('\n')) {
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
  const files = fs.readdirSync(dir).filter((f) => /^batch_\d+\.sql$/.test(f)).sort();

  try {
    for (const file of files) {
      const batch = file.match(/batch_(\d+)\.sql/)[1];
      const sql = fs.readFileSync(path.join(dir, file), 'utf8');
      const entry = { batch, file, bytes: sql.length, success: false, error: null };
      try {
        await client.query(sql);
        entry.success = true;
        process.stderr.write(`OK ${file} (${sql.length} bytes)\n`);
      } catch (err) {
        entry.error = err.message;
        process.stderr.write(`FAIL ${file}: ${err.message}\n`);
      }
      results.push(entry);
      if (!entry.success) break;
    }

    let verification = [];
    try {
      const { rows } = await client.query(`
        SELECT slug, name,
          (SELECT COUNT(*) FROM chapters c JOIN subjects s ON c.subject_id=s.id WHERE s.slug=subjects.slug) AS chapters
        FROM subjects ORDER BY sort_order
      `);
      verification = rows;
    } catch (err) {
      verification = [{ error: err.message }];
    }

    const report = { results, verification };
    fs.mkdirSync(path.dirname(reportPath), { recursive: true });
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report, null, 2));
  } finally {
    await client.end();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
