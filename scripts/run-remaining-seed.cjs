/** Print mega batch SQL paths for MCP. Usage: node scripts/run-remaining-seed.cjs */
const fs = require('node:fs');
const path = require('node:path');
const tmp = path.join(__dirname, '../.seed-tmp');

const batches = [
  { file: 'mega-chunks/mega_07.json', chunks: [25, 26, 27, 28] },
  { file: 'mega-chunks/mega_08.json', chunks: [29, 30, 31, 32] },
  { file: 'mega-chunks/mega_09.json', chunks: [33, 34, 35, 36] },
  { file: 'mega-chunks/mega_10.json', chunks: [37, 38] },
];

for (const b of batches) {
  const j = JSON.parse(fs.readFileSync(path.join(tmp, b.file), 'utf8'));
  const out = path.join(tmp, `mega_${String(j.mega).padStart(2, '0')}.sql`);
  fs.writeFileSync(out, j.query, 'utf8');
  console.log(JSON.stringify({ mega: j.mega, chunks: b.chunks, bytes: j.query.length, sql: out }));
}
