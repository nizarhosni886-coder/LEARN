/** Read one batch SQL via Node and print JSON {batch, query, bytes} to stdout for MCP execute_sql */
const fs = require('node:fs');
const path = require('node:path');
const batch = process.argv[2];
if (!batch) {
  console.error('Usage: node scripts/mcp-exec-batch.cjs <01-15>');
  process.exit(1);
}
const file = path.join(__dirname, `../supabase/seed_batches/batch_${batch}.sql`);
const query = fs.readFileSync(file, 'utf8');
process.stdout.write(JSON.stringify({ batch, query, bytes: query.length }));
