/**
 * Execute chunks START..END via user-supabase MCP (agent invokes execute_sql per chunk).
 * Writes .seed-tmp/mcp_round.json with { chunk, query, bytes } for the next pending chunk.
 * Usage: node scripts/next-chunk-for-mcp.cjs [start] [end]
 *   With no pending: prints {"done":true}
 *   With pending: prints path to mcp_round.json
 */
const fs = require('node:fs');
const path = require('node:path');

const start = Number(process.argv[2] || 22);
const end = Number(process.argv[3] || 38);
const tmp = path.join(__dirname, '../.seed-tmp');
const statePath = path.join(tmp, 'mcp_chunk_state.json');
const roundPath = path.join(tmp, 'mcp_round.json');

let state = { next: start, end, results: [] };
if (fs.existsSync(statePath)) {
  state = JSON.parse(fs.readFileSync(statePath, 'utf8'));
}

if (state.next > state.end) {
  console.log(JSON.stringify({ done: true, results: state.results }));
  process.exit(0);
}

const n = state.next;
const file = path.join(tmp, `mcp_args_${String(n).padStart(2, '0')}.json`);
const { query } = JSON.parse(fs.readFileSync(file, 'utf8'));
fs.writeFileSync(roundPath, JSON.stringify({ chunk: n, query, bytes: query.length }), 'utf8');
console.log(JSON.stringify({ chunk: n, bytes: query.length, roundPath }));
