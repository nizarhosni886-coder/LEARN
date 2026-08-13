import type { ChapterDef } from './types';

/** Chapitres 1–4 : Suites, Limites, Continuité, Dérivation */
export const mathChaptersPart1: ChapterDef[] = [
  {
    slug: 'suites-reelles',
    name: 'SUITES RÉELLES',
    description:
      'Étude des suites numériques : définition, modes de génération, monotonie, bornes, convergence et théorèmes associés.',
    prerequisites: 'Algèbre de base, inégalités, notion de fonction.',
    topics: [
      {
        slug: 'notion-suite',
        name: 'Notion de suite et modes de définition',
        description: 'Comprendre ce qu\'est une suite et comment elle peut être définie.',
        concepts: [
          {
            slug: 'definition-suite',
            name: 'Définition et notation d\'une suite',
            description: 'Une suite numérique associe à chaque entier naturel un réel.',
            skills: [
              { slug: 'lire-suite', name: 'Lire et interpréter une suite' },
              { slug: 'terminologie-suite', name: 'Utiliser la terminologie (terme, rang, indice)' },
            ],
            pedagogy: {
              intro:
                'Une **suite numérique** $(u_n)$ est une fonction définie sur $\\mathbb{N}$ (ou à partir d\'un certain rang) à valeurs dans $\\mathbb{R}$. Chaque terme $u_n$ correspond au rang $n$.',
              conceptual:
                'On peut voir une suite comme une liste ordonnée de nombres réels : $u_0, u_1, u_2, \\ldots$ L\'indice $n$ indique la position du terme, pas sa valeur.',
              formal:
                'Une suite $(u_n)_{n \\in \\mathbb{N}}$ est une application $n \\mapsto u_n$. On distingue le **terme général** $u_n$ et les **termes particuliers** $u_0, u_1, \\ldots$',
              formula: {
                text: 'u_n \\text{ : terme de rang } n',
                meaning: 'Le terme général exprime la règle de calcul au rang n.',
                variables: '$n \\in \\mathbb{N}$ : rang ; $u_n \\in \\mathbb{R}$ : valeur au rang n.',
                conditions: 'Le domaine de définition peut être $\\mathbb{N}$ ou $\\{n \\in \\mathbb{N} \\mid n \\geq n_0\\}$.',
                manipulation: 'Pour calculer $u_k$, remplacer $n$ par $k$ dans l\'expression de $u_n$.',
              },
              viz: {
                kind: 'graph',
                title: 'Visualisation des premiers termes',
                config: { vizType: 'sequence_terms', defaultUn: '1/(n+1)', nMax: 12 },
                annotations: ['Observe la position de chaque terme sur l\'axe.', 'Compare les rangs successifs.'],
              },
              prediction: {
                question: 'Si $u_n = 2n + 1$, que vaut $u_3$ ?',
                hint: 'Remplace $n$ par 3 dans la formule.',
                explanation: '$u_3 = 2 \\times 3 + 1 = 7$.',
              },
              workedExample: {
                title: 'Calculer les premiers termes de $u_n = \\frac{n+1}{n+2}$',
                steps: [
                  '$u_0 = \\frac{1}{2}$',
                  '$u_1 = \\frac{2}{3}$',
                  '$u_2 = \\frac{3}{4}$',
                  'Les termes augmentent et semblent se rapprocher de 1.',
                ],
              },
              practice: {
                question: 'Pour $u_n = n^2 - 1$, calcule $u_4$.',
                questionType: 'numeric',
                answer: 15,
                explanation: '$u_4 = 16 - 1 = 15$.',
              },
              commonMistakes: [
                'Confondre l\'indice $n$ et la valeur du terme.',
                'Oublier le rang initial ($n=0$ ou $n=1$).',
                'Utiliser une formule sans vérifier le domaine de définition.',
              ],
              recognition:
                'Une question demandant « calculer le terme de rang $k$ » ou « écrire les premiers termes » concerne la définition explicite.',
              bacApplication:
                'Au BAC, on teste souvent la lecture d\'une suite définie par une formule ou par récurrence, puis l\'interprétation de sa variation.',
              synthesis: [
                'Une suite associe un rang à une valeur réelle.',
                'Le terme général $u_n$ permet de calculer tout terme.',
                'Toujours identifier le rang initial.',
              ],
              checkpoint: {
                question: 'Vrai ou faux : une suite est une fonction $\\mathbb{N} \\to \\mathbb{R}$.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : c\'est la définition formelle d\'une suite numérique.',
              },
            },
          },
          {
            slug: 'recurrence-explicite',
            name: 'Suite explicite et suite récurrente',
            description: 'Deux modes de définition fondamentaux.',
            skills: [
              { slug: 'passer-recurrence-explicite', name: 'Passer de la récurrence à une forme explicite (cas simples)' },
              { slug: 'utiliser-relation-recurrence', name: 'Calculer des termes via la relation de récurrence' },
            ],
            pedagogy: {
              intro:
                'Une suite peut être définie **directement** par $u_n = f(n)$ (forme explicite) ou **indirectement** par une relation entre termes consécutifs (récurrence).',
              conceptual:
                'La récurrence décrit « comment passer au terme suivant ». L\'explicite donne « la valeur directement au rang n ».',
              formal:
                '**Explicite :** $u_n = f(n)$. **Récurrence :** $u_{n+1} = g(u_n)$ avec une condition initiale $u_0$ (ou $u_1$).',
              prediction: {
                question: 'Si $u_{n+1} = u_n + 2$ et $u_0 = 1$, que vaut $u_2$ ?',
                hint: 'Calcule terme par terme à partir de $u_0$.',
                explanation: '$u_1 = 3$, $u_2 = 5$.',
              },
              workedExample: {
                title: 'Suite définie par $u_0 = 1$ et $u_{n+1} = 2u_n$',
                steps: [
                  '$u_0 = 1$',
                  '$u_1 = 2$',
                  '$u_2 = 4$',
                  '$u_3 = 8$ — on reconnaît une suite géométrique de raison 2.',
                ],
              },
              practice: {
                question: 'Avec $u_0 = 5$ et $u_{n+1} = u_n - 1$, que vaut $u_3$ ?',
                questionType: 'numeric',
                answer: 2,
                explanation: '$u_1=4$, $u_2=3$, $u_3=2$.',
              },
              commonMistakes: [
                'Oublier la condition initiale.',
                'Appliquer la récurrence au mauvais indice.',
                'Confondre $u_{n+1}$ et $u_n$ dans les calculs.',
              ],
              recognition:
                'Si l\'énoncé donne $u_0$ et une relation entre $u_{n+1}$ et $u_n$, c\'est une suite récurrente.',
              bacApplication:
                'Les exercices BAC demandent souvent de calculer plusieurs termes, puis de conjecturer ou prouver une propriété (monotonie, borne, convergence).',
              synthesis: [
                'Explicite : formule directe en $n$.',
                'Récurrence : condition initiale + relation entre termes.',
                'Toujours vérifier la cohérence des indices.',
              ],
              checkpoint: {
                question: 'Une suite arithmétique peut-elle être définie par récurrence ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Oui : $u_{n+1} = u_n + r$ avec $u_0$ donné.',
              },
            },
          },
        ],
      },
      {
        slug: 'suites-classiques',
        name: 'Suites arithmétiques et géométriques',
        description: 'Les deux familles de suites les plus fréquentes au lycée.',
        concepts: [
          {
            slug: 'suite-arithmetique',
            name: 'Suite arithmétique',
            description: 'Suite où l\'on ajoute une constante à chaque terme.',
            skills: [
              { slug: 'identifier-arithmetique', name: 'Reconnaître une suite arithmétique' },
              { slug: 'calculer-terme-arithmetique', name: 'Calculer le terme général et une somme partielle' },
            ],
            pedagogy: {
              intro:
                'Une suite arithmétique modélise une évolution **additive** constante (ex. augmentation fixe chaque année).',
              conceptual:
                'Passer d\'un terme au suivant revient toujours à ajouter la même valeur $r$ (la raison).',
              formal:
                '$(u_n)$ est arithmétique de **premier terme** $u_0$ et de **raison** $r$ si $u_{n+1} = u_n + r$ pour tout $n$.',
              formula: {
                text: 'u_n = u_0 + n r \\quad ; \\quad S_n = \\sum_{k=0}^{n} u_k = \\frac{(n+1)(u_0 + u_n)}{2}',
                meaning: 'Le terme général est linéaire en $n$. La somme utilise la moyenne des extrémités.',
                variables: '$r$ : raison ; $u_0$ : premier terme ; $S_n$ : somme des $n+1$ premiers termes.',
                conditions: 'La raison $r$ est constante pour tous les rangs.',
                manipulation: 'Pour trouver $r$ : $r = u_{n+1} - u_n$. Pour $u_k$ : $u_k = u_0 + kr$.',
              },
              viz: {
                kind: 'graph',
                title: 'Suite arithmétique — évolution linéaire',
                config: { vizType: 'arithmetic_sequence', u0: 2, r: 3, nMax: 10 },
              },
              prediction: {
                question: 'Si $u_0 = 4$ et $r = -2$, la suite est-elle croissante ?',
                hint: 'Regarde le signe de $r$.',
                explanation: 'Non : $r < 0$, la suite est décroissante.',
              },
              workedExample: {
                title: 'Somme des 10 premiers termes de $u_n = 3 + 2n$',
                steps: [
                  'Suite arithmétique : $u_0 = 3$, $r = 2$.',
                  '$u_9 = 3 + 18 = 21$.',
                  '$S_9 = \\frac{10 \\times (3 + 21)}{2} = 120$.',
                ],
              },
              practice: {
                question: 'Suite arithmétique : $u_0 = 1$, $r = 5$. Calcule $u_4$.',
                questionType: 'numeric',
                answer: 21,
                explanation: '$u_4 = 1 + 4 \\times 5 = 21$.',
              },
              commonMistakes: [
                'Utiliser $u_n = u_0 \\cdot r^n$ (formule géométrique).',
                'Oublier que $S_n$ compte $n+1$ termes si on part de $u_0$.',
                'Confondre raison et premier terme.',
              ],
              recognition: 'Différence constante entre termes consécutifs $\\Rightarrow$ suite arithmétique.',
              bacApplication: 'Problèmes de croissance linéaire, sommes de termes, placement dans une progression.',
              synthesis: ['$u_{n+1} - u_n = r$ constant.', '$u_n = u_0 + nr$.', 'Somme : moyenne × nombre de termes.'],
              checkpoint: {
                question: 'Si $u_{n+1} - u_n = 3$ pour tout $n$, la suite est arithmétique de raison 3.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : la différence entre termes consécutifs est constante.',
              },
            },
          },
          {
            slug: 'suite-geometrique',
            name: 'Suite géométrique',
            description: 'Suite où l\'on multiplie par une constante à chaque terme.',
            skills: [
              { slug: 'identifier-geometrique', name: 'Reconnaître une suite géométrique' },
              { slug: 'calculer-terme-geometrique', name: 'Calculer terme général et somme finie' },
            ],
            pedagogy: {
              intro:
                'Une suite géométrique modélise une évolution **multiplicative** (ex. intérêts composés, décroissance radioactive simplifiée).',
              conceptual: 'Chaque terme s\'obtient en multipliant le précédent par la même constante $q \\neq 0$.',
              formal: '$(u_n)$ est géométrique de premier terme $u_0$ et de raison $q$ si $u_{n+1} = q \\cdot u_n$.',
              formula: {
                text: 'u_n = u_0 \\cdot q^n \\quad ; \\quad S_n = u_0 \\frac{1 - q^{n+1}}{1 - q} \\ (q \\neq 1)',
                meaning: 'Croissance ou décroissance exponentielle discrète.',
                variables: '$q$ : raison ; $u_0$ : premier terme.',
                conditions: '$q \\neq 0$. Cas $q = 1$ : suite constante.',
                manipulation: '$q = \\frac{u_{n+1}}{u_n}$ (si $u_n \\neq 0$).',
              },
              viz: {
                kind: 'graph',
                title: 'Suite géométrique — effet de la raison q',
                config: { vizType: 'geometric_sequence', u0: 1, q: 1.5, nMax: 10 },
              },
              prediction: {
                question: 'Si $0 < q < 1$, que deviennent les termes quand $n$ augmente ?',
                hint: 'Multiplier par un nombre entre 0 et 1.',
                explanation: 'Les termes diminuent en valeur absolue et tendent vers 0.',
              },
              workedExample: {
                title: 'Capital : $C_0 = 1000$, $C_{n+1} = 1.05 \\, C_n$',
                steps: [
                  'Suite géométrique de raison $q = 1.05$.',
                  '$C_n = 1000 \\times (1.05)^n$.',
                  'Modélise 5 % d\'intérêt composé par période.',
                ],
              },
              practice: {
                question: '$u_0 = 2$, $q = 3$. Calcule $u_3$.',
                questionType: 'numeric',
                answer: 54,
                explanation: '$u_3 = 2 \\times 3^3 = 54$.',
              },
              commonMistakes: [
                'Additionner au lieu de multiplier (confusion arithmétique/géométrique).',
                'Utiliser $q^n$ sans le premier terme.',
                'Oublier que $q$ doit être non nul.',
              ],
              recognition: 'Quotient constant $\\frac{u_{n+1}}{u_n} = q$ $\\Rightarrow$ suite géométrique.',
              bacApplication: 'Modèles de population, capitalisation, suites convergentes vers 0 si $|q| < 1$.',
              synthesis: ['$u_{n+1}/u_n = q$ constant.', '$u_n = u_0 q^n$.', 'Somme finie avec formule du $q \\neq 1$.'],
              checkpoint: {
                question: 'Une suite géométrique de raison $q = 1$ est constante.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : tous les termes sont égaux à $u_0$.',
              },
            },
          },
        ],
      },
      {
        slug: 'monotonie-convergence',
        name: 'Monotonie, bornes et convergence',
        description: 'Outils pour étudier le comportement asymptotique d\'une suite.',
        concepts: [
          {
            slug: 'monotonie-borne',
            name: 'Monotonie et bornes',
            description: 'Caractériser la variation et l\'encadrement d\'une suite.',
            skills: [
              { slug: 'etudier-monotonie', name: 'Étudier la monotonie d\'une suite' },
              { slug: 'maj-minor', name: 'Majorer et minorer une suite' },
            ],
            pedagogy: {
              intro:
                'La **monotonie** (croissante/décroissante) et les **bornes** permettent de comprendre et parfois prouver la convergence.',
              conceptual:
                'Une suite croissante « monte » ; décroissante « descend ». Majorée = ne dépasse pas un plafond ; minorée = reste au-dessus d\'un plancher.',
              formal:
                'Croissante : $u_{n+1} \\geq u_n$. Majorée : $\\exists M, \\forall n, u_n \\leq M$. Minorée : $\\exists m, \\forall n, u_n \\geq m$.',
              prediction: {
                question: 'Si $(u_n)$ est croissante et majorée, que peut-on conclure ?',
                hint: 'Pense au théorème de convergence monotone.',
                explanation: 'Elle est convergente (théorème fondamental).',
              },
              workedExample: {
                title: 'Monotonie de $u_n = \\frac{2n+1}{n+2}$',
                steps: [
                  'Étudier $u_{n+1} - u_n$ ou la fonction associée $f(x) = \\frac{2x+1}{x+2}$.',
                  '$f\'(x) > 0$ pour $x \\geq 0$ : suite croissante.',
                  'Majorée par 2 (ex. : $u_n < 2$ pour tout $n$).',
                ],
              },
              practice: {
                question: 'Vrai ou faux : toute suite croissante est convergente.',
                questionType: 'true_false',
                answer: false,
                explanation: 'Faux : $u_n = n$ est croissante mais diverge vers $+\\infty$.',
              },
              commonMistakes: [
                'Confondre croissante et convergente.',
                'Oublier de vérifier les deux conditions du théorème monotone.',
                'Erreur de signe dans $u_{n+1} - u_n$.',
              ],
              recognition: 'Demande de « montrer que $(u_n)$ est croissante/majorée » → étude de monotonie et bornes.',
              bacApplication: 'Démonstrations de convergence par encadrement ou théorème monotone.',
              synthesis: ['Monotonie : compare $u_{n+1}$ et $u_n$.', 'Bornes : encadrements explicites.', 'Monotone + bornée $\\Rightarrow$ convergente.'],
              checkpoint: {
                question: 'Une suite décroissante et minorée est convergente.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : théorème de la limite monotone.',
              },
            },
          },
          {
            slug: 'convergence-limite',
            name: 'Convergence et limite d\'une suite',
            description: 'Définir et calculer la limite finie ou infinie.',
            skills: [
              { slug: 'calculer-limite-suite', name: 'Calculer une limite de suite' },
              { slug: 'theoreme-convergence', name: 'Appliquer les théorèmes de convergence' },
            ],
            pedagogy: {
              intro:
                'Une suite **converge** vers $L$ si ses termes se rapprochent de $L$ quand $n$ devient très grand.',
              conceptual:
                'La limite décrit le comportement « à l\'infini » de la suite — ce qui se passe quand $n \\to +\\infty$.',
              formal:
                '$\\lim_{n \\to +\\infty} u_n = L$ signifie : pour tout $\\varepsilon > 0$, il existe $N$ tel que $n \\geq N \\Rightarrow |u_n - L| < \\varepsilon$.',
              formula: {
                text: '\\lim_{n \\to +\\infty} \\frac{1}{n} = 0 \\quad ; \\quad \\lim_{n \\to +\\infty} q^n = 0 \\ (|q| < 1)',
                meaning: 'Limites de référence fréquentes au BAC.',
                variables: '$L$ : limite finie ; $q$ : raison d\'une suite géométrique.',
                conditions: 'Les limites usuelles s\'appliquent aux formes indéterminées après factorisation ou comparaison.',
                manipulation: 'Factoriser le terme dominant au numérateur et dénominateur pour les fractions rationnelles.',
              },
              viz: {
                kind: 'graph',
                title: 'Convergence vers une limite',
                config: { vizType: 'sequence_limit', formula: '1/(1+0.5*n)', limit: 0 },
              },
              prediction: {
                question: 'Que vaut $\\lim_{n \\to +\\infty} \\frac{3n+1}{n+2}$ ?',
                hint: 'Divise numérateur et dénominateur par $n$.',
                explanation: 'Limite = 3 (termes dominants).',
              },
              workedExample: {
                title: 'Limite de $u_n = \\frac{n^2 + 1}{2n^2 - 3}$',
                steps: [
                  'Diviser par $n^2$ : $u_n = \\frac{1 + 1/n^2}{2 - 3/n^2}$.',
                  'Quand $n \\to +\\infty$, numérateur $\\to 1$, dénominateur $\\to 2$.',
                  'Donc $\\lim u_n = \\frac{1}{2}$.',
                ],
              },
              practice: {
                question: '$\\lim_{n \\to +\\infty} \\frac{5n}{n+1}$ = ?',
                questionType: 'numeric',
                answer: 5,
                explanation: 'Limite du quotient des coefficients dominants : 5.',
              },
              commonMistakes: [
                'Substituer $n = +\\infty$ comme une valeur.',
                'Oublier le terme dominant.',
                'Conclure sans justification (théorème de comparaison mal appliqué).',
              ],
              recognition: 'Limite de suite rationnelle en $n$ → factoriser par le plus haut degré.',
              bacApplication: 'Calcul de limites, théorèmes de comparaison, suites adjacentes.',
              synthesis: ['Limite finie : termes proches de $L$.', 'Fractions rationnelles : terme dominant.', 'Théorèmes : monotone, comparaison, gendarmes.'],
              checkpoint: {
                question: '$\\lim_{n \\to +\\infty} \\frac{1}{n^k} = 0$ pour $k > 0$.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : limite usuelle fondamentale.',
              },
            },
          },
        ],
      },
      {
        slug: 'operations-limites',
        name: 'Opérations sur les limites',
        description: 'Somme, produit et quotient de suites convergentes — tableaux du manuel.',
        concepts: [
          {
            slug: 'operations-limites-suites',
            name: 'Opérations sur les limites de suites',
            description: 'Combiner les limites de deux suites (somme, produit, quotient).',
            skills: [
              { slug: 'appliquer-tableau-limites', name: 'Utiliser les tableaux d\'opérations sur les limites' },
              { slug: 'lever-indetermination-suite', name: 'Lever une forme indéterminée simple sur une suite' },
            ],
            pedagogy: {
              intro:
                'Quand $\\lim u_n = L$ et $\\lim v_n = L\'$, on peut parfois déduire la limite de $u_n + v_n$, $u_n v_n$ ou $\\frac{u_n}{v_n}$ — sauf **formes indéterminées**.',
              conceptual:
                'Les opérations sur les limites généralisent l\'intuition « si deux quantités tendent vers des valeurs finies, leur somme/produit tend vers… » avec des exceptions.',
              formal:
                'Si $\\lim u_n = L$ et $\\lim v_n = L\'$ (finies), alors sous réserve de non-indétermination : $\\lim(u_n+v_n)=L+L\'$, $\\lim(u_n v_n)=LL\'$, $\\lim\\frac{u_n}{v_n}=\\frac{L}{L\'}$ si $L\'\\neq 0$.',
              formula: {
                text: '\\lim(u_n+v_n)=L+L\' \\quad ; \\quad \\lim(u_n v_n)=LL\' \\quad ; \\quad \\lim\\frac{u_n}{v_n}=\\frac{L}{L\'}\\ (L\'\\neq 0)',
                meaning: 'Règles valides uniquement hors formes indéterminées ($\\infty-\\infty$, $\\frac{\\infty}{\\infty}$, etc.).',
                variables: '$L, L\'$ : limites finies des suites.',
                conditions: 'Formes indéterminées → factoriser, comparer ou encadrer (théorème des gendarmes).',
                manipulation: 'Identifier d\'abord les limites individuelles, puis vérifier le cas du tableau.',
              },
              prediction: {
                question: 'Si $\\lim u_n = 2$ et $\\lim v_n = +\\infty$, que vaut $\\lim(u_n + v_n)$ ?',
                hint: 'Somme finie + infinie.',
                explanation: '$+\\infty$ (pas une forme indéterminée ici).',
              },
              workedExample: {
                title: 'Limite de $w_n = u_n + v_n$ avec $\\lim u_n = 1$ et $\\lim v_n = 3$',
                steps: [
                  'Les deux limites sont finies.',
                  'Pas d\'indétermination pour la somme.',
                  '$\\lim w_n = 1 + 3 = 4$.',
                ],
              },
              practice: {
                question: '$\\lim u_n = 5$, $\\lim v_n = 0$. Que vaut $\\lim(u_n \\cdot v_n)$ ?',
                questionType: 'numeric',
                answer: 0,
                explanation: 'Produit d\'une limite finie et de 0 : la limite du produit est 0.',
              },
              commonMistakes: [
                'Appliquer le tableau sans vérifier les formes indéterminées.',
                'Confondre $\\lim\\frac{u_n}{v_n}$ quand $\\lim v_n = 0$.',
                'Oublier le théorème de comparaison quand le tableau ne conclut pas.',
              ],
              recognition: 'Deux suites avec limites connues → chercher somme/produit/quotient et vérifier indétermination.',
              bacApplication: 'Questions combinant suites et calcul de limites — souvent une étape intermédiaire.',
              synthesis: ['Vérifier limites finies ou infinies.', 'Tableaux d\'opérations.', 'Indétermination → autre méthode.'],
              checkpoint: {
                question: 'Si $\\lim u_n = +\\infty$ et $\\lim v_n = +\\infty$, $\\lim(u_n - v_n)$ est toujours définie.',
                questionType: 'true_false',
                answer: false,
                explanation: 'Faux : $\\infty - \\infty$ est une forme indéterminée.',
              },
            },
          },
        ],
      },
      {
        slug: 'suites-et-fonctions',
        name: 'Suites et fonctions',
        description: 'Relier le comportement d\'une suite $u_n = f(n)$ à la limite de $f$ en $+\\infty$.',
        concepts: [
          {
            slug: 'lien-suite-fonction',
            name: 'Passage suite → fonction',
            description: 'Utiliser la limite d\'une fonction pour étudier une suite.',
            skills: [
              { slug: 'relier-suite-fonction', name: 'Relier $u_n = f(n)$ à $\\lim_{x\\to+\\infty} f(x)$' },
              { slug: 'interpreter-graphique-suite', name: 'Interpréter graphiquement une suite via sa fonction associée' },
            ],
            pedagogy: {
              intro:
                'Si $u_n = f(n)$ pour $n \\in \\mathbb{N}$, le comportement de la suite est lié à celui de $f$ sur $[0, +\\infty[$ — outil central au BAC.',
              conceptual:
                'Les termes de la suite sont des **valeurs discrètes** de la fonction aux entiers ; la courbe de $f$ aide à visualiser la tendance.',
              formal:
                'Si $f$ est définie sur $[a, +\\infty[$ et $u_n = f(n)$, alors sous hypothèses usuelles du programme : $\\lim_{n\\to+\\infty} u_n = \\lim_{x\\to+\\infty} f(x)$ lorsque cette dernière existe.',
              viz: {
                kind: 'graph',
                title: 'Suite et fonction associée',
                config: { vizType: 'sequence_terms', defaultUn: '1/(n+1)', nMax: 15 },
                annotations: ['Points $(n, u_n)$ sur la courbe de $f$.', 'La suite suit la tendance de $f$.'],
              },
              prediction: {
                question: 'Si $f(x) = \\frac{1}{x+1}$ et $u_n = f(n)$, que vaut $\\lim u_n$ ?',
                hint: 'Calcule $\\lim_{x\\to+\\infty} f(x)$.',
                explanation: '$\\lim u_n = 0$.',
              },
              workedExample: {
                title: '$u_n = \\frac{2n+1}{n+3}$ et $f(x) = \\frac{2x+1}{x+3}$',
                steps: [
                  '$u_n = f(n)$ pour tout $n \\in \\mathbb{N}$.',
                  '$\\lim_{x\\to+\\infty} f(x) = 2$ (termes dominants).',
                  'Donc $\\lim_{n\\to+\\infty} u_n = 2$.',
                ],
              },
              practice: {
                question: '$f(x)=e^{-x}$ et $u_n=f(n)$. $\\lim u_n$ vaut 0.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $e^{-n}\\to 0$ quand $n\\to+\\infty$.',
              },
              commonMistakes: [
                'Appliquer le lien sans vérifier que $u_n = f(n)$.',
                'Confondre limite en $+\\infty$ et valeur en un point fini.',
                'Oublier que la suite ne voit que les entiers.',
              ],
              recognition: 'Suite définie par une expression en $n$ identique à une fonction $f$ → passer à la limite de $f$.',
              bacApplication: 'Étude de limites de suites via fonctions rationnelles ou usuelles.',
              synthesis: ['Modéliser $u_n$ comme $f(n)$.', 'Limite de $f$ en $+\\infty$ si elle existe.', 'Graphique : points sur la courbe.'],
              checkpoint: {
                question: 'Si $\\lim_{x\\to+\\infty} f(x) = L$, alors $\\lim_{n\\to+\\infty} f(n) = L$ (dans les cas du programme).',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : principe fondamental « suites et fonctions » du manuel.',
              },
            },
          },
        ],
      },
    ],
  },
  // Additional math chapters continue in math-part2.ts
];
