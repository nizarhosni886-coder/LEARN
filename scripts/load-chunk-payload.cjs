/**
 * Agent helper: load chunk N query from .seed-tmp/chunks into mcp_payload.json
 * Usage: node scripts/load-chunk-payload.cjs <N>
 */
const fs = require('node:fs');
const path = require('node:path');

const n = Number(process.argv[2]);
const file = path.join(__dirname, '../.seed-tmp/chunks', `chunk_${String(n).padStart(2, '0')}.json`);
const payload = JSON.parse(fs.readFileSync(file, 'utf8'));
const out = path.join(__dirname, '../.seed-tmp/mcp_payload.json');
fs.writeFileSync(out, JSON.stringify(payload));
process.stdout.write(JSON.stringify({ chunk: payload.chunk, bytes: payload.bytes }));
