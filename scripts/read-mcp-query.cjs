/** Print query from mcp_payload.json to stdout (raw SQL). */
const fs = require('node:fs');
const path = require('node:path');
const payload = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../.seed-tmp/mcp_payload.json'), 'utf8')
);
process.stdout.write(payload.query);
