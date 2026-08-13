# BAC Master

Plateforme interactive de préparation au **Baccalauréat Informatique** (Tunisie) — Mathématiques & Physique.

> **Important :** le contenu fourni est **démo / pédagogique**, clairement marqué `is_demo`. Aucun sujet officiel du BAC n'est fabriqué. Tu peux importer du contenu réel plus tard via l'admin JSON ou SQL.

## Stack

- React 18 + TypeScript + Vite + Tailwind
- Supabase (Auth, PostgreSQL, RLS)
- KaTeX pour les formules
- Canvas pour graphiques et simulations

## Démarrage rapide

### 1. Supabase

1. Crée un projet sur [supabase.com](https://supabase.com)
2. Dans **SQL Editor**, exécute les migrations dans l'ordre :
   - `supabase/migrations/20260812232257_00_profiles.sql`
   - `supabase/migrations/20260812232324_01_content_taxonomy.sql`
   - `supabase/migrations/20260812232408_02_user_data.sql`
   - `supabase/migrations/20260812232424_03_exam_system.sql`
   - `supabase/migrations/20260812233000_04_admin_policies.sql`
3. Exécute le seed démo : `supabase/seed.sql`
4. (Optionnel) Promouvoir un admin :
   ```sql
   UPDATE profiles SET role = 'admin' WHERE id = 'TON_USER_UUID';
   ```

### 2. Variables d'environnement

```bash
cp .env.example .env
```

Renseigne :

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

Sans clé API, le **tuteur démo** (Socratique, sans réponses complètes immédiates) est actif.

### 3. Installation & lancement

```bash
npm install
npm run dev
```

Ouvre `http://localhost:5173` — crée un compte élève.

### 4. Build production

```bash
npm run typecheck
npm run build
npm run preview
```

## Fonctionnalités

| Module | Description |
|--------|-------------|
| **Tableau de bord** | Plan du jour (règles adaptatives), séries, points faibles |
| **Apprendre** | Leçons modulaires (graphiques, simulations, checkpoints) |
| **Pratique** | 6 modes, hints progressifs, solution complète sur demande |
| **Examens BAC** | Mode étude / examen, structure multi-parties |
| **Révision** | Répétition espacée |
| **Erreurs** | Suivi structuré + session ciblée |
| **Progression** | Maîtrise par concept, graphiques |
| **Planificateur** | Plan éditable lié aux objectifs BAC |
| **Tuteur IA** | Interface + `AIProvider` (mock ou API) |
| **Admin** | Stats, liste contenu, import JSON |

## Import de contenu réel

### Via Admin (recommandé)

1. Connecte-toi avec un compte `admin`
2. Va dans **Administration → Import JSON**
3. Colle un fichier conforme à `docs/import-schema.example.json`

### Via SQL

Ajoute des lignes dans les tables `subjects`, `chapters`, … avec `is_demo = false` et une `source_id` pointant vers `sources`.

### PDF officiels

**Non implémenté volontairement.** Quand tu as des PDF de cours officiels, envoie les liens — on pourra construire un pipeline d'ingestion qui remplit les tables structurées (pas un lecteur PDF).

## Architecture clé

```
src/
  lib/
    mastery.ts       # Calcul de maîtrise (heuristique)
    adaptive.ts      # Sélection d'exercices
    review.ts        # Répétition espacée
    recommendations.ts
    achievements.ts
    ai/provider.ts   # Mock + HTTP provider
    import/          # Import JSON
  components/
    ExerciseRunner.tsx
    LessonRenderer.tsx
    Visualizations.tsx
    MathText.tsx
```

## Contenu démo inclus

- 2 matières : Mathématiques, Physique
- 4 leçons interactives (limites, tangente, projectile, Ohm)
- 6 exercices + 1 examen démo multi-parties
- Tout est étiqueté **Démo**

## Licence & contenu

N'inclus pas de matériel officiel du Ministère sans autorisation. BAC Master est conçu pour **ingérer** ton propre contenu structuré.
