/** Print query from chunk_NN.json to stdout (raw SQL). Usage: node scripts/print-chunk-query.cjs <N> */
const fs = require('node:fs');
const path = require('node:path');
const n = Number(process.argv[2]);
if (!n) process.exit(1);
const file = path.join(__dirname, '../.seed-tmp/chunks', `chunk_${String(n).padStart(2, '0')}.json`);
const { query, chunk, bytes } = JSON.parse(fs.readFileSync(file, 'utf8'));
process.stderr.write(JSON.stringify({ chunk, bytes }) + '\n');
process.stdout.write(query);
