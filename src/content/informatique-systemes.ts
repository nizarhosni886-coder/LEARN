import { chapter, skConcept } from './informatique-shared';

/** Systèmes & réseaux — CS fundamentals (not Pascal-specific). */
export const informatiqueSystemesChapters = [
  chapter('architecture', 'Architecture des ordinateurs', 'Composants, bus, mémoire, processeur.', [
    skConcept('cpu-memoire', 'CPU et mémoire', 'Organisation von Neumann, registres, RAM.', undefined, 'structure_only'),
    skConcept('peripheriques', 'Périphériques et E/S', 'Entrées/sorties, pilotes, interfaces.', undefined, 'structure_only'),
  ]),
  chapter('systemes', 'Systèmes d\'exploitation', 'Processus, fichiers, gestion des ressources.', [
    skConcept('processus', 'Processus et threads', 'Planification, synchronisation.', undefined, 'structure_only'),
    skConcept('fichiers', 'Système de fichiers', 'Arborescence, permissions, formats.', undefined, 'structure_only'),
  ]),
  chapter('reseaux', 'Réseaux informatiques', 'Modèle OSI, TCP/IP, services réseau.', [
    skConcept('modele-osi', 'Modèle OSI et TCP/IP', 'Couches, protocoles, adressage.', undefined, 'structure_only'),
    skConcept('services-reseau', 'Services réseau', 'DNS, HTTP, messagerie.', undefined, 'structure_only'),
  ]),
  chapter('securite', 'Sécurité informatique', 'Confidentialité, intégrité, disponibilité.', [
    skConcept('menaces', 'Menaces et vulnérabilités', 'Virus, phishing, bonnes pratiques.', undefined, 'structure_only'),
    skConcept('chiffrement', 'Chiffrement et authentification', 'Hash, certificats, mots de passe.', undefined, 'structure_only'),
  ]),
];
