import { chapter, skConcept } from './informatique-shared';

const BDD_SOURCE = 'Database.pdf (structure manuelle — OCR en attente)';
const TP_SOURCE = 'Cours professeur — STI/TIC Web, section BDD TP (idk.pdf pp. 85–136)';

/**
 * Bases de données — manual chapter map from curriculum structure.
 * OCR text must never auto-promote to trusted lesson content.
 */
export const informatiqueBddChapters = [
  chapter('modele-relationnel', 'Modèle relationnel', 'Entités, relations, clés primaires et étrangères.', [
    skConcept('tables-cles', 'Tables et clés', 'Clé primaire, étrangère, contraintes d\'intégrité.', BDD_SOURCE, 'manual'),
    skConcept('relations-cardinalites', 'Relations et cardinalités', '1-1, 1-N, N-N — modèle relationnel.', BDD_SOURCE, 'manual'),
  ]),
  chapter('normalisation', 'Normalisation', 'Formes normales et dépendances fonctionnelles.', [
    skConcept('dependances-fonctionnelles', 'Dépendances fonctionnelles', 'DF, clés candidates.', BDD_SOURCE, 'manual'),
    skConcept('formes-normales', '1FN, 2FN, 3FN', 'Décomposition sans perte d\'information.', BDD_SOURCE, 'manual'),
  ]),
  chapter('sql-fondamental', 'SQL fondamental', 'SELECT, filtrage, tri, agrégats simples.', [
    skConcept('sql-select', 'Requêtes SELECT', 'Projection, WHERE, ORDER BY.', BDD_SOURCE, 'manual'),
    skConcept('sql-dml', 'Modification des données', 'INSERT, UPDATE, DELETE.', BDD_SOURCE, 'manual'),
  ]),
  chapter('sql-avance', 'SQL avancé', 'JOIN, agrégats, sous-requêtes.', [
    skConcept('sql-join', 'Jointures', 'INNER, LEFT — clés composées.', BDD_SOURCE, 'manual'),
    skConcept('sql-agregats', 'Fonctions d\'agrégation', 'COUNT, GROUP BY, HAVING.', BDD_SOURCE, 'manual'),
  ]),
  chapter('conception-bdd', 'Conception de base de données', 'MCD, MLD, implémentation.', [
    skConcept('mcd-mld', 'MCD et MLD', 'Entité-association vers schéma relationnel.', BDD_SOURCE, 'manual'),
    skConcept('implementation', 'Implémentation', 'Création de schéma, index.', BDD_SOURCE, 'manual'),
  ]),
  chapter('tp-pratiques', 'TP pratiques SQL', 'Exercices pratiques — cross-ref idk.pdf.', [
    skConcept('sql-tp-select', 'Requêtes SQL (TP)', 'SELECT, WHERE, JOIN en pratique.', TP_SOURCE, 'manual'),
    skConcept('sql-tp-applications', 'Applications TP', 'Formulaires liés à la BDD.', TP_SOURCE, 'manual'),
  ]),
  chapter('transactions-securite', 'Transactions et intégrité', 'ACID, droits, sauvegardes.', [
    skConcept('transactions', 'Transactions', 'COMMIT, ROLLBACK, concurrence.', BDD_SOURCE, 'structure_only'),
    skConcept('integrite', 'Intégrité et sécurité', 'Contraintes, utilisateurs, sauvegardes.', BDD_SOURCE, 'structure_only'),
  ]),
];
