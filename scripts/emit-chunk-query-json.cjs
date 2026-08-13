/**
 * Output MCP execute_sql args for chunk N to stdout as JSON.
 * Usage: node scripts/emit-chunk-query-json.cjs <N>
 */
const fs = require('node:fs');
const path = require('node:path');
const n = Number(process.argv[2]);
const file = path.join(__dirname, '../.seed-tmp', `mcp_args_${String(n).padStart(2, '0')}.json`);
const { query } = JSON.parse(fs.readFileSync(file, 'utf8'));
process.stdout.write(JSON.stringify({ query }));
