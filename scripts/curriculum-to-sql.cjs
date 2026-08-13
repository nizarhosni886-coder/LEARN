/**
 * Generate SQL to seed curriculum from content/curriculum-export.json
 * Usage: node scripts/curriculum-to-sql.cjs > supabase/seed_curriculum_generated.sql
 */
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const payload = JSON.parse(
  fs.readFileSync(path.join(__dirname, '../content/curriculum-export.json'), 'utf8'),
);

function esc(s) {
  if (s == null) return 'NULL';
  return `'${String(s).replace(/'/g, "''")}'`;
}

function escJson(obj) {
  return esc(JSON.stringify(obj));
}

function stableUuid(...parts) {
  const hash = crypto.createHash('sha256').update(parts.join('/')).digest('hex');
  return `${hash.slice(0, 8)}-${hash.slice(8, 12)}-4${hash.slice(12, 15)}-${hash.slice(15, 19)}-${hash.slice(19, 31)}`;
}

const lines = ['BEGIN;'];

lines.push(`INSERT INTO sources (id, name, type, source_type, is_official, verification_state) VALUES (
  'b0000001-0001-4001-8001-000000000001',
  'BAC Master — explications pédagogiques',
  'platform', 'platform', false, 'verified'
) ON CONFLICT (id) DO NOTHING;`);

let sortSubject = 0;
for (const sub of payload.subjects ?? []) {
  sortSubject++;
  const subId = stableUuid('subject', sub.slug);
  lines.push(`INSERT INTO subjects (id, slug, name, description, color, sort_order, is_active, is_demo) VALUES (
    ${esc(subId)}, ${esc(sub.slug)}, ${esc(sub.name)}, ${esc(sub.description ?? null)}, ${esc(sub.color ?? null)}, ${sortSubject}, true, false
  ) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false, is_active = true;`);

  let sortChapter = 0;
  for (const ch of sub.chapters ?? []) {
    sortChapter++;
    const chId = stableUuid('chapter', sub.slug, ch.slug);
    lines.push(`INSERT INTO chapters (id, subject_id, slug, name, description, sort_order, is_demo) VALUES (
      ${esc(chId)}, ${esc(subId)}, ${esc(ch.slug)}, ${esc(ch.name)}, ${esc(ch.description ?? null)}, ${ch.sort_order ?? sortChapter}, false
    ) ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false;`);

    let sortTopic = 0;
    for (const tp of ch.topics ?? []) {
      sortTopic++;
      const tpId = stableUuid('topic', sub.slug, ch.slug, tp.slug);
      lines.push(`INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        ${esc(tpId)}, ${esc(chId)}, ${esc(tp.slug)}, ${esc(tp.name)}, ${esc(tp.description ?? null)}, ${tp.sort_order ?? sortTopic}, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;`);

      let sortConcept = 0;
      for (const co of tp.concepts ?? []) {
        sortConcept++;
        const coId = stableUuid('concept', sub.slug, ch.slug, tp.slug, co.slug);
        lines.push(`INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          ${esc(coId)}, ${esc(tpId)}, ${esc(co.slug)}, ${esc(co.name)}, ${esc(co.description ?? null)}, ${co.sort_order ?? sortConcept}, false,
          ${esc(co.recognition_guide ?? null)}, ${esc(co.bac_application ?? null)}, ${esc(co.source_document ?? null)}, ${esc(co.source_pages ?? null)}
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;`);

        for (const sk of co.skills ?? []) {
          const skId = stableUuid('skill', coId, sk.slug);
          lines.push(`INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            ${esc(skId)}, ${esc(coId)}, ${esc(sk.slug)}, ${esc(sk.name)}, ${esc(sk.description ?? null)}, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;`);
        }

        for (const les of co.lessons ?? []) {
          const lesId = stableUuid('lesson', coId, les.slug);
          lines.push(`INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            ${esc(lesId)}, ${esc(coId)}, ${esc(les.slug)}, ${esc(les.title)}, ${esc(les.summary ?? null)}, 1, ${les.estimated_minutes ?? 20}, false, 'approved',
            ${esc(les.source_document ?? co.source_document ?? null)}, ${esc(les.source_pages ?? co.source_pages ?? null)}
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;`);

          lines.push(`DELETE FROM lesson_blocks WHERE lesson_id = ${esc(lesId)};`);
          for (const b of les.blocks ?? []) {
            lines.push(`INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              ${esc(lesId)}, ${esc(b.block_type)}, ${b.sort_order}, ${escJson(b.data)}, false, 'approved'
            );`);
          }
        }
      }
    }
  }
}

lines.push('COMMIT;');
const outPath = path.join(__dirname, '../supabase/seed_curriculum_generated.sql');
fs.writeFileSync(outPath, lines.join('\n'), 'utf8');
console.error(`Wrote ${lines.length} lines to ${outPath}`);
