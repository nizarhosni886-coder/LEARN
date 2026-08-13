/** Mark chunk N success/failure and advance state. Usage: node scripts/mark-chunk-mcp.cjs <N> success|failure [error] */
const fs = require('node:fs');
const path = require('node:path');

const n = Number(process.argv[2]);
const status = process.argv[3];
const error = process.argv[4] || null;
const tmp = path.join(__dirname, '../.seed-tmp');
const statePath = path.join(tmp, 'mcp_chunk_state.json');

const state = JSON.parse(fs.readFileSync(statePath, 'utf8'));
state.results.push({ chunk: n, status, error });
if (status === 'success') state.next = n + 1;
fs.writeFileSync(statePath, JSON.stringify(state, null, 2), 'utf8');
console.log(JSON.stringify({ next: state.next, last: { chunk: n, status, error } }));
