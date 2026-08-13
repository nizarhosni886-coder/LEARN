/**
 * Read batch SQL and print as single-line JSON {batch, query, bytes} for MCP feeding.
 * Usage: node scripts/read-batch-json.cjs 01
 */
const fs = require('node:fs');
const path = require('node:path');
const batch = process.argv[2];
if (!batch) process.exit(1);
const file = path.join(__dirname, `../supabase/seed_batches/batch_${batch}.sql`);
const query = fs.readFileSync(file, 'utf8');
process.stdout.write(JSON.stringify({ batch, bytes: query.length, query }));
