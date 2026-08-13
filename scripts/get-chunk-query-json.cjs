/**
 * Execute one chunk via stdout JSON for MCP tooling.
 * Usage: node scripts/get-chunk-query-json.cjs 13
 */
const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');

const n = Number(process.argv[2]);
if (!n) process.exit(1);

const argsFile = path.join(__dirname, '../.seed-tmp/mcp_args_' + String(n).padStart(2, '0') + '.json');
if (fs.existsSync(argsFile)) {
  const data = JSON.parse(fs.readFileSync(argsFile, 'utf8'));
  process.stdout.write(JSON.stringify({ chunk: n, bytes: data.query?.length ?? 0, query: data.query }));
  process.exit(0);
}

execSync(`node ${path.join(__dirname, 'load-chunk-payload.cjs')} ${n}`, { stdio: 'inherit' });
const { query, chunk, bytes } = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../.seed-tmp/mcp_payload.json'), 'utf8'),
);
if (chunk === 6) {
  const fixed = query.replace(/\);\s*\n\s*\);/g, ');');
  process.stdout.write(JSON.stringify({ chunk, bytes: fixed.length, query: fixed }));
} else {
  process.stdout.write(JSON.stringify({ chunk, bytes, query }));
}
