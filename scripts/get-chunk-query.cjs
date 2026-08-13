/** Print only payload.query for chunk N (from mcp_payload after load-chunk-payload). */
const fs = require('node:fs');
const path = require('node:path');
const p = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../.seed-tmp/mcp_payload.json'), 'utf8')
);
process.stdout.write(p.query);
