/** Execute all seed batch SQL files via Supabase MCP-style postgres (reads batches from disk). */
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const dir = path.join(__dirname, '../supabase/seed_batches');
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.sql')).sort();

for (const file of files) {
  const sql = fs.readFileSync(path.join(dir, file), 'utf8');
  const out = path.join(__dirname, '../.seed-tmp', file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, sql, 'utf8');
  console.log(`${file}: ${sql.length} bytes`);
}
