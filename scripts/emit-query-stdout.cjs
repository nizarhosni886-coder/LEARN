/**
 * Print chunk N SQL query to stdout (no PowerShell pipe corruption).
 * Usage: node scripts/emit-query-stdout.cjs <N>
 */
const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');

const n = Number(process.argv[2]);
execSync(`node "${path.join(__dirname, 'load-chunk-payload.cjs')}" ${n}`, { stdio: 'pipe' });
const { query } = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../.seed-tmp/mcp_payload.json'), 'utf8')
);
process.stdout.write(query);
