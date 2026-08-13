/** Load chunk N query and write UTF-8 SQL file. Usage: node scripts/write-chunk-sql.cjs <N> */
const fs = require('node:fs');
const path = require('node:path');
const n = Number(process.argv[2]);
const src = path.join(__dirname, '../.seed-tmp', `mcp_args_${String(n).padStart(2, '0')}.json`);
const out = path.join(__dirname, '../.seed-tmp/_current_chunk.sql');
const { query } = JSON.parse(fs.readFileSync(src, 'utf8'));
fs.writeFileSync(out, query, 'utf8');
console.log(JSON.stringify({ chunk: n, bytes: query.length, out }));
