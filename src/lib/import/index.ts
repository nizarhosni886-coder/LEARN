import { supabase } from '@/lib/supabase';
import { invalidateConceptTreeCache } from '@/lib/conceptTree';
import type { ImportPayload } from '@/lib/import/schema';
import { validateImportPayload } from '@/lib/import/schema';
import { PLATFORM_SOURCE_ID } from '@/content/stable-id';
import { CONCEPT_PREREQUISITES } from '@/content/prerequisite-graph';

const BATCH = 40;

type SlugMaps = {
  chapters: Map<string, string>;
  concepts: Map<string, string>;
};

async function persistPrerequisiteEdges(payload: ImportPayload, maps: SlugMaps) {
  for (const sub of payload.subjects ?? []) {
    for (const ch of sub.chapters ?? []) {
      const chapterId = maps.chapters.get(`${sub.slug}:${ch.slug}`);
      if (!chapterId) continue;

      for (const reqSlug of ch.prerequisite_chapter_slugs ?? []) {
        const prereqId = maps.chapters.get(`${sub.slug}:${reqSlug}`);
        if (!prereqId || prereqId === chapterId) continue;
        await supabase.from('chapter_prerequisites').upsert(
          { chapter_id: chapterId, prerequisite_chapter_id: prereqId },
          { onConflict: 'chapter_id,prerequisite_chapter_id' },
        );
      }

      for (const tp of ch.topics ?? []) {
        for (const co of tp.concepts ?? []) {
          const conceptId = maps.concepts.get(`${sub.slug}:${co.slug}`);
          if (!conceptId) continue;
          for (const reqSlug of co.prerequisite_concept_slugs ?? []) {
            const prereqId = maps.concepts.get(`${sub.slug}:${reqSlug}`);
            if (!prereqId || prereqId === conceptId) continue;
            const strength =
              CONCEPT_PREREQUISITES.find(
                (p) =>
                  p.subjectSlug === sub.slug &&
                  p.conceptSlug === co.slug &&
                  p.requiresConceptSlugs.includes(reqSlug),
              )?.strength ?? 2;
            await supabase.from('concept_prerequisites').upsert(
              { concept_id: conceptId, prerequisite_concept_id: prereqId, strength },
              { onConflict: 'concept_id,prerequisite_concept_id' },
            );
          }
        }
      }
    }
  }
}

export async function importContent(payload: ImportPayload): Promise<{ subjects: number; exercises: number }> {
  validateImportPayload(payload);
  let subjectCount = 0;
  let exerciseCount = 0;
  const slugMaps: SlugMaps = { chapters: new Map(), concepts: new Map() };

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
          sort_order: sub.sort_order ?? 0,
          is_demo: sub.is_demo ?? false,
          is_active: true,
          subject_family: sub.subject_family ?? 'stem',
          pedagogical_mode: sub.pedagogical_mode ?? 'concept_viz',
          content_locale: sub.content_locale ?? 'fr',
          assessment_modes: sub.assessment_modes ?? ['written'],
          supported_exercise_types: sub.supported_exercise_types ?? [],
          supported_block_types: sub.supported_block_types ?? [],
          practical_environment: sub.practical_environment ?? null,
          metadata: sub.metadata ?? {},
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
            prerequisites_text: ch.prerequisites_text ?? null,
            is_demo: ch.is_demo ?? false,
            sort_order: ch.sort_order ?? 0,
          },
          { onConflict: 'subject_id,slug' },
        )
        .select()
        .single();
      if (chErr) throw chErr;
      slugMaps.chapters.set(`${sub.slug}:${ch.slug}`, chapterRow.id);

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
          slugMaps.concepts.set(`${sub.slug}:${co.slug}`, conceptRow.id);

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

  // Legacy top-level exercises without concept references
  for (const ex of payload.exercises ?? []) {
    if ('subject_slug' in ex && ex.subject_slug) continue;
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

  await persistPrerequisiteEdges(payload, slugMaps);

  if ((payload.collections?.length ?? 0) > 0 || (payload.exercises?.length ?? 0) > 0) {
    const { importExercisePayload } = await import('@/lib/import/exercises');
    await importExercisePayload(payload);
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

export async function importBuiltInExercises() {
  const { importExerciseSeedContent } = await import('@/lib/import/exercises');
  return importExerciseSeedContent();
}

export async function importBuiltInBacExams() {
  const { importBacExamSeedContent } = await import('@/lib/import/exams');
  return importBacExamSeedContent();
}

export async function importTicPracticalLabExercises() {
  const { importTicPracticalExercises } = await import('@/lib/import/exercises');
  return importTicPracticalExercises();
}

export async function importChimieLabExercises() {
  const { importChimieExercises } = await import('@/lib/import/exercises');
  return importChimieExercises();
}

export {
  stageExternalImport,
  stageLegacyImportFromJson,
  stageExternalImportFromJson,
  stageCurriculumDraftImport,
  publishImportItem,
  rejectImportItem,
} from '@/lib/import/ingestion';
