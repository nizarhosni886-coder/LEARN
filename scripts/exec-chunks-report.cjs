/**
 * Read all chunk JSON files and print summary for MCP seeding.
 * Usage: node scripts/exec-chunks-report.cjs
 */
const fs = require('node:fs');
const path = require('node:path');

const chunksDir = path.join(__dirname, '../.seed-tmp/chunks');
const list = [];
for (let n = 1; n <= 38; n++) {
  const file = path.join(chunksDir, `chunk_${String(n).padStart(2, '0')}.json`);
  const { chunk, bytes, query } = JSON.parse(fs.readFileSync(file, 'utf8'));
  list.push({ chunk, bytes, file, queryStart: query.slice(0, 40).replace(/\n/g, ' ') });
}
console.log(JSON.stringify(list, null, 2));
