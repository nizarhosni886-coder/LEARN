/** Execute chunk N via MCP by writing args and printing path. Usage: node scripts/prepare-mcp-exec.cjs <N> */
const fs = require('node:fs');
const path = require('node:path');
const n = Number(process.argv[2]);
const src = path.join(__dirname, '../.seed-tmp', `mcp_args_${String(n).padStart(2, '0')}.json`);
const out = path.join(__dirname, '../.seed-tmp/_mcp_exec.json');
const { query } = JSON.parse(fs.readFileSync(src, 'utf8'));
fs.writeFileSync(out, JSON.stringify({ query }), 'utf8');
console.log(JSON.stringify({ chunk: n, bytes: query.length, file: out }));
