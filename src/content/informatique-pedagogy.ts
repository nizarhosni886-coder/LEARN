/** Structured pedagogy snippets for informatique tracks (from official books). */
import type { ConceptDef } from './types';

type Snippet = { intro: string; conceptual: string; labNote?: string };

export const INFORMATIQUE_PEDAGOGY: Record<string, Snippet> = {
  'enregistrements': {
    intro: 'Les enregistrements Pascal regroupent des champs hétérogènes — modèle de données composé du manuel CNP.',
    conceptual: 'TYPE enregistrement = RECORD ... END permet de structurer des données avant les fichiers.',
    labNote: 'Référence syntaxique Pascal — la logique s\'applique aussi en Python (dict/dataclass).',
  },
  'fichiers-pascal': {
    intro: 'Fichiers séquentiels et directs : lecture/écriture structurée sur disque.',
    conceptual: 'RESET, READ, WRITE, CLOSE — parcours séquentiel vs accès direct par numéro d\'enregistrement.',
  },
  'recursivite-base': {
    intro: 'Une fonction récursive s\'appelle elle-même avec un cas de base qui arrête la récursion.',
    conceptual: 'Pile d\'appels, trace, complexité — voir trace tables du manuel.',
  },
  'recursivite-applications': {
    intro: 'Applications classiques : factorielle, Fibonacci, parcours d\'arbres.',
    conceptual: 'Identifier cas de base et appel récursif sur un sous-problème plus petit.',
  },
  'tri-simples': {
    intro: 'Tris élémentaires : sélection, insertion, bulles — complexité O(n²).',
    conceptual: 'Comparer nombre d\'échanges et comparaisons ; stabilité du tri.',
  },
  'pgcd-ppcm': {
    intro: 'Algorithme d\'Euclide pour le PGCD ; PPCM = a·b / PGCD(a,b).',
    conceptual: 'Itération ou récursion sur le reste de la division euclidienne.',
  },
  'python-base': {
    intro: 'Python — variables, boucles for/while, fonctions def. Atelier Pyodide intégré.',
    conceptual: 'Indentation significative, types dynamiques, print() pour la sortie.',
    labNote: 'Implémentation pratique : Python (Pyodide).',
  },
  'html5-structure': {
    intro: 'HTML5 structure la page : balises sémantiques, formulaires, liens.',
    conceptual: 'DOCTYPE, head, body, header, nav, main, form, input.',
    labNote: 'Atelier Web — iframe navigateur.',
  },
  'javascript-base': {
    intro: 'JavaScript côté client : variables let/const, fonctions, DOM.',
    conceptual: 'document.querySelector, addEventListener, manipulation du DOM.',
  },
  'javascript-dom': {
    intro: 'Événements et validation côté client.',
    conceptual: 'preventDefault, value, textContent, classes CSS via classList.',
  },
  'php-base': {
    intro: 'PHP côté serveur — ici exercices de prédiction de sortie (pas d\'exécution serveur).',
    conceptual: '<?php ... ?>, echo, variables $x, opérateurs.',
  },
  'php-bdd-web': {
    intro: 'Liaison formulaire PHP ↔ base MySQL (côté serveur).',
    conceptual: 'mysqli_connect, requêtes préparées, $_POST, sessions.',
  },
  'sql-select': {
    intro: 'SELECT projette des colonnes depuis une ou plusieurs tables.',
    conceptual: 'SELECT col FROM table WHERE condition ORDER BY ...',
  },
  'sql-dml': {
    intro: 'INSERT, UPDATE, DELETE modifient les données.',
    conceptual: 'Respecter contraintes d\'intégrité référentielle.',
  },
  'sql-join': {
    intro: 'Jointures INNER/LEFT relient tables via clés.',
    conceptual: 'ON table1.id = table2.fk — éviter produits cartésiens.',
  },
  'mcd-mld': {
    intro: 'Modèle conceptuel (MCD) puis logique (MLD) vers schéma SQL.',
    conceptual: 'Entités, associations, cardinalités → tables et clés.',
  },
  'qt-widgets': {
    intro: 'Qt Designer : glisser-déposer de widgets (QPushButton, QVBoxLayout).',
    conceptual: 'Fichier .ui en XML — ouvrir avec Qt Designer installé localement.',
    labNote: 'Télécharge Qt Designer, édite le .ui, uploade ici pour validation.',
  },
  'qt-projet': {
    intro: 'Structure d\'un projet Qt : fichiers .ui, ressources, signaux/slots.',
    conceptual: 'MainWindow, layouts, connexions signal→slot dans le XML ou le code.',
  },
};

export function enrichInformatiqueConcept(concept: ConceptDef): ConceptDef {
  const s = INFORMATIQUE_PEDAGOGY[concept.slug];
  if (!s) return concept;
  return {
    ...concept,
    pedagogy: {
      ...concept.pedagogy,
      intro: s.intro,
      conceptual: s.conceptual,
    },
  };
}
