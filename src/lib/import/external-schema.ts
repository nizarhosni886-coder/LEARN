import type { ImportCollection, ImportExercisePayload, ImportPayload } from '@/lib/import/schema';

export interface ExternalSourceMeta {
  name: string;
  type?: string;
  source_type?: string;
  url?: string;
  year?: number;
  session?: string;
  subject_section?: string;
  author?: string;
  license?: string;
  document_ref?: string;
  document_page_range?: string;
  permission_notes?: string;
  is_official?: boolean;
  verification_state?: 'unknown' | 'unverified' | 'verified' | 'disputed';
  extraction_status?: 'unknown' | 'pending' | 'extracted' | 'partial' | 'failed';
  notes?: string;
}

export interface ExternalExamIngest {
  slug: string;
  subject_slug: string;
  title: string;
  year?: number;
  session?: string;
  /** Full exam payload — same shape as SeedBacExam sections */
  exam: Record<string, unknown>;
}

export interface ExternalIngestPayload {
  version: 1;
  title?: string;
  job_type?: 'exercises' | 'exam' | 'collection' | 'mixed' | 'bac_archive' | 'curriculum';
  source: ExternalSourceMeta;
  exercises?: ImportExercisePayload[];
  collections?: ImportCollection[];
  exams?: ExternalExamIngest[];
  /** Full curriculum tree for curriculum_draft staging */
  subjects?: ImportPayload['subjects'];
}

export function validateExternalIngestPayload(data: unknown): ExternalIngestPayload {
  if (!data || typeof data !== 'object') throw new Error('JSON invalide');
  const payload = data as ExternalIngestPayload;
  if (payload.version !== 1) throw new Error('Version d\'import externe non supportée (attendu: 1)');
  if (!payload.source?.name) throw new Error('Le champ source.name est obligatoire');
  const hasContent =
    (payload.exercises?.length ?? 0) > 0 ||
    (payload.collections?.length ?? 0) > 0 ||
    (payload.exams?.length ?? 0) > 0 ||
    (payload.subjects?.length ?? 0) > 0;
  if (!hasContent) throw new Error('Aucun exercice, collection ou examen à importer');
  return payload;
}

/** Normalize legacy ImportPayload into ExternalIngestPayload for staging. */
export function normalizeToExternalPayload(data: ImportPayload, title?: string): ExternalIngestPayload {
  const exercises: ImportExercisePayload[] = [...(data.exercises ?? [])];

  for (const sub of data.subjects ?? []) {
    for (const ch of sub.chapters ?? []) {
      for (const tp of ch.topics ?? []) {
        for (const co of tp.concepts ?? []) {
          for (const ex of co.exercises ?? []) {
            if (!ex.body) continue;
            exercises.push({
              ...ex,
              slug: ex.slug ?? `import-${co.slug}-${exercises.length + 1}`,
              subject_slug: sub.slug,
              concept_slug: co.slug,
              content_status: ex.content_status ?? 'unreviewed',
            });
          }
        }
      }
    }
  }

  return {
    version: 1,
    title: title ?? data.source?.name ?? 'Import externe',
    job_type: 'mixed',
    source: {
      name: data.source?.name ?? 'Import externe',
      type: data.source?.type ?? 'unknown',
      is_official: data.source?.is_official ?? false,
      verification_state: 'unknown',
      extraction_status: 'extracted',
    },
    exercises,
    collections: data.collections,
  };
}
