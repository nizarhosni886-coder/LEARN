/**
 * Prepare batch SQL for MCP execute_sql: strip transaction wrappers so each
 * batch auto-commits on its own connection. Writes query-only to stdout.
 */
const fs = require('node:fs');
const path = require('node:path');

const batch = process.argv[2];
if (!batch) {
  console.error('Usage: node scripts/mcp-query-only.cjs <01-15>');
  process.exit(1);
}
const file = path.join(__dirname, `../supabase/seed_batches/batch_${batch}.sql`);
let query = fs.readFileSync(file, 'utf8');
query = query.replace(/^BEGIN;\s*/i, '');
query = query.replace(/\s*COMMIT;\s*$/i, '');
process.stdout.write(query);
