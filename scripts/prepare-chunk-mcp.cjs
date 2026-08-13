/** Write MCP execute_sql payload for chunk N. Usage: node scripts/prepare-chunk-mcp.cjs <1-38> */
const { execSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const n = Number(process.argv[2]);
if (!n) process.exit(1);

const query = execSync(`node ${path.join(__dirname, 'get-chunk.cjs')} ${n}`, { encoding: 'utf8' });
const out = path.join(__dirname, '../.seed-tmp/mcp_payload.json');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, JSON.stringify({ chunk: n, bytes: query.length, query }));
process.stdout.write(JSON.stringify({ chunk: n, bytes: query.length, out }));
