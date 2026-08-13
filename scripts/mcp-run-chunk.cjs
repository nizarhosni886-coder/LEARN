/**
 * Print chunk N query JSON for MCP execute_sql (stdout = {query} only).
 * Usage: node scripts/mcp-run-chunk.cjs <1-38>
 */
const fs = require('node:fs');
const path = require('node:path');

const n = Number(process.argv[2]);
const file = path.join(__dirname, '../.seed-tmp/chunks', `chunk_${String(n).padStart(2, '0')}.json`);
const { query, bytes, chunk } = JSON.parse(fs.readFileSync(file, 'utf8'));
process.stdout.write(JSON.stringify({ chunk, bytes, query }));
