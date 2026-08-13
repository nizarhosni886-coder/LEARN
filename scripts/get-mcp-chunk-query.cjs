/** Print raw SQL query for chunk N (stdout). Usage: node scripts/get-mcp-chunk-query.cjs <N> */
const fs = require('node:fs');
const path = require('node:path');
const n = Number(process.argv[2]);
if (!n) {
  console.error('Usage: node scripts/get-mcp-chunk-query.cjs <1-38>');
  process.exit(1);
}
const file = path.join(__dirname, '../.seed-tmp', `mcp_args_${String(n).padStart(2, '0')}.json`);
const { query } = JSON.parse(fs.readFileSync(file, 'utf8'));
process.stdout.write(query);
