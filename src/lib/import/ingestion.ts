import { supabase } from '@/lib/supabase';
import { invalidateConceptTreeCache } from '@/lib/conceptTree';
import type { ExternalIngestPayload, ExternalSourceMeta } from '@/lib/import/external-schema';
import { validateExternalIngestPayload } from '@/lib/import/external-schema';
import type { ImportCollection, ImportExercisePayload, ImportPayload } from '@/lib/import/schema';
import { suggestConceptTags, pickBestChapterSlug, pickBestConceptSlug } from '@/lib/import/tagging';

export interface StagedImportResult {
  jobId: string;
  itemCount: number;
  sourceId: string | null;
}

async function upsertSource(source: ExternalSourceMeta): Promise<string> {
  const { data: existing } = await supabase
    .from('sources')
    .select('id')
    .eq('name', source.name)
    .eq('url', source.url ?? '')
    .maybeSingle();

  const row = {
    name: source.name,
    type: source.type ?? source.source_type ?? 'unknown',
    source_type: source.source_type ?? source.type ?? 'unknown',
    year: source.year ?? null,
    url: source.url ?? null,
    author: source.author ?? null,
    license: source.license ?? null,
    document_ref: source.document_ref ?? null,
    document_page_range: source.document_page_range ?? null,
    permission_notes: source.permission_notes ?? null,
    session: source.session ?? null,
    subject_section: source.subject_section ?? null,
    is_official: source.is_official ?? false,
    verification_state: source.verification_state ?? 'unknown',
    extraction_status: source.extraction_status ?? 'extracted',
    notes: source.notes ?? null,
  };

  if (existing) {
    await supabase.from('sources').update(row).eq('id', existing.id);
    return existing.id;
  }

  const { data, error } = await supabase.from('sources').insert(row).select('id').single();
  if (error) throw error;
  return data.id;
}

function buildSuggestedTagsJson(exercise: ImportExercisePayload) {
  const text = [exercise.body, exercise.original_title, ...(exercise.tags ?? [])].filter(Boolean).join('\n');
  const suggestions = suggestConceptTags(text);
  const concept = exercise.concept_slug ?? pickBestConceptSlug(suggestions);
  const chapter = pickBestChapterSlug(suggestions);

  if (concept && !suggestions.some((s) => s.concept_slug === concept)) {
    suggestions.unshift({
      chapter_slug: chapter ?? 'unknown',
      concept_slug: concept,
      confidence: 0.99,
      reason: 'Concept fourni dans l\'import',
    });
  }

  return suggestions;
}

export async function stageExternalImport(
  payload: ExternalIngestPayload,
  createdBy?: string,
): Promise<StagedImportResult> {
  validateExternalIngestPayload(payload);
  const sourceId = await upsertSource(payload.source);

  const { data: job, error: jobErr } = await supabase
    .from('content_import_jobs')
    .insert({
      source_id: sourceId,
      title: payload.title ?? payload.source.name,
      job_type: payload.job_type ?? 'mixed',
      status: 'pending_review',
      payload: payload as unknown as Record<string, unknown>,
      created_by: createdBy ?? null,
    })
    .select('id')
    .single();
  if (jobErr) throw jobErr;

  let sort = 0;
  const items: Array<Record<string, unknown>> = [];

  for (const ex of payload.exercises ?? []) {
    const suggestions = buildSuggestedTagsJson(ex);
    const conceptSlugs = [
      ex.concept_slug,
      ...suggestions.map((s) => s.concept_slug),
    ].filter(Boolean) as string[];
    const chapterSlugs = suggestions.map((s) => s.chapter_slug).filter(Boolean);

    items.push({
      job_id: job.id,
      item_type: 'exercise',
      status: 'unreviewed',
      title: ex.original_title ?? ex.slug ?? `Exercice ${sort + 1}`,
      subject_slug: ex.subject_slug,
      chapter_slugs: [...new Set(chapterSlugs)],
      concept_slugs: [...new Set(conceptSlugs)],
      payload: ex,
      suggested_tags: suggestions,
      sort_order: sort++,
    });
  }

  for (const col of payload.collections ?? []) {
    items.push({
      job_id: job.id,
      item_type: 'collection',
      status: 'unreviewed',
      title: col.title,
      subject_slug: col.subject_slug,
      chapter_slugs: col.chapter_slugs ?? [],
      concept_slugs: col.concept_slugs ?? [],
      payload: col,
      suggested_tags: [],
      sort_order: sort++,
    });
  }

  for (const exam of payload.exams ?? []) {
    items.push({
      job_id: job.id,
      item_type: 'exam',
      status: 'unreviewed',
      title: exam.title,
      subject_slug: exam.subject_slug,
      chapter_slugs: [],
      concept_slugs: [],
      payload: exam,
      suggested_tags: [],
      sort_order: sort++,
    });
  }

  if (items.length === 0) throw new Error('Aucun élément à mettre en file de révision');

  const { error: itemsErr } = await supabase.from('content_import_items').insert(items);
  if (itemsErr) throw itemsErr;

  await supabase
    .from('content_import_jobs')
    .update({ item_count: items.length, updated_at: new Date().toISOString() })
    .eq('id', job.id);

  return { jobId: job.id, itemCount: items.length, sourceId };
}

export async function stageCurriculumDraftImport(
  payload: ImportPayload,
  source: ExternalSourceMeta,
  createdBy?: string,
): Promise<StagedImportResult> {
  const { validateImportPayload } = await import('@/lib/import/schema');
  validateImportPayload(payload);
  if (!payload.subjects?.length) throw new Error('Aucune matière dans le brouillon curriculum');

  const sourceId = await upsertSource({
    ...source,
    type: source.type ?? 'textbook',
    extraction_status: source.extraction_status ?? 'extracted',
    verification_state: source.verification_state ?? 'unverified',
  });

  const chapterSlugs = payload.subjects.flatMap((s) => (s.chapters ?? []).map((c) => c.slug));
  const subjectSlug = payload.subjects[0]?.slug ?? null;

  const { data: job, error: jobErr } = await supabase
    .from('content_import_jobs')
    .insert({
      source_id: sourceId,
      title: source.name,
      job_type: 'curriculum',
      status: 'pending_review',
      payload: payload as unknown as Record<string, unknown>,
      created_by: createdBy ?? null,
    })
    .select('id')
    .single();
  if (jobErr) throw jobErr;

  const { error: itemsErr } = await supabase.from('content_import_items').insert({
    job_id: job.id,
    item_type: 'curriculum_draft',
    status: 'unreviewed',
    title: payload.subjects[0]?.name ?? 'Curriculum proposé',
    subject_slug: subjectSlug,
    chapter_slugs: chapterSlugs,
    concept_slugs: [],
    payload: payload as unknown as Record<string, unknown>,
    suggested_tags: [],
    sort_order: 0,
  });
  if (itemsErr) throw itemsErr;

  await supabase
    .from('content_import_jobs')
    .update({ item_count: 1, updated_at: new Date().toISOString() })
    .eq('id', job.id);

  return { jobId: job.id, itemCount: 1, sourceId };
}

export async function publishImportItem(itemId: string): Promise<{ publishedId: string; table: string }> {
  const { data: item, error } = await supabase
    .from('content_import_items')
    .select('*')
    .eq('id', itemId)
    .single();
  if (error || !item) throw new Error('Élément introuvable');

  if (item.status === 'approved' && item.published_id) {
    return { publishedId: item.published_id, table: item.published_table ?? 'exercises' };
  }

  let publishedId: string | null = null;
  let publishedTable = 'exercises';

  if (item.item_type === 'exercise') {
    const ex = { ...(item.payload as ImportExercisePayload) };
    const conceptSlug = item.concept_slugs?.[0] ?? ex.concept_slug;
    if (!conceptSlug || !ex.subject_slug) throw new Error('Concept ou matière manquant');

    ex.concept_slug = conceptSlug;
    ex.slug = ex.slug ?? `import-${item.id.slice(0, 8)}`;
    ex.content_status = 'approved';
    ex.verification_state = 'verified';

    const { importStandaloneExercise } = await import('@/lib/import/exercises');
    const map = new Map<string, string>();
    await importStandaloneExercise(ex as import('@/content/exercise-collections').SeedExercise, map);
    publishedId = map.get(ex.slug) ?? null;
    if (!publishedId) throw new Error('Échec de publication de l\'exercice');
  } else if (item.item_type === 'collection') {
    publishedTable = 'exercise_collections';
    const col = item.payload as ImportCollection;
    const { importCollection } = await import('@/lib/import/exercises');
    const map = new Map<string, string>();
    for (const it of col.items ?? []) {
      if (it.exercise_slug) map.set(it.exercise_slug, it.exercise_slug);
    }
    await importCollection(col as import('@/content/exercise-collections').SeedCollection, map);
    const { data: row } = await supabase
      .from('exercise_collections')
      .select('id')
      .eq('slug', col.slug)
      .maybeSingle();
    publishedId = row?.id ?? null;
  } else if (item.item_type === 'exam') {
    publishedTable = 'exam_sets';
    throw new Error('Publication d\'examens via révision : utilisez l\'import BAC intégré pour l\'instant');
  } else if (item.item_type === 'curriculum_draft') {
    publishedTable = 'subjects';
    const draft = item.payload as ImportPayload;
    if (!draft.subjects?.length) throw new Error('Brouillon curriculum vide');
    const { importContent } = await import('@/lib/import');
    const result = await importContent(draft);
    const { data: sub } = await supabase
      .from('subjects')
      .select('id')
      .eq('slug', draft.subjects[0]?.slug ?? '')
      .maybeSingle();
    publishedId = sub?.id ?? null;
    if (!publishedId) throw new Error(`Curriculum publié (${result.subjects} matière(s)) mais ID introuvable`);
  }

  await supabase
    .from('content_import_items')
    .update({
      status: 'approved',
      published_table: publishedTable,
      published_id: publishedId,
      updated_at: new Date().toISOString(),
    })
    .eq('id', itemId);

  const { data: job } = await supabase
    .from('content_import_jobs')
    .select('approved_count, item_count, rejected_count')
    .eq('id', item.job_id)
    .single();

  if (job) {
    const approved = (job.approved_count ?? 0) + 1;
    const status =
      approved + (job.rejected_count ?? 0) >= (job.item_count ?? 0) ? 'published' : 'partially_published';
    await supabase
      .from('content_import_jobs')
      .update({ approved_count: approved, status, updated_at: new Date().toISOString() })
      .eq('id', item.job_id);
  }

  invalidateConceptTreeCache();
  return { publishedId: publishedId!, table: publishedTable };
}

export async function rejectImportItem(itemId: string, notes?: string): Promise<void> {
  const { data: item } = await supabase.from('content_import_items').select('job_id').eq('id', itemId).single();
  if (!item) throw new Error('Élément introuvable');

  await supabase
    .from('content_import_items')
    .update({
      status: 'rejected',
      review_notes: notes ?? null,
      updated_at: new Date().toISOString(),
    })
    .eq('id', itemId);

  const { data: job } = await supabase
    .from('content_import_jobs')
    .select('rejected_count, item_count, approved_count')
    .eq('id', item.job_id)
    .single();

  if (job) {
    const rejected = (job.rejected_count ?? 0) + 1;
    const allDone = rejected + (job.approved_count ?? 0) >= (job.item_count ?? 0);
    const updates: Record<string, unknown> = {
      rejected_count: rejected,
      updated_at: new Date().toISOString(),
    };
    if (allDone && (job.approved_count ?? 0) === 0) updates.status = 'rejected';
    else if (allDone) updates.status = 'partially_published';
    await supabase.from('content_import_jobs').update(updates).eq('id', item.job_id);
  }
}

export async function stageExternalImportFromJson(jsonText: string, createdBy?: string) {
  const data = JSON.parse(jsonText) as ExternalIngestPayload;
  return stageExternalImport(data, createdBy);
}

export async function stageLegacyImportFromJson(jsonText: string, createdBy?: string) {
  const { validateImportPayload } = await import('@/lib/import/schema');
  const legacy = validateImportPayload(JSON.parse(jsonText));
  const { normalizeToExternalPayload } = await import('@/lib/import/external-schema');
  return stageExternalImport(normalizeToExternalPayload(legacy), createdBy);
}
