/** Read a seed batch SQL file and write JSON payload for MCP execute_sql */
const fs = require('node:fs');
const path = require('node:path');

const batch = process.argv[2];
if (!batch) {
  console.error('Usage: node scripts/mcp-batch-loader.cjs <01-15>');
  process.exit(1);
}
const file = path.join(__dirname, `../supabase/seed_batches/batch_${batch}.sql`);
const sql = fs.readFileSync(file, 'utf8');
const out = path.join(__dirname, '../.seed-tmp/mcp_payload.json');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify({ batch, query: sql, bytes: sql.length }));
console.log(JSON.stringify({ batch, bytes: sql.length, out }));
