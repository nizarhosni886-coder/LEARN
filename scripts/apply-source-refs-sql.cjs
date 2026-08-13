/**
 * Generate SQL to apply source_document / source_pages from curriculum-export.json.
 * Usage: node scripts/apply-source-refs-sql.cjs [subject-slug]
 */
const fs = require('node:fs');
const path = require('node:path');

const onlySubject = process.argv[2];
const payload = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../content/curriculum-export.json'), 'utf8'),
);

function esc(s) {
  if (s == null) return 'NULL';
  return `'${String(s).replace(/'/g, "''")}'`;
}

const lines = [];
const subjects = (payload.subjects ?? []).filter((s) => !onlySubject || s.slug === onlySubject);

for (const sub of subjects) {
  for (const ch of sub.chapters ?? []) {
    lines.push(
      `UPDATE chapters SET description = ${esc(ch.description)} WHERE slug = '${ch.slug}' AND subject_id = (SELECT id FROM subjects WHERE slug = '${sub.slug}');`,
    );
    for (const tp of ch.topics ?? []) {
      for (const co of tp.concepts ?? []) {
        lines.push(
          `UPDATE concepts SET source_document = ${esc(co.source_document)}, source_pages = ${esc(co.source_pages)} WHERE slug = '${co.slug}' AND topic_id = (SELECT t.id FROM topics t JOIN chapters c ON c.id = t.chapter_id JOIN subjects s ON s.id = c.subject_id WHERE t.slug = '${tp.slug}' AND c.slug = '${ch.slug}' AND s.slug = '${sub.slug}');`,
        );
        for (const les of co.lessons ?? []) {
          lines.push(
            `UPDATE lessons SET source_document = ${esc(les.source_document ?? co.source_document)}, source_pages = ${esc(les.source_pages ?? co.source_pages)} WHERE slug = '${les.slug}' AND concept_id = (SELECT co2.id FROM concepts co2 JOIN topics t ON t.id = co2.topic_id JOIN chapters c ON c.id = t.chapter_id JOIN subjects s ON s.id = c.subject_id WHERE co2.slug = '${co.slug}' AND t.slug = '${tp.slug}' AND c.slug = '${ch.slug}' AND s.slug = '${sub.slug}');`,
          );
        }
      }
    }
  }
}

const outDir = path.join(__dirname, '../.seed-tmp');
fs.mkdirSync(outDir, { recursive: true });
const chunkSize = 40;
for (let i = 0; i < lines.length; i += chunkSize) {
  const chunk = lines.slice(i, i + chunkSize);
  const file = path.join(outDir, `source-refs-${onlySubject ?? 'all'}-${String(Math.floor(i / chunkSize) + 1).padStart(2, '0')}.sql`);
  fs.writeFileSync(file, chunk.join('\n') + '\n', 'utf8');
  console.log('wrote', path.basename(file), chunk.length, 'stmts');
}
