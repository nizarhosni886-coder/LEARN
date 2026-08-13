import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';
import { config } from 'dotenv';
import { buildCurriculumImportPayload } from '../src/content/curriculum.ts';
import type { ImportPayload } from '../src/lib/import/schema.ts';
import { validateImportPayload } from '../src/lib/import/schema.ts';
import { PLATFORM_SOURCE_ID } from '../src/content/stable-id.ts';

config();

const supabaseUrl = process.env.VITE_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);
const BATCH = 40;

async function importContent(payload: ImportPayload) {
  validateImportPayload(payload);
  let subjectCount = 0;

  if (payload.source) {
    const { error } = await supabase.from('sources').upsert({
      id: PLATFORM_SOURCE_ID,
      name: payload.source.name,
      type: payload.source.type ?? 'platform',
      source_type: payload.source.type ?? 'platform',
      is_official: payload.source.is_official ?? false,
      verification_state: 'verified',
    });
    if (error) throw error;
  }

  for (const sub of payload.subjects ?? []) {
    const { data: subjectRow, error: subErr } = await supabase
      .from('subjects')
      .upsert(
        {
          slug: sub.slug,
          name: sub.name,
          description: sub.description ?? null,
          color: sub.color ?? null,
          is_demo: sub.is_demo ?? false,
          is_active: true,
        },
        { onConflict: 'slug' },
      )
      .select()
      .single();
    if (subErr) throw subErr;
    subjectCount++;

    for (const ch of sub.chapters ?? []) {
      const { data: chapterRow, error: chErr } = await supabase
        .from('chapters')
        .upsert(
          {
            subject_id: subjectRow.id,
            slug: ch.slug,
            name: ch.name,
            description: ch.description ?? null,
            is_demo: ch.is_demo ?? false,
            sort_order: ch.sort_order ?? 0,
          },
          { onConflict: 'subject_id,slug' },
        )
        .select()
        .single();
      if (chErr) throw chErr;

      for (const tp of ch.topics ?? []) {
        const { data: topicRow, error: tpErr } = await supabase
          .from('topics')
          .upsert(
            {
              chapter_id: chapterRow.id,
              slug: tp.slug,
              name: tp.name,
              description: tp.description ?? null,
              is_demo: tp.is_demo ?? false,
              sort_order: tp.sort_order ?? 0,
            },
            { onConflict: 'chapter_id,slug' },
          )
          .select()
          .single();
        if (tpErr) throw tpErr;

        for (const co of tp.concepts ?? []) {
          const { data: conceptRow, error: coErr } = await supabase
            .from('concepts')
            .upsert(
              {
                topic_id: topicRow.id,
                slug: co.slug,
                name: co.name,
                description: co.description ?? null,
                is_demo: co.is_demo ?? false,
                sort_order: co.sort_order ?? 0,
                recognition_guide: co.recognition_guide ?? null,
                bac_application: co.bac_application ?? null,
                source_document: co.source_document ?? null,
                source_pages: co.source_pages ?? null,
              },
              { onConflict: 'topic_id,slug' },
            )
            .select()
            .single();
          if (coErr) throw coErr;

          for (const sk of co.skills ?? []) {
            const { error: skErr } = await supabase.from('skills').upsert(
              {
                concept_id: conceptRow.id,
                slug: sk.slug,
                name: sk.name,
                description: sk.description ?? null,
                is_demo: sk.is_demo ?? false,
              },
              { onConflict: 'concept_id,slug' },
            );
            if (skErr) throw skErr;
          }

          for (const les of co.lessons ?? []) {
            const { data: lessonRow, error: lesErr } = await supabase
              .from('lessons')
              .upsert(
                {
                  concept_id: conceptRow.id,
                  slug: les.slug,
                  title: les.title,
                  summary: les.summary ?? null,
                  estimated_minutes: les.estimated_minutes ?? 20,
                  is_demo: les.is_demo ?? false,
                  content_status: les.content_status ?? 'approved',
                  source_document: les.source_document ?? co.source_document ?? null,
                  source_pages: les.source_pages ?? co.source_pages ?? null,
                },
                { onConflict: 'concept_id,slug' },
              )
              .select()
              .single();
            if (lesErr) throw lesErr;

            await supabase.from('lesson_blocks').delete().eq('lesson_id', lessonRow.id);
            const blocks = (les.blocks ?? []).map((b, i) => ({
              lesson_id: lessonRow.id,
              block_type: b.block_type,
              sort_order: b.sort_order ?? i + 1,
              data: b.data,
              is_demo: b.is_demo ?? false,
              content_status: b.content_status ?? 'approved',
            }));
            for (let i = 0; i < blocks.length; i += BATCH) {
              const { error: blkErr } = await supabase.from('lesson_blocks').insert(blocks.slice(i, i + BATCH));
              if (blkErr) throw blkErr;
            }
          }
        }
      }
    }
  }

  return { subjects: subjectCount };
}

const payload = buildCurriculumImportPayload();
const result = await importContent(payload);
console.log('Import OK:', result);
