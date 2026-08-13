/**
 * Extract per-page text from official textbook PDFs for curriculum mapping.
 * Usage: node scripts/extract-pdf-outline.mjs [math|physics|both]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pdf from 'pdf-parse';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

const FILES = {
  math: path.join(root, 'Officel Math book.pdf'),
  physics: path.join(root, 'Officiel physics Book.pdf'),
};

async function extractPdf(label, filePath) {
  if (!fs.existsSync(filePath)) {
    console.error(`Missing: ${filePath}`);
    return null;
  }
  const buffer = fs.readFileSync(filePath);
  const pages = [];

  await pdf(buffer, {
    pagerender: (pageData) => {
      return pageData.getTextContent().then((tc) => {
        const text = tc.items.map((i) => i.str).join(' ').replace(/\s+/g, ' ').trim();
        pages[pageData.pageIndex] = text;
        return text;
      });
    },
  });

  return { label, filePath: path.basename(filePath), totalPages: pages.length, pages };
}

function findChapterHits(pages, patterns) {
  const hits = [];
  for (let i = 0; i < pages.length; i++) {
    const t = (pages[i] ?? '').toUpperCase();
    for (const p of patterns) {
      if (t.includes(p.toUpperCase())) {
        hits.push({ page: i + 1, pattern: p, snippet: (pages[i] ?? '').slice(0, 120) });
      }
    }
  }
  return hits;
}

const MATH_CHAPTERS = [
  'SUITES RÉELLES', 'SUITES REELLES', 'LIMITES DE FONCTIONS', 'CONTINUITÉ', 'CONTINUITE',
  'DÉRIVATION', 'DERIVATION', 'PRIMITIVES', 'ÉTUDE DE FONCTIONS', 'ETUDE DE FONCTIONS',
  'LOGARITHME NÉPÉRIEN', 'LOGARITHME NEPERIEN', 'FONCTIONS EXPONENTIELLES', 'CALCUL INTÉGRAL', 'CALCUL INTEGRAL',
];

const PHYSICS_CHAPTERS = [
  'CONDENSATEUR', 'DIPÔLE RC', 'DIPOLE RC', 'BOBINE', 'DIPÔLE RL', 'DIPOLE RL',
  'OSCILLATIONS ÉLECTRIQUES LIBRES', 'OSCILLATIONS ELECTRIQUES LIBRES',
  'OSCILLATIONS ÉLECTRIQUES ENTRETENUES', 'OSCILLATIONS FORCÉES', 'OSCILLATIONS FORCEES',
  'FILTRES', 'SIGNAUX NON SINUSOÏDAUX', 'CONVERSION DE SIGNAUX',
  'ONDES MÉCANIQUES', 'INTERACTIONS ONDE', 'TRANSMISSION DES SIGNAUX',
  'MODULATION', 'DÉMODULATION', 'DEMODULATION',
];

async function main() {
  const which = process.argv[2] ?? 'both';
  const outDir = path.join(root, 'content', 'pdf-extract');
  fs.mkdirSync(outDir, { recursive: true });

  for (const key of which === 'both' ? ['math', 'physics'] : [which]) {
    const result = await extractPdf(key, FILES[key]);
    if (!result) continue;

    const outFile = path.join(outDir, `${key}-pages.json`);
    fs.writeFileSync(outFile, JSON.stringify(result, null, 0));

    const patterns = key === 'math' ? MATH_CHAPTERS : PHYSICS_CHAPTERS;
    const hits = findChapterHits(result.pages, patterns);
    const outlineFile = path.join(outDir, `${key}-chapter-hits.json`);
    fs.writeFileSync(outlineFile, JSON.stringify(hits, null, 2));

    console.log(`${key}: ${result.totalPages} pages → ${outFile}`);
    console.log(`  chapter hits: ${hits.length} → ${outlineFile}`);
    // First page sample
    console.log(`  page 1 preview: ${(result.pages[0] ?? '').slice(0, 200)}`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
