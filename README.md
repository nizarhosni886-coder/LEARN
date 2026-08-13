# BAC Master

Plateforme interactive de préparation au **Baccalauréat** (Tunisie) — Mathématiques, Physique, TIC, langues vivantes.

> **Important :** le contenu fourni est **démo / pédagogique**, clairement marqué `is_demo`. Aucun sujet officiel du BAC n'est fabriqué. Tu peux importer du contenu réel via l'admin JSON, SQL ou le pipeline d'ingestion externe.

## Stack

- React 18 + TypeScript + Vite + Tailwind
- Supabase (Auth, PostgreSQL, RLS)
- KaTeX pour les formules
- Canvas pour graphiques, simulations et labo code (Pyodide)

## Démarrage rapide

### 1. Supabase

1. Crée un projet sur [supabase.com](https://supabase.com)
2. Applique les migrations dans `supabase/migrations/` (ordre numérique `00` → `16`)
3. (Optionnel) Promouvoir un admin :
   ```sql
   UPDATE profiles SET role = 'admin' WHERE id = 'TON_USER_UUID';
   ```

### 2. Variables d'environnement

```bash
cp .env.example .env
```

```
VITE_SUPABASE_URL=https://xxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
```

Optionnel — tuteur IA (API OpenAI-compatible) :

```
VITE_AI_API_URL=https://api.openai.com/v1/chat/completions
VITE_AI_API_KEY=sk-...
VITE_AI_MODEL=gpt-4o-mini
```

Sans clé API, le **tuteur démo** (Socratique) est actif.

### 3. Installation & lancement

```bash
npm install
npm run dev
```

Ouvre `http://localhost:5173` — crée un compte élève.

### 4. Build & tests

```bash
npm run typecheck   # peut signaler des erreurs TS pré-existantes
npm run build
npm run test
npm run preview
```

## Fonctionnalités

| Module | Description |
|--------|-------------|
| **Tableau de bord** | Plan du jour, séries, points faibles, préparation BAC |
| **Apprendre** | Leçons modulaires, graphiques interactifs, simulations physiques |
| **Pratique** | Collections d'exercices, hints progressifs, prérequis |
| **Labo code** | Exercices Python / Web (Pyodide + iframe sandbox) |
| **Examens BAC** | Mode étude / examen, architecture multi-parties |
| **Révision** | Répétition espacée |
| **Erreurs** | Suivi structuré + session ciblée |
| **Progression** | Maîtrise par concept, graph de connaissances |
| **Planificateur** | Plan éditable lié aux objectifs BAC |
| **Tuteur IA** | Interface + `AIProvider` (mock ou API) |
| **Outils d'étude** | Calculatrice, convertisseur d'unités, bloc-notes |
| **Multilingue** | UI en fr / en / ar / de / ru ; contenu par matière |
| **Admin** | Revue contenu, import JSON, diagnostics enseignant |

## Architecture (phases E → M)

```
src/
  pages/              # Routes lazy-loadées (lazy-pages.tsx)
  components/
    LessonRenderer    # Leçons → LazyViz / LazySim
    lab/              # CodeEditor, CodeExerciseRunner
    tools/            # StudyToolsDock (calculatrice, scratchpad)
    a11y/             # SkipLink, ARIA
  lib/
    viz/              # Graphiques math (expression parser, canvas)
    sim/              # Labo physique (RC, RLC, ondes, projectile…)
    sandbox/          # Exécution Python/Web isolée
    import/           # Ingestion JSON externe + tagging
    prerequisiteGraph # Graphe de prérequis
    cache.ts          # TTL cache Supabase reads
    env.ts            # Validation variables client
    locale.ts         # Locales UI vs contenu
  i18n/               # fr (base) + en/ar/de/ru overrides
  content/            # Curriculum, BAC exams, TIC, langues
supabase/migrations/  # Schéma complet (profiles → code_lab)
docs/SECURITY.md      # RLS, sandbox, checklist prod
```

### Performance (Phase M)

- **Code splitting** : pages, viz/sim, study tools via `React.lazy` + `manualChunks` Vite
- **Cache** : `fetchSubjects()` et autres lectures lourdes via `cachedFetch`
- **Lazy viz** : graphiques et simulations chargés à la demande dans les leçons

### Sécurité

Voir [`docs/SECURITY.md`](docs/SECURITY.md) — RLS, isolation sandbox, variables d'environnement, checklist production.

## Import de contenu

1. **Admin → Import JSON** — schéma `docs/import-schema.example.json` ou `docs/external-ingest.example.json`
2. **SQL** — tables `subjects`, `chapters`, … avec `is_demo = false`
3. **Pipeline externe** — `src/lib/import/ingestion.ts`

## Contenu démo

- Matières STEM + TIC + langues (framework extensible)
- Leçons interactives (limites, circuits, code Python…)
- Collections d'exercices, examen BAC démo, labo code TIC
- Tout est étiqueté **Démo**

## Licence & contenu

N'inclus pas de matériel officiel du Ministère sans autorisation. BAC Master est conçu pour **ingérer** ton propre contenu structuré.
