/**
 * Run all seed batches via Supabase MCP execute_sql pattern:
 * reads each batch_XX.sql with Node fs.readFileSync and prints
 * {batch, query, bytes} as one JSON line for the agent to feed MCP.
 */
const fs = require('node:fs');
const path = require('node:path');

const batch = process.argv[2];
if (!batch) {
  console.error('Usage: node scripts/emit-batch-for-mcp.cjs <01-15>');
  process.exit(1);
}
const file = path.join(__dirname, `../supabase/seed_batches/batch_${batch}.sql`);
const query = fs.readFileSync(file, 'utf8');
process.stdout.write(JSON.stringify({ batch, bytes: query.length, query }));
