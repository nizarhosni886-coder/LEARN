/**
 * Heuristic parser: PDF page text → language pedagogy fields per chapter concept.
 */
const fs = require('node:fs');
const path = require('node:path');

const CHAPTER_RANGES = {
  comprehension: { start: 0, end: 0.25 },
  grammaire: { start: 0.25, end: 0.5 },
  expression: { start: 0.5, end: 0.75 },
  bac: { start: 0.75, end: 1 },
};

const GRAMMAR_KEYWORDS = [
  /règle/gi, /grammar/gi, /grammaire/gi, /قاعدة/gi, /Regel/gi, /правило/gi,
];
const WRITING_KEYWORDS = [
  /sujet/gi, /expression/gi, /essay/gi, /rédaction/gi, /writing/gi, /تعبير/gi, /Aufsatz/gi, /сочинение/gi,
];
const VOCAB_PATTERNS = [
  /^(.{2,40})\s*[:\u2014—\-–]\s*(.{5,120})$/m,
  /^(\d+[\.\)])\s*(.{2,40})\s*[:\u2014—\-–]\s*(.{5,120})$/m,
];

function slicePages(pages, startRatio, endRatio) {
  const total = pages.length;
  const start = Math.floor(total * startRatio);
  const end = Math.max(start + 1, Math.ceil(total * endRatio));
  return pages.slice(start, end).join('\n\n');
}

function longestParagraph(text, minLen = 120) {
  const paras = text
    .split(/\n{2,}|(?<=[.!?؟。])\s+(?=[A-ZÀÁÂÄÈÉÊËÌÍÎÏÒÓÔÖÙÚÛÜÇА-Я])/)
    .map((p) => p.replace(/\s+/g, ' ').trim())
    .filter((p) => p.length >= minLen && !/^chapitre|^chapter|^kapitel|^الفصل/i.test(p));
  if (!paras.length) return text.slice(0, 600).trim();
  return paras.sort((a, b) => b.length - a.length)[0];
}

function extractVocabulary(text, limit = 8) {
  const items = [];
  const lines = text.split(/\n/);
  for (const line of lines) {
    for (const pat of VOCAB_PATTERNS) {
      const m = line.trim().match(pat);
      if (m) {
        const term = (m[2] ?? m[1]).replace(/^\d+[\.\)]\s*/, '').trim();
        const definition = (m[3] ?? m[2]).trim();
        if (term.length >= 2 && definition.length >= 5) {
          items.push({ term, definition });
        }
      }
    }
    if (items.length >= limit) break;
  }
  return items.slice(0, limit);
}

function sectionAfterKeywords(text, keywords, maxLen = 400) {
  for (const kw of keywords) {
    const m = text.match(new RegExp(`${kw.source}[\\s:—\\-]*(.{40,${maxLen}})`, 'is'));
    if (m) return m[1].replace(/\s+/g, ' ').trim();
  }
  return null;
}

function introParagraphs(text, count = 2) {
  const paras = text
    .split(/\n{2,}/)
    .map((p) => p.replace(/\s+/g, ' ').trim())
    .filter((p) => p.length > 40);
  return paras.slice(0, count).join('\n\n');
}

function synthesisFromText(text, count = 4) {
  const headings = [];
  const re = /^(?:\d+[\.\)]\s*)?([A-ZÀÁÂÄÈÉÊËÌÍÎÏÒÓÔÖÙÚÛÜÇ][^\n.]{8,60})/gm;
  let m;
  while ((m = re.exec(text)) && headings.length < count) {
    headings.push(m[1].trim());
  }
  if (headings.length >= 2) return headings.slice(0, count);
  return text
    .split(/[.!?؟]/)
    .map((s) => s.trim())
    .filter((s) => s.length > 20 && s.length < 100)
    .slice(0, count);
}

/**
 * @param {string[]} pages
 * @param {object} localeConfig patterns from curriculum-map-defs
 */
function parseLanguagePedagogy(pages, localeConfig = {}) {
  const result = {};
  const tracks = ['comprehension', 'grammaire', 'expression', 'bac'];

  for (const track of tracks) {
    const range = localeConfig.chapterRanges?.[track] ?? CHAPTER_RANGES[track];
    const chunk = slicePages(pages, range.start, range.end);
    const thin = chunk.replace(/\s+/g, ' ').trim().length < 80;

    const bases = {
      intro: introParagraphs(chunk, 2) || localeConfig.fallbackIntro?.[track] || '',
      conceptual: introParagraphs(chunk, 3) || '',
      formal: localeConfig.bacFormat?.[track] || '',
      vocabulary: extractVocabulary(chunk),
      readingPassage:
        track === 'comprehension' || track === 'bac'
          ? {
              title: localeConfig.passageTitles?.[track] ?? 'Texte',
              text: longestParagraph(chunk),
            }
          : undefined,
      grammarRule:
        track === 'grammaire' || track === 'bac'
          ? {
              title: localeConfig.grammarTitles?.[track] ?? 'Règle',
              rule: sectionAfterKeywords(chunk, GRAMMAR_KEYWORDS) ?? longestParagraph(chunk, 60),
              examples: extractVocabulary(chunk, 3).map((v) => `${v.term} — ${v.definition}`),
            }
          : undefined,
      writingPrompt:
        track === 'expression' || track === 'bac'
          ? {
              title: localeConfig.writingTitles?.[track] ?? 'Sujet',
              prompt: sectionAfterKeywords(chunk, WRITING_KEYWORDS) ?? longestParagraph(chunk, 80),
            }
          : undefined,
      synthesis: synthesisFromText(chunk),
      sourcePages: localeConfig.sourcePages?.[track],
      verificationState: thin ? 'structure_only' : 'manual',
    };

    result[`${track}-bases`] = bases;
    result[`${track}-exercices`] = {
      intro: localeConfig.exerciseIntro?.[track] ?? `Exercices — ${track}`,
      conceptual: chunk.slice(0, 200).trim() || bases.intro,
      formal: '',
      synthesis: bases.synthesis?.slice(0, 3) ?? [],
      sourcePages: bases.sourcePages,
      verificationState: bases.verificationState,
    };
  }

  return result;
}

function loadPagesJson(langKey, root) {
  const extractDir = path.join(root, 'content', 'pdf-extract');
  const candidates = [
    path.join(extractDir, `${langKey}-pages.json`),
    path.join(extractDir, `${langKey}.json`),
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) {
      const data = JSON.parse(fs.readFileSync(p, 'utf8'));
      return data.pages ?? data;
    }
  }
  return null;
}

function mergeGermanPages(root) {
  const p1 = loadPagesJson('german', root);
  const p2 = loadPagesJson('germanPart2', root);
  if (p1 && p2) return [...p1, ...p2];
  return p1 ?? p2;
}

module.exports = {
  parseLanguagePedagogy,
  loadPagesJson,
  mergeGermanPages,
  longestParagraph,
  extractVocabulary,
};
