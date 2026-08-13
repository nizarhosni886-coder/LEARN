/** Output single chunk query by index. Usage: node scripts/get-chunk.cjs <1-based-index> [maxBytes] */
const fs = require('node:fs');
const path = require('node:path');
const idx = Number(process.argv[2]);
const maxBytes = Number(process.argv[3] || 18000);
if (!idx) process.exit(1);

const dir = path.join(__dirname, '../supabase/seed_batches');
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
  } else current += stmt;
}
if (current.trim()) chunks.push(current);
if (idx < 1 || idx > chunks.length) {
  console.error(`Chunk ${idx} out of range 1-${chunks.length}`);
  process.exit(1);
}
process.stdout.write(chunks[idx - 1]);
