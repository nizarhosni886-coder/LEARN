/**
 * Loop helper: prepare chunk N payload and print query to stdout for MCP.
 * Usage: node scripts/exec-chunk-query.cjs <N>
 */
const { execSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const n = Number(process.argv[2]);
if (!n) process.exit(1);

execSync(`node ${path.join(__dirname, 'prepare-chunk-mcp.cjs')} ${n}`, { stdio: 'inherit' });
const { query } = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../.seed-tmp/mcp_payload.json'), 'utf8')
);
process.stdout.write(query);
