/**
 * Extract per-page text from textbook PDFs for curriculum mapping.
 * Usage: node scripts/extract-pdf-outline.cjs [math|physics|chimie|programation|idk|database|all|...]
 */
const fs = require('node:fs');
const path = require('node:path');
const pdf = require('pdf-parse');

const root = path.join(__dirname, '..');
const crypto = require('node:crypto');

const PHYSICS_CANDIDATES = ['physicsbook.pdf', 'Officiel physics Book.pdf', 'Physique book.pdf'];

function resolvePhysicsPdf() {
  for (const name of PHYSICS_CANDIDATES) {
    const filePath = path.join(root, name);
    if (fs.existsSync(filePath)) return filePath;
  }
  return null;
}

function md5(filePath) {
  return crypto.createHash('md5').update(fs.readFileSync(filePath)).digest('hex');
}

/** All known PDFs — see docs/BOOK-INVENTORY.md */
const PDF_CATALOG = {
  math: { file: 'Officel Math book.pdf', patterns: ['SUITES', 'LIMITES', 'CONTINUITÉ', 'DÉRIVATION', 'CALCUL INTÉGRAL'], subjectSlug: 'mathematiques' },
  physics: { file: null, resolve: resolvePhysicsPdf, patterns: ['CONDENSATEUR', 'DIPÔLE RC', 'ONDES', 'MODULATION'], subjectSlug: 'physique' },
  chimie: { file: 'chimie.pdf', patterns: ['QUANTITE DE MATIERE', 'ELECTROLYSE', 'ALCOOLS', 'CHIMIE ORGANIQUE'], subjectSlug: 'chimie' },
  programation: { file: 'programation.pdf', patterns: ['Chapitre 1', 'RECURSIV', 'TRI', 'ENREGISTREMENT'], subjectSlug: 'informatique-algorithmique' },
  idk: { file: 'idk.pdf', patterns: ['HTML', 'JavaScript', 'CSS', 'PHP', 'Base de donné'], subjectSlug: 'informatique-web' },
  database: { file: 'Database.pdf', patterns: ['SQL', 'RELATIONNEL', 'BASE DE DONN'], subjectSlug: 'informatique-bdd' },
  french: { file: 'french.pdf', patterns: ['FRANÇAIS', 'COMPREHENSION', 'GRAMMAIRE'], subjectSlug: 'francais' },
  english: { file: 'english.pdf', patterns: ['ENGLISH', 'GRAMMAR', 'READING'], subjectSlug: 'anglais' },
  arabe: { file: 'arabe.pdf', patterns: ['ARABE', 'ال'], subjectSlug: 'arabe' },
  german: { file: 'german.pdf', patterns: ['DEUTSCH', 'GRAMMATIK'], subjectSlug: 'allemand' },
  germanPart2: { file: 'germanPart2.pdf', patterns: ['DEUTSCH', 'GRAMMATIK', 'KAPITEL'], subjectSlug: 'allemand' },
};

/** Subject slug hint for ingest wizard */
const SUBJECT_SLUG_BY_KEY = Object.fromEntries(
  Object.entries(PDF_CATALOG).map(([k, v]) => [k, v.subjectSlug ?? null]),
);

async function extractPdf(label, filePath) {
  if (!filePath || !fs.existsSync(filePath)) {
    console.error(`Missing: ${filePath ?? label}`);
    return null;
  }
  const buffer = fs.readFileSync(filePath);
  const pages = [];

  await pdf(buffer, {
    pagerender: (pageData) =>
      pageData.getTextContent().then((tc) => {
        const text = tc.items.map((i) => i.str).join(' ').replace(/\s+/g, ' ').trim();
        pages[pageData.pageIndex] = text;
        return text;
      }),
  });

  const textPages = pages.filter((p) => p && p.length > 20).length;
  return {
    label,
    filePath: path.basename(filePath),
    totalPages: pages.length,
    textExtractablePages: textPages,
    ocrNeeded: textPages < pages.length * 0.1,
    pages,
  };
}

function findChapterHits(pages, patterns) {
  const hits = [];
  for (let i = 0; i < pages.length; i++) {
    const t = (pages[i] ?? '').toUpperCase();
    for (const p of patterns) {
      if (t.includes(p.toUpperCase())) {
        hits.push({ page: i + 1, pattern: p, snippet: (pages[i] ?? '').slice(0, 160) });
      }
    }
  }
  return hits;
}

async function main() {
  const which = process.argv[2] ?? 'all';
  const keys = which === 'all' ? Object.keys(PDF_CATALOG) : which.split(',').map((s) => s.trim());
  const outDir = path.join(root, 'content', 'pdf-extract');
  fs.mkdirSync(outDir, { recursive: true });

  for (const key of keys) {
    const entry = PDF_CATALOG[key];
    if (!entry) {
      console.error(`Unknown key: ${key}`);
      continue;
    }
    const filePath = entry.resolve ? entry.resolve() : path.join(root, entry.file);
    if (key === 'physics' && filePath && fs.existsSync(path.join(root, 'Officel Math book.pdf'))) {
      if (md5(filePath) === md5(path.join(root, 'Officel Math book.pdf'))) {
        console.error('Physics PDF identical to math — skipped');
        continue;
      }
    }
    const result = await extractPdf(key, filePath);
    if (!result) continue;

    fs.writeFileSync(
      path.join(outDir, `${key}-pages.json`),
      JSON.stringify({
        label: result.label,
        filePath: result.filePath,
        totalPages: result.totalPages,
        textExtractablePages: result.textExtractablePages,
        ocrNeeded: result.ocrNeeded,
        pages: result.pages,
      }),
    );

    const hits = findChapterHits(result.pages, entry.patterns);
    fs.writeFileSync(path.join(outDir, `${key}-chapter-hits.json`), JSON.stringify(hits, null, 2));

    console.log(`${key}: ${result.totalPages} pages (${result.textExtractablePages} with text${result.ocrNeeded ? ', OCR likely needed' : ''})`);
    console.log(`  hits: ${hits.length}`);
    console.log(`  p1: ${(result.pages[0] ?? result.pages[1] ?? '').slice(0, 200)}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
