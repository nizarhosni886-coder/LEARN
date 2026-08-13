/**
 * Build structured curriculum maps from extracted PDF pages.
 * Usage: node scripts/build-curriculum-map.cjs [all|math|physics|chimie|...]
 */
const fs = require('node:fs');
const path = require('node:path');
const defs = require('./curriculum-map-defs.cjs');

const root = path.join(__dirname, '..');
const extractDir = path.join(root, 'content', 'pdf-extract');
const refDir = path.join(root, 'content', 'reference');
const srcRefDir = path.join(root, 'src', 'content', 'reference');
fs.mkdirSync(refDir, { recursive: true });
fs.mkdirSync(srcRefDir, { recursive: true });

const MATH_CHAPTER_NAMES = [
  'SUITES RÉELLES', 'LIMITES DE FONCTIONS', 'CONTINUITÉ', 'DÉRIVATION – PRIMITIVES',
  'ÉTUDE DE FONCTIONS', 'LOGARITHME NÉPÉRIEN', 'FONCTIONS EXPONENTIELLES', 'CALCUL INTÉGRAL',
];
const MATH_CHAPTER_SLUGS = [
  'suites-reelles', 'limites-fonctions', 'continuite', 'derivation-primitives',
  'etude-de-fonctions', 'logarithme-neperien', 'fonctions-exponentielles', 'calcul-integral',
];
const MATH_MANUAL_START_PAGES = [26, 47, 65, 87, 109, 131, 164, 189];

const PHYSICS_CHAPTER_NAMES = [
  'LE CONDENSATEUR — LE DIPÔLE RC', 'LA BOBINE — LE DIPÔLE RL',
  'OSCILLATIONS ÉLECTRIQUES LIBRES', 'OSCILLATIONS ÉLECTRIQUES ENTRETENUES',
  'OSCILLATIONS FORCÉES EN RÉGIME SINUSOÏDAL', 'GÉNÉRALITÉS SUR LES FILTRES',
  'EXEMPLES DE FILTRES', 'PRODUCTION DE SIGNAUX NON SINUSOÏDAUX', 'CONVERSION DE SIGNAUX',
  'ONDES MÉCANIQUES PROGRESSIVES', 'INTERACTIONS ONDE-MATIÈRE',
  'GÉNÉRALITÉS SUR LA TRANSMISSION DES SIGNAUX', 'MODULATION ET DÉMODULATION DES SIGNAUX',
];
const PHYSICS_CHAPTER_SLUGS = [
  'condensateur-dipole-rc', 'bobine-dipole-rl', 'oscillations-electriques-libres',
  'oscillations-electriques-entretenues', 'oscillations-forcees-sinusoidal',
  'generalites-filtres', 'exemples-filtres', 'production-signaux-non-sinusoidaux',
  'conversion-signaux', 'ondes-mecaniques-progressives', 'interactions-onde-matiere',
  'transmission-signaux', 'modulation-demodulation',
];
const PHYSICS_MANUAL_START_PAGES = [11, 43, 79, 111, 131, 159, 175, 221, 249, 283, 309, 349, 366];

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

function extractKeyTermsFromPatterns(pages, fromPdf, toPdf, patterns) {
  const text = pages.slice(fromPdf - 1, toPdf).join(' ');
  const terms = [];
  for (const p of patterns) {
    if (p.test(text)) terms.push(String(p.source).replace(/\\b|\\/gi, '').replace(/\[.*\]/g, ''));
  }
  return [...new Set(terms)];
}

function loadPages(extractKey) {
  const p = path.join(extractDir, `${extractKey}-pages.json`);
  if (!fs.existsSync(p)) return { pages: [], filePath: null, totalPages: 0 };
  const data = JSON.parse(fs.readFileSync(p, 'utf8'));
  return { pages: data.pages ?? [], filePath: data.filePath, totalPages: data.totalPages ?? 0, ocrNeeded: data.ocrNeeded };
}

function buildGenericMap(def, pages, fileName, totalPages) {
  const chapters = [];
  for (let i = 0; i < def.slugs.length; i++) {
    const manualStart = def.manualStarts[i];
    const manualEnd = i < def.slugs.length - 1 ? def.manualStarts[i + 1] - 1 : null;
    const pdfStart = manualStart;
    const pdfEnd = manualEnd ?? pages.length;
    chapters.push({
      slug: def.slugs[i],
      name: def.names[i],
      sourceDocument: def.sourceDocument,
      manualPageStart: manualStart,
      manualPageEnd: manualEnd,
      pdfPageStart: pdfStart,
      pdfPageEnd: pdfEnd,
      sections: pages.length ? detectSections(pages, pdfStart, pdfEnd).map((s) => ({
        name: s.name,
        sourcePages: `p. PDF ${s.pdfPage}`,
      })) : [],
      keyTerms: pages.length ? extractKeyTermsFromPatterns(pages, pdfStart, pdfEnd, def.keyPatterns ?? []) : [],
      extractionNotes: def.ocrLikely ? ['PDF scanné probable — OCR requis avant enrichissement.'] : [],
    });
  }
  return {
    sourceDocument: {
      id: def.id,
      title: def.title,
      publisher: def.publisher ?? 'Centre National Pédagogique — Tunisie',
      totalPdfPages: totalPages,
      fileName: fileName ?? def.fileName,
      subjectSlug: def.subjectSlug,
    },
    chapters,
    generatedAt: new Date().toISOString(),
  };
}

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

function buildMathMap(pages) {
  const chapterStarts = detectChapterStarts(pages);
  const chapters = [];
  for (let i = 0; i < 8; i++) {
    const start = chapterStarts.find((c) => c.num === i + 1);
    const next = chapterStarts.find((c) => c.num === i + 2);
    const pdfStart = start?.pdfPage ?? (i === 0 ? 6 : null);
    const pdfEnd = next ? next.pdfPage - 1 : pages.length;
    chapters.push({
      slug: MATH_CHAPTER_SLUGS[i],
      name: MATH_CHAPTER_NAMES[i],
      sourceDocument: 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)',
      manualPageStart: MATH_MANUAL_START_PAGES[i],
      manualPageEnd: i < 7 ? MATH_MANUAL_START_PAGES[i + 1] - 1 : null,
      pdfPageStart: pdfStart,
      pdfPageEnd: pdfEnd,
      sections: pdfStart ? detectSections(pages, pdfStart, pdfEnd).map((s) => ({ name: s.name, sourcePages: `p. PDF ${s.pdfPage}` })) : [],
      keyTerms: pdfStart ? extractKeyTermsFromPatterns(pages, pdfStart, pdfEnd, [/suite/gi, /limite/gi, /dérivée/gi]) : [],
      extractionNotes: start ? [] : ['Début de chapitre non détecté — vérifier manuellement.'],
    });
  }
  return {
    sourceDocument: { id: 'manual-math-4si-cnp', title: 'Mathématiques — 4ème SI', fileName: 'Officel Math book.pdf', subjectSlug: 'mathematiques', totalPdfPages: pages.length },
    chapters,
    generatedAt: new Date().toISOString(),
  };
}

function buildPhysicsMap(pages, fileName) {
  const chapters = [];
  for (let i = 0; i < PHYSICS_CHAPTER_SLUGS.length; i++) {
    const manualStart = PHYSICS_MANUAL_START_PAGES[i];
    const manualEnd = i < PHYSICS_CHAPTER_SLUGS.length - 1 ? PHYSICS_MANUAL_START_PAGES[i + 1] - 1 : null;
    chapters.push({
      slug: PHYSICS_CHAPTER_SLUGS[i],
      name: PHYSICS_CHAPTER_NAMES[i],
      sourceDocument: 'Manuel officiel — Physique 4ème SI (CNP, Tunisie)',
      manualPageStart: manualStart,
      manualPageEnd: manualEnd,
      pdfPageStart: manualStart,
      pdfPageEnd: manualEnd ?? pages.length,
      sections: detectSections(pages, manualStart, manualEnd ?? pages.length).map((s) => ({ name: s.name, sourcePages: `p. PDF ${s.pdfPage}` })),
      keyTerms: extractKeyTermsFromPatterns(pages, manualStart, manualEnd ?? pages.length, [/condensateur/gi, /onde/gi, /filtre/gi]),
      extractionNotes: [],
    });
  }
  return {
    sourceDocument: { id: 'manual-physics-4si-cnp', title: 'Physique — 4ème SI', fileName: fileName ?? 'physicsbook.pdf', subjectSlug: 'physique', totalPdfPages: pages.length },
    chapters,
    generatedAt: new Date().toISOString(),
  };
}

function writeMap(name, map) {
  const out = path.join(refDir, `${name}-curriculum-map.json`);
  fs.writeFileSync(out, JSON.stringify(map, null, 2));
  fs.copyFileSync(out, path.join(srcRefDir, `${name}-curriculum-map.json`));
  console.log(`Wrote ${name}-curriculum-map.json (${map.chapters.length} chapters)`);
}

const which = process.argv[2] ?? 'all';
const keys = which === 'all'
  ? ['math', 'physics', 'chimie', 'programation', 'idk', 'database', 'french', 'english', 'arabe', 'german']
  : which.split(',').map((s) => s.trim());

for (const key of keys) {
  if (key === 'math') {
    const { pages } = loadPages('math');
    writeMap('math', buildMathMap(pages));
  } else if (key === 'physics') {
    const { pages, filePath } = loadPages('physics');
    writeMap('physics', buildPhysicsMap(pages, filePath));
  } else if (key === 'chimie') {
    const { pages, filePath, totalPages } = loadPages('chimie');
    writeMap('chimie', buildGenericMap(defs.CHIMIE, pages, filePath, totalPages));
  } else if (key === 'programation') {
    const { pages, filePath, totalPages } = loadPages('programation');
    writeMap('programation', buildGenericMap(defs.PROGRAMATION, pages, filePath, totalPages));
  } else if (key === 'idk') {
    const { pages, filePath, totalPages } = loadPages('idk');
    writeMap('idk', buildGenericMap(defs.IDK, pages, filePath, totalPages));
  } else if (key === 'database') {
    const { pages, filePath, totalPages, ocrNeeded } = loadPages('database');
    const def = { ...defs.DATABASE, ocrLikely: ocrNeeded ?? true };
    writeMap('database', buildGenericMap(def, pages, filePath, totalPages));
  } else if (key === 'french') {
    const { pages, filePath, totalPages } = loadPages('french');
    writeMap('french', buildGenericMap(defs.LANGUAGE('fr', 'french.pdf', 'francais', 'Français'), pages, filePath, totalPages));
  } else if (key === 'english') {
    const { pages, filePath, totalPages } = loadPages('english');
    writeMap('english', buildGenericMap(defs.LANGUAGE('en', 'english.pdf', 'anglais', 'English'), pages, filePath, totalPages));
  } else if (key === 'arabe') {
    const { pages, filePath, totalPages } = loadPages('arabe');
    writeMap('arabe', buildGenericMap(defs.LANGUAGE('ar', 'arabe.pdf', 'arabe', 'العربية'), pages, filePath, totalPages));
  } else if (key === 'german') {
    const g1 = loadPages('german');
    const g2 = loadPages('germanPart2');
    const pages = [...g1.pages, ...g2.pages];
    writeMap('german', buildGenericMap(
      defs.LANGUAGE('de', 'german.pdf + germanPart2.pdf', 'allemand', 'Deutsch'),
      pages,
      'german.pdf',
      pages.length,
    ));
  } else {
    console.warn(`Unknown map key: ${key}`);
  }
}
