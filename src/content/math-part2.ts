import type { ChapterDef } from './types';

/** Chapitres 2–8 : Limites, Continuité, Dérivation, Étude, ln, exp, Intégrales */
export const mathChaptersPart2: ChapterDef[] = [
  {
    slug: 'limites-fonctions',
    name: 'LIMITES DE FONCTIONS',
    description:
      'Comprendre et calculer les limites d\'une fonction en un point ou à l\'infini, avec les opérations et formes indéterminées.',
    prerequisites: 'Suites numériques, fonctions usuelles, inégalités et valeur absolue.',
    topics: [
      {
        slug: 'notion-limite-fonction',
        name: 'Notion de limite et limites usuelles',
        description: 'Interpréter graphiquement et calculer les limites en un point et à l\'infini.',
        concepts: [
          {
            slug: 'limite-point',
            name: 'Limite d\'une fonction en un point',
            description: 'Comportement de $f(x)$ quand $x$ se rapproche d\'une valeur finie $a$.',
            skills: [
              { slug: 'interpreter-limite-point', name: 'Interpréter une limite en un point sur un graphique' },
              { slug: 'calculer-limite-point', name: 'Calculer une limite en un point par substitution ou factorisation' },
            ],
            pedagogy: {
              intro:
                'La **limite en $a$** décrit la valeur vers laquelle $f(x)$ tend lorsque $x$ s\'approche de $a$ **sans forcément prendre la valeur $a$**. C\'est l\'outil central pour étudier les fonctions au BAC.',
              conceptual:
                'On observe le comportement de $f$ près de $a$ : les ordonnées se rapprochent d\'un nombre $L$, ou divergent vers $+\\infty$ ou $-\\infty$.',
              formal:
                '$\\lim_{x \\to a} f(x) = L$ signifie : pour tout $\\varepsilon > 0$, il existe $\\delta > 0$ tel que $0 < |x - a| < \\delta \\Rightarrow |f(x) - L| < \\varepsilon$.',
              formula: {
                text: '\\lim_{x \\to a} f(x) = L \\quad ; \\quad \\lim_{x \\to a} \\frac{x^2 - a^2}{x - a} = 2a',
                meaning: 'La limite peut exister même si $f(a)$ n\'est pas définie ; la factorisation lève parfois une indétermination.',
                variables: '$a$ : point visé ; $L$ : limite finie ; $f(a)$ : peut être absente ou différente de $L$.',
                conditions: 'On distingue limite à gauche $f(a^-)$ et limite à droite $f(a^+)$ ; elles doivent coïncider pour que la limite existe.',
                manipulation: 'Factoriser, simplifier les fractions rationnelles, utiliser les limites usuelles ($\\sin x / x$, etc.).',
              },
              viz: {
                kind: 'graph',
                title: 'Approche d\'une limite finie',
                config: { vizType: 'limit_approach', formula: '(x^2-4)/(x-2)', point: 2, limit: 4 },
                annotations: ['Observe les ordonnées quand $x \\to 2$.', 'La trou en $x = 2$ n\'empêche pas la limite.'],
              },
              prediction: {
                question: 'Si $\\lim_{x \\to 1} f(x) = 3$ mais $f(1)$ n\'est pas défini, que peut-on dire de $f$ en $1$ ?',
                hint: 'La limite ne dépend pas de la valeur en $a$.',
                explanation: 'La limite existe et vaut 3 ; seule la valeur en $a$ manque (prolongement possible).',
              },
              workedExample: {
                title: 'Calculer $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$',
                steps: [
                  'Forme indéterminée $\\frac{0}{0}$ en $x = 3$.',
                  'Factoriser : $\\frac{(x-3)(x+3)}{x-3} = x + 3$ pour $x \\neq 3$.',
                  'Donc la limite vaut $3 + 3 = 6$.',
                ],
              },
              practice: {
                question: '$\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}$ = ?',
                questionType: 'numeric',
                answer: 4,
                explanation: 'Après simplification $x + 2$, on obtient $4$ en $x = 2$.',
              },
              commonMistakes: [
                'Confondre $f(a)$ et $\\lim_{x \\to a} f(x)$.',
                'Conclure « limite n\'existe pas » sans étudier les limites à gauche et à droite.',
                'Simplifier avant de vérifier la forme indéterminée.',
              ],
              recognition: 'Fraction rationnelle avec dénominateur nul en $a$ → factoriser numérateur et dénominateur.',
              bacApplication:
                'Au BAC, les limites en un point servent à lever des indéterminations et à préparer l\'étude de continuité et de dérivabilité.',
              synthesis: [
                'La limite décrit le comportement local près de $a$.',
                'Elle peut exister sans que $f(a)$ soit définie.',
                'Comparer $f(a^-)$ et $f(a^+)$ est indispensable aux points critiques.',
              ],
              checkpoint: {
                question: 'Si $f(2) = 5$ et $\\lim_{x \\to 2} f(x) = 3$, alors $f$ est continue en 2.',
                questionType: 'true_false',
                answer: false,
                explanation: 'Faux : continuité exige $\\lim_{x \\to 2} f(x) = f(2)$.',
              },
            },
          },
          {
            slug: 'limite-infini',
            name: 'Limite d\'une fonction à l\'infini',
            description: 'Comportement asymptotique quand $x \\to +\\infty$ ou $x \\to -\\infty$.',
            skills: [
              { slug: 'calculer-limite-infini', name: 'Calculer une limite à l\'infini d\'une fonction rationnelle' },
              { slug: 'comparer-croissances', name: 'Comparer les croissances (polynôme, exponentielle, logarithme)' },
            ],
            pedagogy: {
              intro:
                'À l\'infini, on étudie la **branche infinie** de la courbe : horizontale, oblique ou parabolique selon le degré et la nature de $f$.',
              conceptual:
                'Quand $x$ devient très grand, seul le **terme dominant** (plus haut degré, ou fonction la plus rapide) gouverne le comportement.',
              formal:
                'Pour une fraction rationnelle $\\frac{P(x)}{Q(x)}$, comparer les degrés de $P$ et $Q$ donne la limite en $\\pm\\infty$.',
              formula: {
                text: '\\lim_{x \\to +\\infty} \\frac{a_n x^n + \\cdots}{b_m x^m + \\cdots} = \\begin{cases} 0 & n < m \\\\ \\frac{a_n}{b_m} & n = m \\\\ \\pm\\infty & n > m \\end{cases}',
                meaning: 'Le degré dominant détermine la limite à l\'infini.',
                variables: '$n, m$ : degrés ; $a_n, b_m$ : coefficients dominants.',
                conditions: 'Pour les fonctions usuelles : $\\lim_{x \\to +\\infty} e^x = +\\infty$, $\\lim_{x \\to +\\infty} \\ln x = +\\infty$ (sur $]0,+\\infty[$).',
                manipulation: 'Factoriser par le terme de plus haut degré au numérateur et au dénominateur.',
              },
              viz: {
                kind: 'graph',
                title: 'Limite à l\'infini d\'une rationnelle',
                config: { vizType: 'limit_approach', formula: '(2*x^2+1)/(x^2-3)', point: 100, limit: 2 },
                annotations: ['Les ordonnées se stabilisent autour de 2.', 'Asymptote horizontale $y = 2$.'],
              },
              prediction: {
                question: 'Que vaut $\\lim_{x \\to +\\infty} \\frac{3x + 1}{x^2 + 2}$ ?',
                hint: 'Compare les degrés : numérateur degré 1, dénominateur degré 2.',
                explanation: 'Degré du numérateur $<$ degré du dénominateur, donc la limite vaut $0$.',
              },
              workedExample: {
                title: 'Limite de $f(x) = \\frac{2x^2 + x - 1}{x^2 + 3}$ en $+\\infty$',
                steps: [
                  'Degrés égaux (2), factoriser par $x^2$ : $f(x) = \\frac{2 + 1/x - 1/x^2}{1 + 3/x^2}$.',
                  'Quand $x \\to +\\infty$, numérateur $\\to 2$, dénominateur $\\to 1$.',
                  'Donc $\\lim_{x \\to +\\infty} f(x) = 2$ : asymptote horizontale $y = 2$.',
                ],
              },
              practice: {
                question: '$\\lim_{x \\to +\\infty} \\frac{5x^2 - 1}{x^2 + 4}$ = ?',
                questionType: 'numeric',
                answer: 5,
                explanation: 'Degrés égaux : rapport des coefficients dominants $5/1 = 5$.',
              },
              commonMistakes: [
                'Oublier de factoriser par le plus haut degré.',
                'Confondre limite finie et divergence.',
                'Appliquer la règle des degrés sans réduire la fraction.',
              ],
              recognition: 'Fonction rationnelle en $+\\infty$ → comparer degrés ou factoriser par $x^n$.',
              bacApplication:
                'Les limites à l\'infini permettent de déterminer asymptotes horizontales et obliques dans l\'étude de fonctions.',
              synthesis: [
                'Terme dominant = clé à l\'infini.',
                'Rationnelle : comparer degrés numérateur/dénominateur.',
                'Résultat fini $\\Rightarrow$ asymptote horizontale possible.',
              ],
              checkpoint: {
                question: '$\\lim_{x \\to +\\infty} \\frac{x}{x+1} = 1$.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : degrés égaux, coefficients dominants 1 et 1.',
              },
            },
          },
        ],
      },
      {
        slug: 'operations-indeterminations',
        name: 'Opérations sur les limites et formes indéterminées',
        description: 'Combiner les limites et lever les formes $\\frac{0}{0}$, $\\frac{\\infty}{\\infty}$, $+\\infty - \\infty$.',
        concepts: [
          {
            slug: 'operations-limites',
            name: 'Opérations sur les limites',
            description: 'Somme, produit, quotient et composition de limites finies ou infinies.',
            skills: [
              { slug: 'appliquer-regles-operations', name: 'Appliquer les règles opératoires sur les limites' },
              { slug: 'gerer-limites-infinies', name: 'Gérer les formes $\\infty - \\infty$ et $\\infty \\times 0$' },
            ],
            pedagogy: {
              intro:
                'Les limites se **combinent** comme les nombres lorsque les formes ne sont pas indéterminées : somme, produit, quotient de limites finies restent finies (sauf division par zéro).',
              conceptual:
                'Chaque opération a des règles ; si le résultat est une **forme indéterminée**, il faut transformer l\'expression avant de conclure.',
              formal:
                'Si $\\lim f = L$ et $\\lim g = M$ finies : $\\lim(f+g) = L+M$, $\\lim(fg) = LM$, $\\lim(f/g) = L/M$ si $M \\neq 0$.',
              formula: {
                text: '\\lim(f \\pm g) = \\lim f \\pm \\lim g \\quad ; \\quad \\lim\\frac{f}{g} = \\frac{\\lim f}{\\lim g} \\ (\\lim g \\neq 0)',
                meaning: 'Les opérations s\'appliquent terme à terme si les limites existent et ne produisent pas d\'indétermination.',
                variables: '$L, M$ : limites finies ; cas infinis : tableau des formes usuelles.',
                conditions: 'Formes indéterminées : $\\frac{0}{0}$, $\\frac{\\infty}{\\infty}$, $0 \\times \\infty$, $+\\infty - \\infty$, $1^\\infty$, $0^0$.',
                manipulation: 'Factoriser, conjugué, mettre au même dénominateur, équivalents usuels ($\\sin x \\sim x$ près de 0).',
              },
              prediction: {
                question: 'Si $\\lim_{x \\to 0} f(x) = 2$ et $\\lim_{x \\to 0} g(x) = 0$, que vaut $\\lim_{x \\to 0} \\frac{f(x)}{g(x)}$ ?',
                hint: 'Forme $\\frac{2}{0}$ : étudier le signe de $g(x)$ près de 0.',
                explanation: 'Pas indéterminée : limite infinie (signe selon $g$), pas une valeur finie.',
              },
              workedExample: {
                title: 'Calculer $\\lim_{x \\to +\\infty} \\left(\\sqrt{x^2 + x} - x\\right)$',
                steps: [
                  'Forme $+\\infty - \\infty$ : multiplier par le conjugué.',
                  '$\\frac{x}{\\sqrt{x^2+x}+x} = \\frac{1}{\\sqrt{1+1/x}+1}$.',
                  'Quand $x \\to +\\infty$, expression $\\to \\frac{1}{2}$.',
                ],
              },
              practice: {
                question: 'Si $\\lim f = 3$ et $\\lim g = -1$, que vaut $\\lim (2f - g)$ ?',
                questionType: 'numeric',
                answer: 7,
                explanation: '$2 \\times 3 - (-1) = 7$.',
              },
              commonMistakes: [
                'Appliquer les règles sur une forme indéterminée sans transformation.',
                'Oublier le conjugué pour $\\infty - \\infty$ avec racines.',
                'Confondre $\\frac{L}{0}$ et $\\frac{0}{0}$.',
              ],
              recognition: 'Somme de racines en $+\\infty$ → conjugué ; produit avec $\\sin$ ou $e^x$ → équivalents.',
              bacApplication:
                'Le BAC propose souvent des limites combinant opérations et indéterminations sur fractions et expressions avec racines.',
              synthesis: [
                'Opérations directes si pas d\'indétermination.',
                'Identifier la forme avant de calculer.',
                'Conjugué et factorisation sont les outils de base.',
              ],
              checkpoint: {
                question: '$\\lim (f + g) = \\lim f + \\lim g$ est toujours vrai.',
                questionType: 'true_false',
                answer: false,
                explanation: 'Faux : seulement si les deux limites existent et la somme n\'est pas indéterminée.',
              },
            },
          },
          {
            slug: 'formes-indeterminees',
            name: 'Formes indéterminées et techniques de résolution',
            description: 'Reconnaître et lever les principales formes indéterminées du programme.',
            skills: [
              { slug: 'identifier-forme-indeterminee', name: 'Identifier une forme indéterminée' },
              { slug: 'lever-indetermination', name: 'Lever une indétermination par factorisation ou comparaison' },
            ],
            pedagogy: {
              intro:
                'Une **forme indéterminée** signifie que les règles opératoires ne suffisent pas : il faut **transformer** l\'expression (factoriser, simplifier, encadrer).',
              conceptual:
                'Le même symbole ($\\frac{0}{0}$, par exemple) peut mener à des limites différentes selon la fonction — d\'où la nécessité d\'analyser la structure.',
              formal:
                'Principales formes au BAC : $\\frac{0}{0}$, $\\frac{\\infty}{\\infty}$, $+\\infty - \\infty$, $0 \\times \\infty$. Techniques : factorisation, division par terme dominant, théorème des gendarmes.',
              formula: {
                text: '\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1 \\quad ; \\quad |u(x)| \\leq v(x),\\ \\lim v = 0 \\Rightarrow \\lim u = 0',
                meaning: 'Limite trigonométrique fondamentale et encadrement (gendarmes).',
                variables: '$u, v$ : fonctions ; $\\varepsilon$ : encadrement.',
                conditions: 'Gendarmes : $v(x) \\geq 0$ sur un voisinage, $\\lim v = 0$.',
                manipulation: 'Pour $\\frac{0}{0}$ rationnelle : factoriser. Pour trigonométrique : utiliser $\\sin x / x$ ou encadrement.',
              },
              viz: {
                kind: 'graph',
                title: 'Limite $\\sin(x)/x$ en 0',
                config: { vizType: 'limit_approach', formula: 'sin(x)/x', point: 0, limit: 1 },
                annotations: ['La courbe se prolonge par continuité en $(0,1)$.', 'Indétermination $\\frac{0}{0}$ levée.'],
              },
              prediction: {
                question: 'Quelle forme indéterminée reconnais-tu dans $\\lim_{x \\to 1} \\frac{x^2 - 1}{x - 1}$ ?',
                hint: 'Substitue $x = 1$ au numérateur et au dénominateur.',
                explanation: 'Forme $\\frac{0}{0}$ ; après factorisation la limite vaut $2$.',
              },
              workedExample: {
                title: 'Gendarmes : $\\lim_{x \\to 0} x^2 \\sin\\frac{1}{x}$',
                steps: [
                  'Pour $x \\neq 0$ : $-1 \\leq \\sin\\frac{1}{x} \\leq 1$.',
                  'Donc $-x^2 \\leq x^2 \\sin\\frac{1}{x} \\leq x^2$.',
                  '$\\lim x^2 = 0$ : par encadrement, la limite vaut $0$.',
                ],
              },
              practice: {
                question: '$\\lim_{x \\to 0} \\frac{\\sin(3x)}{x}$ = ?',
                questionType: 'numeric',
                answer: 3,
                explanation: '$\\frac{\\sin(3x)}{3x} \\times 3 \\to 1 \\times 3 = 3$.',
              },
              commonMistakes: [
                'Annuler sans factoriser (division par zéro symbolique).',
                'Utiliser $\\sin x / x = 1$ loin de 0 sans limite $x \\to 0$.',
                'Oublier les hypothèses du théorème des gendarmes.',
              ],
              recognition: 'Produit $x^n \\sin(1/x)$ en 0 → encadrement ; fraction nulle en $a$ → factoriser $(x-a)$.',
              bacApplication:
                'Les exercices de limites au BAC alternent factorisations, conjugués et encadrements sur fonctions trigonométriques ou rationnelles.',
              synthesis: [
                'Nommer la forme indéterminée avant d\'agir.',
                '$\\frac{0}{0}$ rationnelle → factorisation.',
                'Gendarmes : encadrer par une fonction de limite 0.',
              ],
              checkpoint: {
                question: '$\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$ est une limite usuelle du programme.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : référence incontournable pour les limites trigonométriques.',
              },
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'continuite',
    name: 'CONTINUITÉ',
    description:
      'Définir la continuité en un point et sur un intervalle, et appliquer le théorème des valeurs intermédiaires.',
    prerequisites: 'Limites de fonctions, encadrements, fonctions usuelles sur leur domaine.',
    topics: [
      {
        slug: 'definition-continuite',
        name: 'Continuité en un point et sur un intervalle',
        description: 'Relier limite et valeur de la fonction ; prolongement par continuité.',
        concepts: [
          {
            slug: 'continuite-point',
            name: 'Continuité en un point',
            description: '$f$ est continue en $a$ si $\\lim_{x \\to a} f(x) = f(a)$.',
            skills: [
              { slug: 'verifier-continuite-point', name: 'Vérifier la continuité en un point' },
              { slug: 'prolonger-continuite', name: 'Prolonger une fonction par continuité en un point' },
            ],
            pedagogy: {
              intro:
                'Une fonction est **continue en $a$** lorsque sa courbe ne « saute » pas : la limite en $a$ existe et coïncide avec la valeur $f(a)$.',
              conceptual:
                'Graphiquement, on peut tracer la courbe autour de $a$ sans lever le crayon. Une discontinuité correspond à un trou, un saut ou une asymptote verticale.',
              formal:
                '$f$ continue en $a$ $\\Leftrightarrow$ $\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = f(a)$.',
              formula: {
                text: 'f \\text{ continue en } a \\Leftrightarrow \\lim_{x \\to a} f(x) = f(a)',
                meaning: 'Trois quantités égales : limite à gauche, limite à droite, valeur en $a$.',
                variables: '$a$ : point étudié ; $f(a)$ : doit être définie.',
                conditions: 'Sur un intervalle $I$, $f$ continue en tout point de $I$ $\\Rightarrow$ $f$ continue sur $I$.',
                manipulation: 'Calculer les limites latérales ; si égales à $f(a)$, conclure ; sinon classifier la discontinuité.',
              },
              viz: {
                kind: 'graph',
                title: 'Continuité vs discontinuité',
                config: { vizType: 'function_study', formula: 'x^2', domain: [-2, 2] },
                annotations: ['$x^2$ est continue sur $\\mathbb{R}$.', 'Pas de saut ni de trou.'],
              },
              prediction: {
                question: 'Si $\\lim_{x \\to 2} f(x) = 5$ et $f(2) = 5$, que peut-on dire de $f$ en 2 ?',
                hint: 'Compare limite et valeur.',
                explanation: '$f$ est continue en $2$.',
              },
              workedExample: {
                title: 'Prolonger $g(x) = \\frac{x^2 - 1}{x - 1}$ par continuité en $1$',
                steps: [
                  '$g(1)$ n\'est pas définie ; $\\lim_{x \\to 1} g(x) = \\lim (x+1) = 2$.',
                  'On pose $\\tilde{g}(1) = 2$ et $\\tilde{g}(x) = g(x)$ si $x \\neq 1$.',
                  '$\\tilde{g}$ est le prolongement continu de $g$ en $1$.',
                ],
              },
              practice: {
                question: '$f(x) = |x|$ est-elle continue en $0$ ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $\\lim_{x \\to 0} |x| = 0 = f(0)$.',
              },
              commonMistakes: [
                'Conclure à la continuité sans vérifier $f(a)$.',
                'Oublier les limites latérales aux points de raccord.',
                'Confondre discontinuité évitable et asymptote verticale.',
              ],
              recognition: 'Point où le dénominateur s\'annule → calculer la limite puis prolonger si finie.',
              bacApplication:
                'Au BAC, on demande fréquemment de justifier la continuité ou de définir un prolongement continu sur un intervalle.',
              synthesis: [
                'Continuité = limite = valeur.',
                'Prolongement : poser $f(a) = \\lim_{x \\to a} f(x)$ si la limite existe.',
                'Fonctions usuelles continues sur leur domaine de définition.',
              ],
              checkpoint: {
                question: 'Toute fonction dérivable en $a$ est continue en $a$.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : dérivabilité implique continuité (réciproque fausse).',
              },
            },
          },
          {
            slug: 'continuite-intervalle',
            name: 'Continuité sur un intervalle et théorèmes',
            description: 'Somme, produit, quotient de fonctions continues ; continuité des fonctions usuelles.',
            skills: [
              { slug: 'composer-fonctions-continues', name: 'Utiliser la stabilité de la continuité par opérations' },
              { slug: 'justifier-continuite-intervalle', name: 'Justifier la continuité sur $[a,b]$ ou $\\mathbb{R}$' },
            ],
            pedagogy: {
              intro:
                'Les fonctions **usuelles** (polynômes, rationnelles sur leur domaine, $\\sin$, $\\cos$, $e^x$, $\\ln$) sont continues sur leur ensemble de définition ; les opérations préservent la continuité.',
              conceptual:
                'Sur un intervalle, la continuité garantit l\'absence de « cassure » sur tout le segment étudié — condition des grands théorèmes (TVI, existence d\'extremums sur segment compact).',
              formal:
                'Si $f$ et $g$ continues sur $I$, alors $f+g$, $f-g$, $fg$, et $f/g$ (si $g \\neq 0$) sont continues sur $I$.',
              prediction: {
                question: 'Si $f$ continue sur $[0,3]$ et $f(0) < 0 < f(3)$, que garantit le TVI ?',
                hint: 'Pense à une valeur intermédiaire nulle.',
                explanation: 'Il existe $c \\in ]0,3[$ tel que $f(c) = 0$.',
              },
              workedExample: {
                title: 'Continuité de $h(x) = \\frac{x^2 + 1}{x - 2}$',
                steps: [
                  'Numérateur et dénominateur : polynômes, donc continus sur $\\mathbb{R}$.',
                  'Quotient continu si dénominateur $\\neq 0$ : $x \\neq 2$.',
                  '$h$ continue sur $\\mathbb{R} \\setminus \\{2\\}$.',
                ],
              },
              practice: {
                question: 'La somme de deux fonctions continues sur $I$ est-elle continue sur $I$ ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : stabilité de la continuité par addition.',
              },
              commonMistakes: [
                'Affirmer la continuité sur $\\mathbb{R}$ sans exclure les points où le dénominateur s\'annule.',
                'Appliquer le TVI sans vérifier la continuité sur le segment.',
                'Confondre continuité sur ouvert et sur segment fermé.',
              ],
              recognition: 'Expression composée de fonctions usuelles → identifier le domaine maximal de continuité.',
              bacApplication:
                'Justifier la continuité sur $[a,b]$ est une étape standard avant d\'appliquer le théorème des valeurs intermédiaires ou l\'existence d\'une solution d\'équation.',
              synthesis: [
                'Opérations : continuité stable sur $I$.',
                'Domaine = ensemble où l\'expression a un sens.',
                'TVI requiert continuité sur segment $[a,b]$.',
              ],
              checkpoint: {
                question: 'Le produit de deux fonctions continues est continu.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : propriété algébrique de la continuité.',
              },
            },
          },
        ],
      },
      {
        slug: 'tvi-applications',
        name: 'Théorème des valeurs intermédiaires',
        description: 'Existence de solutions d\'équations et dichotomie.',
        concepts: [
          {
            slug: 'tvi-enonce',
            name: 'Énoncé et interprétation du TVI',
            description: 'Une fonction continue sur $[a,b]$ prend toute valeur intermédiaire entre $f(a)$ et $f(b)$.',
            skills: [
              { slug: 'appliquer-tvi', name: 'Appliquer le TVI pour prouver l\'existence d\'une solution' },
              { slug: 'encadrer-solution', name: 'Encadrer une solution par dichotomie ou tableau de signes' },
            ],
            pedagogy: {
              intro:
                'Le **théorème des valeurs intermédiaires** (TVI) affirme qu\'une fonction continue sur $[a,b]$ ne peut pas « sauter » une valeur entre $f(a)$ et $f(b)$.',
              conceptual:
                'Si la courbe part en dessous d\'une droite horizontale $y = k$ et finit au-dessus (ou l\'inverse), elle coupe nécessairement $y = k$ au moins une fois.',
              formal:
                'Si $f$ continue sur $[a,b]$ et $k$ est compris entre $f(a)$ et $f(b)$, alors $\\exists\\, c \\in [a,b]$ tel que $f(c) = k$.',
              formula: {
                text: 'f \\text{ continue sur } [a,b],\\ f(a) \\cdot f(b) < 0 \\Rightarrow \\exists c \\in ]a,b[,\\ f(c) = 0',
                meaning: 'Cas particulier très utilisé : existence d\'un zéro si changement de signe.',
                variables: '$a, b$ : bornes ; $c$ : point intermédiaire ; $k$ : valeur cible.',
                conditions: 'Continuité sur **segment fermé** $[a,b]$ indispensable.',
                manipulation: 'Calculer $f(a)$ et $f(b)$ ; vérifier encadrement de $k$ ou produit négatif pour un zéro.',
              },
              viz: {
                kind: 'graph',
                title: 'TVI — existence d\'un zéro',
                config: { vizType: 'function_study', formula: 'x^3 - x - 1', domain: [1, 2] },
                annotations: ['$f(1) < 0$ et $f(2) > 0$.', 'Au moins un zéro sur $]1,2[$.'],
              },
              prediction: {
                question: 'Si $f$ continue sur $[0,4]$, $f(0) = -2$ et $f(4) = 3$, existe-t-il $c$ avec $f(c) = 0$ ?',
                hint: '0 est entre $-2$ et $3$.',
                explanation: 'Oui, par le TVI (corollaire du changement de signe).',
              },
              workedExample: {
                title: 'Montrer que $x^3 + x - 1 = 0$ admet une unique solution sur $]0,1[$',
                steps: [
                  'Poser $f(x) = x^3 + x - 1$, continue sur $\\mathbb{R}$ (polynôme).',
                  '$f(0) = -1 < 0$ et $f(1) = 1 > 0$ : existence d\'un zéro sur $]0,1[$ par TVI.',
                  'Étude de monotonie ($f\' > 0$) pour l\'unicité (hors TVI strict, mais classique au BAC).',
                ],
              },
              practice: {
                question: 'Le TVI garantit-il l\'unicité de la solution $f(c) = k$ ?',
                questionType: 'true_false',
                answer: false,
                explanation: 'Faux : le TVI garantit l\'existence, pas l\'unicité.',
              },
              commonMistakes: [
                'Appliquer le TVI sans continuité sur un segment fermé.',
                'Confondre existence (TVI) et unicité (monotonie stricte).',
                'Oublier de calculer $f(a)$ et $f(b)$ numériquement.',
              ],
              recognition: 'Équation $f(x) = k$ avec $f$ continue → encadrer $k$ entre $f(a)$ et $f(b)$.',
              bacApplication:
                'Les exercices d\'analyse au BAC utilisent le TVI pour prouver l\'existence d\'intersections ou de racines d\'équations transcendantes.',
              synthesis: [
                'TVI : valeurs intermédiaires atteintes.',
                'Changement de signe $\\Rightarrow$ au moins un zéro.',
                'Unicité : étude de monotonie en complément.',
              ],
              checkpoint: {
                question: 'Si $f$ continue sur $[a,b]$ et $f(a) = f(b)$, alors $f$ est constante.',
                questionType: 'true_false',
                answer: false,
                explanation: 'Faux : le TVI ne dit pas cela (contre-exemple : parabole).',
              },
            },
          },
          {
            slug: 'tvi-dichotomie',
            name: 'Encadrement et dichotomie',
            description: 'Approcher une solution par divisions successives de l\'intervalle.',
            skills: [
              { slug: 'dichotomie-intervalle', name: 'Appliquer une étape de dichotomie' },
              { slug: 'precision-encadrement', name: 'Estimer la précision d\'un encadrement' },
            ],
            pedagogy: {
              intro:
                'La **dichotomie** exploite le TVI : on coupe l\'intervalle en deux et on conserve la moitié où le changement de signe persiste, affinant l\'encadrement de la solution.',
              conceptual:
                'Chaque étape réduit la longueur de l\'intervalle de moitié ; après $n$ étapes, la précision est environ $\\frac{b-a}{2^n}$.',
              formal:
                'Si $f(a) \\cdot f(m) < 0$ avec $m = \\frac{a+b}{2}$, une solution est dans $[a,m]$ ; sinon dans $[m,b]$.',
              prediction: {
                question: 'Après 3 dichotomies sur $[0,8]$, quelle est la longueur maximale de l\'intervalle restant ?',
                hint: 'Diviser par 2 à chaque étape.',
                explanation: '$8 / 2^3 = 1$ : longueur au plus 1.',
              },
              workedExample: {
                title: 'Une étape de dichotomie pour $f(x) = x^2 - 2$ sur $[1,2]$',
                steps: [
                  '$f(1) = -1 < 0$, $f(2) = 2 > 0$ : zéro sur $[1,2]$.',
                  '$m = 1{,}5$ : $f(1{,}5) = 0{,}25 > 0$ → conserver $[1, 1{,}5]$.',
                  '$\\sqrt{2}$ est encadré dans un intervalle de longueur $0{,}5$.',
                ],
              },
              practice: {
                question: 'Sur $[0,4]$, après 2 dichotomies, longueur max de l\'intervalle ?',
                questionType: 'numeric',
                answer: 1,
                explanation: '$4 / 2^2 = 1$.',
              },
              commonMistakes: [
                'Conserver le mauvais sous-intervalle (sans changement de signe).',
                'Oublier que la fonction doit rester continue sur le segment.',
                'Confondre nombre d\'étapes et précision décimale.',
              ],
              recognition: 'Demande d\'« encadrement de $\\sqrt{2}$ » ou « approcher une racine » → dichotomie + TVI.',
              bacApplication:
                'La dichotomie illustre une méthode numérique d\'approximation de racines, fréquente dans les problèmes d\'existence et d\'encadrement.',
              synthesis: [
                'Dichotomie = TVI + division répétée.',
                'Précision $\\approx (b-a)/2^n$ après $n$ coupes.',
                'Conserver l\'intervalle où $f$ change de signe.',
              ],
              checkpoint: {
                question: 'La dichotomie nécessite $f(a) \\cdot f(b) < 0$ sur le segment initial.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : sinon on ne sait pas qu\'un zéro est sur le segment.',
              },
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'derivation-primitives',
    name: 'DÉRIVATION – PRIMITIVES',
    description:
      'Nombre dérivé, règles de dérivation, lien dérivée-variations et calcul de primitives usuelles.',
    prerequisites: 'Limites de fonctions, continuité, fonctions polynômes et rationnelles simples.',
    topics: [
      {
        slug: 'nombre-derive',
        name: 'Nombre dérivé et fonction dérivée',
        description: 'Taux de variation instantané et tangente à la courbe.',
        concepts: [
          {
            slug: 'taux-accroissement',
            name: 'Taux d\'accroissement et nombre dérivé',
            description: 'La dérivée en $a$ est la limite du taux de variation lorsque $h \\to 0$.',
            skills: [
              { slug: 'calculer-taux-accroissement', name: 'Calculer un taux d\'accroissement' },
              { slug: 'calculer-nombre-derive', name: 'Calculer un nombre dérivé par la définition' },
            ],
            pedagogy: {
              intro:
                'Le **nombre dérivé** $f\'(a)$ mesure la vitesse de variation instantanée de $f$ en $a$ ; c\'est la pente de la **tangente** à la courbe au point d\'abscisse $a$.',
              conceptual:
                'Le taux d\'accroissement moyen sur $[a, a+h]$ se rapproche d\'une valeur limite quand $h$ tend vers $0$ : c\'est la pente locale de la courbe.',
              formal:
                '$f\'(a) = \\lim_{h \\to 0} \\frac{f(a+h) - f(a)}{h}$ (si la limite existe, $f$ est dérivable en $a$).',
              formula: {
                text: 'f\'(a) = \\lim_{h \\to 0} \\frac{f(a+h)-f(a)}{h} \\quad ; \\quad y = f\'(a)(x-a) + f(a)',
                meaning: 'Définition du nombre dérivé et équation de la tangente.',
                variables: '$h$ : accroissement ; $f\'(a)$ : coefficient directeur de la tangente.',
                conditions: 'Dérivabilité en $a$ $\\Rightarrow$ continuité en $a$ (réciproque fausse).',
                manipulation: 'Calculer le quotient de différence, simplifier, prendre la limite quand $h \\to 0$.',
              },
              viz: {
                kind: 'graph',
                title: 'Tangente à une parabole',
                config: { vizType: 'quadratic_tangent', a: 1, b: -2, c: 1, x0: 2 },
                annotations: ['La tangente touche la courbe en un seul point localement.', 'Sa pente vaut $f\'(x_0)$.'],
              },
              prediction: {
                question: 'Si $f(x) = x^2$, que vaut $f\'(2)$ par la définition ?',
                hint: 'Calcule $\\frac{(2+h)^2 - 4}{h}$ puis fais $h \\to 0$.',
                explanation: '$f\'(2) = 4$ (pente de la tangente en $x = 2$).',
              },
              workedExample: {
                title: 'Dérivée de $f(x) = x^2$ en $a = 3$ par la définition',
                steps: [
                  '$\\frac{f(3+h)-f(3)}{h} = \\frac{(3+h)^2 - 9}{h} = \\frac{6h + h^2}{h} = 6 + h$.',
                  '$\\lim_{h \\to 0} (6 + h) = 6$.',
                  'Donc $f\'(3) = 6$ ; tangente : $y = 6(x-3) + 9 = 6x - 9$.',
                ],
              },
              practice: {
                question: 'Pour $f(x) = 5x + 2$, $f\'(1)$ = ?',
                questionType: 'numeric',
                answer: 5,
                explanation: 'Fonction affine : dérivée constante égale au coefficient directeur, 5.',
              },
              commonMistakes: [
                'Oublier de simplifier par $h$ avant la limite.',
                'Confondre tangente et sécante.',
                'Utiliser $f(a+h)-f(a)$ sans diviser par $h$.',
              ],
              recognition: 'Demande de « pente de la tangente en $a$ » → nombre dérivé $f\'(a)$.',
              bacApplication:
                'Au BAC, la définition du nombre dérivé sert à démontrer des formules ou à étudier la dérivabilité en un point.',
              synthesis: [
                'Dérivée = limite du taux d\'accroissement.',
                'Interprétation géométrique : pente de la tangente.',
                'Dérivable $\\Rightarrow$ continue.',
              ],
              checkpoint: {
                question: 'Si $f$ est dérivable en $a$, alors $f$ est continue en $a$.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : théorème fondamental (réciproque fausse).',
              },
            },
          },
          {
            slug: 'regles-derivation',
            name: 'Règles de dérivation et dérivées usuelles',
            description: 'Formules $(u+v)\'$, $(uv)\'$, $(u/v)\'$, $(u \\circ v)\'$ et tableau des dérivées.',
            skills: [
              { slug: 'deriver-polynome', name: 'Dériver polynômes et fonctions usuelles' },
              { slug: 'appliquer-regles-composition', name: 'Appliquer la dérivation de composées simples' },
            ],
            pedagogy: {
              intro:
                'Les **règles de dérivation** permettent de calculer $f\'(x)$ sans repasser par la définition : somme, produit, quotient et composée.',
              conceptual:
                'Chaque fonction élémentaire ($x^n$, $e^x$, $\\ln x$, $\\sin x$…) a une dérivée mémorisée ; les règles combinent ces briques.',
              formal:
                '$(u+v)\' = u\' + v\'$ ; $(uv)\' = u\'v + uv\'$ ; $\\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}$ ; $(u \\circ v)\' = (u\' \\circ v) \\times v\'$.',
              formula: {
                text: '(x^n)\' = n x^{n-1} \\quad ; \\quad (e^x)\' = e^x \\quad ; \\quad (\\ln x)\' = \\frac{1}{x} \\quad ; \\quad (\\sin x)\' = \\cos x',
                meaning: 'Tableau des dérivées usuelles du programme tunisien.',
                variables: '$n \\in \\mathbb{Z}$ pour les puissances ; $\\ln x$ défini sur $]0,+\\infty[$.',
                conditions: 'Quotient : $v(x) \\neq 0$ ; composée : domaines compatibles.',
                manipulation: 'Identifier $u$ et $v$ ; dériver terme à terme ; simplifier le résultat.',
              },
              viz: {
                kind: 'graph',
                title: 'Courbe et tangente — dérivée graphique',
                config: { vizType: 'quadratic_tangent', a: 1, b: 0, c: -4, x0: 1 },
              },
              prediction: {
                question: 'Que vaut la dérivée de $f(x) = x^3 - 2x$ en $x = 1$ ?',
                hint: 'Dérive terme à terme puis substitue $x = 1$.',
                explanation: '$f\'(x) = 3x^2 - 2$ donc $f\'(1) = 1$.',
              },
              workedExample: {
                title: 'Dériver $g(x) = (2x+1)(x^2 - 3)$',
                steps: [
                  'Produit : $g\' = (2)(x^2-3) + (2x+1)(2x)$.',
                  '$g\'(x) = 2x^2 - 6 + 4x^2 + 2x = 6x^2 + 2x - 6$.',
                  'Vérification possible en développant d\'abord $g$.',
                ],
              },
              practice: {
                question: '$(x^2)\' = 2x$ — vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : formule de dérivation des puissances.',
              },
              commonMistakes: [
                'Oublier la règle du produit ($(uv)\' \\neq u\'v\'$).',
                'Erreur de signe dans $\\frac{u\'v - uv\'}{v^2}$.',
                'Dériver $e^{2x}$ comme $e^{2x}$ sans facteur 2 (composée).',
              ],
              recognition: 'Produit de deux fonctions → règle $(uv)\'$ ; fraction → quotient ; $e^{u(x)}$ → composée.',
              bacApplication:
                'Le calcul de dérivées est omniprésent au BAC pour tableaux de variations, tangentes et optimisation.',
              synthesis: [
                'Mémoriser dérivées usuelles.',
                'Produit, quotient, composée : trois règles essentielles.',
                'Toujours simplifier $f\'(x)$ avant étude de signe.',
              ],
              checkpoint: {
                question: '$(\\cos x)\' = -\\sin x$.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : dérivée trigonométrique standard.',
              },
            },
          },
        ],
      },
      {
        slug: 'primitives',
        name: 'Primitives et équations différentielles simples',
        description: 'Rechercher $F$ telle que $F\' = f$ ; primitives usuelles.',
        concepts: [
          {
            slug: 'notion-primitive',
            name: 'Notion de primitive',
            description: '$F$ est une primitive de $f$ sur $I$ si $F\'(x) = f(x)$ pour tout $x \\in I$.',
            skills: [
              { slug: 'verifier-primitive', name: 'Vérifier qu\'une fonction est primitive d\'une autre' },
              { slug: 'trouver-primitive-polynome', name: 'Trouver une primitive d\'un polynôme' },
            ],
            pedagogy: {
              intro:
                'Une **primitive** de $f$ « remonte » la dérivation : c\'est l\'opération inverse locale de la dérivée, à constante près.',
              conceptual:
                'Si $F\' = f$, alors connaître $F$ permet de retrouver des informations globales sur $f$ (aires, évolution cumulée).',
              formal:
                'Si $F$ primitive de $f$ sur $I$, alors toute primitive est $F + C$ ($C \\in \\mathbb{R}$) : famille de primitives.',
              formula: {
                text: 'F\' = f \\Rightarrow F(x) = \\int f(x)\\,dx + C \\quad ; \\quad \\text{primitives de } x^n : \\frac{x^{n+1}}{n+1} + C \\ (n \\neq -1)',
                meaning: 'Notation intégrale informelle ; règle inverse de $(x^n)\'$.',
                variables: '$C$ : constante d\'intégration ; $I$ : intervalle ouvert.',
                conditions: '$f$ continue sur $I$ garantit l\'existence de primitives (théorème admis).',
                manipulation: 'Dériver la candidate $F$ : si on retrouve $f$, c\'est une primitive.',
              },
              prediction: {
                question: 'Quelle est une primitive de $f(x) = 2x$ ?',
                hint: 'Quelle fonction a pour dérivée $2x$ ?',
                explanation: '$F(x) = x^2 + C$ convient pour tout $C$.',
              },
              workedExample: {
                title: 'Primitive de $f(x) = 3x^2 - 4x + 1$',
                steps: [
                  'Primitive terme à terme : $F(x) = x^3 - 2x^2 + x + C$.',
                  'Vérification : $F\'(x) = 3x^2 - 4x + 1 = f(x)$.',
                  '$C$ reste arbitraire sans condition initiale.',
                ],
              },
              practice: {
                question: 'Une primitive de $f(x) = 5$ sur $\\mathbb{R}$ est $5x + 3$. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $(5x+3)\' = 5$.',
              },
              commonMistakes: [
                'Oublier la constante $C$.',
                'Erreur sur $\\frac{x^{n+1}}{n+1}$ quand $n = -1$ (cas $\\ln |x|$).',
                'Confondre primitive et intégrale définie.',
              ],
              recognition: '« Trouver $F$ telle que $F\' = f$ » → recherche de primitive.',
              bacApplication:
                'Les primitives préparent le calcul intégral et la résolution d\'équations différentielles $y\' = ay + b$.',
              synthesis: [
                'Primitive : opération inverse de dérivation.',
                'Infinité de primitives : $F + C$.',
                'Vérifier en dérivant.',
              ],
              checkpoint: {
                question: 'Deux primitives d\'une même fonction sur un intervalle diffèrent d\'une constante.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : conséquence directe du théorème sur les primitives.',
              },
            },
          },
          {
            slug: 'primitives-usuelles',
            name: 'Tableau des primitives usuelles',
            description: 'Primitives de $x^n$, $e^x$, $\\frac{1}{x}$, $\\sin x$, $\\cos x$ et formes $u\' e^u$, $\\frac{u\'}{u}$.',
            skills: [
              { slug: 'utiliser-tableau-primitives', name: 'Utiliser le tableau des primitives usuelles' },
              { slug: 'reconnaitre-forme-u-prime', name: 'Reconnaître les formes $u\'e^u$ et $u\'/u$' },
            ],
            pedagogy: {
              intro:
                'Comme pour les dérivées, un **tableau de primitives** accélère le calcul : il faut reconnaître la structure $u\' \\times g(u)$.',
              conceptual:
                'Les formes $u\' e^u$ et $\\frac{u\'}{u}$ apparaissent très souvent ; leur primitive s\'écrit immédiatement en $e^u$ et $\\ln |u|$.',
              formal:
                '$\\int u\' e^u\\, dx = e^u + C$ ; $\\int \\frac{u\'}{u}\\, dx = \\ln |u| + C$ (avec $u$ ne s\'annulant pas sur $I$).',
              formula: {
                text: '\\int e^x dx = e^x + C \\quad ; \\quad \\int \\frac{1}{x} dx = \\ln|x| + C \\quad ; \\quad \\int \\cos x\\, dx = \\sin x + C',
                meaning: 'Primitives de référence du programme.',
                variables: '$u$ : fonction composée ; $C$ : constante.',
                conditions: 'Domaine adapté : $x \\neq 0$ pour $\\frac{1}{x}$ ; $u > 0$ ou $\\ln |u|$.',
                manipulation: 'Identifier $u$ et $u\'$ ; ajuster un coefficient multiplicatif si nécessaire.',
              },
              prediction: {
                question: 'Une primitive de $e^{2x}$ est $\\frac{1}{2} e^{2x} + C$. Pourquoi le facteur $\\frac{1}{2}$ ?',
                hint: 'Dérivée de $e^{2x}$ : composée avec $u = 2x$.',
                explanation: '$(\\frac{1}{2} e^{2x})\' = e^{2x}$ car $(2x)\' = 2$.',
              },
              workedExample: {
                title: 'Primitive de $f(x) = \\frac{2x}{x^2 + 1}$ sur $\\mathbb{R}$',
                steps: [
                  'Poser $u = x^2 + 1$, alors $u\' = 2x$.',
                  '$f = \\frac{u\'}{u}$ : primitive $F(x) = \\ln(x^2 + 1) + C$ ($u > 0$).',
                  'Vérification : $F\' = \\frac{2x}{x^2+1}$.',
                ],
              },
              practice: {
                question: 'Une primitive de $\\cos x$ est $\\sin x + 1$. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $(\\sin x + 1)\' = \\cos x$.',
              },
              commonMistakes: [
                'Oublier le coefficient $\\frac{1}{a}$ pour $e^{ax}$.',
                'Utiliser $\\ln u$ sans valeur absolue quand $u$ peut être négative.',
                'Confondre $\\int u\' u^n$ et $\\int \\frac{u\'}{u}$.',
              ],
              recognition: 'Numérateur = dérivée du dénominateur → $\\ln |u|$ ; facteur $u\'$ avec $e^u$ → $e^u$.',
              bacApplication:
                'Reconnaître $u\'/u$ et $u\' e^u$ est une compétence clé pour les intégrales au BAC.',
              synthesis: [
                'Tableau miroir des dérivées usuelles.',
                'Formes $u\' e^u$ et $u\'/u$ : primitives immédiates.',
                'Toujours ajuster les coefficients.',
              ],
              checkpoint: {
                question: '$\\int \\frac{1}{x}\\, dx = \\ln x + C$ sur $]0,+\\infty[$.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : sur les positifs, $|x| = x$.',
              },
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'etude-fonctions',
    name: 'ÉTUDE DE FONCTIONS',
    description:
      'Construire un tableau de variations, identifier extremums, asymptotes et convexité à partir de la dérivée.',
    prerequisites: 'Dérivation, limites, continuité, signe du polynôme du second degré.',
    topics: [
      {
        slug: 'variations-extremums',
        name: 'Variations et extremums',
        description: 'Lien entre signe de $f\'$ et monotonie ; maxima et minima locaux.',
        concepts: [
          {
            slug: 'tableau-variations',
            name: 'Tableau de variations',
            description: 'Organiser le signe de $f\'$ et les limites aux bornes du domaine.',
            skills: [
              { slug: 'construire-tableau-variations', name: 'Construire un tableau de variations complet' },
              { slug: 'interpreter-signe-derivee', name: 'Interpréter le signe de $f\'$ sur un intervalle' },
            ],
            pedagogy: {
              intro:
                'L\'**étude de fonction** au BAC suit une démarche systématique : domaine, limites, dérivée, signe de $f\'$, tableau de variations, courbe.',
              conceptual:
                'Si $f\' > 0$ sur un intervalle, $f$ y est croissante ; si $f\' < 0$, décroissante. Les zéros de $f\'$ signalent des extremums possibles.',
              formal:
                'Si $f$ dérivable sur $I$ : $f\' > 0$ sur $I$ $\\Rightarrow$ $f$ strictement croissante ; $f\' < 0$ $\\Rightarrow$ strictement décroissante.',
              formula: {
                text: 'f\' > 0 \\Rightarrow f \\nearrow \\quad ; \\quad f\' < 0 \\Rightarrow f \\searrow \\quad ; \\quad f\'(a) = 0 \\Rightarrow \\text{ extremum possible}',
                meaning: 'Règles de monotonie et condition nécessaire d\'extremum intérieur.',
                variables: '$f\'$ : dérivée première ; $a$ : point critique.',
                conditions: '$f\'(a) = 0$ ne garantit pas un extremum (ex. $x^3$ en 0).',
                manipulation: 'Factoriser $f\'(x)$ ; tableau de signes ; relier aux variations de $f$.',
              },
              viz: {
                kind: 'graph',
                title: 'Étude complète d\'une fonction rationnelle',
                config: { vizType: 'function_study', formula: '(x^2-1)/(x+2)', domain: [-4, 4] },
                annotations: ['Repère domaine et asymptotes.', 'Relie tableau et graphique.'],
              },
              prediction: {
                question: 'Si $f\'(x) = x(x-2)$, sur quels intervalles $f$ est-elle croissante ?',
                hint: 'Signe du produit $x(x-2)$.',
                explanation: '$f\' > 0$ sur $]-\\infty,0[ \\cup ]2,+\\infty[$ : croissante sur ces intervalles.',
              },
              workedExample: {
                title: 'Variations de $f(x) = x^3 - 3x + 1$',
                steps: [
                  '$f\'(x) = 3x^2 - 3 = 3(x-1)(x+1)$.',
                  '$f\' > 0$ si $x < -1$ ou $x > 1$ ; $f\' < 0$ si $-1 < x < 1$.',
                  'Maximum local en $-1$, minimum local en $1$ ; tableau de variations complet.',
                ],
              },
              practice: {
                question: 'Si $f\' > 0$ sur $[1,3]$, $f$ est croissante sur $[1,3]$. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : théorème de monotonie par la dérivée.',
              },
              commonMistakes: [
                'Oublier le domaine de définition dans le tableau.',
                'Conclure à un extremum dès $f\'(a) = 0$ sans changement de signe.',
                'Erreur de signe sur produit ou quotient de facteurs.',
              ],
              recognition: 'Énoncé « étudier et représenter $f$ » → enchaîner limites, $f\'$, tableau, courbe.',
              bacApplication:
                'L\'étude de fonctions est un exercice-type au BAC : polynômes, rationnelles, ou combinaisons avec $\\ln$ et $e^x$.',
              synthesis: [
                'Signe de $f\'$ $\\Rightarrow$ variations de $f$.',
                'Points critiques : zéros de $f\'$ dans le domaine.',
                'Tableau = synthèse limites + variations.',
              ],
              checkpoint: {
                question: '$f\'(a) = 0$ implique toujours un extremum en $a$.',
                questionType: 'true_false',
                answer: false,
                explanation: 'Faux : point d\'inflexion possible (ex. $x^3$ en 0).',
              },
            },
          },
          {
            slug: 'extremums-optimisation',
            name: 'Extremums locaux et problèmes d\'optimisation',
            description: 'Identifier maxima/minima et modéliser un problème concret.',
            skills: [
              { slug: 'determiner-extremum-local', name: 'Déterminer les extremums locaux d\'une fonction' },
              { slug: 'modeliser-optimisation', name: 'Modéliser et résoudre un problème d\'optimisation simple' },
            ],
            pedagogy: {
              intro:
                'Un **extremum local** est un maximum ou minimum « au voisinage » d\'un point ; en optimisation, on cherche la meilleure valeur d\'une grandeur modélisée par $f$.',
              conceptual:
                'Au sommet d\'une col (maximum) ou au fond d\'un creux (minimum), la tangente est horizontale si $f$ est dérivable : $f\'(a) = 0$.',
              formal:
                'Maximum local en $a$ : $\\exists\\, \\eta > 0$, $\\forall x \\in ]a-\\eta, a+\\eta[$, $f(x) \\leq f(a)$. Minimum local : inégalité inversée.',
              formula: {
                text: 'f\'(a) = 0 \\text{ et } f\' \\text{ change de } + \\text{ à } - \\Rightarrow \\text{ max local}',
                meaning: 'Critère du changement de signe de $f\'$.',
                variables: '$a$ : abscisse critique ; $f(a)$ : valeur extrémale locale.',
                conditions: 'Sur segment fermé $[a,b]$, extremum global : comparer valeurs aux critiques et aux bornes.',
                manipulation: 'Résoudre $f\'(x) = 0$ ; étudier signe ; calculer $f$ aux points retenus.',
              },
              viz: {
                kind: 'graph',
                title: 'Extremums d\'une cubique',
                config: { vizType: 'function_study', formula: 'x^3 - 3*x', domain: [-3, 3] },
                annotations: ['Maximum en $x = -1$, minimum en $x = 1$.', 'Courbe cohérente avec $f\'$.'],
              },
              prediction: {
                question: 'Pour $f(x) = -x^2 + 4x$, où se situe le maximum ?',
                hint: '$f\'(x) = -2x + 4$ ; annule en $x = 2$.',
                explanation: 'Maximum en $x = 2$ (parabole tournée vers le bas).',
              },
              workedExample: {
                title: 'Optimiser l\'aire d\'un rectangle de périmètre 20',
                steps: [
                  'Modèle : largeur $x$, longueur $10 - x$, aire $A(x) = x(10-x)$, $x \\in ]0,10[$.',
                  '$A\'(x) = 10 - 2x = 0 \\Rightarrow x = 5$ (carré).',
                  '$A(5) = 25$ : aire maximale pour le carré.',
                ],
              },
              practice: {
                question: 'Sur $[0,2]$, $f(x) = x(2-x)$ admet un maximum en $x = 1$. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : parabole, sommet en $x = 1$.',
              },
              commonMistakes: [
                'Ne comparer que les points critiques sans les bornes du segment.',
                'Confondre maximum local et global.',
                'Oublier les contraintes du modèle (domaine physique).',
              ],
              recognition: 'Problème de « plus grande aire », « coût minimal » → modèle $f(x)$ + étude de $f$.',
              bacApplication:
                'Les problèmes d\'optimisation au BAC mêlent géométrie ou économie élémentaire et étude de fonction sur un intervalle.',
              synthesis: [
                'Extremum local : changement de signe de $f\'$.',
                'Extremum global sur segment : comparer critiques et bornes.',
                'Modéliser avant de dériver.',
              ],
              checkpoint: {
                question: 'Sur un segment, l\'extremum global est toujours atteint en un point où $f\' = 0$.',
                questionType: 'true_false',
                answer: false,
                explanation: 'Faux : peut être atteint aux bornes $a$ ou $b$.',
              },
            },
          },
        ],
      },
      {
        slug: 'convexite-asymptotes',
        name: 'Convexité et asymptotes',
        description: 'Inflexion, concavité et branches infinies.',
        concepts: [
          {
            slug: 'convexite-concavite',
            name: 'Convexité et point d\'inflexion',
            description: 'Signe de $f\'\'$ et courbure de la courbe.',
            skills: [
              { slug: 'etudier-convexite', name: 'Étudier la convexité via $f\'\'$' },
              { slug: 'identifier-point-inflexion', name: 'Identifier un point d\'inflexion' },
            ],
            pedagogy: {
              intro:
                'La **convexité** décrit la « forme » de la courbe : convexe si elle « encadre » ses tangentes, concave si elle est « au-dessus » de ses tangentes localement.',
              conceptual:
                'Si $f\'\' > 0$, la courbe est convexe (croissance de $f\'$) ; si $f\'\' < 0$, concave. Un **point d\'inflexion** change de convexité.',
              formal:
                '$f$ convexe sur $I$ si $\\forall a,b \\in I$, $f((1-t)a + tb) \\leq (1-t)f(a) + tf(b)$. Pratique : $f\'\' > 0$ sur $I$ $\\Rightarrow$ convexe.',
              formula: {
                text: 'f\'\' > 0 \\Rightarrow \\text{ convexe} \\quad ; \\quad f\'\' < 0 \\Rightarrow \\text{ concave} \\quad ; \\quad f\'\'(a) = 0 \\text{ et changement de signe } \\Rightarrow \\text{ inflexion}',
                meaning: 'Critères par la dérivée seconde.',
                variables: '$f\'\'$ : dérivée seconde ; tangente en point d\'inflexion traverse la courbe.',
                conditions: '$f$ doit être deux fois dérivable sur l\'intervalle étudié.',
                manipulation: 'Calculer $f\'\'$ ; tableau de signes ; relier à la forme de la courbe.',
              },
              viz: {
                kind: 'graph',
                title: 'Point d\'inflexion d\'une cubique',
                config: { vizType: 'function_study', formula: 'x^3', domain: [-2, 2] },
                annotations: ['Inflexion en $(0,0)$.', '$f\'\'$ change de signe en 0.'],
              },
              prediction: {
                question: 'Si $f(x) = x^3$, que vaut $f\'\'(0)$ et que peut-on conclure ?',
                hint: '$f\'\'(x) = 6x$.',
                explanation: '$f\'\'(0) = 0$ avec changement de signe : point d\'inflexion en 0.',
              },
              workedExample: {
                title: 'Convexité de $f(x) = x e^{-x}$ sur $[0,+\\infty[$',
                steps: [
                  '$f\'(x) = (1-x)e^{-x}$ ; $f\'\'(x) = (x-2)e^{-x}$.',
                  '$f\'\' > 0$ si $x > 2$ : convexe sur $[2,+\\infty[$.',
                  '$f\'\' < 0$ si $0 \\leq x < 2$ : concave sur $[0,2[$ ; inflexion en $x = 2$.',
                ],
              },
              practice: {
                question: '$f(x) = x^2$ est convexe sur $\\mathbb{R}$. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $f\'\'(x) = 2 > 0$ partout.',
              },
              commonMistakes: [
                'Confondre point d\'inflexion et extremum ($x^3$ en 0).',
                'Conclure à inflexion dès $f\'\'(a) = 0$ sans changement de signe.',
                'Oublier de calculer $f\'\'$ après une $f\'$ produit/quotient.',
              ],
              recognition: 'Demande de « convexité » ou « point d\'inflexion » → dérivée seconde et signe.',
              bacApplication:
                'La convexité complète l\'étude de fonction au BAC, notamment pour les fonctions mélangeant polynôme et exponentielle.',
              synthesis: [
                '$f\'\' > 0$ : convexe ; $f\'\' < 0$ : concave.',
                'Inflexion : $f\'\'$ s\'annule en changeant de signe.',
                'Compléter le tableau de variations avec la convexité.',
              ],
              checkpoint: {
                question: 'Un extremum local implique toujours un point d\'inflexion.',
                questionType: 'true_false',
                answer: false,
                explanation: 'Faux : maximum d\'une parabole sans changement de convexité global.',
              },
            },
          },
          {
            slug: 'asymptotes-branches',
            name: 'Asymptotes et branches infinies',
            description: 'Asymptotes verticales, horizontales et obliques.',
            skills: [
              { slug: 'determiner-asymptotes', name: 'Déterminer asymptotes verticales et horizontales' },
              { slug: 'asymptote-oblique', name: 'Rechercher une asymptote oblique en $\\pm\\infty$' },
            ],
            pedagogy: {
              intro:
                'Les **asymptotes** décrivent le comportement de la courbe à l\'infini ou près d\'une discontinuité ; elles guident le tracé au BAC.',
              conceptual:
                'Asymptote verticale $x = a$ : la courbe « monte ou descend » verticalement près de $a$. Horizontale $y = b$ : la courbe se rapproche de la droite $y = b$ à l\'infini.',
              formal:
                'Asymptote verticale $x = a$ si $\\lim_{x \\to a^\\pm} f(x) = \\pm\\infty$. Horizontale $y = b$ si $\\lim_{x \\to \\pm\\infty} f(x) = b$.',
              formula: {
                text: 'y = b \\text{ horizontale si } \\lim_{x \\to \\pm\\infty} f(x) = b \\quad ; \\quad y = ax + b \\text{ oblique si } \\lim_{x \\to \\pm\\infty} [f(x) - (ax+b)] = 0',
                meaning: 'Définitions par limites ; oblique : division euclidienne du numérateur si rationnelle.',
                variables: '$a$ : pole vertical ; $b$ : ordonnée à l\'infini ; $a, b$ oblique : coefficients.',
                conditions: 'Oblique pour rationnelle : degré numérateur = degré dénominateur + 1.',
                manipulation: 'Limites en $\\pm\\infty$ ; pour oblique : $a = \\lim \\frac{f(x)}{x}$, $b = \\lim (f(x)-ax)$.',
              },
              viz: {
                kind: 'graph',
                title: 'Hyperbole et asymptotes',
                config: { vizType: 'function_study', formula: '(2*x+1)/(x-1)', domain: [-4, 6] },
                annotations: ['Asymptote verticale $x = 1$.', 'Horizontale $y = 2$.'],
              },
              prediction: {
                question: 'Pour $f(x) = \\frac{1}{x}$, quelle asymptote verticale ?',
                hint: 'Dénominateur nul en $x = 0$.',
                explanation: 'Asymptote verticale $x = 0$ ; horizontale $y = 0$.',
              },
              workedExample: {
                title: 'Asymptote oblique de $f(x) = \\frac{x^2 + 1}{x}$',
                steps: [
                  'Division : $f(x) = x + \\frac{1}{x}$.',
                  '$\\lim_{x \\to \\pm\\infty} \\frac{1}{x} = 0$ : oblique $y = x$.',
                  'Asymptote verticale $x = 0$ (dénominateur).',
                ],
              },
              practice: {
                question: '$f(x) = \\frac{1}{x-3}$ admet une asymptote verticale $x = 3$. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : pôle en $x = 3$.',
              },
              commonMistakes: [
                'Confondre trou et asymptote verticale.',
                'Oublier l\'asymptote oblique quand degré num = degré den + 1.',
                'Tracer une asymptote qui coupe la courbe (normal pour oblique).',
              ],
              recognition: 'Fonction rationnelle → limites en poles et en $\\pm\\infty$ ; division pour oblique.',
              bacApplication:
                'Le tracé de courbe au BAC exige asymptotes correctes et cohérence avec le tableau de variations.',
              synthesis: [
                'Verticale : limite infinie en $a$.',
                'Horizontale : limite finie à l\'infini.',
                'Oblique : quotient euclidien ou limites de $f(x)/x$ et $f(x)-ax$.',
              ],
              checkpoint: {
                question: 'Toute fonction rationnelle propre admet une asymptote oblique.',
                questionType: 'true_false',
                answer: false,
                explanation: 'Faux : si degré num $\\leq$ degré den, horizontale ou pas d\'oblique.',
              },
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'logarithme-neperien',
    name: 'LOGARITHME NÉPÉRIEN',
    description:
      'Fonction $\\ln$ : définition, propriétés algébriques, dérivée, étude et équations logarithmiques.',
    prerequisites: 'Fonctions exponentielles (rappel), dérivation, étude de fonctions, inéquations.',
    topics: [
      {
        slug: 'definition-proprietes-ln',
        name: 'Définition et propriétés algébriques',
        description: 'Réciproque de l\'exponentielle sur $]0,+\\infty[$ ; règles de calcul.',
        concepts: [
          {
            slug: 'definition-ln',
            name: 'Définition de la fonction logarithme népérien',
            description: '$\\ln$ est la réciproque de $x \\mapsto e^x$ sur $\\mathbb{R}^*$.',
            skills: [
              { slug: 'interpreter-ln', name: 'Interpréter $\\ln x$ comme réciproque de $e^x$' },
              { slug: 'domaine-ln', name: 'Identifier le domaine de définition de $\\ln$' },
            ],
            pedagogy: {
              intro:
                'Le **logarithme népérien** $\\ln$ est la fonction réciproque de l\'exponentielle sur $]0,+\\infty[$ : $\\ln x = y \\Leftrightarrow e^y = x$ avec $x > 0$.',
              conceptual:
                '$\\ln x$ mesure l\'exposant auquel il faut élever $e$ pour obtenir $x$. Il n\'existe que pour $x > 0$.',
              formal:
                'Pour $x > 0$ : $\\ln x = y \\iff e^y = x$. Propriétés : $\\ln 1 = 0$, $\\ln e = 1$, $\\ln$ strictement croissante sur $]0,+\\infty[$.',
              formula: {
                text: 'e^{\\ln x} = x \\ (x > 0) \\quad ; \\quad \\ln(e^x) = x',
                meaning: 'Relations fondamentales réciproque entre $\\ln$ et $\\exp$.',
                variables: '$x > 0$ pour $\\ln x$ ; $x \\in \\mathbb{R}$ pour $e^x$.',
                conditions: 'Ne jamais appliquer $\\ln$ à une expression pouvant être $\\leq 0$ sans étude préalable.',
                manipulation: 'Pour résoudre $e^A = B$ : $A = \\ln B$ si $B > 0$.',
              },
              viz: {
                kind: 'graph',
                title: 'Courbe de $\\ln$',
                config: { vizType: 'logarithm_graph', base: 'e', domain: [0.1, 8] },
                annotations: ['Domaine $]0,+\\infty[$.', 'Passe par $(1,0)$ et $(e,1)$.'],
              },
              prediction: {
                question: 'Que vaut $\\ln 1$ ? Et $\\ln e$ ?',
                hint: 'Réciproque de $e^x$ : $e^0 = 1$, $e^1 = e$.',
                explanation: '$\\ln 1 = 0$ et $\\ln e = 1$.',
              },
              workedExample: {
                title: 'Résoudre $e^{2x} = 5$',
                steps: [
                  '$x \\in \\mathbb{R}$ ; $5 > 0$ : on peut prendre $\\ln$.',
                  '$2x = \\ln 5$ donc $x = \\frac{\\ln 5}{2}$.',
                  'Solution unique sur $\\mathbb{R}$.',
                ],
              },
              practice: {
                question: '$\\ln x$ est défini pour $x = -2$. Vrai ou faux ?',
                questionType: 'true_false',
                answer: false,
                explanation: 'Faux : domaine $]0,+\\infty[$ uniquement.',
              },
              commonMistakes: [
                'Appliquer $\\ln$ aux deux membres sans vérifier la positivité.',
                'Écrire $\\ln(a+b) = \\ln a + \\ln b$ (faux).',
                'Oublier que $\\ln 0$ n\'existe pas.',
              ],
              recognition: 'Équation $e^{f(x)} = k$ avec $k > 0$ → passer à $\\ln$ des deux côtés.',
              bacApplication:
                'La fonction $\\ln$ intervient dans les équations exponentielles et l\'étude de fonctions logarithmiques au BAC.',
              synthesis: [
                '$\\ln$ = réciproque de $\\exp$ sur $]0,+\\infty[$.',
                'Valeurs repères : $\\ln 1 = 0$, $\\ln e = 1$.',
                'Toujours vérifier $x > 0$ avant $\\ln x$.',
              ],
              checkpoint: {
                question: 'Pour tout $x > 0$, $e^{\\ln x} = x$.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : définition de la réciproque.',
              },
            },
          },
          {
            slug: 'proprietes-algebriques-ln',
            name: 'Propriétés $\\ln(ab)$, $\\ln(a/b)$, $\\ln(a^n)$',
            description: 'Le logarithme transforme produits en sommes et puissances en facteurs.',
            skills: [
              { slug: 'appliquer-regles-ln', name: 'Appliquer les règles algébriques du logarithme' },
              { slug: 'simplifier-expression-ln', name: 'Simplifier une expression contenant des logarithmes' },
            ],
            pedagogy: {
              intro:
                'Les **propriétés algébriques** du logarithme simplifient les calculs : produit $\\to$ somme, quotient $\\to$ différence, puissance $\\to$ facteur.',
              conceptual:
                '$\\ln$ « abaisse » les exponentielles : une multiplication sous $\\ln$ devient une addition.',
              formal:
                'Pour $a, b > 0$ et $n \\in \\mathbb{Z}$ : $\\ln(ab) = \\ln a + \\ln b$ ; $\\ln(a/b) = \\ln a - \\ln b$ ; $\\ln(a^n) = n \\ln a$.',
              formula: {
                text: '\\ln(ab) = \\ln a + \\ln b \\quad ; \\quad \\ln\\left(\\frac{a}{b}\\right) = \\ln a - \\ln b \\quad ; \\quad \\ln(a^n) = n\\ln a',
                meaning: 'Règles de calcul indispensables au BAC.',
                variables: '$a, b > 0$ ; $n$ entier relatif.',
                conditions: 'Arguments strictement positifs ; $\\ln 1 = 0$ simplifie les constantes.',
                manipulation: 'Factoriser sous une seule $\\ln$ ou développer selon l\'objectif (résolution ou dérivation).',
              },
              viz: {
                kind: 'graph',
                title: 'Comparaison $\\ln x$ et $\\ln(2x)$',
                config: { vizType: 'logarithm_graph', base: 'e', domain: [0.2, 10], compare: 'ln(2x)' },
              },
              prediction: {
                question: 'Simplifie $\\ln 3 + \\ln 5$.',
                hint: 'Produit $\\to$ somme, donc l\'inverse : somme $\\to$ produit.',
                explanation: '$\\ln 3 + \\ln 5 = \\ln 15$.',
              },
              workedExample: {
                title: 'Simplifier $A = \\ln 8 - \\ln 2 + \\ln e^3$',
                steps: [
                  '$\\ln 8 - \\ln 2 = \\ln(8/2) = \\ln 4$.',
                  '$\\ln e^3 = 3$.',
                  '$A = \\ln 4 + 3$ (ou $\\ln(4e^3)$).',
                ],
              },
              practice: {
                question: '$\\ln(9) = 2\\ln 3$. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $\\ln(3^2) = 2\\ln 3$.',
              },
              commonMistakes: [
                'Distribuer $\\ln$ sur une somme.',
                'Oublier que $\\ln(a-b)$ n\'a pas de formule simple.',
                'Utiliser $\\ln(a^n) = n\\ln a$ avec $a \\leq 0$.',
              ],
              recognition: 'Somme de logarithmes → regrouper en un seul ; différence → quotient.',
              bacApplication:
                'La simplification d\'expressions logarithmiques précède souvent la résolution d\'équations ou la dérivation au BAC.',
              synthesis: [
                'Produit $\\to$ somme ; quotient $\\to$ différence.',
                'Puissance $\\to$ facteur : $\\ln(a^n) = n\\ln a$.',
                'Arguments toujours $> 0$.',
              ],
              checkpoint: {
                question: '$\\ln(ab) = \\ln a \\times \\ln b$ pour $a,b > 0$.',
                questionType: 'true_false',
                answer: false,
                explanation: 'Faux : c\'est une somme, pas un produit.',
              },
            },
          },
        ],
      },
      {
        slug: 'derivee-equations-ln',
        name: 'Dérivée et équations logarithmiques',
        description: '$(\\ln u)\' = u\'/u$ ; résolution d\'inéquations et d\'équations.',
        concepts: [
          {
            slug: 'derivee-ln',
            name: 'Dérivée de $\\ln u$',
            description: 'Formule $(\\ln u)\' = \\frac{u\'}{u}$ avec $u > 0$.',
            skills: [
              { slug: 'deriver-ln-u', name: 'Dériver une composée $\\ln(u(x))$' },
              { slug: 'etudier-fonction-ln', name: 'Étudier une fonction contenant $\\ln$' },
            ],
            pedagogy: {
              intro:
                'La dérivée de $\\ln x$ est $\\frac{1}{x}$ ; plus généralement $(\\ln u)\' = \\frac{u\'}{u}$, condition essentielle pour l\'étude de fonctions logarithmiques.',
              conceptual:
                'La pente de $\\ln x$ diminue quand $x$ augmente : croissance de plus en plus lente, concave sur $]0,+\\infty[$.',
              formal:
                '$(\\ln x)\' = \\frac{1}{x}$ sur $]0,+\\infty[$ ; $(\\ln u)\' = \\frac{u\'}{u}$ où $u(x) > 0$.',
              formula: {
                text: '(\\ln x)\' = \\frac{1}{x} \\quad ; \\quad (\\ln u)\' = \\frac{u\'}{u}',
                meaning: 'Dérivée usuelle et règle de composée.',
                variables: '$u$ : fonction strictement positive sur l\'intervalle.',
                conditions: '$u > 0$ sur $I$ ; domaine de $\\ln u$ = domaine où $u > 0$.',
                manipulation: 'Identifier $u$ et $u\'$ ; simplifier la fraction $u\'/u$ avant tableau de signes.',
              },
              viz: {
                kind: 'graph',
                title: 'Étude de $x \\ln x$',
                config: { vizType: 'logarithm_graph', base: 'e', formula: 'x*ln(x)', domain: [0.05, 4] },
              },
              prediction: {
                question: 'Dérive $f(x) = \\ln(2x + 1)$ sur $]-\\frac{1}{2}, +\\infty[$.',
                hint: '$u = 2x+1$, $u\' = 2$.',
                explanation: '$f\'(x) = \\frac{2}{2x+1}$.',
              },
              workedExample: {
                title: 'Étude de $g(x) = \\frac{\\ln x}{x}$ sur $]0,+\\infty[$',
                steps: [
                  '$g\'(x) = \\frac{1 - \\ln x}{x^2}$ (formule du quotient).',
                  '$g\' > 0$ si $\\ln x < 1$ i.e. $0 < x < e$ : croissante.',
                  'Maximum en $x = e$ : $g(e) = \\frac{1}{e}$.',
                ],
              },
              practice: {
                question: '$(\\ln(3x))\' = \\frac{1}{x}$ sur $]0,+\\infty[$. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $\\frac{3}{3x} = \\frac{1}{x}$.',
              },
              commonMistakes: [
                'Oublier le numérateur $u\'$ (dériver $\\ln u$ comme $1/u$ seulement).',
                'Dériver $\\ln(-x)$ sans vérifier le domaine.',
                'Erreur de signe dans le quotient pour $\\frac{\\ln x}{x}$.',
              ],
              recognition: 'Fonction $\\ln(u(x))$ → dérivée $u\'/u$ ; étude classique $\\frac{\\ln x}{x}$.',
              bacApplication:
                'Les fonctions $x \\ln x$, $\\frac{\\ln x}{x}$ et $\\ln(1+x)$ sont des classiques d\'étude au BAC.',
              synthesis: [
                '$(\\ln x)\' = 1/x$.',
                'Composée : $(\\ln u)\' = u\'/u$.',
                'Signe de $f\'$ souvent lié à comparaison avec $\\ln x = 1$ ($x = e$).',
              ],
              checkpoint: {
                question: 'La fonction $\\ln x$ est croissante sur son domaine.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : dérivée $1/x > 0$ sur $]0,+\\infty[$.',
              },
            },
          },
          {
            slug: 'equations-inequations-ln',
            name: 'Équations et inéquations logarithmiques',
            description: 'Résoudre $\\ln A = \\ln B$ et inéquations avec $\\ln$ croissant.',
            skills: [
              { slug: 'resoudre-equation-ln', name: 'Résoudre une équation logarithmique' },
              { slug: 'resoudre-inequation-ln', name: 'Résoudre une inéquation avec $\\ln$' },
            ],
            pedagogy: {
              intro:
                'Résoudre $\\ln A = \\ln B$ équivaut à $A = B$ **avec** $A > 0$ et $B > 0$. La croissance de $\\ln$ préserve l\'ordre dans les inéquations.',
              conceptual:
                '$\\ln$ est une bijection croissante de $]0,+\\infty[$ vers $\\mathbb{R}$ : on peut « enlever les ln » si les arguments sont positifs et égaux (ou comparés).',
              formal:
                '$\\ln A = \\ln B \\Leftrightarrow A = B > 0$ ; $\\ln A < \\ln B \\Leftrightarrow 0 < A < B$.',
              formula: {
                text: '\\ln A = \\ln B \\Leftrightarrow A = B > 0 \\quad ; \\quad \\ln A < \\ln B \\Leftrightarrow 0 < A < B',
                meaning: 'Équivalence fondamentale pour équations et inéquations.',
                variables: '$A, B$ : expressions strictement positives.',
                conditions: 'Domaine : ensemble où $A > 0$ **et** $B > 0$ ; ne pas oublier les solutions extraneous.',
                manipulation: 'Regrouper en un seul membre ; factoriser ; étudier signe de l\'argument.',
              },
              prediction: {
                question: 'Résous $\\ln(x-1) = \\ln 3$.',
                hint: 'Égalité des arguments si positifs.',
                explanation: '$x - 1 = 3$ et $x - 1 > 0$ : $x = 4$.',
              },
              workedExample: {
                title: 'Inéquation $\\ln(2x) \\leq \\ln(x+3)$',
                steps: [
                  'Conditions : $2x > 0$ et $x+3 > 0$ $\\Rightarrow$ $x > 0$.',
                  '$\\ln$ croissante : $2x \\leq x + 3$ donc $x \\leq 3$.',
                  'Solution : $x \\in ]0, 3]$.',
                ],
              },
              practice: {
                question: '$\\ln x = 0$ a pour solution $x = 1$. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $\\ln 1 = 0$ et $x > 0$.',
              },
              commonMistakes: [
                'Égaliser les arguments sans imposer la positivité.',
                'Perdre des solutions en divisant par une expression de signe variable.',
                'Oublier de intersecter avec le domaine.',
              ],
              recognition: 'Équation avec $\\ln$ des deux côtés → égalité d\'arguments ; inéquation → comparer arguments.',
              bacApplication:
                'Les équations et inéquations logarithmiques testent la rigueur sur le domaine et la croissance de $\\ln$ au BAC.',
              synthesis: [
                'Équation : $\\ln A = \\ln B \\Leftrightarrow A = B > 0$.',
                'Inéquation : $\\ln$ conserve l\'ordre.',
                'Toujours résoudre le système domaine + équation.',
              ],
              checkpoint: {
                question: 'Si $\\ln A < \\ln B$, alors nécessairement $A < B$.',
                questionType: 'true_false',
                answer: false,
                explanation: 'Faux : il faut aussi $A > 0$ et $B > 0$ ; sinon comparaison impossible.',
              },
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'fonctions-exponentielles',
    name: 'FONCTIONS EXPONENTIELLES',
    description:
      'Fonction $x \\mapsto e^x$ : propriétés, dérivée, équations et modélisation de croissance ou décroissance.',
    prerequisites: 'Logarithme népérien, dérivation, limites, étude de fonctions.',
    topics: [
      {
        slug: 'fonction-exp',
        name: 'Définition et propriétés de $e^x$',
        description: 'Unique fonction dérivable égale à sa dérivée avec $f(0)=1$.',
        concepts: [
          {
            slug: 'definition-exp',
            name: 'Définition et propriétés algébriques de $e^x$',
            description: 'Règles $e^{a+b} = e^a e^b$, croissance sur $\\mathbb{R}$, valeurs repères.',
            skills: [
              { slug: 'utiliser-proprietes-exp', name: 'Utiliser les propriétés algébriques de $e^x$' },
              { slug: 'interpreter-graphique-exp', name: 'Interpréter le graphique de la fonction exponentielle' },
            ],
            pedagogy: {
              intro:
                'La fonction **exponentielle népérienne** $x \\mapsto e^x$ est la réciproque de $\\ln$, définie sur $\\mathbb{R}$, strictement croissante, à valeurs dans $]0,+\\infty[$.',
              conceptual:
                'Elle modélise une croissance « proportionnelle à la quantité présente » : plus $x$ est grand, plus $e^x$ augmente très vite.',
              formal:
                'Propriétés : $e^{a+b} = e^a \\cdot e^b$ ; $e^0 = 1$ ; $(e^x)\' = e^x$ ; $\\lim_{x \\to -\\infty} e^x = 0$, $\\lim_{x \\to +\\infty} e^x = +\\infty$.',
              formula: {
                text: 'e^{a+b} = e^a e^b \\quad ; \\quad (e^x)\' = e^x \\quad ; \\quad e^{\\ln x} = x \\ (x > 0)',
                meaning: 'Propriétés algébriques et analytiques fondamentales.',
                variables: '$a, b \\in \\mathbb{R}$ ; $x > 0$ pour la dernière relation.',
                conditions: '$e^x > 0$ pour tout $x$ : jamais nul, donc pas de vertical asymptote.',
                manipulation: 'Factoriser $e^{f(x)}$ ; isoler l\'exposant dans les équations.',
              },
              viz: {
                kind: 'graph',
                title: 'Courbe de $e^x$',
                config: { vizType: 'exponential_graph', base: 'e', domain: [-3, 3] },
                annotations: ['Toujours strictement positive.', 'Passe par $(0,1)$.'],
              },
              prediction: {
                question: 'Simplifie $e^{2x} \\cdot e^{-x}$.',
                hint: 'Somme des exposants.',
                explanation: '$e^{2x-x} = e^x$.',
              },
              workedExample: {
                title: 'Simplifier $A = \\frac{e^{3x} \\cdot e^{-x}}{e^{x}}$',
                steps: [
                  'Numérateur : $e^{3x-x} = e^{2x}$.',
                  '$A = \\frac{e^{2x}}{e^x} = e^{2x-x} = e^x$.',
                ],
              },
              practice: {
                question: '$e^x > 0$ pour tout $x \\in \\mathbb{R}$. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : image $]0,+\\infty[$.',
              },
              commonMistakes: [
                'Écrire $e^a + e^b = e^{a+b}$ (faux).',
                'Oublier que $e^0 = 1$.',
                'Confondre croissance de $e^x$ et de $x^2$ à l\'infini.',
              ],
              recognition: 'Produit/quotient d\'exponentielles → combiner les exposants.',
              bacApplication:
                'La fonction $e^x$ est omniprésente au BAC : équations, études de fonctions et modèles de croissance.',
              synthesis: [
                '$e^{a+b} = e^a e^b$ ; jamais nulle.',
                'Réciproque de $\\ln$ ; croissante sur $\\mathbb{R}$.',
                'Limites : $0$ en $-\\infty$, $+\\infty$ en $+\\infty$.',
              ],
              checkpoint: {
                question: '$(e^x)\' = e^x$ pour tout $x$.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : propriété caractéristique de l\'exponentielle.',
              },
            },
          },
          {
            slug: 'derivee-exp-u',
            name: 'Dérivée de $e^{u(x)}$',
            description: 'Formule $(e^u)\' = u\' e^u$ et applications.',
            skills: [
              { slug: 'deriver-exp-u', name: 'Dériver une composée $e^{u(x)}$' },
              { slug: 'signe-derivee-exp', name: 'Étudier le signe de $u\' e^u$' },
            ],
            pedagogy: {
              intro:
                'La dérivée de $e^{u(x)}$ est $u\'(x) \\cdot e^{u(x)}$ : le facteur $e^u$ est toujours positif, donc le signe de la dérivée est celui de $u\'$.',
              conceptual:
                'Comme $e^u > 0$ toujours, les variations de $e^u$ copient celles de l\'exposant $u$.',
              formal:
                '$(e^u)\' = u\' e^u$ sur $\\mathbb{R}$ (ou sur le domaine de $u$).',
              formula: {
                text: '(e^u)\' = u\' e^u',
                meaning: 'Règle de dérivation des composées exponentielles.',
                variables: '$u$ : fonction dérivable ; $e^u > 0$.',
                conditions: 'Signe de $(e^u)\' = $ signe de $u\'$.',
                manipulation: 'Factoriser $e^u$ dans $f\'$ ; étudier le signe du facteur non exponentiel.',
              },
              viz: {
                kind: 'graph',
                title: 'Fonction $e^{-x^2}$',
                config: { vizType: 'exponential_graph', formula: 'exp(-x^2)', domain: [-2, 2] },
              },
              prediction: {
                question: 'Dérive $f(x) = e^{2x+1}$.',
                hint: '$u = 2x+1$, $u\' = 2$.',
                explanation: '$f\'(x) = 2 e^{2x+1}$.',
              },
              workedExample: {
                title: 'Variations de $h(x) = x e^x$',
                steps: [
                  '$h\'(x) = e^x + x e^x = e^x(1+x)$ (produit).',
                  '$e^x > 0$ : signe de $h\'$ = signe de $1+x$.',
                  'Minimum en $x = -1$ : $h(-1) = -\\frac{1}{e}$.',
                ],
              },
              practice: {
                question: '$(e^{3x})\' = 3e^{3x}$. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $(e^u)\' = u\' e^u$ avec $u = 3x$.',
              },
              commonMistakes: [
                'Oublier de multiplier par $u\'$.',
                'Penser que $e^u$ peut s\'annuler.',
                'Erreur de produit sur $x e^x$.',
              ],
              recognition: 'Fonction $e^{u(x)}$ → variations = signe de $u\'$.',
              bacApplication:
                'Les fonctions $x e^x$, $e^x - x$ et $e^{2x} - 3e^x + 2$ sont des exercices types au BAC.',
              synthesis: [
                '$(e^u)\' = u\' e^u$.',
                '$e^u > 0$ : signe de $f\'$ = signe du facteur non exp.',
                'Factoriser $e^u$ avant tableau de signes.',
              ],
              checkpoint: {
                question: 'Si $u\' > 0$, alors $e^u$ est strictement croissante.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : dérivée $u\' e^u > 0$.',
              },
            },
          },
        ],
      },
      {
        slug: 'equations-modeles-exp',
        name: 'Équations exponentielles et modélisation',
        description: 'Résoudre $e^A = e^B$ et modèles de croissance ou décroissance.',
        concepts: [
          {
            slug: 'equations-exponentielles',
            name: 'Équations de la forme $e^A = e^B$ et $e^A = k$',
            description: 'Utiliser injectivité de $\\exp$ et le logarithme pour $k > 0$.',
            skills: [
              { slug: 'resoudre-equation-exp', name: 'Résoudre une équation exponentielle' },
              { slug: 'utiliser-ln-resolution', name: 'Utiliser $\\ln$ pour $e^A = k$, $k > 0$' },
            ],
            pedagogy: {
              intro:
                'L\'**injectivité** de $e^x$ permet : $e^A = e^B \\Leftrightarrow A = B$. Si $e^A = k$ avec $k > 0$, alors $A = \\ln k$.',
              conceptual:
                'Une équation exponentielle revient à comparer ou isoler les exposants, après avoir vérifié la positivité si on utilise $\\ln$.',
              formal:
                '$e^A = e^B \\Leftrightarrow A = B$ ; $e^A = k > 0 \\Leftrightarrow A = \\ln k$ ; $e^A = k \\leq 0$ : pas de solution.',
              formula: {
                text: 'e^A = e^B \\Leftrightarrow A = B \\quad ; \\quad e^A = k > 0 \\Leftrightarrow A = \\ln k',
                meaning: 'Réduction algébrique standard.',
                variables: '$A, B$ : expressions réelles ; $k > 0$.',
                conditions: 'Pas de solution si $k \\leq 0$ pour $e^A = k$.',
                manipulation: 'Factoriser $e^{...}$ ; regrouper ; passer à $\\ln$ si constante positive.',
              },
              prediction: {
                question: 'Résous $e^{2x} = e^{x+3}$.',
                hint: 'Égalité des exposants.',
                explanation: '$2x = x + 3$ donc $x = 3$.',
              },
              workedExample: {
                title: 'Résoudre $e^{2x} - 3e^x + 2 = 0$',
                steps: [
                  'Poser $X = e^x > 0$ : $X^2 - 3X + 2 = 0$.',
                  '$(X-1)(X-2) = 0$ : $X = 1$ ou $X = 2$.',
                  '$e^x = 1 \\Rightarrow x = 0$ ; $e^x = 2 \\Rightarrow x = \\ln 2$.',
                ],
              },
              practice: {
                question: '$e^x = -1$ admet une solution réelle. Vrai ou faux ?',
                questionType: 'true_false',
                answer: false,
                explanation: 'Faux : $e^x > 0$ pour tout $x$.',
              },
              commonMistakes: [
                'Chercher une solution à $e^x = k$ pour $k \\leq 0$.',
                'Oublier le changement $X = e^x > 0$.',
                'Perte de solutions en manipulant les exposants.',
              ],
              recognition: 'Équation polynomiale en $e^x$ → substitution $X = e^x$.',
              bacApplication:
                'Les équations du second degré en $e^x$ sont un classique du BAC scientifique.',
              synthesis: [
                '$e^A = e^B \\Leftrightarrow A = B$.',
                '$e^A = k > 0 \\Leftrightarrow A = \\ln k$.',
                'Substitution $X = e^x$ pour formes polynomiales.',
              ],
              checkpoint: {
                question: 'L\'équation $e^x = 1$ a une unique solution $x = 0$.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : injectivité de $\\exp$.',
              },
            },
          },
          {
            slug: 'modeles-croissance',
            name: 'Modélisation par exponentielle',
            description: 'Croissance ou décroissance exponentielle ; équations $y\' = ay$.',
            skills: [
              { slug: 'interpreter-modele-exp', name: 'Interpréter un modèle $k e^{at}$' },
              { slug: 'resoudre-edo-lineaire', name: 'Résoudre une EDO $y\' = ay$ avec condition initiale' },
            ],
            pedagogy: {
              intro:
                'Les modèles **$N(t) = N_0 e^{kt}$** décrivent une croissance ($k > 0$) ou décroissance ($k < 0$) proportionnelle à la quantité présente.',
              conceptual:
                'Si la vitesse de variation est proportionnelle à la quantité ($y\' = ay$), la solution est exponentielle.',
              formal:
                'Équation différentielle $y\' = ay$ : solutions $y(x) = C e^{ax}$. Avec $y(0) = y_0$ : $y(x) = y_0 e^{ax}$.',
              formula: {
                text: 'y\' = ay \\Rightarrow y = C e^{ax} \\quad ; \\quad y(0) = y_0 \\Rightarrow y = y_0 e^{ax}',
                meaning: 'Modèle de croissance ou décroissance exponentielle.',
                variables: '$a$ : taux ; $y_0$ : condition initiale ; $C$ : constante.',
                conditions: 'EDO linéaire du premier ordre sans second membre.',
                manipulation: 'Identifier $a$ et $y_0$ ; vérifier cohérence des unités et du signe de $a$.',
              },
              viz: {
                kind: 'graph',
                title: 'Croissance et décroissance exponentielle',
                config: { vizType: 'exponential_graph', compare: ['exp(0.5*x)', 'exp(-0.5*x)'], domain: [0, 5] },
                annotations: ['$k > 0$ : croissance.', '$k < 0$ : décroissance vers 0.'],
              },
              prediction: {
                question: 'Une population $P(t) = 1000 e^{0.02t}$ : quelle est la population à $t = 0$ ?',
                hint: 'Évaluer en $t = 0$.',
                explanation: '$P(0) = 1000$ (population initiale).',
              },
              workedExample: {
                title: 'Résoudre $y\' = -2y$ avec $y(0) = 5$',
                steps: [
                  'Solution générale : $y(x) = C e^{-2x}$.',
                  '$y(0) = C = 5$.',
                  '$y(x) = 5 e^{-2x}$ : décroissance exponentielle.',
                ],
              },
              practice: {
                question: 'Si $y\' = 3y$ et $y(0) = 2$, alors $y(1) = 2e^3$. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $y(x) = 2e^{3x}$, donc $y(1) = 2e^3$.',
              },
              commonMistakes: [
                'Confondre modèle exponentiel et linéaire.',
                'Oublier la condition initiale pour déterminer $C$.',
                'Mauvais signe du taux $a$ dans $e^{ax}$.',
              ],
              recognition: '« Variation proportionnelle à la quantité » → $y\' = ay$ → $y = y_0 e^{ax}$.',
              bacApplication:
                'Les problèmes de population, radioactivité ou capitalisation composée mènent à des EDO $y\' = ay$ au BAC.',
              synthesis: [
                '$y\' = ay$ $\\Rightarrow$ $y = C e^{ax}$.',
                'Condition initiale fixe $C$.',
                '$a > 0$ croissance ; $a < 0$ décroissance.',
              ],
              checkpoint: {
                question: 'La solution de $y\' = 0$ est une exponentielle non constante.',
                questionType: 'true_false',
                answer: false,
                explanation: 'Faux : $y\' = 0$ $\\Rightarrow$ $y = C$ constante.',
              },
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'calcul-integral',
    name: 'CALCUL INTÉGRAL',
    description:
      'Intégrale définie, interprétation aire, théorème fondamental et calcul de primitives pour les applications.',
    prerequisites: 'Primitives, dérivation, continuité, fonctions usuelles sur un segment.',
    topics: [
      {
        slug: 'integrale-definie',
        name: 'Intégrale définie et interprétation géométrique',
        description: 'Aire algébrique sous la courbe ; propriétés de linéarité et d\'additivité.',
        concepts: [
          {
            slug: 'definition-integrale',
            name: 'Définition et propriétés de l\'intégrale définie',
            description: '$\\int_a^b f(x)\\, dx$ : aire algébrique sous la courbe de $f$ (si $f$ continue).',
            skills: [
              { slug: 'interpreter-integrale-aire', name: 'Interpréter une intégrale comme aire algébrique' },
              { slug: 'appliquer-linearite-integrale', name: 'Utiliser linéarité et relation de Chasles' },
            ],
            pedagogy: {
              intro:
                'L\'**intégrale définie** $\\int_a^b f(x)\\, dx$ mesure l\'aire algébrique entre la courbe de $f$, l\'axe des abscisses et les droites $x = a$, $x = b$ (avec signe si $f < 0$).',
              conceptual:
                'Si $f \\geq 0$ sur $[a,b]$, l\'intégrale est l\'aire sous la courbe. Si $f$ change de signe, on somme aires positives et négatives.',
              formal:
                'Pour $f$ continue sur $[a,b]$ : $\\int_a^b f = F(b) - F(a)$ où $F$ est une primitive de $f$ (théorème fondamental). Linéarité : $\\int (\\alpha f + \\beta g) = \\alpha \\int f + \\beta \\int g$.',
              formula: {
                text: '\\int_a^b f(x)\\, dx = [F(x)]_a^b = F(b) - F(a) \\quad ; \\quad \\int_a^b f + \\int_b^c f = \\int_a^c f',
                meaning: 'Calcul via primitive ; additivité (Chasles).',
                variables: '$F\' = f$ ; $a \\leq b \\leq c$.',
                conditions: '$f$ continue sur le segment d\'intégration (programme BAC).',
                manipulation: 'Trouver une primitive ; évaluer aux bornes ; décomposer l\'intervalle si changement de signe.',
              },
              viz: {
                kind: 'graph',
                title: 'Aire sous une parabole positive',
                config: { vizType: 'integral_area', formula: 'x^2', a: 0, b: 2 },
                annotations: ['$f \\geq 0$ : aire = intégrale.', 'Rectangle unité en abscisse et ordonnée.'],
              },
              prediction: {
                question: 'Si $f(x) = 2$ sur $[1,4]$, que vaut $\\int_1^4 f(x)\\, dx$ ?',
                hint: 'Aire d\'un rectangle de hauteur 2 et largeur 3.',
                explanation: '$2 \\times (4-1) = 6$.',
              },
              workedExample: {
                title: 'Calculer $\\int_0^2 (3x^2 + 1)\\, dx$',
                steps: [
                  'Primitive : $F(x) = x^3 + x$.',
                  '$F(2) = 8 + 2 = 10$ ; $F(0) = 0$.',
                  '$\\int_0^2 (3x^2+1)\\, dx = 10$.',
                ],
              },
              practice: {
                question: '$\\int_1^3 2\\, dx$ = ?',
                questionType: 'numeric',
                answer: 4,
                explanation: '$2 \\times (3-1) = 4$.',
              },
              commonMistakes: [
                'Oublier de soustraire $F(a)$ de $F(b)$.',
                'Confondre aire et intégrale quand $f < 0$.',
                'Primitive incorrecte avant évaluation.',
              ],
              recognition: '« Aire sous la courbe » sur segment → intégrale définie ; vérifier le signe de $f$.',
              bacApplication:
                'Au BAC, le calcul d\'aires et l\'interprétation de $\\int_a^b f$ sont des questions récurrentes du chapitre intégration.',
              synthesis: [
                'Intégrale = aire algébrique si $f$ continue.',
                'Calcul : primitive puis $F(b)-F(a)$.',
                'Chasles : découper l\'intervalle.',
              ],
              checkpoint: {
                question: 'Si $f \\geq 0$ sur $[a,b]$, alors $\\int_a^b f \\geq 0$.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : aire sous une courbe au-dessus de l\'axe.',
              },
            },
          },
          {
            slug: 'aire-entre-courbes',
            name: 'Aire entre deux courbes',
            description: 'Calculer $\\int_a^b |f(x) - g(x)|\\, dx$ ou intégrale de la courbe du dessus moins celle du dessous.',
            skills: [
              { slug: 'calculer-aire-entre-courbes', name: 'Calculer l\'aire entre deux courbes' },
              { slug: 'decouper-intervalle-signe', name: 'Découper l\'intervalle selon le signe de $f - g$' },
            ],
            pedagogy: {
              intro:
                'L\'**aire plane** entre deux courbes $y = f(x)$ et $y = g(x)$ sur $[a,b]$ se calcule en intégrant la différence de la courbe supérieure et inférieure.',
              conceptual:
                'Si $f \\geq g$ sur $[a,b]$, l\'aire vaut $\\int_a^b (f - g)(x)\\, dx$. Sinon, découper aux points d\'intersection.',
              formal:
                'Aire $= \\int_a^b |f(x) - g(x)|\\, dx$ ; si $f \\geq g$ sur $[a,b]$ : $\\mathcal{A} = \\int_a^b (f-g)(x)\\, dx$.',
              formula: {
                text: '\\mathcal{A} = \\int_a^b (f(x) - g(x))\\, dx \\quad \\text{si } f \\geq g \\text{ sur } [a,b]',
                meaning: 'Intégrale de la différence lorsque l\'ordre est connu.',
                variables: '$f, g$ : fonctions continues ; $a, b$ : bornes.',
                conditions: 'Repérer intersections et signe de $f-g$ sur chaque sous-intervalle.',
                manipulation: 'Résoudre $f(x) = g(x)$ ; tableau de signes de $f-g$ ; intégrer morceau par morceau.',
              },
              viz: {
                kind: 'graph',
                title: 'Aire entre $x^2$ et $x$',
                config: { vizType: 'integral_area', formula: 'x^2', secondFormula: 'x', a: 0, b: 1, mode: 'between' },
                annotations: ['Sur $[0,1]$, $x \\geq x^2$.', 'Aire = $\\int_0^1 (x - x^2)\\, dx$.'],
              },
              prediction: {
                question: 'Entre $y = x$ et $y = x^2$ sur $[0,1]$, quelle courbe est au-dessus ?',
                hint: 'Compare $x$ et $x^2$ pour $x \\in ]0,1[$.',
                explanation: '$x \\geq x^2$ : $y = x$ est au-dessus.',
              },
              workedExample: {
                title: 'Aire entre $y = x$ et $y = x^2$ sur $[0,1]$',
                steps: [
                  'Sur $[0,1]$ : $x \\geq x^2$ donc aire $= \\int_0^1 (x - x^2)\\, dx$.',
                  'Primitive : $\\frac{x^2}{2} - \\frac{x^3}{3}$.',
                  '$\\left[\\frac{1}{2} - \\frac{1}{3}\\right] - 0 = \\frac{1}{6}$ unité d\'aire.',
                ],
              },
              practice: {
                question: 'L\'aire entre deux courbes peut se calculer par $\\int |f-g|$ sur le segment. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : définition générale avec valeur absolue ou découpage.',
              },
              commonMistakes: [
                'Intégrer $f - g$ sans vérifier quelle courbe est au-dessus.',
                'Oublier de découper aux points d\'intersection.',
                'Confondre aire et intégrale algébrique de $f-g$ si signe variable.',
              ],
              recognition: 'Deux courbes et domaine borné → intersections + intégrale de $|f-g|$ ou morceaux.',
              bacApplication:
                'Les exercices d\'aire plane au BAC combinent étude de fonction, intersections et intégration.',
              synthesis: [
                'Identifier courbe supérieure sur chaque intervalle.',
                'Découper aux points où $f = g$.',
                'Sommer les intégrales sur les sous-intervalles.',
              ],
              checkpoint: {
                question: 'Si $f \\geq g$ sur $[a,b]$, l\'aire entre les courbes vaut $\\int_a^b (f-g)$.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : cas standard du programme.',
              },
            },
          },
        ],
      },
      {
        slug: 'techniques-integrales',
        name: 'Techniques de calcul et applications',
        description: 'Primitives usuelles, aire et interprétation dans des modèles simples.',
        concepts: [
          {
            slug: 'calcul-primitives-definies',
            name: 'Calcul d\'intégrales via primitives',
            description: 'Techniques $u\' e^u$, $u\'/u$, polynômes et composées simples.',
            skills: [
              { slug: 'integrer-formes-usuelles', name: 'Intégrer $u\'e^u$, $u\'/u$ et polynômes' },
              { slug: 'evaluer-integrale-definie', name: 'Évaluer une intégrale définie aux bornes' },
            ],
            pedagogy: {
              intro:
                'Le calcul effectif d\'intégrales repose sur le **tableau de primitives** : reconnaître la structure de l\'intégrande avant d\'évaluer $F(b)-F(a)$.',
              conceptual:
                'Chaque intégrande est l\'image d\'une règle de dérivation inverse : $u\' e^u$, $\\frac{u\'}{u}$, puissances, trigonométrie.',
              formal:
                '$\\int_a^b u\' e^u\\, dx = [e^u]_a^b$ ; $\\int_a^b \\frac{u\'}{u}\\, dx = [\\ln|u|]_a^b$ (si $u \\neq 0$ sur $[a,b]$).',
              formula: {
                text: '\\int u\' e^u\\, dx = e^u + C \\quad ; \\quad \\int \\frac{u\'}{u}\\, dx = \\ln|u| + C',
                meaning: 'Formes immédiates les plus fréquentes au BAC.',
                variables: '$u$ : fonction dérivable ; bornes $a, b$.',
                conditions: 'Vérifier que $u$ ne s\'annule pas sur le segment pour $\\ln|u|$.',
                manipulation: 'Repérer $u$ et $u\'$ ; ajuster coefficients ; appliquer $[F]_a^b$.',
              },
              viz: {
                kind: 'graph',
                title: 'Aire sous $e^x$ sur $[0,1]$',
                config: { vizType: 'integral_area', formula: 'exp(x)', a: 0, b: 1 },
              },
              prediction: {
                question: 'Calcule $\\int_0^1 2x\\, e^{x^2}\\, dx$.',
                hint: 'Forme $u\' e^u$ avec $u = x^2$.',
                explanation: '$[e^{x^2}]_0^1 = e - 1$.',
              },
              workedExample: {
                title: 'Calculer $\\int_1^e \\frac{1}{x}\\, dx$',
                steps: [
                  'Primitive de $\\frac{1}{x}$ : $\\ln x$ sur $]0,+\\infty[$.',
                  '$[\\ln x]_1^e = \\ln e - \\ln 1 = 1 - 0 = 1$.',
                  'Interprétation : aire sous $y = 1/x$ entre 1 et $e$.',
                ],
              },
              practice: {
                question: '$\\int_0^1 x^2\\, dx$ = ?',
                questionType: 'numeric',
                answer: 0.3333333333333333,
                tolerance: 0.01,
                explanation: '$[\\frac{x^3}{3}]_0^1 = \\frac{1}{3}$.',
              },
              commonMistakes: [
                'Oublier d\'ajuster le coefficient pour $u\' e^u$.',
                'Utiliser $\\ln x$ sans vérifier $x > 0$ sur le segment.',
                'Erreur dans $F(b) - F(a)$ (signe ou bornes inversées).',
              ],
              recognition: 'Intégrande avec numérateur = dérivée du dénominateur → $\\ln|u|$ ; $f\' e^f$ → $e^f$.',
              bacApplication:
                'Le BAC évalue le calcul direct d\'intégrales et la reconnaissance des formes $u\'/u$ et $u\' e^u$.',
              synthesis: [
                'Primitive puis évaluation aux bornes.',
                'Formes $u\' e^u$ et $u\'/u$ : prioritaires.',
                'Vérifier domaine et continuité sur $[a,b]$.',
              ],
              checkpoint: {
                question: '$\\int_0^1 e^x\\, dx = e - 1$.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $[e^x]_0^1 = e - 1$.',
              },
            },
          },
          {
            slug: 'applications-integrales',
            name: 'Applications : aire, valeur moyenne et modèles',
            description: 'Valeur moyenne ; interprétation dans des contextes géométriques ou physiques simples.',
            skills: [
              { slug: 'calculer-valeur-moyenne', name: 'Calculer la valeur moyenne d\'une fonction sur $[a,b]$' },
              { slug: 'interpreter-modele-integral', name: 'Interpréter une intégrale dans un modèle concret' },
            ],
            pedagogy: {
              intro:
                'La **valeur moyenne** de $f$ sur $[a,b]$ est $\\mu = \\frac{1}{b-a}\\int_a^b f(x)\\, dx$ : hauteur du rectangle de même aire.',
              conceptual:
                'L\'intégrale cumule une grandeur (aire, quantité totale) ; la valeur moyenne donne un niveau équivalent constant sur l\'intervalle.',
              formal:
                'Valeur moyenne : $\\mu = \\frac{1}{b-a}\\int_a^b f(x)\\, dx$. Si $f$ continue, $\\exists c \\in [a,b]$ tel que $f(c) = \\mu$ (théorème admis).',
              formula: {
                text: '\\mu = \\frac{1}{b-a} \\int_a^b f(x)\\, dx',
                meaning: 'Hauteur moyenne de $f$ sur le segment.',
                variables: '$\\mu$ : moyenne ; $b - a$ : longueur de l\'intervalle.',
                conditions: '$f$ continue sur $[a,b]$ ; $a < b$.',
                manipulation: 'Calculer l\'intégrale puis diviser par $(b-a)$.',
              },
              viz: {
                kind: 'simulation',
                title: 'Aire sous une sinusoïde paramétrique',
                config: { vizType: 'parametric_sin', a: 0, b: 6.283185307179586, amplitude: 1 },
                annotations: ['Aire sur une période.', 'Lien avec intégrale de $\\sin$.'],
              },
              prediction: {
                question: 'Si $f(x) = 4$ sur $[0,3]$, quelle est la valeur moyenne de $f$ ?',
                hint: 'Fonction constante : moyenne = valeur.',
                explanation: '$\\mu = 4$.',
              },
              workedExample: {
                title: 'Valeur moyenne de $f(x) = x$ sur $[0,2]$',
                steps: [
                  '$\\int_0^2 x\\, dx = [\\frac{x^2}{2}]_0^2 = 2$.',
                  '$\\mu = \\frac{2}{2-0} = 1$.',
                  'Géométriquement : triangle de base 2 et hauteur 2, aire 2, hauteur moyenne 1.',
                ],
              },
              practice: {
                question: 'La valeur moyenne de $f$ sur $[a,b]$ est $\\frac{1}{b-a}\\int_a^b f$. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : définition du programme.',
              },
              commonMistakes: [
                'Oublier de diviser par $(b-a)$.',
                'Confondre valeur moyenne et valeur au milieu $f(\\frac{a+b}{2})$.',
                'Mauvaise interprétation d\'unités dans un modèle.',
              ],
              recognition: '« Niveau moyen », « hauteur équivalente » → $\\mu = \\frac{1}{b-a}\\int_a^b f$.',
              bacApplication:
                'Les applications d\'intégrales au BAC incluent aires, valeurs moyennes et parfois des modèles de cumul simple.',
              synthesis: [
                'Intégrale = cumul (aire, quantité).',
                'Valeur moyenne = intégrale / longueur.',
                'Toujours interpréter le résultat dans le contexte.',
              ],
              checkpoint: {
                question: 'Pour $f$ constante $k$ sur $[a,b]$, la valeur moyenne vaut $k$.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $\\frac{1}{b-a}\\int_a^b k\\, dx = k$.',
              },
            },
          },
        ],
      },
    ],
  },
];
