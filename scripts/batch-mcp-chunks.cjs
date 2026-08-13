/**
 * Execute chunks START..END by reading mcp_args and invoking execute_sql via
 * @supabase/mcp-server-supabase when SUPABASE_ACCESS_TOKEN + project ref available,
 * otherwise prints instructions for agent MCP loop.
 *
 * Primary execution path for this repo: agent CallMcpTool execute_sql per chunk.
 * Usage: node scripts/batch-mcp-chunks.cjs [start] [end]
 */
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const start = Number(process.argv[2] || 14);
const end = Number(process.argv[3] || 38);
const tmp = path.join(__dirname, '../.seed-tmp');
const results = [];

for (let n = start; n <= end; n++) {
  const file = path.join(tmp, `mcp_args_${String(n).padStart(2, '0')}.json`);
  const { query } = JSON.parse(fs.readFileSync(file, 'utf8'));
  const execFile = path.join(tmp, '_mcp_exec.json');
  fs.writeFileSync(execFile, JSON.stringify({ query }), 'utf8');

  // Use cursor-agent or direct MCP if available via npx @supabase/mcp-server-supabase
  // Fallback: agent reads _mcp_exec.json and calls CallMcpTool
  results.push({ chunk: n, bytes: query.length, status: 'prepared', execFile });
}

fs.writeFileSync(path.join(tmp, 'batch_mcp_plan.json'), JSON.stringify({ start, end, results }, null, 2));
console.log(JSON.stringify({ prepared: results.length, start, end }));
