/** Combine chunk JSON queries into mega-chunks for fewer MCP calls. */
const fs = require('node:fs');
const path = require('node:path');

const perMega = Number(process.argv[2] || 4);
const chunksDir = path.join(__dirname, '../.seed-tmp/chunks');
const outDir = path.join(__dirname, '../.seed-tmp/mega-chunks');
const files = fs.readdirSync(chunksDir).filter((f) => f.endsWith('.json')).sort();

fs.mkdirSync(outDir, { recursive: true });
let mega = [];
let batch = [];
let batchNum = 0;

for (const file of files) {
  const { query, chunk } = JSON.parse(fs.readFileSync(path.join(chunksDir, file), 'utf8'));
  batch.push({ chunk, query });
  if (batch.length >= perMega) {
    batchNum++;
    const combined = batch.map((b) => b.query).join('\n');
    const out = path.join(outDir, `mega_${String(batchNum).padStart(2, '0')}.json`);
    fs.writeFileSync(out, JSON.stringify({ mega: batchNum, chunks: batch.map((b) => b.chunk), bytes: combined.length, query: combined }));
    mega.push(out);
    batch = [];
  }
}
if (batch.length) {
  batchNum++;
  const combined = batch.map((b) => b.query).join('\n');
  const out = path.join(outDir, `mega_${String(batchNum).padStart(2, '0')}.json`);
  fs.writeFileSync(out, JSON.stringify({ mega: batchNum, chunks: batch.map((b) => b.chunk), bytes: combined.length, query: combined }));
  mega.push(out);
}
console.error(`Wrote ${mega.length} mega-chunks (${perMega} chunks each)`);
