import { supabase } from '@/lib/supabase';
import { SEED_COLLECTIONS, SEED_EXERCISES } from '@/content/exercise-collections';
import { TIC_PRACTICAL_EXERCISES } from '@/content/tic-practical-exercises';
import type { SeedCollection, SeedExercise } from '@/content/exercise-collections';
import type { ImportCollection, ImportExercisePayload, ImportPayload } from '@/lib/import/schema';

async function resolveConceptId(subjectSlug: string, conceptSlug: string): Promise<string | null> {
  const { data: sub } = await supabase.from('subjects').select('id').eq('slug', subjectSlug).maybeSingle();
  if (!sub) return null;

  const { data: concepts } = await supabase
    .from('concepts')
    .select('id, slug, topics!inner(chapters!inner(subject_id))')
    .eq('slug', conceptSlug);

  for (const c of concepts ?? []) {
    const topic = (c as { topics: { chapters: { subject_id: string } } }).topics;
    if (topic?.chapters?.subject_id === sub.id) return c.id;
  }
  return null;
}

async function resolveSubjectId(subjectSlug: string): Promise<string | null> {
  const { data } = await supabase.from('subjects').select('id').eq('slug', subjectSlug).maybeSingle();
  return data?.id ?? null;
}

export async function importStandaloneExercise(
  ex: SeedExercise,
  exerciseIdMap: Map<string, string>,
): Promise<void> {
  if (exerciseIdMap.has(ex.slug)) return;

  const subjectId = await resolveSubjectId(ex.subject_slug);
  const conceptId = await resolveConceptId(ex.subject_slug, ex.concept_slug);
  if (!subjectId || !conceptId) {
    console.warn(`Skip exercise ${ex.slug}: concept ${ex.concept_slug} not found`);
    return;
  }

  const { data: existing } = await supabase
    .from('exercises')
    .select('id')
    .eq('concept_id', conceptId)
    .contains('tags', [ex.slug])
    .maybeSingle();

  if (existing) {
    exerciseIdMap.set(ex.slug, existing.id);
    return;
  }

  const { data: row, error } = await supabase
    .from('exercises')
    .insert({
      concept_id: conceptId,
      subject_id: subjectId,
      question_type: ex.question_type,
      difficulty: ex.difficulty,
      body: ex.body,
      config: ex.config ?? {},
      solution: ex.solution ?? null,
      solution_steps: ex.solution_steps ?? [],
      hints: ex.hints ?? [],
      common_mistakes: ex.common_mistakes ?? [],
      tags: [...(ex.tags ?? []), ex.slug],
      estimated_seconds: ex.estimated_seconds ?? 180,
      is_demo: ex.is_demo ?? false,
      content_status: ex.content_status ?? 'approved',
      source_type: ex.source_type ?? 'series',
      verification_state: ex.verification_state ?? 'verified',
      original_title: ex.original_title ?? null,
      original_url: ex.original_url ?? null,
      document_page: ex.document_page ?? null,
      author: ex.author ?? null,
      source_year: ex.source_year ?? null,
      bac_status: ex.bac_status ?? null,
    })
    .select('id')
    .single();

  if (error) throw error;
  exerciseIdMap.set(ex.slug, row.id);
}

export async function importCollection(
  col: SeedCollection,
  exerciseIdMap: Map<string, string>,
): Promise<void> {
  const subjectId = await resolveSubjectId(col.subject_slug);
  if (!subjectId) throw new Error(`Subject not found: ${col.subject_slug}`);

  const { data: collectionRow, error: colErr } = await supabase
    .from('exercise_collections')
    .upsert(
      {
        subject_id: subjectId,
        slug: col.slug,
        title: col.title,
        description: col.description ?? null,
        source_type: col.source_type,
        source_year: col.source_year ?? null,
        author: col.author ?? null,
        intended_duration_minutes: col.intended_duration_minutes ?? null,
        difficulty: col.difficulty ?? 3,
        chapter_slugs: col.chapter_slugs ?? [],
        concept_slugs: col.concept_slugs ?? [],
        tags: col.tags ?? [],
        content_status: col.content_status ?? 'approved',
        verification_state: 'verified',
        is_demo: false,
        sort_order: 0,
      },
      { onConflict: 'subject_id,slug' },
    )
    .select('id')
    .single();
  if (colErr) throw colErr;

  await supabase.from('exercise_collection_items').delete().eq('collection_id', collectionRow.id);

  for (const item of col.items) {
    const exerciseId = exerciseIdMap.get(item.exercise_slug);
    if (!exerciseId) continue;
    await supabase.from('exercise_collection_items').insert({
      collection_id: collectionRow.id,
      exercise_id: exerciseId,
      sort_order: item.sort_order,
      label: item.label ?? null,
      part_group: item.part_group ?? null,
    });
  }
}

export async function importExerciseSeedContent(): Promise<{ exercises: number; collections: number }> {
  const exerciseIdMap = new Map<string, string>();

  for (const ex of SEED_EXERCISES) {
    await importStandaloneExercise(ex, exerciseIdMap);
  }

  let collections = 0;
  for (const col of SEED_COLLECTIONS) {
    await importCollection(col, exerciseIdMap);
    collections++;
  }

  return { exercises: exerciseIdMap.size, collections };
}

export async function importExercisePayload(payload: ImportPayload): Promise<{ exercises: number; collections: number }> {
  const exerciseIdMap = new Map<string, string>();
  let exerciseCount = 0;

  for (const ex of payload.exercises ?? []) {
    const seedEx = ex as ImportExercisePayload;
    if (!seedEx.slug || !seedEx.subject_slug || !seedEx.concept_slug) continue;
    await importStandaloneExercise(seedEx as SeedExercise, exerciseIdMap);
    exerciseCount++;
  }

  let collections = 0;
  for (const col of payload.collections ?? []) {
    await importCollection(col as SeedCollection, exerciseIdMap);
    collections++;
  }

  return { exercises: exerciseCount || exerciseIdMap.size, collections };
}

export async function importChimieExercises(): Promise<{ exercises: number }> {
  const { CHIMIE_EXERCISES } = await import('@/content/chimie-exercises');
  const exerciseIdMap = new Map<string, string>();

  for (const ex of CHIMIE_EXERCISES) {
    await importStandaloneExercise(
      {
        ...ex,
        content_status: 'approved',
        source_type: 'series',
        is_demo: false,
        tags: [...(ex.tags ?? []), 'chimie'],
      } as SeedExercise,
      exerciseIdMap,
    );
  }

  return { exercises: exerciseIdMap.size };
}

export async function importTicPracticalExercises(): Promise<{ exercises: number }> {
  const exerciseIdMap = new Map<string, string>();

  for (const ex of TIC_PRACTICAL_EXERCISES) {
    await importStandaloneExercise(
      {
        ...ex,
        content_status: 'approved',
        source_type: 'series',
        is_demo: true,
        tags: [...(ex.tags ?? []), 'tic-lab'],
      } as SeedExercise,
      exerciseIdMap,
    );
  }

  return { exercises: exerciseIdMap.size };
}
