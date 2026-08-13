import { chapter, skConcept } from './informatique-shared';

const ALGO_SOURCE = 'Manuel officiel — Algorithmique et programmation 4ème SI (CNP, Pascal)';

/** Algorithmique & théorie — programation.pdf (Pascal as reference syntax only). */
export const informatiqueAlgorithmiqueChapters = [
  chapter('enregistrements-fichiers', 'Enregistrements et fichiers', 'Structures, fichiers, modes d\'accès (CNP ch. 1, p. 7).', [
    skConcept('enregistrements', 'Structures enregistrement', 'Champs, types composés.', ALGO_SOURCE, 'structure_only'),
    skConcept('fichiers-pascal', 'Fichiers séquentiels et directs', 'Lecture/écriture, algorithmes sur fichiers.', ALGO_SOURCE, 'structure_only'),
  ]),
  chapter('recursivite', 'Récursivité', 'Définition, trace, problèmes classiques (CNP ch. 2, p. 73).', [
    skConcept('recursivite-base', 'Récursivité', 'Cas de base, appels récursifs.', ALGO_SOURCE, 'structure_only'),
    skConcept('recursivite-applications', 'Applications récursives', 'Factorielle, Fibonacci, parcours.', ALGO_SOURCE, 'structure_only'),
  ]),
  chapter('algorithmes-tri', 'Algorithmes de tri', 'Tri par sélection, insertion, bulles (CNP ch. 3, p. 95).', [
    skConcept('tri-simples', 'Tris élémentaires', 'Complexité, stabilité.', ALGO_SOURCE, 'structure_only'),
    skConcept('tri-optimises', 'Tris avancés', 'Introduction quicksort / mergesort.', ALGO_SOURCE, 'structure_only'),
  ]),
  chapter('algorithmes-recurrents', 'Algorithmes récurrents', 'Suites, récurrence linéaire (CNP ch. 4, p. 123).', [
    skConcept('suites-recurrentes', 'Suites récurrentes', 'Formulation et programmation.', ALGO_SOURCE, 'structure_only'),
    skConcept('nombres-or', 'Nombres remarquables', 'Fibonacci, nombres d\'or.', ALGO_SOURCE, 'structure_only'),
  ]),
  chapter('algorithmes-arithmetique', 'Algorithmes d\'arithmétique', 'PGCD, nombres premiers (CNP ch. 5, p. 151).', [
    skConcept('pgcd-ppcm', 'PGCD et PPCM', 'Euclide, applications.', ALGO_SOURCE, 'structure_only'),
    skConcept('nombres-premiers', 'Nombres premiers', 'Cribles, factorisation.', ALGO_SOURCE, 'structure_only'),
  ]),
  chapter('algorithmes-approximation', 'Algorithmes d\'approximation', 'Méthodes numériques (CNP ch. 6, p. 187).', [
    skConcept('approx-numerique', 'Approximation', 'Dichotomie, convergence.', ALGO_SOURCE, 'structure_only'),
  ]),
  chapter('algorithmes-avances', 'Algorithmes avancés', 'Hanoi, backtracking (CNP ch. 7, p. 213).', [
    skConcept('hanoi-backtracking', 'Hanoi et backtracking', 'Diviser pour régner, exploration.', ALGO_SOURCE, 'structure_only'),
  ]),
];
