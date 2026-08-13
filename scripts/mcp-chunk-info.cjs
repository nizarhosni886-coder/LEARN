/**
 * Load chunk N and print {chunk, bytes, queryLength} for agent MCP loop.
 * Agent must CallMcpTool execute_sql with query from mcp_payload.json exactly.
 * Usage: node scripts/mcp-chunk-info.cjs <N>
 */
const { execSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const n = Number(process.argv[2]);
const root = path.join(__dirname, '..');
execSync(`node ${path.join(__dirname, 'load-chunk-payload.cjs')} ${n}`, { stdio: 'pipe' });
const payload = JSON.parse(
  fs.readFileSync(path.join(root, '.seed-tmp/mcp_payload.json'), 'utf8')
);
process.stdout.write(JSON.stringify({ chunk: payload.chunk, bytes: payload.bytes, queryLength: payload.query.length }));
