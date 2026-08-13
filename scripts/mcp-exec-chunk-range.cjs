/**
 * Prepare and report chunk payloads for MCP execute_sql (chunks 7-38).
 * Writes per-chunk args to .seed-tmp/mcp_args_NN.json and summary to chunk_exec_report.json
 * Usage: node scripts/mcp-exec-chunk-range.cjs [start] [end]
 */
const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');

const start = Number(process.argv[2] || 7);
const end = Number(process.argv[3] || 38);
const root = path.join(__dirname, '..');
const tmp = path.join(root, '.seed-tmp');
const report = [];

for (let n = start; n <= end; n++) {
  execSync(`node "${path.join(__dirname, 'load-chunk-payload.cjs')}" ${n}`, { stdio: 'pipe' });
  const payload = JSON.parse(fs.readFileSync(path.join(tmp, 'mcp_payload.json'), 'utf8'));
  const argsFile = path.join(tmp, `mcp_args_${String(n).padStart(2, '0')}.json`);
  fs.writeFileSync(argsFile, JSON.stringify({ query: payload.query }));
  report.push({ chunk: n, bytes: payload.bytes, argsFile, queryStart: payload.query.slice(0, 50).replace(/\n/g, ' ') });
}

const reportPath = path.join(tmp, 'chunk_exec_report.json');
fs.writeFileSync(reportPath, JSON.stringify({ start, end, chunks: report }, null, 2));
console.log(JSON.stringify({ start, end, count: report.length, reportPath }, null, 2));
