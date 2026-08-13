/**
 * Execute chunks START..END sequentially via Supabase MCP execute_sql.
 * Requires CURSOR_MCP_BRIDGE_URL or uses stdin/stdout protocol stub.
 * Agent fallback: reads status from .seed-tmp/chunk_mcp_results.json
 *
 * This script prepares each chunk and records success when agent confirms via --mark-success N
 */
const fs = require('node:fs');
const path = require('node:path');

const cmd = process.argv[2];
const n = Number(process.argv[3]);
const tmp = path.join(__dirname, '../.seed-tmp');
const resultsFile = path.join(tmp, 'chunk_mcp_results.json');

function loadResults() {
  if (!fs.existsSync(resultsFile)) return [];
  return JSON.parse(fs.readFileSync(resultsFile, 'utf8'));
}

function saveResults(r) {
  fs.writeFileSync(resultsFile, JSON.stringify(r, null, 2), 'utf8');
}

if (cmd === 'mark-success') {
  const r = loadResults();
  r.push({ chunk: n, status: 'success', at: new Date().toISOString() });
  saveResults(r);
  console.log(JSON.stringify({ marked: n, total: r.length }));
  process.exit(0);
}

if (cmd === 'next') {
  const done = new Set(loadResults().map((x) => x.chunk));
  const start = Number(process.argv[4] || 13);
  const end = Number(process.argv[5] || 38);
  for (let i = start; i <= end; i++) {
    if (!done.has(i)) {
      const file = path.join(tmp, `mcp_args_${String(i).padStart(2, '0')}.json`);
      const { query } = JSON.parse(fs.readFileSync(file, 'utf8'));
      const out = path.join(tmp, '_current_chunk.sql');
      fs.writeFileSync(out, query, 'utf8');
      console.log(JSON.stringify({ chunk: i, bytes: query.length, sqlFile: out, argsFile: file }));
      process.exit(0);
    }
  }
  console.log(JSON.stringify({ done: true, results: loadResults() }));
  process.exit(0);
}

console.error('Usage: node scripts/chunk-mcp-tracker.cjs next [start] [end] | mark-success <N>');
