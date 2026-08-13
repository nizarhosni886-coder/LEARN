/** Write chunk N query to .seed-tmp/_current_chunk.sql (UTF-8). Usage: node scripts/load-chunk-query-to-sql.cjs <N> */
const fs = require('node:fs');
const path = require('node:path');
const n = Number(process.argv[2]);
if (!n) {
  console.error('Usage: node scripts/load-chunk-query-to-sql.cjs <1-38>');
  process.exit(1);
}
const src = path.join(__dirname, '../.seed-tmp', `mcp_args_${String(n).padStart(2, '0')}.json`);
const out = path.join(__dirname, '../.seed-tmp/_current_chunk.sql');
const { query } = JSON.parse(fs.readFileSync(src, 'utf8'));
fs.writeFileSync(out, query, 'utf8');
console.log(JSON.stringify({ chunk: n, bytes: query.length, out }));
