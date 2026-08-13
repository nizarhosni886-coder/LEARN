/**
 * Build structured curriculum map from extracted PDF pages.
 * Usage: node scripts/build-curriculum-map.cjs
 */
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const extractDir = path.join(root, 'content', 'pdf-extract');
const refDir = path.join(root, 'content', 'reference');
fs.mkdirSync(refDir, { recursive: true });

const MATH_CHAPTER_NAMES = [
  'SUITES RÉELLES',
  'LIMITES DE FONCTIONS',
  'CONTINUITÉ',
  'DÉRIVATION – PRIMITIVES',
  'ÉTUDE DE FONCTIONS',
  'LOGARITHME NÉPÉRIEN',
  'FONCTIONS EXPONENTIELLES',
  'CALCUL INTÉGRAL',
];

const MATH_CHAPTER_SLUGS = [
  'suites-reelles',
  'limites-fonctions',
  'continuite',
  'derivation-primitives',
  'etude-de-fonctions',
  'logarithme-neperien',
  'fonctions-exponentielles',
  'calcul-integral',
];

/** Printed manual page numbers from sommaire (page 4 of PDF). */
const MATH_MANUAL_START_PAGES = [26, 47, 65, 87, 109, 131, 164, 189];

const PHYSICS_CHAPTER_NAMES = [
  'LE CONDENSATEUR — LE DIPÔLE RC',
  'LA BOBINE — LE DIPÔLE RL',
  'OSCILLATIONS ÉLECTRIQUES LIBRES',
  'OSCILLATIONS ÉLECTRIQUES ENTRETENUES',
  'OSCILLATIONS FORCÉES EN RÉGIME SINUSOÏDAL',
  'GÉNÉRALITÉS SUR LES FILTRES',
  'EXEMPLES DE FILTRES',
  'PRODUCTION DE SIGNAUX NON SINUSOÏDAUX',
  'CONVERSION DE SIGNAUX',
  'ONDES MÉCANIQUES PROGRESSIVES',
  'INTERACTIONS ONDE-MATIÈRE',
  'GÉNÉRALITÉS SUR LA TRANSMISSION DES SIGNAUX',
  'MODULATION ET DÉMODULATION DES SIGNAUX',
];

const PHYSICS_CHAPTER_SLUGS = [
  'condensateur-dipole-rc',
  'bobine-dipole-rl',
  'oscillations-electriques-libres',
  'oscillations-electriques-entretenues',
  'oscillations-forcees-sinusoidal',
  'generalites-filtres',
  'exemples-filtres',
  'production-signaux-non-sinusoidaux',
  'conversion-signaux',
  'ondes-mecaniques-progressives',
  'interactions-onde-matiere',
  'transmission-signaux',
  'modulation-demodulation',
];

/** Manual page numbers at chapter openings (CNP Physique 4ème SI). PDF pages align 1:1. */
const PHYSICS_MANUAL_START_PAGES = [11, 43, 79, 111, 131, 159, 175, 221, 249, 283, 309, 349, 366];

function detectChapterStarts(pages) {
  const starts = [];
  for (let i = 0; i < pages.length; i++) {
    const t = pages[i] ?? '';
    const m = t.match(/Chapitre\s+(\d+)\s*:\s*([^\.]+)/i);
    if (m) {
      const num = parseInt(m[1], 10);
      if (num >= 1 && num <= 8 && !starts.find((s) => s.num === num)) {
        starts.push({ num, pdfPage: i + 1, title: m[2].trim() });
      }
    }
  }
  return starts.sort((a, b) => a.num - b.num);
}

function detectSections(pages, fromPdf, toPdf) {
  const sections = [];
  const seen = new Set();
  for (let i = fromPdf - 1; i < Math.min(toPdf, pages.length); i++) {
    const t = pages[i] ?? '';
    const matches = t.matchAll(/\b(I{1,3}|IV|V|VI|VII|VIII|IX|X)\.\s+([A-Za-zÀ-ÿ\s\-–—']{4,60})/g);
    for (const m of matches) {
      const name = m[2].trim().replace(/\s+/g, ' ');
      const key = `${m[1]}.${name.slice(0, 30)}`;
      if (!seen.has(key) && name.length > 3) {
        seen.add(key);
        sections.push({ roman: m[1], name, pdfPage: i + 1 });
      }
    }
  }
  return sections.slice(0, 12);
}

function extractKeyTerms(pages, fromPdf, toPdf) {
  const text = pages.slice(fromPdf - 1, toPdf).join(' ');
  const terms = [];
  const patterns = [
    /Définition[s]?/gi,
    /Théorème/gi,
    /Propriété/gi,
    /Activité \d+/gi,
    /Remarque[s]?/gi,
    /suite arithmétique/gi,
    /suite géométrique/gi,
    /monotone/gi,
    /convergent/gi,
    /limite/gi,
    /dérivée/gi,
    /primitive/gi,
    /continu/gi,
    /logarithme/gi,
    /exponentielle/gi,
    /intégrale/gi,
  ];
  for (const p of patterns) {
    if (p.test(text)) terms.push(p.source.replace(/\\b|\\/gi, '').replace(/\[.*\]/g, ''));
  }
  return [...new Set(terms.map((t) => t.replace(/\\/g, '')))];
}

function buildMathMap(pages) {
  const chapterStarts = detectChapterStarts(pages);
  const chapters = [];

  for (let i = 0; i < 8; i++) {
    const start = chapterStarts.find((c) => c.num === i + 1);
    const next = chapterStarts.find((c) => c.num === i + 2);
    const pdfStart = start?.pdfPage ?? (i === 0 ? 6 : null);
    const pdfEnd = next ? next.pdfPage - 1 : pages.length;

    const sections = pdfStart ? detectSections(pages, pdfStart, pdfEnd) : [];
    const keyTerms = pdfStart ? extractKeyTerms(pages, pdfStart, pdfEnd) : [];

    chapters.push({
      slug: MATH_CHAPTER_SLUGS[i],
      name: MATH_CHAPTER_NAMES[i],
      sourceDocument: 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)',
      manualPageStart: MATH_MANUAL_START_PAGES[i],
      manualPageEnd: i < 7 ? MATH_MANUAL_START_PAGES[i + 1] - 1 : null,
      pdfPageStart: pdfStart,
      pdfPageEnd: pdfEnd,
      sections: sections.map((s) => ({
        name: s.name,
        sourcePages: s.pdfPage ? `p. PDF ${s.pdfPage}` : undefined,
      })),
      keyTerms,
      extractionNotes: start ? [] : ['Début de chapitre non détecté automatiquement — vérifier manuellement.'],
    });
  }

  return {
    sourceDocument: {
      id: 'manual-math-4si-cnp',
      title: 'Mathématiques — 4ème année SI',
      authors: ['Mahfoudh BRAHIM', 'Mohamed Nacer SOUIBKI', 'Mounir BEN MANSOUR', 'Mohamed DGA'],
      publisher: 'Centre National Pédagogique — Tunisie',
      totalPdfPages: pages.length,
      fileName: 'Officel Math book.pdf',
    },
    chapters,
    generatedAt: new Date().toISOString(),
  };
}

function extractPhysicsKeyTerms(pages, fromPdf, toPdf) {
  const text = pages.slice(fromPdf - 1, toPdf).join(' ');
  const patterns = [
    /Définition[s]?/gi,
    /Manipulation/gi,
    /Activité/gi,
    /condensateur/gi,
    /bobine/gi,
    /oscillation/gi,
    /filtre/gi,
    /onde/gi,
    /modulation/gi,
    /CAN|CNA/gi,
    /impédance/gi,
    /résonance/gi,
  ];
  const terms = [];
  for (const p of patterns) {
    if (p.test(text)) terms.push(p.source.replace(/\\b|\\/gi, '').replace(/\[.*\]/g, ''));
  }
  return [...new Set(terms.map((t) => t.replace(/\\/g, '')))];
}

function buildPhysicsMap(pages, fileName) {
  const chapters = [];

  for (let i = 0; i < PHYSICS_CHAPTER_SLUGS.length; i++) {
    const manualStart = PHYSICS_MANUAL_START_PAGES[i];
    const manualEnd = i < PHYSICS_CHAPTER_SLUGS.length - 1 ? PHYSICS_MANUAL_START_PAGES[i + 1] - 1 : null;
    const pdfStart = manualStart;
    const pdfEnd = manualEnd ?? pages.length;

    const sections = detectSections(pages, pdfStart, pdfEnd);
    const keyTerms = extractPhysicsKeyTerms(pages, pdfStart, pdfEnd);

    chapters.push({
      slug: PHYSICS_CHAPTER_SLUGS[i],
      name: PHYSICS_CHAPTER_NAMES[i],
      sourceDocument: 'Manuel officiel — Physique 4ème SI (CNP, Tunisie)',
      manualPageStart: manualStart,
      manualPageEnd: manualEnd,
      pdfPageStart: pdfStart,
      pdfPageEnd: pdfEnd,
      sections: sections.map((s) => ({
        name: s.name,
        sourcePages: s.pdfPage ? `p. PDF ${s.pdfPage}` : undefined,
      })),
      keyTerms,
      extractionNotes: [],
    });
  }

  return {
    sourceDocument: {
      id: 'manual-physics-4si-cnp',
      title: 'Physique — 4ème année SI',
      authors: ['Abdelhamid BAATOUT'],
      publisher: 'Centre National Pédagogique — Tunisie',
      totalPdfPages: pages.length,
      fileName,
    },
    chapters,
    generatedAt: new Date().toISOString(),
  };
}

function compareWithExisting(map) {
  const existingSlugs = new Set(MATH_CHAPTER_SLUGS);
  const gaps = [];

  // Chapter 1 PDF sections vs app topics
  const ch1 = map.chapters[0];
  const pdfSections = ch1.sections.map((s) => s.name.toLowerCase());
  const appTopics = ['notion-suite', 'suites-classiques', 'monotonie-convergence'];
  const expectedFromPdf = [
    'généralités',
    'opérations sur les limites',
    'convergence de suites monotones',
    'suites et fonctions',
  ];

  for (const exp of expectedFromPdf) {
    if (!pdfSections.some((s) => s.includes(exp.slice(0, 8)))) {
      gaps.push({ chapter: ch1.slug, type: 'missing_topic_alignment', item: exp });
    }
  }

  if (!appTopics.includes('suites-et-fonctions')) {
    gaps.push({
      chapter: 'suites-reelles',
      type: 'missing_concept',
      item: 'Suites et fonctions (lien limite suite / limite fonction)',
      sourcePages: `Manuel p. ${ch1.manualPageStart}–${ch1.manualPageEnd}`,
    });
  }

  return { existingSlugs, gaps, appTopicCount: appTopics.length, pdfSectionCount: pdfSections.length };
}

const mathPages = JSON.parse(fs.readFileSync(path.join(extractDir, 'math-pages.json'), 'utf8'));
const mathMap = buildMathMap(mathPages.pages);
mathMap.gapAnalysis = compareWithExisting(mathMap);

fs.writeFileSync(path.join(refDir, 'math-curriculum-map.json'), JSON.stringify(mathMap, null, 2));

const physicsExtractPath = path.join(extractDir, 'physics-pages.json');
let physicsMap;
if (fs.existsSync(physicsExtractPath)) {
  const physicsPages = JSON.parse(fs.readFileSync(physicsExtractPath, 'utf8'));
  physicsMap = buildPhysicsMap(physicsPages.pages, physicsPages.filePath);
} else {
  console.warn('Missing physics-pages.json — run: npm run pdf:extract -- physics');
  physicsMap = buildPhysicsMap([], 'physicsbook.pdf');
  physicsMap.sourceDocument.status = 'missing_extract';
}
fs.writeFileSync(path.join(refDir, 'physics-curriculum-map.json'), JSON.stringify(physicsMap, null, 2));

const srcRefDir = path.join(root, 'src', 'content', 'reference');
fs.mkdirSync(srcRefDir, { recursive: true });
fs.copyFileSync(path.join(refDir, 'math-curriculum-map.json'), path.join(srcRefDir, 'math-curriculum-map.json'));
fs.copyFileSync(path.join(refDir, 'physics-curriculum-map.json'), path.join(srcRefDir, 'physics-curriculum-map.json'));

console.log('Wrote content/reference/math-curriculum-map.json');
console.log('  chapters:', mathMap.chapters.length);
console.log('  gaps:', mathMap.gapAnalysis.gaps.length);
mathMap.gapAnalysis.gaps.forEach((g) => console.log('   -', g.type, g.item));
console.log('Wrote content/reference/physics-curriculum-map.json');
console.log('  chapters:', physicsMap.chapters.length);
console.log('  source:', physicsMap.sourceDocument.fileName, physicsMap.sourceDocument.totalPdfPages ?? 0, 'pages');
