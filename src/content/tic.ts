import type { ChapterDef } from './types';

function skConcept(slug: string, name: string, description: string) {
  return {
    slug,
    name,
    description,
    skills: [{ slug: `${slug}-skill`, name: name }],
    pedagogy: {
      intro: description,
      conceptual: description,
      formal: '',
      prediction: { question: '', hint: '', explanation: '' },
      workedExample: { title: '', steps: [] },
      practice: {
        question: '',
        questionType: 'true_false' as const,
        answer: true,
        explanation: '',
      },
      commonMistakes: [],
      recognition: '',
      bacApplication: '',
      synthesis: [],
      checkpoint: {
        question: '',
        questionType: 'true_false' as const,
        answer: true,
        explanation: '',
      },
    },
  };
}

function chapter(slug: string, name: string, description: string, concepts: ReturnType<typeof skConcept>[]): ChapterDef {
  return {
    slug,
    name,
    description,
    topics: [{
      slug: `${slug}-topic`,
      name,
      description,
      concepts,
    }],
  };
}

/** TIC theory — BAC Informatique programme structure (skeleton). */
export const ticTheoryChapters: ChapterDef[] = [
  chapter('architecture', 'Architecture des ordinateurs', 'Composants, bus, mémoire, processeur.', [
    skConcept('cpu-memoire', 'CPU et mémoire', 'Organisation von Neumann, registres, RAM.'),
    skConcept('peripheriques', 'Périphériques et E/S', 'Entrées/sorties, pilotes, interfaces.'),
  ]),
  chapter('systemes', 'Systèmes d\'exploitation', 'Processus, fichiers, gestion des ressources.', [
    skConcept('processus', 'Processus et threads', 'Planification, synchronisation.'),
    skConcept('fichiers', 'Système de fichiers', 'Arborescence, permissions, formats.'),
  ]),
  chapter('reseaux', 'Réseaux informatiques', 'Modèle OSI, TCP/IP, services réseau.', [
    skConcept('modele-osi', 'Modèle OSI et TCP/IP', 'Couches, protocoles, adressage.'),
    skConcept('services-reseau', 'Services réseau', 'DNS, HTTP, messagerie.'),
  ]),
  chapter('bdd', 'Bases de données', 'Modèle relationnel, SQL, conception.', [
    skConcept('modele-relationnel', 'Modèle relationnel', 'Tables, clés, relations.'),
    skConcept('sql-base', 'SQL — requêtes de base', 'SELECT, INSERT, JOIN.'),
  ]),
  chapter('securite', 'Sécurité informatique', 'Confidentialité, intégrité, disponibilité.', [
    skConcept('menaces', 'Menaces et vulnérabilités', 'Virus, phishing, bonnes pratiques.'),
    skConcept('chiffrement', 'Chiffrement et authentification', 'Hash, certificats, mots de passe.'),
  ]),
];

/** TIC practical — programming tracks (skeleton). */
export const ticPracticalChapters: ChapterDef[] = [
  chapter('python', 'Python', 'Algorithmique et programmation Python.', [
    skConcept('python-base', 'Bases Python', 'Variables, boucles, fonctions.'),
    skConcept('python-structures', 'Structures de données', 'Listes, dictionnaires, fichiers.'),
  ]),
  chapter('web', 'HTML, CSS et JavaScript', 'Pages web interactives.', [
    skConcept('html-css', 'HTML et CSS', 'Structure et mise en forme.'),
    skConcept('javascript-base', 'JavaScript', 'DOM, événements, validation.'),
  ]),
  chapter('php', 'PHP et environnement web', 'Serveur, formulaires, bases de données.', [
    skConcept('php-base', 'PHP — bases', 'Syntaxe, variables, conditions.'),
    skConcept('php-bdd', 'PHP et MySQL', 'Connexion, requêtes, formulaires.'),
  ]),
  chapter('qt', 'Qt Designer', 'Interfaces graphiques — architecture extensible.', [
    skConcept('qt-widgets', 'Widgets Qt', 'Boutons, layouts, signaux/slots.'),
    skConcept('qt-projet', 'Projet Qt', 'Structure de projet, fichiers .ui.'),
  ]),
];
