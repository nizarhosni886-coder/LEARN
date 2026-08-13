const fs = require('node:fs');
const path = require('node:path');
const n = Number(process.argv[2]);
if (!n) process.exit(1);
const payload = JSON.parse(fs.readFileSync(path.join(__dirname, '../.seed-tmp/mcp_payload.json'), 'utf8'));
process.stdout.write(payload.query);
