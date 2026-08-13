/**
 * Split combined seed SQL into MCP-safe chunks (~maxBytes) on statement boundaries.
 * Strips per-batch BEGIN/COMMIT when combining. Usage:
 *   node scripts/chunk-seed-for-mcp.cjs [maxBytes=18000]
 * Prints JSON array: [{index, bytes, query}, ...]
 */
const fs = require('node:fs');
const path = require('node:path');

const maxBytes = Number(process.argv[2] || 18000);
const dir = path.join(__dirname, '../supabase/seed_batches');

let combined = '';
for (let i = 1; i <= 15; i++) {
  const f = `batch_${String(i).padStart(2, '0')}.sql`;
  let sql = fs.readFileSync(path.join(dir, f), 'utf8');
  sql = sql.replace(/^BEGIN;\s*/i, '').replace(/\s*COMMIT;\s*$/i, '');
  combined += sql.trim() + '\n';
}

// Split on semicolon followed by newline (statement boundary)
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

const out = chunks.map((query, i) => ({ index: i + 1, bytes: query.length, query }));
process.stdout.write(JSON.stringify(out));
