import { supabase } from '@/lib/supabase';
import { invalidateConceptTreeCache } from '@/lib/conceptTree';
import type { ImportPayload } from '@/lib/import/schema';
import { validateImportPayload } from '@/lib/import/schema';

export async function importContent(payload: ImportPayload): Promise<{ subjects: number; exercises: number }> {
  validateImportPayload(payload);
  let subjectCount = 0;
  let exerciseCount = 0;

  if (payload.source) {
    await supabase.from('sources').upsert({
      name: payload.source.name,
      type: payload.source.type ?? 'import',
      is_official: payload.source.is_official ?? false,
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
          is_demo: sub.is_demo ?? true,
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
            is_demo: ch.is_demo ?? true,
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
              is_demo: tp.is_demo ?? true,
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
                is_demo: co.is_demo ?? true,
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
                is_demo: true,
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
                  is_demo: les.is_demo ?? true,
                },
                { onConflict: 'concept_id,slug' },
              )
              .select()
              .single();
            if (lesErr) throw lesErr;

            if (les.blocks?.length) {
              await supabase.from('lesson_blocks').delete().eq('lesson_id', lessonRow.id);
              await supabase.from('lesson_blocks').insert(
                les.blocks.map((b) => ({
                  lesson_id: lessonRow.id,
                  block_type: b.block_type,
                  sort_order: b.sort_order,
                  data: b.data,
                  is_demo: b.is_demo ?? true,
                })),
              );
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
              is_demo: ex.is_demo ?? true,
              bac_status: 'demo',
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
      is_demo: ex.is_demo ?? true,
      bac_status: 'demo',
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
