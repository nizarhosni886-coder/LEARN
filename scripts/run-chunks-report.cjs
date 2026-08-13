/**
 * Execute seed chunks START..END via Supabase MCP-style batch report.
 * Reads mcp_args_NN.json and writes per-chunk status; agent calls MCP execute_sql.
 * Usage: node scripts/run-chunks-report.cjs [start] [end]
 */
const fs = require('node:fs');
const path = require('node:path');

const start = Number(process.argv[2] || 13);
const end = Number(process.argv[3] || 38);
const outDir = path.join(__dirname, '../.seed-tmp');

for (let n = start; n <= end; n++) {
  const file = path.join(outDir, `mcp_args_${String(n).padStart(2, '0')}.json`);
  if (!fs.existsSync(file)) {
    console.error(`Missing ${file}`);
    process.exit(1);
  }
  const { query } = JSON.parse(fs.readFileSync(file, 'utf8'));
  const sqlFile = path.join(outDir, `_chunk_${String(n).padStart(2, '0')}.sql`);
  fs.writeFileSync(sqlFile, query, 'utf8');
  console.log(JSON.stringify({ chunk: n, bytes: query.length, sqlFile }));
}
