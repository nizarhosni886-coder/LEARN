/**
 * Load chunk N payload and print raw SQL from source chunk file (avoids mcp_payload.json races).
 * Usage: node scripts/mcp-seed-chunk-query.cjs <N>
 */
const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');

const n = Number(process.argv[2]);
if (!n) process.exit(1);

execSync(`node "${path.join(__dirname, 'load-chunk-payload.cjs')}" ${n}`, { stdio: 'pipe' });
const file = path.join(__dirname, '../.seed-tmp/chunks', `chunk_${String(n).padStart(2, '0')}.json`);
const { query, chunk, bytes } = JSON.parse(fs.readFileSync(file, 'utf8'));
process.stderr.write(JSON.stringify({ chunk, bytes }) + '\n');
process.stdout.write(query);
