import { supabase } from '@/lib/supabase';
import { invalidateConceptTreeCache } from '@/lib/conceptTree';
import type { ImportPayload } from '@/lib/import/schema';
import { validateImportPayload } from '@/lib/import/schema';
import { PLATFORM_SOURCE_ID } from '@/content/stable-id';

const BATCH = 40;

export async function importContent(payload: ImportPayload): Promise<{ subjects: number; exercises: number }> {
  validateImportPayload(payload);
  let subjectCount = 0;
  let exerciseCount = 0;

  if (payload.source) {
    await supabase.from('sources').upsert({
      id: PLATFORM_SOURCE_ID,
      name: payload.source.name,
      type: payload.source.type ?? 'platform',
      source_type: payload.source.type ?? 'platform',
      is_official: payload.source.is_official ?? false,
      verification_state: 'verified',
    });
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
            await supabase.from('skills').upsert(
              {
                concept_id: conceptRow.id,
                slug: sk.slug,
                name: sk.name,
                description: sk.description ?? null,
                is_demo: false,
              },
              { onConflict: 'concept_id,slug' },
            );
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
                  estimated_minutes: les.estimated_minutes ?? 15,
                  is_demo: les.is_demo ?? false,
                  content_status: les.content_status ?? 'approved',
                  source_document: les.source_document ?? null,
                  source_pages: les.source_pages ?? null,
                },
                { onConflict: 'concept_id,slug' },
              )
              .select()
              .single();
            if (lesErr) throw lesErr;

            if (les.blocks?.length) {
              await supabase.from('lesson_blocks').delete().eq('lesson_id', lessonRow.id);
              const rows = les.blocks.map((b) => ({
                lesson_id: lessonRow.id,
                block_type: b.block_type,
                sort_order: b.sort_order,
                data: b.data,
                is_demo: b.is_demo ?? false,
                content_status: b.content_status ?? 'approved',
              }));
              for (let i = 0; i < rows.length; i += BATCH) {
                const { error: blockErr } = await supabase.from('lesson_blocks').insert(rows.slice(i, i + BATCH));
                if (blockErr) throw blockErr;
              }
            }
          }

          for (const ex of co.exercises ?? []) {
            await supabase.from('exercises').insert({
              concept_id: conceptRow.id,
              subject_id: subjectRow.id,
              question_type: ex.question_type,
              difficulty: ex.difficulty,
              body: ex.body,
              config: ex.config ?? {},
              solution: ex.solution ?? null,
              solution_steps: ex.solution_steps ?? [],
              hints: ex.hints ?? [],
              common_mistakes: ex.common_mistakes ?? [],
              tags: ex.tags ?? [],
              estimated_seconds: ex.estimated_seconds ?? 180,
              is_demo: ex.is_demo ?? false,
              content_status: ex.content_status ?? 'unreviewed',
              source_type: ex.source_type ?? 'unknown',
              verification_state: ex.verification_state ?? 'unknown',
              original_title: ex.original_title ?? null,
              original_url: ex.original_url ?? null,
              document_page: ex.document_page ?? null,
              author: ex.author ?? null,
              source_id: ex.source_id ?? null,
              source_year: ex.source_year ?? null,
              bac_status: ex.bac_status ?? null,
            });
            exerciseCount++;
          }
        }
      }
    }
  }

  for (const ex of payload.exercises ?? []) {
    await supabase.from('exercises').insert({
      question_type: ex.question_type,
      difficulty: ex.difficulty,
      body: ex.body,
      config: ex.config ?? {},
      solution: ex.solution ?? null,
      solution_steps: ex.solution_steps ?? [],
      hints: ex.hints ?? [],
      common_mistakes: ex.common_mistakes ?? [],
      tags: ex.tags ?? [],
      estimated_seconds: ex.estimated_seconds ?? 180,
      is_demo: ex.is_demo ?? false,
      content_status: ex.content_status ?? 'unreviewed',
      source_type: ex.source_type ?? 'unknown',
      verification_state: ex.verification_state ?? 'unknown',
      original_title: ex.original_title ?? null,
      original_url: ex.original_url ?? null,
      document_page: ex.document_page ?? null,
      author: ex.author ?? null,
      bac_status: ex.bac_status ?? null,
    });
    exerciseCount++;
  }

  invalidateConceptTreeCache();
  return { subjects: subjectCount, exercises: exerciseCount };
}

export async function parseAndImport(jsonText: string) {
  const data = JSON.parse(jsonText) as ImportPayload;
  return importContent(data);
}

export async function importBuiltInCurriculum() {
  const { buildCurriculumImportPayload } = await import('@/content/curriculum');
  return importContent(buildCurriculumImportPayload());
}
