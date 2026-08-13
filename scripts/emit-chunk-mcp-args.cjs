/**
 * Read chunk N SQL and print MCP execute_sql arguments JSON to stdout.
 * Agent reads stdout and calls CallMcpTool with parsed JSON.
 * Usage: node scripts/emit-chunk-mcp-args.cjs <N>
 */
const fs = require('node:fs');
const path = require('node:path');

const n = Number(process.argv[2]);
const file = path.join(__dirname, '../.seed-tmp/chunks', `chunk_${String(n).padStart(2, '0')}.json`);
const { query, bytes, chunk } = JSON.parse(fs.readFileSync(file, 'utf8'));
const payload = { chunk, bytes, arguments: { query } };
const out = path.join(__dirname, '../.seed-tmp/_mcp_args.json');
fs.writeFileSync(out, JSON.stringify(payload));
process.stdout.write(JSON.stringify({ chunk, bytes, out, queryLen: query.length }));
