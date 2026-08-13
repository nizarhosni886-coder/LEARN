import { chapter, skConcept } from './informatique-shared';

const PYTHON_NOTE = 'Programmation Python — manuel CNP Python à importer (programation-python.pdf)';

/** Programmation — Python labs + Qt Designer. */
export const informatiqueProgrammationChapters = [
  chapter('python', 'Python', 'Programmation Python — atelier code navigateur.', [
    skConcept('python-base', 'Bases Python', 'Variables, boucles, fonctions.', PYTHON_NOTE, 'structure_only'),
    skConcept('python-structures', 'Structures de données', 'Listes, dictionnaires, fichiers.', PYTHON_NOTE, 'structure_only'),
  ]),
  chapter('qt', 'Qt Designer', 'Interfaces graphiques — widgets, layouts, signaux/slots.', [
    skConcept('qt-widgets', 'Widgets Qt', 'Boutons, layouts, signaux/slots.', 'Qt Designer — contenu à importer', 'structure_only'),
    skConcept('qt-projet', 'Projet Qt', 'Fichiers .ui, structure de projet.', 'Qt Designer — contenu à importer', 'structure_only'),
  ]),
];
