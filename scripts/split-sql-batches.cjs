/** Split generated SQL into batch files for Supabase execution */
const fs = require('node:fs');
const path = require('node:path');

const sql = fs.readFileSync(path.join(__dirname, '../supabase/seed_curriculum_generated.sql'), 'utf8');
const lines = sql.split('\n');
const batchSize = 350;
const outDir = path.join(__dirname, '../supabase/seed_batches');
fs.mkdirSync(outDir, { recursive: true });

let batch = [];
let batchNum = 0;
for (const line of lines) {
  batch.push(line);
  if (batch.length >= batchSize || line.trim() === 'COMMIT;') {
    batchNum++;
    fs.writeFileSync(path.join(outDir, `batch_${String(batchNum).padStart(2, '0')}.sql`), batch.join('\n'));
    if (line.trim() === 'COMMIT;') break;
    batch = batchNum === 1 ? ['BEGIN;'] : [];
  }
}
console.log(`Wrote ${batchNum} batches to supabase/seed_batches/`);
