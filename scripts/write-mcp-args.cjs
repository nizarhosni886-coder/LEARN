/** Write {query} JSON for chunk N to .seed-tmp/mcp_call.json (UTF-8, no BOM). */
const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');

const n = Number(process.argv[2]);
execSync(`node "${path.join(__dirname, 'load-chunk-payload.cjs')}" ${n}`, { stdio: 'pipe' });
const { query } = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../.seed-tmp/mcp_payload.json'), 'utf8')
);
const tmp = path.join(__dirname, '../.seed-tmp');
const out = path.join(tmp, 'mcp_call.json');
const perChunk = path.join(tmp, `mcp_args_${String(n).padStart(2, '0')}.json`);
fs.writeFileSync(out, JSON.stringify({ query }), 'utf8');
fs.writeFileSync(perChunk, JSON.stringify({ query }), 'utf8');
console.log(JSON.stringify({ chunk: n, queryLen: query.length, out, perChunk }));
