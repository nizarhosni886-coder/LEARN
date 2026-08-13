/**
 * Generate src/content/languages/*-pedagogy.ts from PDF extract + seeds.
 * Usage: node scripts/build-language-pedagogy.cjs [french|english|arabe|german|russian|all]
 */
const fs = require('node:fs');
const path = require('node:path');
const { parseLanguagePedagogy, loadPagesJson, mergeGermanPages } = require('./lib/language-pdf-parser.cjs');
const { LOCALES } = require('./lib/language-pedagogy-seeds.cjs');

const root = path.join(__dirname, '..');

const LANG_CONFIG = {
  french: { exportName: 'FRENCH_PEDAGOGY', fileName: 'french-pedagogy.ts', pagesKey: 'french', seedKey: 'french' },
  english: { exportName: 'ENGLISH_PEDAGOGY', fileName: 'english-pedagogy.ts', pagesKey: 'english', seedKey: 'english' },
  arabe: { exportName: 'ARABE_PEDAGOGY', fileName: 'arabe-pedagogy.ts', pagesKey: 'arabe', seedKey: 'arabe' },
  german: { exportName: 'GERMAN_PEDAGOGY', fileName: 'german-pedagogy.ts', pagesKey: 'german', seedKey: 'german', mergePart2: true },
  russian: { exportName: 'RUSSIAN_PEDAGOGY', fileName: 'russian-pedagogy.ts', pagesKey: null, seedKey: 'russian' },
};

function deepMerge(base, overlay) {
  const out = { ...base };
  for (const [k, v] of Object.entries(overlay)) {
    if (v === undefined || v === null) continue;
    if (Array.isArray(v) && v.length === 0) continue;
    if (typeof v === 'object' && !Array.isArray(v) && typeof base[k] === 'object' && base[k]) {
      out[k] = deepMerge(base[k], v);
    } else if (typeof v === 'string' && v.length < 20 && base[k] && String(base[k]).length > 20) {
      continue;
    } else {
      out[k] = v;
    }
  }
  return out;
}

function mergePedagogy(seeds, parsed) {
  const out = { ...seeds };
  for (const [slug, parsedEntry] of Object.entries(parsed)) {
    out[slug] = deepMerge(seeds[slug] ?? {}, parsedEntry);
    if (parsedEntry.verificationState === 'structure_only' && seeds[slug]) {
      out[slug].verificationState = 'manual';
    }
  }
  return out;
}

function toTsValue(v, indent = 2) {
  const pad = ' '.repeat(indent);
  if (v === null || v === undefined) return 'undefined';
  if (typeof v === 'string') return JSON.stringify(v);
  if (typeof v === 'boolean' || typeof v === 'number') return String(v);
  if (Array.isArray(v)) {
    if (!v.length) return '[]';
    return `[\n${v.map((i) => `${pad}  ${toTsValue(i, indent + 2)}`).join(',\n')}\n${pad}]`;
  }
  const entries = Object.entries(v).filter(([, val]) => val !== undefined);
  if (!entries.length) return '{}';
  return `{\n${entries
    .map(([k, val]) => {
      const key = /^[a-zA-Z_$][\w$]*$/.test(k) ? k : JSON.stringify(k);
      return `${pad}  ${key}: ${toTsValue(val, indent + 2)},`;
    })
    .join('\n')}\n${pad}}`;
}

function emitPedagogyFile(cfg, pedagogy) {
  const outDir = path.join(root, 'src', 'content', 'languages');
  fs.mkdirSync(outDir, { recursive: true });
  const body = Object.entries(pedagogy)
    .map(([slug, entry]) => `  ${JSON.stringify(slug)}: ${toTsValue(entry, 2)},`)
    .join('\n');

  const content = `/** Auto-generated — npm run pdf:pedagogy -- ${cfg.seedKey}. Edit seeds or re-extract PDF. */
import type { ConceptDef } from '../types';

type PartialPedagogy = Partial<ConceptDef['pedagogy']>;

export const ${cfg.exportName}: Record<string, PartialPedagogy> = {
${body}
};
`;

  const outPath = path.join(outDir, cfg.fileName);
  fs.writeFileSync(outPath, content, 'utf8');
  console.log(`Wrote ${path.relative(root, outPath)} (${Object.keys(pedagogy).length} concepts)`);
}

function buildOne(key) {
  const cfg = LANG_CONFIG[key];
  if (!cfg) {
    console.error(`Unknown language: ${key}`);
    return false;
  }
  const seeds = LOCALES[cfg.seedKey];
  let pages = null;
  if (cfg.mergePart2) {
    pages = mergeGermanPages(root);
  } else if (cfg.pagesKey) {
    pages = loadPagesJson(cfg.pagesKey, root);
  }

  let pedagogy = { ...seeds };
  if (pages?.length) {
    const parsed = parseLanguagePedagogy(pages, {
      sourcePages: seeds['comprehension-bases']?.sourcePages ? {
        comprehension: seeds['comprehension-bases'].sourcePages,
        grammaire: seeds['grammaire-bases']?.sourcePages,
        expression: seeds['expression-bases']?.sourcePages,
        bac: seeds['bac-bases']?.sourcePages,
      } : undefined,
    });
    pedagogy = mergePedagogy(seeds, parsed);
    console.log(`${key}: merged PDF extract (${pages.length} pages)`);
  } else {
    console.log(`${key}: seeds only (no PDF extract on disk)`);
  }

  emitPedagogyFile(cfg, pedagogy);
  return true;
}

const arg = process.argv[2] ?? 'all';
const keys = arg === 'all' ? Object.keys(LANG_CONFIG) : arg.split(',').map((s) => s.trim());

let ok = true;
for (const key of keys) {
  if (!buildOne(key)) ok = false;
}
process.exit(ok ? 0 : 1);
