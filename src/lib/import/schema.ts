export interface ImportExercise {
  slug?: string;
  question_type: string;
  difficulty: number;
  body: string;
  config?: Record<string, unknown>;
  solution?: string;
  solution_steps?: string[];
  hints?: string[];
  common_mistakes?: string[];
  tags?: string[];
  estimated_seconds?: number;
  is_demo?: boolean;
  content_status?: 'unreviewed' | 'reviewed' | 'approved' | 'rejected' | 'archived';
  source_type?: string;
  verification_state?: string;
  original_title?: string;
  original_url?: string;
  document_page?: string;
  author?: string;
  source_id?: string;
  source_year?: number;
  bac_status?: string;
}

/** Standalone exercise with slug references for import. */
export interface ImportExercisePayload extends ImportExercise {
  slug: string;
  subject_slug: string;
  concept_slug: string;
}

export interface ImportCollectionItem {
  exercise_slug: string;
  label?: string;
  part_group?: string;
  sort_order: number;
}

export interface ImportCollection {
  slug: string;
  subject_slug: string;
  title: string;
  description?: string;
  source_type?: string;
  source_year?: number;
  author?: string;
  intended_duration_minutes?: number;
  difficulty?: number;
  chapter_slugs?: string[];
  concept_slugs?: string[];
  tags?: string[];
  content_status?: 'unreviewed' | 'reviewed' | 'approved' | 'rejected' | 'archived';
  items: ImportCollectionItem[];
}

export interface ImportLessonBlock {
  block_type: string;
  sort_order: number;
  data: Record<string, unknown>;
  is_demo?: boolean;
  content_status?: 'draft' | 'pending_review' | 'approved' | 'archived';
}

export interface ImportLesson {
  slug: string;
  title: string;
  summary?: string;
  estimated_minutes?: number;
  is_demo?: boolean;
  content_status?: 'draft' | 'pending_review' | 'approved' | 'archived';
  source_document?: string;
  source_pages?: string;
  blocks?: ImportLessonBlock[];
}

export interface ImportConcept {
  slug: string;
  name: string;
  description?: string;
  is_demo?: boolean;
  sort_order?: number;
  recognition_guide?: string;
  bac_application?: string;
  source_document?: string;
  source_pages?: string;
  prerequisite_concept_slugs?: string[];
  skills?: Array<{ slug: string; name: string; description?: string }>;
  lessons?: ImportLesson[];
  exercises?: ImportExercise[];
}

export interface ImportTopic {
  slug: string;
  name: string;
  description?: string;
  is_demo?: boolean;
  sort_order?: number;
  concepts?: ImportConcept[];
}

export interface ImportChapter {
  slug: string;
  name: string;
  description?: string;
  is_demo?: boolean;
  sort_order?: number;
  prerequisites_text?: string;
  prerequisite_chapter_slugs?: string[];
  topics?: ImportTopic[];
}

export interface ImportSubject {
  slug: string;
  name: string;
  description?: string;
  color?: string;
  is_demo?: boolean;
  sort_order?: number;
  subject_family?: string;
  pedagogical_mode?: string;
  content_locale?: string;
  assessment_modes?: string[];
  supported_exercise_types?: string[];
  supported_block_types?: string[];
  practical_environment?: string | null;
  metadata?: Record<string, unknown>;
  chapters?: ImportChapter[];
}

export interface ImportPayload {
  version: 1;
  source?: { name: string; type?: string; is_official?: boolean };
  subjects?: ImportSubject[];
  exercises?: ImportExercisePayload[];
  collections?: ImportCollection[];
}

export function validateImportPayload(data: unknown): ImportPayload {
  if (!data || typeof data !== 'object') throw new Error('JSON invalide');
  const payload = data as ImportPayload;
  if (payload.version !== 1) throw new Error('Version d\'import non supportée (attendu: 1)');
  return payload;
}
