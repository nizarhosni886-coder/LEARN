# Références manuels officiels (PDF)

## Fichiers

| Fichier | Statut |
|---------|--------|
| `Officel Math book.pdf` | Manuel officiel Math 4ème SI (CNP) — **analysé** |
| `physicsbook.pdf` | Manuel officiel Physique 4ème SI (CNP) — **analysé** |
| `Officiel physics Book.pdf` | Ancien fichier erroné (doublon Math) — ignoré si `physicsbook.pdf` est présent |

## Workflow

```bash
npm run pdf:extract   # Extraction texte page par page
npm run pdf:map       # Carte curriculum → content/reference/*.json
```

Puis dans l'app (admin) : **Importer le curriculum BAC Master** pour pousser leçons + références en base.

## Modèle

- `content/reference/math-curriculum-map.json` — pages manuel, sections détectées, termes clés
- `src/content/apply-reference.ts` — enrichit les leçons avec `sourceDocument` + pages
- Les leçons affichent « Référence curriculum » sans copier le texte du manuel

## Règles

- Pas de conversion PDF → JSON massif
- Explications = contenu pédagogique BAC Master (original)
- Exercices du manuel = source future, pas import automatique
