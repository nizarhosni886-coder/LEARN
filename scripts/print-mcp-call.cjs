/** Print MCP execute_sql args JSON to stdout from mcp_call.json */
const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, '../.seed-tmp/mcp_call.json');
const { query } = JSON.parse(fs.readFileSync(file, 'utf8'));
process.stdout.write(JSON.stringify({ query }));
