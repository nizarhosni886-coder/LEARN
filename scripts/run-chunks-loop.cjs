/**
 * Run chunks START..END via user-supabase MCP execute_sql pattern.
 * Writes chunk SQL to .seed-tmp/_current_chunk.sql and prints status lines.
 * Agent must CallMcpTool execute_sql with file contents for each READY line.
 *
 * Usage: node scripts/run-chunks-loop.cjs [start] [end]
 */
const fs = require('node:fs');
const path = require('node:path');
const { execSync } = require('node:child_process');

const start = Number(process.argv[2] || 1);
const end = Number(process.argv[3] || 38);
const root = path.join(__dirname, '..');
const outSql = path.join(root, '.seed-tmp/_current_chunk.sql');
const reportPath = path.join(root, '.seed-tmp/chunk_loop_report.json');

const results = [];
for (let n = start; n <= end; n++) {
  const q = execSync(`node ${path.join(__dirname, 'get-chunk.cjs')} ${n}`, { encoding: 'utf8' });
  fs.writeFileSync(outSql, q);
  results.push({ chunk: n, bytes: q.length, sqlFile: outSql, status: 'pending_mcp' });
  process.stderr.write(`READY chunk ${n} (${q.length} bytes)\n`);
}

fs.writeFileSync(reportPath, JSON.stringify({ start, end, results }, null, 2));
console.log(JSON.stringify({ start, end, count: results.length, reportPath }));
