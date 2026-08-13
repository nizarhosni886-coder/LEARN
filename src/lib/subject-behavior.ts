import type { Subject, Profile } from '@/types';
import {
  SUBJECT_REGISTRY_BY_SLUG,
  FAMILY_LABELS,
  type SubjectFamily,
  type SubjectMeta,
  type ContentLocale,
} from '@/lib/subject-registry';

export function getSubjectMeta(subject: Pick<Subject, 'slug'> | string): SubjectMeta | null {
  const slug = typeof subject === 'string' ? subject : subject.slug;
  return SUBJECT_REGISTRY_BY_SLUG[slug] ?? null;
}

export function getSubjectFamily(subject: Pick<Subject, 'slug'> | string): SubjectFamily {
  return getSubjectMeta(subject)?.family ?? 'stem';
}

export function getContentLocale(subject: Pick<Subject, 'slug' | 'content_locale'>): ContentLocale {
  if ('content_locale' in subject && subject.content_locale) {
    return subject.content_locale as ContentLocale;
  }
  return getSubjectMeta(subject)?.contentLocale ?? 'fr';
}

/** UI locale vs educational content locale — configured in Settings (Phase K). */
export function getEffectiveContentLocale(
  subject: Pick<Subject, 'slug' | 'content_locale'>,
  profile?: Pick<Profile, 'content_locale_override'> | null,
): ContentLocale {
  if (profile?.content_locale_override) return profile.content_locale_override as ContentLocale;
  return getContentLocale(subject);
}

export function mergeSubjectWithRegistry(subject: Subject): Subject & { meta: SubjectMeta | null } {
  return { ...subject, meta: getSubjectMeta(subject) };
}

export function groupSubjectsByFamily(subjects: Subject[]): Record<SubjectFamily, Subject[]> {
  const groups: Record<SubjectFamily, Subject[]> = { stem: [], tic: [], language: [] };
  for (const s of subjects) {
    const family = getSubjectFamily(s);
    groups[family].push(s);
  }
  for (const key of Object.keys(groups) as SubjectFamily[]) {
    groups[key].sort((a, b) => {
      const ma = getSubjectMeta(a)?.sortOrder ?? a.sort_order;
      const mb = getSubjectMeta(b)?.sortOrder ?? b.sort_order;
      return ma - mb;
    });
  }
  return groups;
}

export function familyLabel(family: SubjectFamily): string {
  return FAMILY_LABELS[family];
}

export function isCodeExerciseType(questionType: string): boolean {
  return ['write_code', 'debug_code', 'predict_output', 'complete_code', 'refactor_code'].includes(questionType);
}

export function subjectImportRow(meta: SubjectMeta, extra?: Partial<Subject>) {
  return {
    slug: meta.slug,
    name: meta.name,
    description: meta.description,
    color: meta.color,
    sort_order: meta.sortOrder,
    subject_family: meta.family,
    pedagogical_mode: meta.pedagogicalMode,
    content_locale: meta.contentLocale,
    assessment_modes: meta.assessmentModes,
    supported_exercise_types: meta.supportedExerciseTypes,
    supported_block_types: meta.supportedBlockTypes,
    practical_environment: meta.practicalEnvironment ?? null,
    is_demo: false,
    is_active: true,
    ...extra,
  };
}
