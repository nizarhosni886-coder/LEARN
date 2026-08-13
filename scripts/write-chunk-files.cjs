/** Write chunk JSON files for MCP seeding. Usage: node scripts/write-chunk-files.cjs */
const fs = require('node:fs');
const path = require('node:path');

const maxBytes = Number(process.argv[2] || 18000);
const dir = path.join(__dirname, '../supabase/seed_batches');
const outDir = path.join(__dirname, '../.seed-tmp/chunks');

let combined = '';
for (let i = 1; i <= 15; i++) {
  const f = `batch_${String(i).padStart(2, '0')}.sql`;
  let sql = fs.readFileSync(path.join(dir, f), 'utf8');
  sql = sql.replace(/^BEGIN;\s*/i, '').replace(/\s*COMMIT;\s*$/i, '');
  combined += sql.trim() + '\n';
}

const parts = combined.split(/;\s*\n/).filter((p) => p.trim());
const chunks = [];
let current = '';
for (const part of parts) {
  const stmt = part.trim() + ';\n';
  if (current.length + stmt.length > maxBytes && current.length > 0) {
    chunks.push(current);
    current = stmt;
  } else {
    current += stmt;
  }
}
if (current.trim()) chunks.push(current);

fs.mkdirSync(outDir, { recursive: true });
for (let i = 0; i < chunks.length; i++) {
  const payload = { chunk: i + 1, bytes: chunks[i].length, query: chunks[i] };
  fs.writeFileSync(
    path.join(outDir, `chunk_${String(i + 1).padStart(2, '0')}.json`),
    JSON.stringify(payload),
  );
}
console.error(`Wrote ${chunks.length} chunks to ${outDir}`);
