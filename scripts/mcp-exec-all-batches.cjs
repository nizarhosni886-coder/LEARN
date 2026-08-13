/**
 * Combine all seed batches into one SQL script (single transaction).
 * Strips duplicate BEGIN from batches 2-15; keeps COMMIT from batch 15.
 * Writes to .seed-tmp/combined_seed.sql and prints byte count.
 */
const fs = require('node:fs');
const path = require('node:path');

const dir = path.join(__dirname, '../supabase/seed_batches');
const outDir = path.join(__dirname, '../.seed-tmp');
fs.mkdirSync(outDir, { recursive: true });

let combined = '';
for (let i = 1; i <= 15; i++) {
  const f = `batch_${String(i).padStart(2, '0')}.sql`;
  let sql = fs.readFileSync(path.join(dir, f), 'utf8');
  if (i > 1 && sql.startsWith('BEGIN;')) sql = sql.replace(/^BEGIN;\s*/, '');
  combined += sql + '\n';
}

const outPath = path.join(outDir, 'combined_seed.sql');
fs.writeFileSync(outPath, combined, 'utf8');
process.stdout.write(JSON.stringify({ path: outPath, bytes: combined.length, lines: combined.split('\n').length }));
