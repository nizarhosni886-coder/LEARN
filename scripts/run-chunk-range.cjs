/**
 * Execute chunks N..M via postgres (requires DATABASE_URL in .env).
 * Usage: node scripts/run-chunk-range.cjs 9 38
 */
const fs = require('node:fs');
const path = require('node:path');
const pg = require('pg');

const start = Number(process.argv[2]);
const end = Number(process.argv[3]);
if (!start || !end) {
  console.error('Usage: node scripts/run-chunk-range.cjs <start> <end>');
  process.exit(1);
}

function loadDatabaseUrl() {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;
  const envPath = path.join(__dirname, '../.env');
  if (!fs.existsSync(envPath)) throw new Error('Missing DATABASE_URL in env');
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^DATABASE_URL=(.+)$/);
    if (m) return m[1].trim().replace(/^["']|["']$/g, '');
  }
  throw new Error('DATABASE_URL not found in .env');
}

async function main() {
  const client = new pg.Client({
    connectionString: loadDatabaseUrl(),
    ssl: { rejectUnauthorized: false },
  });
  await client.connect();
  try {
    for (let n = start; n <= end; n++) {
      const file = path.join(__dirname, '../.seed-tmp/chunks', `chunk_${String(n).padStart(2, '0')}.json`);
      let { query, chunk, bytes } = JSON.parse(fs.readFileSync(file, 'utf8'));
      if (chunk === 6) query = query.replace(/\);\s*\n\s*\);/g, ');');
      process.stderr.write(`chunk ${chunk} (${bytes} bytes)...`);
      await client.query(query);
      process.stderr.write(' OK\n');
    }
    const { rows } = await client.query(`
      SELECT slug, name,
        (SELECT COUNT(*) FROM chapters c JOIN subjects s ON c.subject_id=s.id WHERE s.slug=subjects.slug) AS chapters
      FROM subjects ORDER BY sort_order
    `);
    const { rows: lr } = await client.query('SELECT COUNT(*)::int AS total_lessons FROM lessons');
    console.log(JSON.stringify({ subjects: rows, total_lessons: lr[0]?.total_lessons }, null, 2));
  } finally {
    await client.end();
  }
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
