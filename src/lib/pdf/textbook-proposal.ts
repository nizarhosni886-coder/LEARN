/**
 * Propose curriculum tree from extracted PDF pages (shared CLI + admin wizard).
 */
import type { ImportPayload, ImportSubject } from '@/lib/import/schema';

export type TextbookTemplate =
  | 'chemistry'
  | 'language'
  | 'algo_theory'
  | 'web_lab'
  | 'database'
  | 'stem';

export interface TextbookProposalInput {
  fileName: string;
  pages: string[];
  ocrNeeded: boolean;
  template: TextbookTemplate;
  subjectSlug: string;
  subjectName: string;
  chapterDefs: Array<{ slug: string; name: string; manualStart: number }>;
  sourceDocument: string;
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48);
}

export function proposeCurriculumFromPdf(input: TextbookProposalInput): ImportPayload {
  const verification = input.ocrNeeded ? 'ocr_unverified' : 'structure_only';

  const subject: ImportSubject = {
    slug: input.subjectSlug,
    name: input.subjectName,
    description: `Import proposé depuis ${input.fileName}`,
    chapters: input.chapterDefs.map((ch, ci) => {
      const next = input.chapterDefs[ci + 1];
      const pageEnd = next ? next.manualStart - 1 : null;
      return {
        slug: ch.slug,
        name: ch.name,
        description: `Chapitre proposé — ${input.sourceDocument}, p. ${ch.manualStart}${pageEnd ? `–${pageEnd}` : '+'}`,
        sort_order: ci + 1,
        topics: [{
          slug: `${ch.slug}-topic`,
          name: ch.name,
          concepts: [{
            slug: slugify(ch.name) || `${ch.slug}-intro`,
            name: ch.name,
            description: `Concept proposé — vérification admin requise.`,
            lessons: [{
              slug: 'cours-principal',
              title: ch.name,
              summary: `Structure depuis ${input.fileName}`,
              blocks: [
                { block_type: 'heading', sort_order: 1, data: { text: ch.name, level: 2 } },
                {
                  block_type: 'explanation',
                  sort_order: 2,
                  data: { text: `Contenu proposé automatiquement. ${input.ocrNeeded ? '⚠ OCR non vérifié.' : 'Extraire le contenu pédagogique depuis le manuel.'}` },
                },
                {
                  block_type: 'source_reference',
                  sort_order: 3,
                  data: {
                    document: input.sourceDocument,
                    pages: pageEnd ? `pp. ${ch.manualStart}–${pageEnd}` : `p. ${ch.manualStart}+`,
                    verification_state: verification,
                  },
                },
              ],
            }],
          }],
        }],
      };
    }),
  };

  return {
    version: 1,
    source: {
      name: `Import PDF — ${input.fileName}`,
      type: 'textbook',
      is_official: false,
    },
    subjects: [subject],
  };
}

/** Detect chapter-like headings in page text. */
export function detectChapterHeadings(pages: string[]): Array<{ page: number; title: string }> {
  const hits: Array<{ page: number; title: string }> = [];
  for (let i = 0; i < pages.length; i++) {
    const t = pages[i] ?? '';
    const m = t.match(/(?:Chapitre|Chapter|CHAPITRE)\s+(\d+)[:\s\-–]+(.{4,60})/i);
    if (m) hits.push({ page: i + 1, title: m[2].trim() });
  }
  return hits;
}
