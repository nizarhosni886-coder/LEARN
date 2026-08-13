/** Print {query} JSON for MCP execute_sql from chunk N. Usage: node scripts/mcp-get-query.cjs <N> */
const fs = require('node:fs');
const path = require('node:path');
const n = Number(process.argv[2]);
const file = path.join(__dirname, '../.seed-tmp/chunks', `chunk_${String(n).padStart(2, '0')}.json`);
const { query } = JSON.parse(fs.readFileSync(file, 'utf8'));
process.stdout.write(JSON.stringify({ query }));
