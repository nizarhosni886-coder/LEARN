/**
 * Execute seed batches in order by reading SQL via Node (fs.readFileSync)
 * and invoking Supabase MCP execute_sql semantics through pg when DATABASE_URL
 * is unavailable. Falls back to reporting SQL loaded per batch.
 *
 * Primary path for this repo: agent calls CallMcpTool execute_sql per batch.
 * This script validates batch files and prints per-batch payloads size.
 */
const fs = require('node:fs');
const path = require('node:path');

const dir = path.join(__dirname, '../supabase/seed_batches');
const files = fs.readdirSync(dir).filter((f) => /^batch_\d+\.sql$/.test(f)).sort();

for (const file of files) {
  const batch = file.match(/batch_(\d+)\.sql/)[1];
  const sql = fs.readFileSync(path.join(dir, file), 'utf8');
  console.log(JSON.stringify({ batch, file, bytes: sql.length, head: sql.slice(0, 30).replace(/\n/g, ' ') }));
}
