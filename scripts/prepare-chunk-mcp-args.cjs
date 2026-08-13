/**
 * Load chunk N payload and write MCP execute_sql args to .seed-tmp/mcp_call.json
 * Usage: node scripts/prepare-chunk-mcp-args.cjs <N>
 */
const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');

const n = Number(process.argv[2]);
if (!n) {
  console.error('Usage: node scripts/prepare-chunk-mcp-args.cjs <N>');
  process.exit(1);
}

execSync(`node ${path.join(__dirname, 'load-chunk-payload.cjs')} ${n}`, { stdio: 'inherit' });
const payload = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../.seed-tmp/mcp_payload.json'), 'utf8')
);
const out = path.join(__dirname, '../.seed-tmp/mcp_call.json');
fs.writeFileSync(out, JSON.stringify({ query: payload.query }));
process.stdout.write(JSON.stringify({ chunk: payload.chunk, bytes: payload.bytes, argsFile: out }));
