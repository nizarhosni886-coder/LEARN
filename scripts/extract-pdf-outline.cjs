/**
 * Extract per-page text from official textbook PDFs for curriculum mapping.
 * Usage: node scripts/extract-pdf-outline.cjs [math|physics|both]
 */
const fs = require('node:fs');
const path = require('node:path');
const pdf = require('pdf-parse');

const root = path.join(__dirname, '..');
const crypto = require('node:crypto');

const PHYSICS_CANDIDATES = [
  'physicsbook.pdf',
  'Officiel physics Book.pdf',
  'Physique book.pdf',
];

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

const FILES = {
  math: path.join(root, 'Officel Math book.pdf'),
  get physics() {
    return resolvePhysicsPdf();
  },
};

async function extractPdf(label, filePath) {
  if (!fs.existsSync(filePath)) {
    console.error(`Missing: ${filePath}`);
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

  return { label, filePath: path.basename(filePath), totalPages: pages.length, pages };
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

const MATH_CHAPTERS = [
  'SUITES RÉELLES', 'SUITES REELLES', 'LIMITES DE FONCTIONS', 'CONTINUITÉ', 'CONTINUITÉ',
  'DÉRIVATION', 'PRIMITIVES', 'ÉTUDE DE FONCTIONS', 'LOGARITHME NÉPÉRIEN', 'FONCTIONS EXPONENTIELLES',
  'CALCUL INTÉGRAL',
];

const PHYSICS_CHAPTERS = [
  'LE CONDENSATEUR', 'DIPÔLE RC', 'LA BOBINE', 'DIPÔLE RL',
  'OSCILLATIONS ÉLECTRIQUES LIBRES', 'OSCILLATIONS ÉLECTRIQUES ENTRETENUES',
  'OSCILLATIONS FORCÉES', 'GÉNÉRALITÉS SUR LES FILTRES', 'EXEMPLES DE FILTRES',
  'PRODUCTION DE SIGNAUX NON SINUSOÏDAUX', 'CONVERSION DE SIGNAUX',
  'ONDES MÉCANIQUES PROGRESSIVES', 'INTERACTIONS ONDE-MATIÈRE',
  'TRANSMISSION DES SIGNAUX', 'MODULATION ET DÉMODULATION',
];

async function main() {
  const which = process.argv[2] ?? 'both';
  const outDir = path.join(root, 'content', 'pdf-extract');
  fs.mkdirSync(outDir, { recursive: true });

  for (const key of which === 'both' ? ['math', 'physics'] : [which]) {
    const filePath = key === 'physics' ? FILES.physics : FILES[key];
    if (!filePath) {
      console.error(`Missing physics PDF (tried: ${PHYSICS_CANDIDATES.join(', ')})`);
      continue;
    }
    if (key === 'physics' && fs.existsSync(FILES.math)) {
      const same = md5(filePath) === md5(FILES.math);
      if (same) {
        console.error(`Physics PDF is identical to math (${path.basename(filePath)}). Use physicsbook.pdf from Drive.`);
        continue;
      }
    }
    const result = await extractPdf(key, filePath);
    if (!result) continue;

    const outFile = path.join(outDir, `${key}-pages.json`);
    fs.writeFileSync(outFile, JSON.stringify({ label: result.label, filePath: result.filePath, totalPages: result.totalPages, pages: result.pages }));

    const patterns = key === 'math' ? MATH_CHAPTERS : PHYSICS_CHAPTERS;
    const hits = findChapterHits(result.pages, patterns);
    fs.writeFileSync(path.join(outDir, `${key}-chapter-hits.json`), JSON.stringify(hits, null, 2));

    console.log(`${key}: ${result.totalPages} pages`);
    console.log(`  hits: ${hits.length}`);
    console.log(`  p1: ${(result.pages[0] ?? '').slice(0, 250)}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
