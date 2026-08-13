/** Curriculum reference maps extracted from official textbook PDFs (not full text). */

export interface SourceDocumentRef {
  id: string;
  title: string;
  authors?: string[];
  publisher?: string;
  totalPdfPages?: number;
  fileName: string;
  status?: string;
  note?: string;
}

export interface ReferenceSection {
  name: string;
  sourcePages?: string;
}

export interface ReferenceChapter {
  slug: string;
  name: string;
  sourceDocument: string;
  manualPageStart: number | null;
  manualPageEnd: number | null;
  pdfPageStart?: number | null;
  pdfPageEnd?: number | null;
  sections?: ReferenceSection[];
  keyTerms?: string[];
  extractionNotes?: string[];
}

export interface CurriculumReferenceMap {
  sourceDocument: SourceDocumentRef;
  chapters: ReferenceChapter[];
  gapAnalysis?: { gaps: Array<{ chapter: string; type: string; item: string; sourcePages?: string }> };
  generatedAt?: string;
}

export const MATH_SOURCE_DOC = 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)';
export const PHYSICS_SOURCE_DOC = 'Manuel officiel — Physique 4ème SI (CNP, Tunisie)';

export function manualPageRange(start: number | null, end: number | null): string | undefined {
  if (start == null) return undefined;
  if (end == null) return `Manuel officiel, p. ${start} et suiv.`;
  return `Manuel officiel, pp. ${start}–${end}`;
}

export function getReferenceChapter(
  map: CurriculumReferenceMap,
  slug: string,
): ReferenceChapter | undefined {
  return map.chapters.find((c) => c.slug === slug);
}
