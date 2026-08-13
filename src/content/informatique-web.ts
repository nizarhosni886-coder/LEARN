import { chapter, skConcept } from './informatique-shared';

const WEB_SOURCE = 'Cours professeur — STI/TIC Web (Mr Slim REGAIEG, idk.pdf)';

/** Web — HTML, CSS, JavaScript, PHP (idk.pdf). BDD TP lives in informatique-bdd. */
export const informatiqueWebChapters = [
  chapter('html5-css', 'HTML5 et CSS', 'Structure web, iframe (idk.pdf pp. 2–27).', [
    skConcept('html5-structure', 'HTML5', 'Balises sémantiques, formulaires.', WEB_SOURCE, 'structure_only'),
    skConcept('css-mise-en-forme', 'CSS et iframe', 'Sélecteurs, mise en page, intégration.', WEB_SOURCE, 'structure_only'),
  ]),
  chapter('css3-animations', 'CSS3 — animations', 'Transformations et transitions (idk.pdf pp. 28–35).', [
    skConcept('css3-transform', 'Transformations CSS3', 'translate, rotate, scale.', WEB_SOURCE, 'structure_only'),
    skConcept('css3-transition', 'Transitions et animations', 'Keyframes, timing.', WEB_SOURCE, 'structure_only'),
  ]),
  chapter('javascript', 'JavaScript', 'Cours et TP (idk.pdf pp. 36–84).', [
    skConcept('javascript-base', 'JavaScript — bases', 'Variables, fonctions, DOM.', WEB_SOURCE, 'structure_only'),
    skConcept('javascript-dom', 'DOM et événements', 'Manipulation, validation.', WEB_SOURCE, 'structure_only'),
  ]),
  chapter('php', 'PHP', 'Cours et TP (idk.pdf pp. 137–167).', [
    skConcept('php-base', 'PHP — bases', 'Syntaxe, variables, echo.', WEB_SOURCE, 'structure_only'),
    skConcept('php-bdd-web', 'PHP et MySQL', 'Connexion, formulaires, sessions.', WEB_SOURCE, 'structure_only'),
  ]),
];
