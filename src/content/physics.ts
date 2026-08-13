import type { ChapterDef } from './types';

/** Chapitres Physique — Baccalauréat Informatique (Tunisie) */
export const physicsChapters: ChapterDef[] = [
  {
    slug: 'condensateur-dipole-rc',
    name: 'LE CONDENSATEUR — LE DIPÔLE RC',
    description:
      'Étude du condensateur : charge, capacité, énergie électrostatique et comportement transitoire du dipôle RC.',
    prerequisites: 'Loi d\'Ohm, lois de Kirchhoff, notions de tension et de courant.',
    topics: [
      {
        slug: 'le-condensateur',
        name: 'Le condensateur',
        description: 'Propriétés fondamentales du condensateur et stockage d\'énergie.',
        concepts: [
          {
            slug: 'charge-capacite',
            name: 'Charge et capacité d\'un condensateur',
            description: 'Relation entre charge, tension et capacité C.',
            skills: [
              { slug: 'relier-q-u-c', name: 'Relier charge, tension et capacité' },
              { slug: 'associer-condensateurs', name: 'Associer des condensateurs en série et en parallèle' },
            ],
            pedagogy: {
              intro:
                'Un **condensateur** stocke des charges électriques sur ses armatures. Sa capacité $C$ mesure sa aptitude à accumuler une charge pour une tension donnée.',
              conceptual:
                'Plus $C$ est grand, plus le condensateur peut stocker de charge à tension fixe. L\'armature positive accumule $+Q$, l\'autre $-Q$ : la charge totale reste nulle.',
              formal:
                'Pour un condensateur idéal : $q = C \\cdot u_C$, où $q$ est la charge de l\'armature repérée et $u_C$ la tension à ses bornes. Unité SI : $C$ en farad (F).',
              formula: {
                text: 'q = C \\cdot u_C',
                meaning: 'La charge est proportionnelle à la tension aux bornes.',
                variables: '$q$ (C) : charge ; $C$ (F) : capacité ; $u_C$ (V) : tension.',
                conditions: 'Condensateur linéaire idéal, régime où les effets de frange sont négligeables.',
                manipulation: 'Calculer $q$ connaissant $C$ et $u$, ou déduire $u = q/C$.',
              },
              prediction: {
                question: 'Si $C = 10\\,\\mu\\text{F}$ et $u_C = 12\\,\\text{V}$, quelle est la charge $q$ ?',
                hint: 'Utilise $q = C \\cdot u_C$ en unités SI.',
                explanation: '$q = 10 \\times 10^{-6} \\times 12 = 1{,}2 \\times 10^{-4}\\,\\text{C} = 120\\,\\mu\\text{C}$.',
              },
              workedExample: {
                title: 'Association en parallèle de deux condensateurs',
                steps: [
                  '$C_1 = 4\\,\\mu\\text{F}$ et $C_2 = 6\\,\\mu\\text{F}$ en parallèle.',
                  '$C_{\\text{eq}} = C_1 + C_2 = 10\\,\\mu\\text{F}$.',
                  'Sous $U = 5\\,\\text{V}$ : $q_{\\text{tot}} = C_{\\text{eq}} \\cdot U = 50\\,\\mu\\text{C}$.',
                ],
              },
              practice: {
                question: 'Un condensateur de $2\\,\\mu\\text{F}$ est soumis à $6\\,\\text{V}$. Calcule $q$ en $\\mu\\text{C}$.',
                questionType: 'numeric',
                answer: 12,
                explanation: '$q = 2 \\times 6 = 12\\,\\mu\\text{C}$.',
              },
              commonMistakes: [
                'Oublier de convertir $\\mu\\text{F}$ en F.',
                'Confondre charge $q$ et courant $i$.',
                'Additionner les capacités en série au lieu de l\'inverse.',
              ],
              recognition: 'Questions sur $q$, $C$, $u$ ou associations série/parallèle de condensateurs.',
              bacApplication: 'Calcul de capacité équivalente et de charge dans un montage de filtrage ou de temporisation.',
              synthesis: ['$q = C \\cdot u_C$.', 'Parallèle : $C_{\\text{eq}} = \\sum C_i$.', 'Série : $1/C_{\\text{eq}} = \\sum 1/C_i$.'],
              checkpoint: {
                question: 'La charge totale d\'un condensateur isolé est toujours nulle.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : les charges des deux armatures sont opposées.',
              },
            },
          },
          {
            slug: 'energie-condensateur',
            name: 'Énergie stockée dans un condensateur',
            description: 'Énergie électrostatique emmagasinée entre les armatures.',
            skills: [
              { slug: 'calculer-energie-c', name: 'Calculer l\'énergie d\'un condensateur chargé' },
              { slug: 'bilan-energetique-c', name: 'Interpréter les échanges d\'énergie avec un condensateur' },
            ],
            pedagogy: {
              intro:
                'Charger un condensateur nécessite un **travail** pour déplacer des charges contre le champ électrique. Cette énergie est stockée dans le condensateur.',
              conceptual:
                'L\'énergie croît avec la capacité et surtout avec le carré de la tension : doubler la tension quadruple l\'énergie stockée.',
              formal:
                '$W_C = \\frac{1}{2} C u_C^2 = \\frac{q^2}{2C} = \\frac{1}{2} q u_C$.',
              formula: {
                text: 'W_C = \\frac{1}{2} C u_C^2',
                meaning: 'Énergie électrostatique emmagasinée.',
                variables: '$W_C$ (J) : énergie ; $C$ (F) ; $u_C$ (V).',
                conditions: 'Condensateur idéal, pas de pertes diélectriques.',
                manipulation: 'Exprimer $W_C$ en fonction de $q$ ou de $u$ selon les données.',
              },
              prediction: {
                question: 'Si la tension aux bornes d\'un condensateur chargé est multipliée par 2, son énergie est multipliée par combien ?',
                hint: 'Regarde la dépendance en $u^2$.',
                explanation: 'Par 4, car $W \\propto u^2$.',
              },
              workedExample: {
                title: 'Énergie d\'un condensateur $C = 100\\,\\mu\\text{F}$ sous $U = 10\\,\\text{V}$',
                steps: [
                  '$W = \\frac{1}{2} \\times 100 \\times 10^{-6} \\times 10^2$.',
                  '$W = 0{,}5 \\times 10^{-6} \\times 100 = 5 \\times 10^{-3}\\,\\text{J} = 5\\,\\text{mJ}$.',
                ],
              },
              practice: {
                question: '$C = 4\\,\\mu\\text{F}$, $u = 5\\,\\text{V}$. Calcule $W$ en mJ.',
                questionType: 'numeric',
                answer: 0.05,
                tolerance: 0.001,
                explanation: '$W = 0{,}5 \\times 4 \\times 10^{-6} \\times 25 = 50\\,\\mu\\text{J} = 0{,}05\\,\\text{mJ}$.',
              },
              commonMistakes: [
                'Utiliser $W = C u$ au lieu de $\\frac{1}{2} C u^2$.',
                'Oublier le facteur $\\frac{1}{2}$.',
                'Confondre puissance instantanée et énergie totale.',
              ],
              recognition: 'Calcul d\'énergie stockée ou bilan énergétique lors d\'une charge/décharge.',
              bacApplication: 'Comparaison d\'énergies dans un circuit LC ou RC, interprétation de graphes $u(t)$.',
              synthesis: ['$W_C = \\frac{1}{2} C u^2$.', 'Énergie proportionnelle à $u^2$.', 'Se libère lors de la décharge.'],
              checkpoint: {
                question: 'Un condensateur déchargé possède une énergie nulle.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : si $u = 0$, alors $W = 0$.',
              },
            },
          },
        ],
      },
      {
        slug: 'dipole-rc',
        name: 'Le dipôle RC',
        description: 'Charge et décharge d\'un condensateur à travers une résistance.',
        concepts: [
          {
            slug: 'charge-decharge-rc',
            name: 'Charge et décharge du condensateur',
            description: 'Évolution temporelle de la tension aux bornes du condensateur.',
            skills: [
              { slug: 'interpreter-graphe-rc', name: 'Interpréter les graphes de charge et décharge' },
              { slug: 'loi-evolution-rc', name: 'Appliquer la loi exponentielle du dipôle RC' },
            ],
            pedagogy: {
              intro:
                'Un circuit **RC** combine résistance et condensateur. Lors d\'une charge, le condensateur se remplit progressivement ; lors d\'une décharge, il se vide à travers $R$.',
              conceptual:
                'Le condensateur ne peut pas changer de tension instantanément : le courant dépend de la différence entre la tension d\'alimentation et $u_C$. La tension évolue de façon **exponentielle**.',
              formal:
                'Charge ( générateur $E$ ) : $u_C(t) = E\\left(1 - e^{-t/\\tau}\\right)$. Décharge : $u_C(t) = U_0 \\, e^{-t/\\tau}$, avec $\\tau = RC$.',
              formula: {
                text: 'u_C(t) = E\\left(1 - e^{-t/\\tau}\\right) \\quad ; \\quad \\tau = RC',
                meaning: 'Loi de charge exponentielle et constante de temps.',
                variables: '$\\tau$ (s) : constante de temps ; $R$ ($\\Omega$) ; $C$ (F).',
                conditions: 'Générateur idéal de f.é.m. $E$, condensateur initialement déchargé (charge).',
                manipulation: 'Calculer $u_C$ à un instant $t$, ou déterminer $t$ pour une fraction de $E$.',
              },
              viz: {
                kind: 'simulation',
                title: 'Charge et décharge d\'un dipôle RC',
                config: {
                  simType: 'rc_circuit',
                  controls: [
                    { key: 'R', label: 'R (kΩ)', min: 1, max: 100, step: 1, default: 10 },
                    { key: 'C', label: 'C (μF)', min: 1, max: 100, step: 1, default: 10 },
                    { key: 'E', label: 'E (V)', min: 1, max: 12, step: 1, default: 6 },
                  ],
                },
                annotations: ['Observe la montée exponentielle lors de la charge.', 'Compare l\'effet de τ = RC sur la vitesse.'],
              },
              prediction: {
                question: 'À $t = \\tau$ lors d\'une charge, quelle fraction de $E$ atteint $u_C$ ?',
                hint: 'Calcule $1 - e^{-1}$.',
                explanation: '$u_C(\\tau) = E(1 - e^{-1}) \\approx 0{,}63\\,E$, soit environ 63 % de $E$.',
              },
              workedExample: {
                title: 'Charge : $R = 2\\,\\text{k}\\Omega$, $C = 50\\,\\mu\\text{F}$, $E = 9\\,\\text{V}$',
                steps: [
                  '$\\tau = RC = 2000 \\times 50 \\times 10^{-6} = 0{,}1\\,\\text{s}$.',
                  'À $t = 0{,}1\\,\\text{s}$ : $u_C \\approx 0{,}63 \\times 9 \\approx 5{,}7\\,\\text{V}$.',
                  'Le régime permanent est $u_C = E = 9\\,\\text{V}$.',
                ],
              },
              practice: {
                question: 'Lors d\'une charge, à $t = 2\\tau$, $u_C$ vaut environ 86 % de $E$. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: '$1 - e^{-2} \\approx 0{,}865$, soit environ 86 %.',
              },
              commonMistakes: [
                'Confondre charge et décharge (signe de l\'exposant).',
                'Oublier que $u_C$ est continue (pas de saut).',
                'Utiliser $\\tau = R/C$ au lieu de $RC$.',
              ],
              recognition: 'Graphe exponentiel de $u_C(t)$, montage générateur-$R$-$C$ ou décharge à travers $R$.',
              bacApplication: 'Temporisation, filtre passe-bas RC, mesure de $\\tau$ à partir d\'un oscillogramme.',
              synthesis: ['Charge : $u_C = E(1 - e^{-t/\\tau})$.', 'Décharge : $u_C = U_0 e^{-t/\\tau}$.', '$\\tau = RC$ caractérise la rapidité.'],
              checkpoint: {
                question: 'À $t = 3\\tau$, lors d\'une décharge, il reste environ 5 % de la tension initiale.',
                questionType: 'true_false',
                answer: true,
                explanation: '$e^{-3} \\approx 0{,}05$, soit 5 % de $U_0$.',
              },
            },
          },
          {
            slug: 'constante-temps-rc',
            name: 'Constante de temps et régime permanent',
            description: 'Interprétation de τ = RC et comportement à long terme.',
            skills: [
              { slug: 'determiner-tau-rc', name: 'Déterminer τ à partir de R et C' },
              { slug: 'analyser-regime-permanent-rc', name: 'Analyser le régime permanent du dipôle RC' },
            ],
            pedagogy: {
              intro:
                'La **constante de temps** $\\tau = RC$ mesure la durée caractéristique du transitoire. Après quelques $\\tau$, le régime permanent est pratiquement atteint.',
              conceptual:
                'Grand $\\tau$ : évolution lente (grand $R$ ou grand $C$). Petit $\\tau$ : réponse rapide. En régime permanent continu, le condensateur se comporte comme un **circuit ouvert**.',
              formal:
                'En régime permanent continu : $i = 0$, $u_C = E$ (charge), condensateur équivalent à une coupure. En régime alternatif sinusoïdal, le condensateur a une impédance $Z_C = 1/(C\\omega)$.',
              formula: {
                text: '\\tau = R \\cdot C',
                meaning: 'Durée caractéristique du transitoire RC.',
                variables: '$\\tau$ (s) ; $R$ ($\\Omega$) ; $C$ (F).',
                conditions: 'Dipôle RC idéal, générateur continu pour le régime permanent.',
                manipulation: 'Déterminer $R$ ou $C$ connaissant $\\tau$ et l\'autre paramètre.',
              },
              viz: {
                kind: 'simulation',
                title: 'Effet de τ sur la réponse RC',
                config: {
                  simType: 'rc_circuit',
                  controls: [
                    { key: 'R', label: 'R (kΩ)', min: 1, max: 50, step: 1, default: 5 },
                    { key: 'C', label: 'C (μF)', min: 10, max: 200, step: 10, default: 100 },
                  ],
                },
                annotations: ['Augmente R ou C : τ augmente, la courbe s\'étale.', 'Repère t = τ sur la courbe.'],
              },
              prediction: {
                question: 'On double $R$ et $C$ simultanément. Que devient $\\tau$ ?',
                hint: '$\\tau = RC$.',
                explanation: '$\\tau$ est multipliée par 4 (double × double).',
              },
              workedExample: {
                title: 'Détermination de $C$ à partir de $\\tau$',
                steps: [
                  'Mesure : $\\tau = 0{,}02\\,\\text{s}$, $R = 1\\,\\text{k}\\Omega = 1000\\,\\Omega$.',
                  '$C = \\tau / R = 0{,}02 / 1000 = 2 \\times 10^{-5}\\,\\text{F}$.',
                  'Donc $C = 20\\,\\mu\\text{F}$.',
                ],
              },
              practice: {
                question: '$R = 4\\,\\text{k}\\Omega$, $C = 25\\,\\mu\\text{F}$. Calcule $\\tau$ en ms.',
                questionType: 'numeric',
                answer: 100,
                explanation: '$\\tau = 4000 \\times 25 \\times 10^{-6} = 0{,}1\\,\\text{s} = 100\\,\\text{ms}$.',
              },
              commonMistakes: [
                'Penser que le courant circule en permanente en régime continu.',
                'Confondre $\\tau$ avec la durée totale du transitoire (≈ 5τ).',
                'Erreur d\'unités entre kΩ, MΩ et F.',
              ],
              recognition: 'Questions sur la durée de montée, dimensionnement d\'un temporisateur RC.',
              bacApplication: 'Conception de filtres RC, mesure de capacité par méthode chronologique.',
              synthesis: ['$\\tau = RC$.', 'Régime permanent DC : condensateur = coupure.', 'Transitoire ≈ 5τ.'],
              checkpoint: {
                question: 'En régime permanent continu, la tension aux bornes du condensateur chargé vaut la f.é.m. du générateur.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : plus de courant, $u_C = E$.',
              },
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'bobine-dipole-rl',
    name: 'LA BOBINE — LE DIPÔLE RL',
    description:
      'Étude de la bobine : auto-induction, énergie magnétique et établissement du courant dans un dipôle RL.',
    prerequisites: 'Loi d\'Ohm, lois de Kirchhoff, notions de flux magnétique.',
    topics: [
      {
        slug: 'la-bobine',
        name: 'La bobine',
        description: 'Inductance et phénomène d\'auto-induction.',
        concepts: [
          {
            slug: 'self-induction',
            name: 'Auto-induction et inductance',
            description: 'Tension aux bornes d\'une bobine et coefficient L.',
            skills: [
              { slug: 'relier-u-l-di-dt', name: 'Relier tension de bobine et dérivée du courant' },
              { slug: 'comprendre-opposition-variation', name: 'Comprendre l\'opposition à la variation du courant' },
            ],
            pedagogy: {
              intro:
                'Une **bobine** crée un flux magnétique proportionnel au courant qui la traverse. Toute variation de courant induit une tension qui s\'oppose à cette variation (**auto-induction**).',
              conceptual:
                'La bobine « résiste » aux changements de courant : elle ne bloque pas le courant continu en régime permanent, mais s\'oppose aux variations brusques.',
              formal:
                'Tension aux bornes : $u_L = L \\dfrac{di}{dt} + R_b \\, i$, où $L$ est l\'inductance (H) et $R_b$ la résistance interne. Bobine idéale : $u_L = L \\dfrac{di}{dt}$.',
              formula: {
                text: 'u_L = L \\frac{di}{dt}',
                meaning: 'Tension induite proportionnelle à la vitesse de variation du courant.',
                variables: '$u_L$ (V) ; $L$ (H) ; $i$ (A) ; $t$ (s).',
                conditions: 'Bobine idéale sans saturation magnétique.',
                manipulation: 'Intégrer pour trouver $i(t)$ si $u_L$ est connu, ou dériver $i$ pour obtenir $u_L$.',
              },
              prediction: {
                question: 'Le courant dans une bobine idéale est constant. Quelle est la tension à ses bornes ?',
                hint: 'Que vaut $\\dfrac{di}{dt}$ ?',
                explanation: '$di/dt = 0$, donc $u_L = 0$ : pas de tension en régime permanent continu.',
              },
              workedExample: {
                title: 'Tension aux bornes d\'une bobine idéale',
                steps: [
                  '$L = 50\\,\\text{mH}$, $i(t) = 0{,}5\\,t$ (A) pour $t > 0$.',
                  '$\\dfrac{di}{dt} = 0{,}5\\,\\text{A/s}$.',
                  '$u_L = L \\dfrac{di}{dt} = 0{,}05 \\times 0{,}5 = 0{,}025\\,\\text{V} = 25\\,\\text{mV}$.',
                ],
              },
              practice: {
                question: 'En régime permanent continu, une bobine idéale se comporte comme un court-circuit. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $u_L = 0$, seule $R_b$ limite le courant si elle est prise en compte.',
              },
              commonMistakes: [
                'Penser que la bobine bloque le courant continu.',
                'Oublier la résistance interne $R_b$ dans les montages réels.',
                'Confondre $L$ (inductance) et $l$ (longueur).',
              ],
              recognition: 'Montage avec bobine, graphe $i(t)$ ou $u_L(t)$, phénomène de retard du courant.',
              bacApplication: 'Analyse du dipôle RL, filtres RL, circuits oscillants.',
              synthesis: ['$u_L = L \\, di/dt$ (bobine idéale).', 'S\'oppose à la variation de $i$.', 'Court-circuit en DC permanent.'],
              checkpoint: {
                question: 'L\'inductance $L$ s\'exprime en henry (H).',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : unité SI de l\'inductance.',
              },
            },
          },
          {
            slug: 'energie-bobine',
            name: 'Énergie magnétique dans une bobine',
            description: 'Énergie emmagasinée dans le champ magnétique.',
            skills: [
              { slug: 'calculer-energie-l', name: 'Calculer l\'énergie magnétique d\'une bobine' },
              { slug: 'bilan-energetique-l', name: 'Interpréter les échanges d\'énergie avec une bobine' },
            ],
            pedagogy: {
              intro:
                'Le courant dans une bobine crée un **champ magnétique** qui emmagasine de l\'énergie. Cette énergie est récupérable lorsque le courant décroît.',
              conceptual:
                'Comme pour le condensateur, l\'énergie dépend du carré de la « variable d\'état » : ici $i^2$ au lieu de $u^2$.',
              formal: '$W_L = \\frac{1}{2} L i^2$.',
              formula: {
                text: 'W_L = \\frac{1}{2} L i^2',
                meaning: 'Énergie magnétique stockée dans la bobine.',
                variables: '$W_L$ (J) ; $L$ (H) ; $i$ (A).',
                conditions: 'Bobine idéale, pas de pertes fer.',
                manipulation: 'Calculer $W_L$ ou $i$ connaissant l\'énergie.',
              },
              prediction: {
                question: 'Si le courant dans une bobine est divisé par 2, son énergie est divisée par combien ?',
                hint: '$W \\propto i^2$.',
                explanation: 'Par 4.',
              },
              workedExample: {
                title: 'Énergie d\'une bobine $L = 0{,}2\\,\\text{H}$ parcourue par $I = 2\\,\\text{A}$',
                steps: [
                  '$W_L = \\frac{1}{2} \\times 0{,}2 \\times 2^2$.',
                  '$W_L = 0{,}1 \\times 4 = 0{,}4\\,\\text{J}$.',
                ],
              },
              practice: {
                question: '$L = 100\\,\\text{mH}$, $i = 1\\,\\text{A}$. Calcule $W_L$ en mJ.',
                questionType: 'numeric',
                answer: 50,
                explanation: '$W = 0{,}5 \\times 0{,}1 \\times 1 = 0{,}05\\,\\text{J} = 50\\,\\text{mJ}$.',
              },
              commonMistakes: [
                'Utiliser $W = L i$ sans le carré ni le facteur $\\frac{1}{2}$.',
                'Confondre énergie du condensateur et de la bobine.',
                'Oublier que $W = 0$ si $i = 0$.',
              ],
              recognition: 'Bilan énergétique dans un circuit LC ou RL.',
              bacApplication: 'Échanges C ↔ L dans les oscillations libres, étincelle de rupture.',
              synthesis: ['$W_L = \\frac{1}{2} L i^2$.', 'Analogie avec $\\frac{1}{2} C u^2$.', 'Énergie liée au carré du courant.'],
              checkpoint: {
                question: 'L\'énergie d\'une bobine dépend du carré du courant.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $W_L \\propto i^2$.',
              },
            },
          },
        ],
      },
      {
        slug: 'dipole-rl',
        name: 'Le dipôle RL',
        description: 'Établissement et coupure du courant dans un circuit RL.',
        concepts: [
          {
            slug: 'etablissement-courant-rl',
            name: 'Établissement du courant',
            description: 'Montée exponentielle du courant dans un dipôle RL.',
            skills: [
              { slug: 'loi-evolution-rl', name: 'Appliquer la loi d\'évolution du courant dans un RL' },
              { slug: 'interpreter-graphe-rl', name: 'Interpréter les graphes i(t) du dipôle RL' },
            ],
            pedagogy: {
              intro:
                'Lors de la fermeture d\'un circuit **RL**, le courant ne s\'établit pas instantanément : la bobine s\'oppose à sa croissance. Le courant tend exponentiellement vers $I_0 = E/R$.',
              conceptual:
                'Au instant initial, la bobine se comporte comme une coupure ($i = 0$). Progressivement, elle laisse passer le courant jusqu\'au régime permanent.',
              formal:
                'Établissement : $i(t) = \\dfrac{E}{R}\\left(1 - e^{-t/\\tau}\\right)$ avec $\\tau = L/R$. Coupure : $i(t) = I_0 \\, e^{-t/\\tau}$.',
              formula: {
                text: 'i(t) = \\frac{E}{R}\\left(1 - e^{-t/\\tau}\\right) \\quad ; \\quad \\tau = \\frac{L}{R}',
                meaning: 'Courant d\'établissement et constante de temps RL.',
                variables: '$\\tau$ (s) ; $L$ (H) ; $R$ ($\\Omega$).',
                conditions: 'Générateur idéal $E$, bobine initialement sans courant.',
                manipulation: 'Calculer $i$ à un instant donné ou déterminer $\\tau$.',
              },
              viz: {
                kind: 'simulation',
                title: 'Établissement du courant dans un dipôle RL',
                config: {
                  simType: 'rl_circuit',
                  controls: [
                    { key: 'R', label: 'R (Ω)', min: 10, max: 500, step: 10, default: 100 },
                    { key: 'L', label: 'L (mH)', min: 10, max: 500, step: 10, default: 100 },
                    { key: 'E', label: 'E (V)', min: 1, max: 12, step: 1, default: 6 },
                  ],
                },
                annotations: ['Le courant part de 0 et tend vers E/R.', 'Compare l\'effet de τ = L/R.'],
              },
              prediction: {
                question: 'À $t = \\tau$ lors de l\'établissement, le courant vaut environ 63 % de $E/R$. Vrai ou faux ?',
                hint: 'Même forme que le RC.',
                explanation: 'Vrai : $1 - e^{-1} \\approx 0{,}63$.',
              },
              workedExample: {
                title: 'RL : $E = 12\\,\\text{V}$, $R = 200\\,\\Omega$, $L = 0{,}4\\,\\text{H}$',
                steps: [
                  '$I_0 = E/R = 0{,}06\\,\\text{A} = 60\\,\\text{mA}$.',
                  '$\\tau = L/R = 0{,}4/200 = 2\\,\\text{ms}$.',
                  'À $t = 2\\,\\text{ms}$ : $i \\approx 0{,}63 \\times 60 \\approx 38\\,\\text{mA}$.',
                ],
              },
              practice: {
                question: '$E = 6\\,\\text{V}$, $R = 100\\,\\Omega$. Quel est le courant permanent $I_0$ en mA ?',
                questionType: 'numeric',
                answer: 60,
                explanation: '$I_0 = 6/100 = 0{,}06\\,\\text{A} = 60\\,\\text{mA}$.',
              },
              commonMistakes: [
                'Penser que $i$ est instantané à $E/R$.',
                'Utiliser $\\tau = LR$ au lieu de $L/R$.',
                'Confondre loi du courant (RL) et loi de la tension (RC).',
              ],
              recognition: 'Montage générateur-$R$-$L$, retard du courant à la fermeture.',
              bacApplication: 'Protection contre surtension à la coupure, filtres RL.',
              synthesis: ['$i(t) = (E/R)(1 - e^{-t/\\tau})$.', '$\\tau = L/R$.', 'Courant continu en régime permanent.'],
              checkpoint: {
                question: 'À $t = 0^+$, le courant dans une bobine ne peut pas varier brusquement (continuité du courant).',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : le courant dans une bobine est une fonction continue.',
              },
            },
          },
          {
            slug: 'constante-temps-rl',
            name: 'Constante de temps et coupure du courant',
            description: 'Décroissance exponentielle du courant et effet de τ = L/R.',
            skills: [
              { slug: 'determiner-tau-rl', name: 'Déterminer τ = L/R' },
              { slug: 'analyser-coupure-rl', name: 'Analyser la coupure du courant et la surtension' },
            ],
            pedagogy: {
              intro:
                'Lors de l\'**ouverture** du circuit, le courant décroît exponentiellement. La bobine, qui emmagistre de l\'énergie, peut provoquer une surtension importante.',
              conceptual:
                'La bobine maintient le courant le plus longtemps possible : couper brusquement le circuit peut créer une étincelle (f.é.m. auto-induite $e = -L \\, di/dt$).',
              formal:
                'Coupure (circuit ouvert) : $i(t) = I_0 \\, e^{-t/\\tau}$. La f.é.m. induite peut valoir $|e| \\approx L \\, |di/dt|$.',
              formula: {
                text: 'i(t) = I_0 \\, e^{-t/\\tau} \\quad ; \\quad \\tau = \\frac{L}{R}',
                meaning: 'Décroissance du courant lors de la coupure.',
                variables: '$I_0$ : courant avant ouverture ; $\\tau = L/R$.',
                conditions: 'Circuit RL idéal, résistance de décharge $R$.',
                manipulation: 'Calculer le temps pour atteindre une fraction de $I_0$.',
              },
              viz: {
                kind: 'simulation',
                title: 'Coupure du courant dans un dipôle RL',
                config: {
                  simType: 'rl_circuit',
                  controls: [
                    { key: 'R', label: 'R (Ω)', min: 50, max: 1000, step: 50, default: 200 },
                    { key: 'L', label: 'L (H)', min: 0.1, max: 2, step: 0.1, default: 0.5 },
                  ],
                },
                annotations: ['Observe la décroissance exponentielle.', 'Grande L : coupure plus lente.'],
              },
              prediction: {
                question: 'On augmente $L$ sans changer $R$. Que devient $\\tau$ ?',
                hint: '$\\tau = L/R$.',
                explanation: '$\\tau$ augmente : la coupure est plus lente.',
              },
              workedExample: {
                title: 'Temps de chute à 10 % du courant initial',
                steps: [
                  'On cherche $t$ tel que $e^{-t/\\tau} = 0{,}1$.',
                  '$-t/\\tau = \\ln(0{,}1) \\approx -2{,}3$.',
                  '$t \\approx 2{,}3\\,\\tau$.',
                ],
              },
              practice: {
                question: '$L = 0{,}5\\,\\text{H}$, $R = 250\\,\\Omega$. Calcule $\\tau$ en ms.',
                questionType: 'numeric',
                answer: 2,
                explanation: '$\\tau = 0{,}5/250 = 0{,}002\\,\\text{s} = 2\\,\\text{ms}$.',
              },
              commonMistakes: [
                'Négliger la surtension à la coupure.',
                'Confondre $\\tau = L/R$ (RL) et $\\tau = RC$ (RC).',
                'Oublier que le courant décroît, pas la tension du générateur.',
              ],
              recognition: 'Diode de roue libre, étincelle de rupture, graphe de décroissance de $i$.',
              bacApplication: 'Protection des transistors, freewheeling diode, dimensionnement de $\\tau$.',
              synthesis: ['Coupure : $i = I_0 e^{-t/\\tau}$.', '$\\tau = L/R$.', 'Risque de surtension si coupure brutale.'],
              checkpoint: {
                question: 'La constante de temps d\'un dipôle RL vaut L/R.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $\\tau = L/R$ (homogène à un temps).',
              },
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'oscillations-electriques-libres',
    name: 'OSCILLATIONS ÉLECTRIQUES LIBRES',
    description:
      'Oscillations dans un circuit LC idéal et oscillations libres amorties d\'un circuit RLC.',
    prerequisites: 'Dipôles R, L, C ; énergie électrique et magnétique ; dérivées simples.',
    topics: [
      {
        slug: 'circuit-lc-ideal',
        name: 'Circuit LC idéal',
        description: 'Échanges d\'énergie entre condensateur et bobine.',
        concepts: [
          {
            slug: 'echanges-energie-lc',
            name: 'Échanges d\'énergie entre C et L',
            description: 'Conversion périodique entre énergie électrique et magnétique.',
            skills: [
              { slug: 'bilan-energetique-lc', name: 'Analyser le bilan énergétique d\'un circuit LC' },
              { slug: 'interpreter-evolution-lc', name: 'Interpréter l\'évolution de u et i en régime libre' },
            ],
            pedagogy: {
              intro:
                'Un circuit **LC** idéal (sans résistance) réalise des oscillations libres : l\'énergie passe du condensateur à la bobine et inversement, sans perte.',
              conceptual:
                'Quand $u_C$ est maximal, $i = 0$ (toute l\'énergie est électrique). Quand $i$ est maximal, $u_C = 0$ (toute l\'énergie est magnétique).',
              formal:
                'Conservation : $W_{\\text{tot}} = \\frac{1}{2} C u^2 + \\frac{1}{2} L i^2 = \\text{cte}$. Équation différentielle : $\\ddot{u} + \\omega_0^2 u = 0$.',
              formula: {
                text: 'W_{\\text{tot}} = \\frac{1}{2} C u^2 + \\frac{1}{2} L i^2 = \\text{cte}',
                meaning: 'Conservation de l\'énergie totale en LC idéal.',
                variables: '$C$ (F) ; $L$ (H) ; $u$ (V) ; $i$ (A).',
                conditions: 'Circuit LC sans résistance ni pertes.',
                manipulation: 'Relier les instants où $u$ ou $i$ est maximal.',
              },
              viz: {
                kind: 'simulation',
                title: 'Oscillations libres LC — échanges d\'énergie',
                config: {
                  simType: 'free_oscillation',
                  controls: [
                    { key: 'C', label: 'C (μF)', min: 1, max: 50, step: 1, default: 10 },
                    { key: 'L', label: 'L (mH)', min: 10, max: 200, step: 10, default: 50 },
                  ],
                },
                annotations: ['Observe l\'alternance u max / i max.', 'L\'énergie totale reste constante.'],
              },
              prediction: {
                question: 'Au moment où $u_C = 0$, où se trouve toute l\'énergie ?',
                hint: 'Que vaut $W_C$ si $u = 0$ ?',
                explanation: 'Dans la bobine : $W = \\frac{1}{2} L i^2$, le courant est maximal.',
              },
              workedExample: {
                title: 'LC : $C = 2\\,\\mu\\text{F}$, $L = 0{,}5\\,\\text{H}$, $U_0 = 10\\,\\text{V}$',
                steps: [
                  'Énergie initiale : $W = \\frac{1}{2} C U_0^2 = \\frac{1}{2} \\times 2 \\times 10^{-6} \\times 100 = 10^{-4}\\,\\text{J}$.',
                  'Courant maximal : $W = \\frac{1}{2} L I_{\\max}^2$ → $I_{\\max} = \\sqrt{2W/L} \\approx 20\\,\\text{mA}$.',
                ],
              },
              practice: {
                question: 'Dans un LC idéal sans pertes, l\'énergie totale diminue avec le temps. Vrai ou faux ?',
                questionType: 'true_false',
                answer: false,
                explanation: 'Faux : l\'énergie totale est conservée.',
              },
              commonMistakes: [
                'Penser que $u$ et $i$ sont maxima simultanément.',
                'Oublier la conservation de l\'énergie totale.',
                'Introduire une résistance dans un LC « idéal ».',
              ],
              recognition: 'Circuit LC, graphes sinusoïdaux décalés de $\\pi/2$ entre $u$ et $i$.',
              bacApplication: 'Calcul de $I_{\\max}$, interprétation d\'oscillogrammes LC.',
              synthesis: ['Énergie C ↔ L périodiquement.', '$u$ max quand $i = 0$.', 'Conservation en LC idéal.'],
              checkpoint: {
                question: 'En LC idéal, u et i ne sont jamais simultanément maximaux.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : quand l\'un est max, l\'autre est nul.',
              },
            },
          },
          {
            slug: 'pulsation-propre-lc',
            name: 'Pulsation propre et période propre',
            description: 'Fréquence des oscillations non amorties ω₀ = 1/√(LC).',
            skills: [
              { slug: 'calculer-omega0', name: 'Calculer ω₀ et T₀ d\'un circuit LC' },
              { slug: 'solution-harmonique-lc', name: 'Écrire la solution harmonique u(t) = U_m cos(ω₀t + φ)' },
            ],
            pedagogy: {
              intro:
                'La fréquence des oscillations libres dépend uniquement de $L$ et $C$. Plus le produit $LC$ est grand, plus les oscillations sont **lentes**.',
              conceptual:
                'Grand condensateur ou grande bobine → période longue. La solution est sinusoïdale de pulsation $\\omega_0$.',
              formal:
                '$\\omega_0 = \\dfrac{1}{\\sqrt{LC}}$, $f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}$, $T_0 = 2\\pi\\sqrt{LC}$. Solution : $u(t) = U_m \\cos(\\omega_0 t + \\varphi)$.',
              formula: {
                text: '\\omega_0 = \\frac{1}{\\sqrt{LC}} \\quad ; \\quad T_0 = 2\\pi\\sqrt{LC}',
                meaning: 'Pulsation et période propres du circuit LC.',
                variables: '$\\omega_0$ (rad/s) ; $T_0$ (s) ; $L$ (H) ; $C$ (F).',
                conditions: 'Circuit LC idéal, conditions initiales données.',
                manipulation: 'Calculer $L$ ou $C$ connaissant $f_0$.',
              },
              viz: {
                kind: 'simulation',
                title: 'Influence de L et C sur la période propre',
                config: {
                  simType: 'free_oscillation',
                  controls: [
                    { key: 'C', label: 'C (nF)', min: 10, max: 500, step: 10, default: 100 },
                    { key: 'L', label: 'L (mH)', min: 1, max: 100, step: 1, default: 10 },
                  ],
                },
                annotations: ['Augmente LC : la période augmente.', 'Observe la sinusoïde u(t).'],
              },
              prediction: {
                question: 'On quadruple $C$ sans changer $L$. Que devient $f_0$ ?',
                hint: '$f_0 \\propto 1/\\sqrt{C}$.',
                explanation: '$f_0$ est divisée par 2.',
              },
              workedExample: {
                title: 'Calcul de $T_0$ pour $L = 25\\,\\text{mH}$, $C = 16\\,\\mu\\text{F}$',
                steps: [
                  '$LC = 0{,}025 \\times 16 \\times 10^{-6} = 4 \\times 10^{-7}$.',
                  '$\\sqrt{LC} = 6{,}32 \\times 10^{-4}\\,\\text{s}$.',
                  '$T_0 = 2\\pi \\times 6{,}32 \\times 10^{-4} \\approx 3{,}97\\,\\text{ms}$.',
                ],
              },
              practice: {
                question: '$L = 0{,}1\\,\\text{H}$, $C = 10\\,\\mu\\text{F}$. Calcule $f_0$ en Hz (arrondi à l\'unité).',
                questionType: 'numeric',
                answer: 159,
                tolerance: 2,
                explanation: '$f_0 = 1/(2\\pi\\sqrt{0{,}1 \\times 10^{-5}}) \\approx 159\\,\\text{Hz}$.',
              },
              commonMistakes: [
                'Oublier la racine carrée dans $1/\\sqrt{LC}$.',
                'Confondre $\\omega_0$ (rad/s) et $f_0$ (Hz).',
                'Utiliser $T = \\sqrt{LC}$ sans le $2\\pi$.',
              ],
              recognition: 'Calcul de fréquence propre d\'un circuit LC ou d\'un oscillateur.',
              bacApplication: 'Dimensionnement d\'oscillateurs, résonance en LC.',
              synthesis: ['$\\omega_0 = 1/\\sqrt{LC}$.', '$T_0 = 2\\pi\\sqrt{LC}$.', '$u(t)$ sinusoïdale.'],
              checkpoint: {
                question: 'La période propre T₀ augmente si L ou C augmente.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $T_0 \\propto \\sqrt{LC}$.',
              },
            },
          },
        ],
      },
      {
        slug: 'oscillations-amorties',
        name: 'Oscillations libres amorties',
        description: 'Régimes du circuit RLC série en oscillations libres.',
        concepts: [
          {
            slug: 'regimes-rlc',
            name: 'Régimes pseudo-périodique, critique et apériodique',
            description: 'Classification selon l\'amortissement réduit.',
            skills: [
              { slug: 'identifier-regime-rlc', name: 'Identifier le régime d\'un circuit RLC' },
              { slug: 'comparer-amortissement', name: 'Comparer les trois régimes d\'amortissement' },
            ],
            pedagogy: {
              intro:
                'En ajoutant une **résistance** au circuit LC, les oscillations s\'**amortissent** : l\'énergie est dissipée par effet Joule. Le régime dépend de $R$, $L$ et $C$.',
              conceptual:
                'Faible $R$ : oscillations pseudo-périodiques (sinusoïde amortie). $R$ critique : retour au repos sans dépassement. Fort $R$ : réponse apériodique (exponentielle).',
              formal:
                'Équation : $\\ddot{q} + \\dfrac{R}{L}\\dot{q} + \\dfrac{1}{LC}q = 0$. Discriminant lié à $\\lambda = R/(2L)$ et $\\omega_0 = 1/\\sqrt{LC}$.',
              formula: {
                text: '\\lambda = \\frac{R}{2L} \\quad ; \\quad \\omega_0 = \\frac{1}{\\sqrt{LC}}',
                meaning: 'Paramètres d\'amortissement et pulsation propre.',
                variables: '$\\lambda$ (s⁻¹) : amortissement ; $\\omega_0$ (rad/s).',
                conditions: 'Circuit RLC série, oscillations libres.',
                manipulation: 'Comparer $\\lambda$ et $\\omega_0$ pour le régime.',
              },
              viz: {
                kind: 'simulation',
                title: 'Régimes d\'amortissement du circuit RLC',
                config: {
                  simType: 'free_oscillation',
                  controls: [
                    { key: 'R', label: 'R (Ω)', min: 1, max: 500, step: 1, default: 20 },
                    { key: 'L', label: 'L (mH)', min: 10, max: 100, step: 10, default: 50 },
                    { key: 'C', label: 'C (μF)', min: 1, max: 20, step: 1, default: 5 },
                  ],
                },
                annotations: ['Faible R : pseudo-périodique.', 'Fort R : apériodique.'],
              },
              prediction: {
                question: 'Si $R$ augmente, l\'amortissement augmente-t-il ?',
                hint: '$\\lambda = R/(2L)$.',
                explanation: 'Oui : $\\lambda$ augmente, les oscillations s\'éteignent plus vite.',
              },
              workedExample: {
                title: 'Identification du régime',
                steps: [
                  '$R = 50\\,\\Omega$, $L = 0{,}1\\,\\text{H}$, $C = 10\\,\\mu\\text{F}$.',
                  '$\\lambda = 50/(2 \\times 0{,}1) = 250\\,\\text{s}^{-1}$.',
                  '$\\omega_0 = 1/\\sqrt{10^{-3}} \\approx 31{,}6\\,\\text{rad/s}$ → $\\lambda > \\omega_0$ : régime apériodique.',
                ],
              },
              practice: {
                question: 'Un régime pseudo-périodique correspond à des oscillations amorties. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : sinusoïde dont l\'amplitude décroît.',
              },
              commonMistakes: [
                'Confondre régime critique et pseudo-périodique.',
                'Penser que toute RLC oscille toujours.',
                'Négliger l\'effet de $R$ sur la fréquence réelle.',
              ],
              recognition: 'Graphe amorti, enveloppe exponentielle, classification de régime.',
              bacApplication: 'Analyse d\'oscillogrammes RLC, choix de $R$ pour un amortissement donné.',
              synthesis: ['Pseudo-périodique : faible R.', 'Critique : frontière.', 'Apériodique : fort R.'],
              checkpoint: {
                question: 'L\'amortissement disperse l\'énergie en chaleur dans la résistance.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : effet Joule dans $R$.',
              },
            },
          },
          {
            slug: 'facteur-qualite',
            name: 'Facteur de qualité Q',
            description: 'Mesure de la selectivité et de l\'amortissement faible.',
            skills: [
              { slug: 'calculer-Q', name: 'Calculer le facteur de qualité Q' },
              { slug: 'interpreter-Q', name: 'Interpréter Q en termes de bande passante et d\'amortissement' },
            ],
            pedagogy: {
              intro:
                'Le **facteur de qualité** $Q$ caractérise la « finesse » des oscillations : plus $Q$ est grand, moins l\'amortissement est important.',
              conceptual:
                'Grand $Q$ : oscillations longues, circuit sélectif. Petit $Q$ : amortissement rapide, faible sélectivité.',
              formal:
                'Pour un RLC série : $Q = \\dfrac{L\\omega_0}{R} = \\dfrac{1}{R}\\sqrt{\\dfrac{L}{C}} = \\dfrac{\\omega_0}{2\\lambda}$.',
              formula: {
                text: 'Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{L\\omega_0}{R}',
                meaning: 'Facteur de qualité du circuit RLC série.',
                variables: '$Q$ sans dimension ; $R$ ($\\Omega$) ; $L$ (H) ; $C$ (F).',
                conditions: 'Amortissement faible ($Q \\gg 1$), régime pseudo-périodique.',
                manipulation: 'Relier $Q$ à la bande passante : $\\Delta f \\approx f_0 / Q$.',
              },
              prediction: {
                question: 'Si $R$ diminue, que devient $Q$ ?',
                hint: '$Q \\propto 1/R$.',
                explanation: '$Q$ augmente : moins d\'amortissement.',
              },
              workedExample: {
                title: 'Calcul de $Q$',
                steps: [
                  '$R = 10\\,\\Omega$, $L = 0{,}2\\,\\text{H}$, $C = 5\\,\\mu\\text{F}$.',
                  '$\\sqrt{L/C} = \\sqrt{0{,}2 / (5 \\times 10^{-6})} \\approx 200$.',
                  '$Q = 200/10 = 20$.',
                ],
              },
              practice: {
                question: '$Q = 50$ signifie un amortissement faible. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $Q \\gg 1$ indique un faible amortissement.',
              },
              commonMistakes: [
                'Confondre $Q$ (qualité) et charge $q$.',
                'Utiliser une formule de $Q$ pour un autre montage sans vérifier.',
                'Oublier que $Q$ diminue quand $R$ augmente.',
              ],
              recognition: 'Questions de sélectivité, bande passante, amortissement réduit.',
              bacApplication: 'Filtres sélectifs, circuits résonants, bande passante à -3 dB.',
              synthesis: ['$Q = (1/R)\\sqrt{L/C}$.', 'Grand Q → faible amortissement.', '$\\Delta f \\approx f_0/Q$.'],
              checkpoint: {
                question: 'Le facteur de qualité Q est sans dimension.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : rapport de fréquences ou d\'énergies, sans unité.',
              },
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'oscillations-electriques-entretenues',
    name: 'OSCILLATIONS ÉLECTRIQUES ENTRETENUES',
    description:
      'Entretien des oscillations par un amplificateur, multivibrateurs et générateurs.',
    prerequisites: 'Oscillations libres LC/RLC ; dipôles actifs ; contre-réaction.',
    topics: [
      {
        slug: 'entretien-oscillations',
        name: 'Entretien des oscillations',
        description: 'Compensation des pertes par un élément actif.',
        concepts: [
          {
            slug: 'role-amplificateur',
            name: 'Rôle de l\'amplificateur et du comparateur',
            description: 'Apport d\'énergie pour compenser l\'amortissement.',
            skills: [
              { slug: 'comprendre-entretien', name: 'Comprendre le principe d\'entretien des oscillations' },
              { slug: 'identifier-boucle-retour', name: 'Identifier la boucle de contre-réaction positive' },
            ],
            pedagogy: {
              intro:
                'Les oscillations **entretenues** compensent les pertes ohmiques grâce à un **amplificateur** alimenté par le générateur. Le circuit actif fournit l\'énergie perdue à chaque cycle.',
              conceptual:
                'Sans entretien, un RLC amorti s\'arrête. Avec entretien, l\'amplitude se stabilise lorsque l\'énergie apportée égale l\'énergie dissipée.',
              formal:
                'Condition d\'entretien (simplifiée) : le gain de la boucle $\\geq 1$ à la fréquence d\'oscillation et déphasage total multiple de $2\\pi$.',
              prediction: {
                question: 'Pourquoi un circuit RLC seul ne peut-il pas osciller indéfiniment ?',
                hint: 'Que devient l\'énergie dans $R$ ?',
                explanation: 'L\'amortissement dissipe l\'énergie en chaleur ; sans apport, les oscillations s\'éteignent.',
              },
              workedExample: {
                title: 'Oscillateur à pont de Wien (principe)',
                steps: [
                  'Filtre RC sélectif une fréquence $f_0$.',
                  'Amplificateur non inverseur compense les pertes.',
                  'Contre-réaction positive maintient les oscillations à $f_0$.',
                ],
              },
              practice: {
                question: 'L\'entretien des oscillations nécessite un élément actif. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : il faut compenser les pertes passives.',
              },
              commonMistakes: [
                'Confondre oscillations libres et entretenues.',
                'Penser qu\'un générateur continu suffit sans boucle de retour.',
                'Oublier la condition de phase.',
              ],
              recognition: 'Montage avec amplificateur opérationnel, boucle de retour, générateur.',
              bacApplication: 'Oscillateurs sinusoïdaux, multivibrateurs, générateurs de signaux.',
              synthesis: ['Entretien = compensation des pertes.', 'Élément actif nécessaire.', 'Condition de gain et de phase.'],
              checkpoint: {
                question: 'Un oscillateur entretenu convertit l\'énergie continue en énergie oscillante.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : le générateur DC alimente le dispositif actif.',
              },
            },
          },
          {
            slug: 'condition-entretien',
            name: 'Condition d\'entretien et fréquence propre',
            description: 'Fréquence d\'oscillation et stabilisation de l\'amplitude.',
            skills: [
              { slug: 'determiner-f-oscillation', name: 'Déterminer la fréquence d\'oscillation entretenue' },
              { slug: 'analyser-stabilite-amplitude', name: 'Analyser la stabilisation de l\'amplitude' },
            ],
            pedagogy: {
              intro:
                'La **fréquence d\'oscillation** est imposée par le circuit passif (souvent LC ou filtre RC). L\'**amplitude** se stabilise lorsque le gain en boucle vaut exactement 1.',
              conceptual:
                'Si le gain > 1, l\'amplitude augmente jusqu\'à saturation. Si le gain < 1, elle décroît. L\'amplitude nominale correspond à l\'équilibre.',
              formal:
                'Fréquence proche de $f_0 = 1/(2\\pi\\sqrt{LC})$ pour un oscillateur LC entretenu. Stabilisation par non-linéarité (diode, saturation).',
              viz: {
                kind: 'simulation',
                title: 'Oscillations entretenues — amplitude stabilisée',
                config: {
                  simType: 'free_oscillation',
                  controls: [
                    { key: 'gain', label: 'Gain boucle', min: 0.8, max: 1.2, step: 0.05, default: 1 },
                    { key: 'L', label: 'L (mH)', min: 10, max: 100, step: 10, default: 50 },
                  ],
                },
                annotations: ['Gain = 1 : amplitude stable.', 'Observe la sinusoïde entretenue.'],
              },
              prediction: {
                question: 'Si le gain en boucle est légèrement supérieur à 1, que se passe-t-il ?',
                hint: 'Équilibre énergie apportée / perdue.',
                explanation: 'L\'amplitude augmente jusqu\'à ce que la saturation limite le gain effectif à 1.',
              },
              workedExample: {
                title: 'Fréquence d\'un oscillateur LC entretenu',
                steps: [
                  '$L = 10\\,\\text{mH}$, $C = 100\\,\\text{nF}$.',
                  '$f_0 = 1/(2\\pi\\sqrt{10^{-2} \\times 10^{-7}}) \\approx 5033\\,\\text{Hz}$.',
                  'L\'oscillation entretenue se produit près de $f_0$.',
                ],
              },
              practice: {
                question: 'La fréquence d\'oscillation entretenue dépend principalement de L et C. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : le circuit résonant fixe $f_0$.',
              },
              commonMistakes: [
                'Croire que le gain > 1 donne une amplitude infinie linéairement.',
                'Confondre fréquence d\'oscillation et fréquence d\'alimentation DC.',
                'Négliger la stabilisation non linéaire.',
              ],
              recognition: 'Oscillateur LC/RC avec AOP, condition de Barkhausen (niveau BAC).',
              bacApplication: 'Dimensionnement d\'oscillateurs, mesure de $f_0$.',
              synthesis: ['$f_0$ imposée par LC (ou RC).', 'Gain boucle = 1 en régime établi.', 'Saturation stabilise l\'amplitude.'],
              checkpoint: {
                question: 'Un oscillateur entretenu produit un signal périodique de amplitude constante.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : régime permanent entretenu.',
              },
            },
          },
        ],
      },
      {
        slug: 'multivibrateur-generateur',
        name: 'Multivibrateur et générateur',
        description: 'Production de signaux périodiques non sinusoïdaux entretenus.',
        concepts: [
          {
            slug: 'contre-reaction-positive',
            name: 'Montage à contre-réaction positive',
            description: 'Basculement entre deux états instables.',
            skills: [
              { slug: 'analyser-multivibrateur', name: 'Analyser le fonctionnement d\'un multivibrateur' },
              { slug: 'comprendre-basculement', name: 'Comprendre le basculement entre deux états' },
            ],
            pedagogy: {
              intro:
                'Un **multivibrateur** utilise une **contre-réaction positive** et des éléments de mémorisation (C, L) pour basculer périodiquement entre deux états.',
              conceptual:
                'Le circuit n\'a pas d\'état stable : il alterne entre deux configurations (ex. saturation haute / basse), produisant un signal périodique.',
              formal:
                'Exemple astable : deux transistors (ou AOP) couplés, charge/décharge alternée de condensateurs → signal carré ou pseudo-carré.',
              prediction: {
                question: 'Un multivibrateur astable possède-t-il un état stable ?',
                hint: 'Signification de « astable ».',
                explanation: 'Non : il oscille continuellement entre deux états.',
              },
              workedExample: {
                title: 'Multivibrateur astable (principe)',
                steps: [
                  'Transistor T1 saturé → T2 bloqué : C se charge.',
                  'Basculement quand la base de T2 atteint le seuil.',
                  'Rôles inversés : oscillation entre les deux états.',
                ],
              },
              practice: {
                question: 'Un multivibrateur monostable revient spontanément à son état stable après un déclenchement. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : un seul état stable, retour automatique.',
              },
              commonMistakes: [
                'Confondre astable, monostable et bistable.',
                'Penser que tout oscillateur produit une sinusoïde.',
                'Oublier le rôle des condensateurs de couplage.',
              ],
              recognition: 'Montage à deux transistors, signal carré, temporisation.',
              bacApplication: 'Générateurs de clock, signaux numériques, bases de l\'horloge.',
              synthesis: ['Contre-réaction positive → oscillation.', 'Astable : pas d\'état stable.', 'Signal souvent non sinusoïdal.'],
              checkpoint: {
                question: 'Un multivibrateur astable génère un signal périodique sans excitation extérieure continue.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : auto-oscillation entretenue.',
              },
            },
          },
          {
            slug: 'forme-signal-sortie',
            name: 'Forme du signal de sortie',
            description: 'Signaux carré, triangulaire et paramètres temporels.',
            skills: [
              { slug: 'relier-periode-montage', name: 'Relier période du signal aux composants du montage' },
              { slug: 'interpreter-oscillogramme-generateur', name: 'Interpréter l\'oscillogramme d\'un générateur' },
            ],
            pedagogy: {
              intro:
                'Les générateurs entretenus produisent des signaux de formes variées : **carré**, **triangulaire**, **sinusoïdal**, selon le montage.',
              conceptual:
                'La période dépend des constantes de temps RC ou des valeurs LC. Le rapport cyclique (duty cycle) dépend des composants dissymétriques.',
              formal:
                'Astable symétrique (ordre de grandeur) : $T \\approx 2 RC \\ln 2$ pour certains montages RC. Signal carré : harmoniques impaires.',
              viz: {
                kind: 'simulation',
                title: 'Formes de signaux générés',
                config: {
                  simType: 'free_oscillation',
                  controls: [
                    { key: 'waveform', label: 'Forme', min: 0, max: 2, step: 1, default: 1 },
                    { key: 'freq', label: 'f (kHz)', min: 1, max: 100, step: 1, default: 10 },
                  ],
                },
                annotations: ['Compare sinusoïde et signal carré.', 'Observe la période T.'],
              },
              prediction: {
                question: 'Un signal carré contient-il uniquement la fréquence fondamentale ?',
                hint: 'Décomposition en harmoniques.',
                explanation: 'Non : il contient la fondamentale et des harmoniques impaires.',
              },
              workedExample: {
                title: 'Période d\'un astable RC',
                steps: [
                  '$R = 10\\,\\text{k}\\Omega$, $C = 10\\,\\mu\\text{F}$.',
                  'Constante de temps $\\tau = RC = 0{,}1\\,\\text{s}$.',
                  'Période typique de l\'ordre de $\\tau$ (selon le montage exact).',
                ],
              },
              practice: {
                question: 'La fréquence d\'un générateur est l\'inverse de la période. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $f = 1/T$.',
              },
              commonMistakes: [
                'Appliquer $T = 2\\pi\\sqrt{LC}$ à un multivibrateur RC.',
                'Confondre amplitude et fréquence.',
                'Oublier le rapport cyclique pour les signaux dissymétriques.',
              ],
              recognition: 'Oscillogramme carré/triangulaire, mesure de période et de rapport cyclique.',
              bacApplication: 'Réglage de fréquence d\'un générateur, horloge numérique.',
              synthesis: ['Formes : sinusoïde, carré, triangle.', '$f = 1/T$.', 'Paramètres liés à RC ou LC.'],
              checkpoint: {
                question: 'Un signal carré est périodique.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : se répète identiquement.',
              },
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'oscillations-forcees-sinusoidal',
    name: 'OSCILLATIONS FORCÉES EN RÉGIME SINUSOÏDAL',
    description:
      'Réponse d\'un circuit à une excitation sinusoïdale : impédance, déphasage et résonance.',
    prerequisites: 'Oscillations libres ; trigonométrie ; nombres complexes (module et argument).',
    topics: [
      {
        slug: 'excitation-sinusoidale',
        name: 'Excitation sinusoïdale',
        description: 'Impédance complexe et loi d\'Ohm généralisée.',
        concepts: [
          {
            slug: 'impedance-complexe',
            name: 'Impédance complexe Z',
            description: 'Résistance, réactance et module |Z|.',
            skills: [
              { slug: 'calculer-impedance', name: 'Calculer l\'impédance d\'un dipôle R, L ou C' },
              { slug: 'loi-ohm-generalisee', name: 'Appliquer u = Z · i en régime sinusoïdal' },
            ],
            pedagogy: {
              intro:
                'En **régime sinusoïdal permanent**, on utilise l\'**impédance complexe** $\\underline{Z}$ pour relier tension et courant, généralisant la loi d\'Ohm.',
              conceptual:
                'La résistance $R$ est réelle. Le condensateur et la bobine introduisent une **réactance** (imaginaire) qui dépend de la fréquence.',
              formal:
                '$\\underline{Z}_R = R$ ; $\\underline{Z}_C = \\dfrac{1}{jC\\omega}$ ; $\\underline{Z}_L = jL\\omega$. Loi d\'Ohm : $\\underline{u} = \\underline{Z} \\cdot \\underline{i}$.',
              formula: {
                text: 'Z_R = R \\quad ; \\quad Z_C = \\frac{1}{jC\\omega} \\quad ; \\quad Z_L = jL\\omega',
                meaning: 'Impédances des dipôles élémentaires.',
                variables: '$\\omega = 2\\pi f$ (rad/s) ; $j^2 = -1$.',
                conditions: 'Régime sinusoïdal établi, signaux de même fréquence.',
                manipulation: 'Combiner en série ($Z_{\\text{eq}} = \\sum Z_i$) ou parallèle.',
              },
              viz: {
                kind: 'simulation',
                title: 'Impédance en fonction de la fréquence',
                config: {
                  simType: 'forced_oscillation',
                  controls: [
                    { key: 'R', label: 'R (Ω)', min: 10, max: 200, step: 10, default: 50 },
                    { key: 'L', label: 'L (mH)', min: 10, max: 100, step: 10, default: 50 },
                    { key: 'C', label: 'C (μF)', min: 1, max: 20, step: 1, default: 5 },
                  ],
                },
                annotations: ['Observe |Z| vs f.', 'Repère la résonance.'],
              },
              prediction: {
                question: 'Quand $f$ augmente, l\'impédance d\'un condensateur diminue-t-elle ?',
                hint: '$|Z_C| = 1/(C\\omega)$.',
                explanation: 'Oui : $|Z_C| = 1/(C\\omega)$ décroît avec $f$.',
              },
              workedExample: {
                title: 'Impédance d\'un condensateur à 50 Hz',
                steps: [
                  '$C = 10\\,\\mu\\text{F}$, $f = 50\\,\\text{Hz}$ → $\\omega = 100\\pi\\,\\text{rad/s}$.',
                  '$|Z_C| = 1/(10 \\times 10^{-6} \\times 100\\pi) \\approx 318\\,\\Omega$.',
                ],
              },
              practice: {
                question: 'En régime sinusoïdal, la loi d\'Ohm s\'écrit u = Z · i avec Z complexe. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : loi d\'Ohm généralisée en complexe.',
              },
              commonMistakes: [
                'Utiliser les formules DC pour un régime AC.',
                'Oublier que $Z_C$ dépend de $\\omega$.',
                'Confondre impédance et admittance.',
              ],
              recognition: 'Circuit en sinusoïdal, calcul de $|Z|$, association d\'impédances.',
              bacApplication: 'Analyse de circuits RLC en AC, filtres, résonance.',
              synthesis: ['$Z_R = R$.', '$Z_C = 1/(jC\\omega)$, $|Z_C|$ ↓ quand f ↑.', '$Z_L = jL\\omega$, $|Z_L|$ ↑ quand f ↑.'],
              checkpoint: {
                question: 'L\'impédance d\'une bobine idéale augmente avec la fréquence.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $|Z_L| = L\\omega = 2\\pi f L$.',
              },
            },
          },
          {
            slug: 'dephasage-courant-tension',
            name: 'Déphasage entre courant et tension',
            description: 'Avance ou retard de phase selon le dipôle.',
            skills: [
              { slug: 'determiner-dephasage', name: 'Déterminer le déphasage φ entre u et i' },
              { slug: 'diagramme-fresnel', name: 'Utiliser un diagramme de Fresnel (module et phase)' },
            ],
            pedagogy: {
              intro:
                'En régime sinusoïdal, tension et courant peuvent être **déphasés** : le condensateur retarde le courant, la bobine retarde la tension.',
              conceptual:
                'Argument de $\\underline{Z}$ = déphasage de $u$ par rapport à $i$. Condensateur : $u$ retarde sur $i$ de $\\pi/2$. Bobine : $u$ avance sur $i$ de $\\pi/2$.',
              formal:
                '$\\underline{u} = |\\underline{u}| e^{j\\varphi_u}$, $\\underline{i} = |\\underline{i}| e^{j\\varphi_i}$. Déphasage $\\varphi = \\varphi_u - \\varphi_i = \\arg(\\underline{Z})$.',
              formula: {
                text: '\\varphi = \\arg(\\underline{Z})',
                meaning: 'Déphasage de la tension par rapport au courant.',
                variables: '$\\varphi$ (rad) : angle de phase.',
                conditions: 'Grandeurs sinusoïdales de même fréquence.',
                manipulation: 'Sommer les phases en série ou utiliser le diagramme vectoriel.',
              },
              viz: {
                kind: 'simulation',
                title: 'Déphasage u/i dans un circuit RLC',
                config: {
                  simType: 'forced_oscillation',
                  controls: [
                    { key: 'f', label: 'f (Hz)', min: 10, max: 1000, step: 10, default: 100 },
                    { key: 'C', label: 'C (μF)', min: 1, max: 50, step: 1, default: 10 },
                  ],
                },
                annotations: ['Observe le retard/avance entre u et i.', 'À la résonance, φ = 0 (série).'],
              },
              prediction: {
                question: 'Dans un circuit capacitif pur, le courant est-il en avance sur la tension ?',
                hint: 'Condensateur : $\\varphi = -\\pi/2$ pour $u$ par rapport à $i$.',
                explanation: 'Oui : le courant est en avance de $\\pi/2$ sur la tension.',
              },
              workedExample: {
                title: 'Déphasage dans un RC série',
                steps: [
                  '$\\underline{Z} = R + 1/(jC\\omega)$.',
                  '$\\varphi = \\arg(R - j/(C\\omega)) = -\\arctan(1/(RC\\omega))$.',
                  'Le courant est en avance sur la tension (circuit capacitif).',
                ],
              },
              practice: {
                question: 'Dans une bobine idéale pure, u est en avance de π/2 sur i. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $\\underline{Z}_L = jL\\omega$, phase de $u$ = +π/2 par rapport à $i$.',
              },
              commonMistakes: [
                'Confondre avance et retard de phase.',
                'Oublier que R n\'introduit pas de déphasage.',
                'Mélanger convention $u$ par rapport à $i$ et inverse.',
              ],
              recognition: 'Oscillogrammes décalés, diagramme de Fresnel, circuit capacitif/inductif.',
              bacApplication: 'Résonance (φ = 0), facteur de puissance, filtres.',
              synthesis: ['$\\varphi = \\arg(Z)$.', 'C pur : i en avance.', 'L pur : u en avance.'],
              checkpoint: {
                question: 'Une résistance pure ne déphase pas le courant et la tension.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $Z_R = R$ réel, $\\varphi = 0$.',
              },
            },
          },
        ],
      },
      {
        slug: 'resonance',
        name: 'Résonance',
        description: 'Résonance en tension, en courant et bande passante.',
        concepts: [
          {
            slug: 'resonance-tension-courant',
            name: 'Résonance en tension et en courant',
            description: 'Maxima de u ou i à la fréquence de résonance.',
            skills: [
              { slug: 'identifier-resonance', name: 'Identifier la fréquence de résonance' },
              { slug: 'comparer-serie-parallele', name: 'Comparer résonance série et parallèle' },
            ],
            pedagogy: {
              intro:
                'À la **résonance**, l\'impédance du circuit présente une particularité : en **série**, $|Z|$ est minimal et le courant est maximal ; en **parallèle**, $|Z|$ est maximal.',
              conceptual:
                'La fréquence de résonance $f_0$ correspond à l\'annulation de la réactance totale ($\\omega_0 = 1/\\sqrt{LC}$ pour RLC idéal).',
              formal:
                'RLC série : $f_0 = 1/(2\\pi\\sqrt{LC})$, courant maximal, $u_C$ et $u_L$ peuvent dépasser $U_g$ (surtension). RLC parallèle : impédance maximale.',
              formula: {
                text: 'f_0 = \\frac{1}{2\\pi\\sqrt{LC}}',
                meaning: 'Fréquence de résonance d\'un circuit LC/RLC.',
                variables: '$f_0$ (Hz) ; $L$ (H) ; $C$ (F).',
                conditions: 'Amortissement faible, résonance nette.',
                manipulation: 'Calculer $L$ ou $C$ pour une $f_0$ imposée.',
              },
              viz: {
                kind: 'simulation',
                title: 'Courbe de résonance I(f)',
                config: {
                  simType: 'forced_oscillation',
                  controls: [
                    { key: 'R', label: 'R (Ω)', min: 1, max: 100, step: 1, default: 10 },
                    { key: 'Q', label: 'Q', min: 5, max: 50, step: 5, default: 20 },
                  ],
                },
                annotations: ['Pic de courant à f₀.', 'Largeur du pic liée à Q.'],
              },
              prediction: {
                question: 'En RLC série à la résonance, le déphasage entre u_g et i est-il nul ?',
                hint: '$Z$ est purement réelle à $f_0$.',
                explanation: 'Oui : $Z = R$, comportement purement résistif, $\\varphi = 0$.',
              },
              workedExample: {
                title: 'Résonance RLC série',
                steps: [
                  '$L = 0{,}5\\,\\text{H}$, $C = 8\\,\\mu\\text{F}$.',
                  '$f_0 = 1/(2\\pi\\sqrt{0{,}5 \\times 8 \\times 10^{-6}}) \\approx 79{,}6\\,\\text{Hz}$.',
                  'À $f_0$, $|Z| = R$ : courant maximal $I_{\\max} = U/R$.',
                ],
              },
              practice: {
                question: 'À la résonance série, l\'impédance totale vaut R (si R est la résistance série). Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : les réactances s\'annulent, reste $R$.',
              },
              commonMistakes: [
                'Confondre résonance série et parallèle.',
                'Oublier la surtension aux bornes de L ou C.',
                'Utiliser $f_0$ du LC pour un montage très amorti sans pic net.',
              ],
              recognition: 'Pic de courant ou d\'impédance, fréquence de résonance, surtension.',
              bacApplication: 'Filtres sélectifs, récepteurs radio, mesure de $f_0$.',
              synthesis: ['$f_0 = 1/(2\\pi\\sqrt{LC})$.', 'Série : I max, Z min = R.', 'Parallèle : Z max.'],
              checkpoint: {
                question: 'La résonance correspond à l\'annulation de la réactance totale.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $X_L = X_C$ à $f_0$.',
              },
            },
          },
          {
            slug: 'bande-passante-selectivite',
            name: 'Bande passante et selectivité',
            description: 'Largeur de la résonance et facteur Q.',
            skills: [
              { slug: 'calculer-bande-passante', name: 'Calculer la bande passante à -3 dB' },
              { slug: 'relier-Q-selectivite', name: 'Relier Q et selectivité du circuit' },
            ],
            pedagogy: {
              intro:
                'La **bande passante** $\\Delta f$ mesure l\'étendue en fréquence autour de $f_0$ où le circuit répond significativement. Elle est liée au facteur $Q$.',
              conceptual:
                'Circuit très sélectif (grand $Q$) : pic étroit. Faible $Q$ : résonance large, peu sélective.',
              formal:
                'RLC série (amortissement faible) : $\\Delta f \\approx f_0 / Q$ à -3 dB. Plus $Q$ est grand, plus $\\Delta f$ est petite.',
              formula: {
                text: '\\Delta f \\approx \\frac{f_0}{Q}',
                meaning: 'Bande passante en fonction de Q.',
                variables: '$\\Delta f$ (Hz) ; $f_0$ (Hz) ; $Q$ sans dimension.',
                conditions: '$Q \\gg 1$, définition à -3 dB (gain $\\times 1/\\sqrt{2}$).',
                manipulation: 'Calculer $Q$ connaissant $\\Delta f$ et $f_0$.',
              },
              viz: {
                kind: 'simulation',
                title: 'Bande passante et facteur Q',
                config: {
                  simType: 'forced_oscillation',
                  controls: [
                    { key: 'Q', label: 'Q', min: 2, max: 100, step: 2, default: 10 },
                    { key: 'f0', label: 'f₀ (kHz)', min: 1, max: 100, step: 1, default: 10 },
                  ],
                },
                annotations: ['Grand Q : pic étroit.', 'Repère Δf à -3 dB.'],
              },
              prediction: {
                question: 'Si $Q$ double, que devient $\\Delta f$ (approximativement) ?',
                hint: '$\\Delta f \\propto 1/Q$.',
                explanation: '$\\Delta f$ est divisée par 2 : résonance plus sélective.',
              },
              workedExample: {
                title: 'Bande passante d\'un circuit Q = 40, f₀ = 100 kHz',
                steps: [
                  '$\\Delta f \\approx 100000 / 40 = 2500\\,\\text{Hz} = 2{,}5\\,\\text{kHz}$.',
                  'Les fréquences entre $f_0 \\pm \\Delta f/2$ sont transmises efficacement.',
                ],
              },
              practice: {
                question: 'Un circuit très sélectif possède un Q élevé. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : grand Q → bande passante étroite.',
              },
              commonMistakes: [
                'Confondre bande passante et fréquence centrale.',
                'Oublier la condition $Q \\gg 1$ pour $\\Delta f \\approx f_0/Q$.',
                'Utiliser $\\Delta f = f_0 \\cdot Q$ au lieu de $f_0/Q$.',
              ],
              recognition: 'Courbe de résonance, -3 dB, selectivité d\'un filtre ou récepteur.',
              bacApplication: 'Réglage de récepteurs, filtres passe-bande, analyse de Bode.',
              synthesis: ['$\\Delta f \\approx f_0/Q$.', 'Grand Q → sélectivité élevée.', '-3 dB : gain / √2.'],
              checkpoint: {
                question: 'La bande passante diminue quand Q augmente.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $\\Delta f \\propto 1/Q$.',
              },
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'generalites-filtres',
    name: 'GÉNÉRALITÉS SUR LES FILTRES',
    description:
      'Principes des filtres fréquentiels : types, gain et diagramme de Bode.',
    prerequisites: 'Régime sinusoïdal ; impédance ; résonance.',
    topics: [
      {
        slug: 'principe-filtres',
        name: 'Principe des filtres',
        description: 'Filtrage sélectif en fréquence.',
        concepts: [
          {
            slug: 'types-filtres',
            name: 'Filtre passe-bas, passe-haut, passe-bande et coupe-bande',
            description: 'Classification selon les fréquences transmises.',
            skills: [
              { slug: 'identifier-type-filtre', name: 'Identifier le type d\'un filtre' },
              { slug: 'interpreter-reponse-frequence', name: 'Interpréter une réponse en fréquence' },
            ],
            pedagogy: {
              intro:
                'Un **filtre** laisse passer certaines fréquences et en atténue d\'autres. On distingue passe-bas, passe-haut, passe-bande et coupe-bande.',
              conceptual:
                'Passe-bas : favorise les basses fréquences (ex. filtre RC). Passe-haut : favorise les hautes (ex. filtre CR). Passe-bande : une bande autour de $f_0$. Coupe-bande : rejette une bande.',
              formal:
                'Caractérisé par sa **fonction de transfert** $H(j\\omega) = \\underline{u}_{\\text{sortie}} / \\underline{u}_{\\text{entrée}}$, module $|H|$ et phase $\\arg(H)$.',
              formula: {
                text: 'H(j\\omega) = \\frac{U_{\\text{sortie}}}{U_{\\text{entrée}}}',
                meaning: 'Fonction de transfert du filtre.',
                variables: '$|H|$ sans dimension (gain) ; $\\omega = 2\\pi f$.',
                conditions: 'Régime sinusoïdal permanent, linéarité.',
                manipulation: 'Identifier les fréquences où $|H| \\approx 1$ (transmission) ou $\\ll 1$ (atténuation).',
              },
              viz: {
                kind: 'simulation',
                title: 'Réponses des filtres types',
                config: {
                  simType: 'filter_response',
                  controls: [
                    { key: 'filterType', label: 'Type', min: 0, max: 3, step: 1, default: 0 },
                    { key: 'fc', label: 'fc (Hz)', min: 10, max: 10000, step: 10, default: 1000 },
                  ],
                },
                annotations: ['Passe-bas : |H| → 1 en basse fréquence.', 'Compare les quatre types.'],
              },
              prediction: {
                question: 'Un filtre RC (sortie aux bornes de C) est-il passe-bas ?',
                hint: 'Condensateur : court-circuit en HF.',
                explanation: 'Oui : en HF, C se comporte comme un court-circuit, la sortie est atténuée.',
              },
              workedExample: {
                title: 'Filtre RC passe-bas — fréquence de coupure',
                steps: [
                  '$H(j\\omega) = 1/(1 + jRC\\omega)$.',
                  'Fréquence de coupure : $f_c = 1/(2\\pi RC)$.',
                  'Au-delà de $f_c$, $|H|$ décroît.',
                ],
              },
              practice: {
                question: 'Un filtre passe-haut transmet mieux les hautes fréquences. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : c\'est la définition d\'un passe-haut.',
              },
              commonMistakes: [
                'Confondre passe-bas et passe-haut.',
                'Oublier que la coupure est progressive (pas brutale).',
                'Confondre fréquence de coupure et fréquence de résonance.',
              ],
              recognition: 'Montage RC/RL/RLC, courbe de gain vs fréquence, type de filtre demandé.',
              bacApplication: 'Choix de filtre pour un signal, anti-parasite, séparation de voies.',
              synthesis: ['Passe-bas : LF OK.', 'Passe-haut : HF OK.', 'Passe-bande / coupe-bande : bande sélective.'],
              checkpoint: {
                question: 'La fonction de transfert H relie la sortie à l\'entrée en régime sinusoïdal.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $H = U_s / U_e$.',
              },
            },
          },
          {
            slug: 'gain-decibel',
            name: 'Gain en décibels',
            description: 'Expression logarithmique du gain |H|.',
            skills: [
              { slug: 'convertir-dB', name: 'Convertir un gain en décibels' },
              { slug: 'interpreter-attenuation-dB', name: 'Interpréter une atténuation en dB' },
            ],
            pedagogy: {
              intro:
                'Le **gain en décibels** exprime le rapport de amplitudes (ou de puissances) de façon logarithmique, pratique pour les grandes plages de fréquence.',
              conceptual:
                'Gain positif en dB : amplification. Gain négatif : atténuation. -3 dB correspond à $|H| = 1/\\sqrt{2}$.',
              formal:
                'Gain en tension : $G_{\\text{dB}} = 20 \\log_{10}|H|$. En puissance : $G_{\\text{dB}} = 10 \\log_{10}(P_s/P_e)$.',
              formula: {
                text: 'G_{\\text{dB}} = 20 \\log_{10}|H|',
                meaning: 'Gain en décibels (tension).',
                variables: '$|H|$ : module de la fonction de transfert.',
                conditions: '$|H| > 0$.',
                manipulation: '$|H| = 10^{G/20}$. À -3 dB : $|H| = 1/\\sqrt{2} \\approx 0{,}707$.',
              },
              prediction: {
                question: 'Un gain de -20 dB correspond-il à une forte atténuation ?',
                hint: '$|H| = 10^{-20/20} = 0{,}1$.',
                explanation: 'Oui : $|H| = 0{,}1$, la sortie vaut 10 % de l\'entrée.',
              },
              workedExample: {
                title: 'Conversion en dB',
                steps: [
                  '$|H| = 2$ → $G = 20 \\log_{10}(2) \\approx 6\\,\\text{dB}$.',
                  '$|H| = 0{,}5$ → $G = 20 \\log_{10}(0{,}5) \\approx -6\\,\\text{dB}$.',
                ],
              },
              practice: {
                question: 'Un gain de 0 dB signifie |H| = 1. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $20 \\log_{10}(1) = 0$.',
              },
              commonMistakes: [
                'Utiliser 10 log au lieu de 20 log pour une tension.',
                'Confondre -3 dB et -6 dB.',
                'Oublier que dB négatif = atténuation.',
              ],
              recognition: 'Diagramme de Bode en dB, bande passante à -3 dB.',
              bacApplication: 'Lecture de courbes de Bode, spécifications de filtres.',
              synthesis: ['$G = 20 \\log |H|$.', '-3 dB → $|H| = 1/\\sqrt{2}$.', 'dB négatif = atténuation.'],
              checkpoint: {
                question: 'Le gain en dB est une échelle logarithmique.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : compression des grandes plages.',
              },
            },
          },
        ],
      },
      {
        slug: 'diagramme-bode',
        name: 'Diagramme de Bode',
        description: 'Représentation du gain et de la phase en fonction de la fréquence.',
        concepts: [
          {
            slug: 'bode-gain',
            name: 'Diagramme de Bode — gain',
            description: 'Courbe G_dB = f(log f).',
            skills: [
              { slug: 'lire-diagramme-bode', name: 'Lire un diagramme de Bode' },
              { slug: 'determiner-fc-bode', name: 'Déterminer fc à partir du diagramme de Bode' },
            ],
            pedagogy: {
              intro:
                'Le **diagramme de Bode** représente le gain (en dB) et la phase en fonction de la fréquence sur une échelle **logarithmique** en $f$.',
              conceptual:
                'L\'échelle log compresse les grandes plages de fréquence. La pente d\'une asymptote (ex. -20 dB/décade pour un passe-bas du 1er ordre) caractérise l\'ordre du filtre.',
              formal:
                'Passe-bas 1er ordre : pente -20 dB/décade au-delà de $f_c$. Fréquence de coupure à -3 dB : $|H(f_c)| = 1/\\sqrt{2}$.',
              viz: {
                kind: 'simulation',
                title: 'Diagramme de Bode d\'un filtre passe-bas',
                config: {
                  simType: 'filter_response',
                  controls: [
                    { key: 'order', label: 'Ordre', min: 1, max: 2, step: 1, default: 1 },
                    { key: 'fc', label: 'fc (Hz)', min: 100, max: 10000, step: 100, default: 1000 },
                  ],
                },
                annotations: ['Repère -3 dB à fc.', 'Observe la pente en HF.'],
              },
              prediction: {
                question: 'Un filtre du 1er ordre a une pente de -20 dB/décade en haute fréquence (passe-bas). Vrai ou faux ?',
                hint: 'Ordre du filtre et pente asymptotique.',
                explanation: 'Vrai : caractéristique d\'un passe-bas RC du 1er ordre.',
              },
              workedExample: {
                title: 'Lecture de fc sur un Bode',
                steps: [
                  'Repérer le point où le gain chute de 3 dB par rapport au plateau basse fréquence.',
                  'Lire la fréquence correspondante : c\'est $f_c$.',
                  'Ex. : plateau 0 dB, passage à -3 dB à 1 kHz → $f_c = 1\\,\\text{kHz}$.',
                ],
              },
              practice: {
                question: 'Sur un diagramme de Bode, l\'axe des fréquences est en échelle logarithmique. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : convention standard du diagramme de Bode.',
              },
              commonMistakes: [
                'Lire fc au point -6 dB au lieu de -3 dB.',
                'Confondre pente en dB/décade et en dB/octave.',
                'Oublier le plateau de gain en basse fréquence.',
              ],
              recognition: 'Graphique Bode fourni, détermination de fc, pente asymptotique.',
              bacApplication: 'Analyse de filtres, spécifications fréquentielles.',
              synthesis: ['Axe f logarithmique.', 'fc à -3 dB.', 'Pente -20 dB/décade (1er ordre).'],
              checkpoint: {
                question: 'Le diagramme de Bode du gain utilise une échelle en dB.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $G = 20 \\log |H|$.',
              },
            },
          },
          {
            slug: 'bande-passante-3db',
            name: 'Bande passante à -3 dB',
            description: 'Définition et mesure sur un filtre passe-bande.',
            skills: [
              { slug: 'mesurer-bande-3db', name: 'Mesurer la bande passante à -3 dB' },
              { slug: 'relier-bande-filtre', name: 'Relier bande passante et selectivité du filtre' },
            ],
            pedagogy: {
              intro:
                'Pour un filtre **passe-bande**, la **bande passante à -3 dB** est l\'intervalle de fréquences où $|H| \\geq |H|_{\\max}/\\sqrt{2}$.',
              conceptual:
                'Fréquences $f_1$ et $f_2$ aux limites : $|H(f_1)| = |H(f_2)| = H_{\\max}/\\sqrt{2}$. Bande passante $\\Delta f = f_2 - f_1$.',
              formal:
                'Filtre passe-bande : $\\Delta f = f_2 - f_1$ à -3 dB. Lien avec $Q$ : $\\Delta f \\approx f_0 / Q$ (résonance).',
              formula: {
                text: '\\Delta f = f_2 - f_1 \\quad \\text{(à -3 dB)}',
                meaning: 'Bande passante entre les fréquences de coupure.',
                variables: '$f_1, f_2$ (Hz) : fréquences de coupure ; $f_0$ : fréquence centrale.',
                conditions: 'Filtre passe-bande, définition standard -3 dB.',
                manipulation: 'Calculer $Q = f_0 / \\Delta f$.',
              },
              viz: {
                kind: 'simulation',
                title: 'Bande passante à -3 dB',
                config: {
                  simType: 'filter_response',
                  controls: [
                    { key: 'f0', label: 'f₀ (Hz)', min: 100, max: 5000, step: 100, default: 1000 },
                    { key: 'Q', label: 'Q', min: 2, max: 30, step: 1, default: 10 },
                  ],
                },
                annotations: ['Repère f₁ et f₂ à -3 dB.', 'Δf = f₂ - f₁.'],
              },
              prediction: {
                question: 'Si le pic du filtre est à 0 dB, les fréquences de coupure sont à -3 dB. Vrai ou faux ?',
                hint: 'Définition standard.',
                explanation: 'Vrai : coupure à $|H| = H_{\\max}/\\sqrt{2}$, soit -3 dB si $H_{\\max} = 1$.',
              },
              workedExample: {
                title: 'Bande passante d\'un filtre',
                steps: [
                  '$f_0 = 455\\,\\text{kHz}$, $Q = 45$.',
                  '$\\Delta f \\approx 455000/45 \\approx 10\\,\\text{kHz}$.',
                  'Fréquences transmises : environ $450$–$460\\,\\text{kHz}$.',
                ],
              },
              practice: {
                question: 'La bande passante à -3 dB est plus étroite pour un Q plus grand. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $\\Delta f \\approx f_0/Q$.',
              },
              commonMistakes: [
                'Mesurer entre -6 dB au lieu de -3 dB.',
                'Confondre $f_0$ et $\\Delta f$.',
                'Oublier que la bande passante dépend de la définition (-3 dB).',
              ],
              recognition: 'Filtre passe-bande, mesure de $\\Delta f$, selectivité.',
              bacApplication: 'Récepteurs radio, filtres intermédiaires, analyse fréquentielle.',
              synthesis: ['-3 dB : $|H| = H_{\\max}/\\sqrt{2}$.', '$\\Delta f = f_2 - f_1$.', '$Q = f_0/\\Delta f$.'],
              checkpoint: {
                question: 'La bande passante à -3 dB est une mesure standard de la selectivité.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : convention universelle en électronique.',
              },
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'exemples-filtres',
    name: 'EXEMPLES DE FILTRES',
    description:
      'Filtres passifs RC, RL, RLC et applications pratiques.',
    prerequisites: 'Généralités sur les filtres ; dipôles R, L, C en AC.',
    topics: [
      {
        slug: 'filtres-passifs',
        name: 'Filtres passifs',
        description: 'Montages RC, RL et RLC.',
        concepts: [
          {
            slug: 'filtres-rc-rl',
            name: 'Filtres RC et RL',
            description: 'Filtres du premier ordre passifs.',
            skills: [
              { slug: 'montage-filtre-rc', name: 'Analyser un filtre RC passe-bas ou CR passe-haut' },
              { slug: 'calculer-fc-rc', name: 'Calculer la fréquence de coupure fc = 1/(2πRC)' },
            ],
            pedagogy: {
              intro:
                'Les filtres **RC** et **RL** du 1er ordre sont les exemples les plus simples : un dipôle R associé à C ou L.',
              conceptual:
                'RC (sortie sur C) : passe-bas — le condensateur lisse les variations rapides. CR (sortie sur R) : passe-haut.',
              formal:
                'Passe-bas RC : $f_c = 1/(2\\pi RC)$, $|H| = 1/\\sqrt{1 + (f/f_c)^2}$. Passe-haut CR : même $f_c$, comportement inverse.',
              formula: {
                text: 'f_c = \\frac{1}{2\\pi RC}',
                meaning: 'Fréquence de coupure d\'un filtre RC du 1er ordre.',
                variables: '$f_c$ (Hz) ; $R$ ($\\Omega$) ; $C$ (F).',
                conditions: 'Filtre idéal du 1er ordre, charge non influente.',
                manipulation: 'Dimensionner $R$ et $C$ pour une $f_c$ imposée.',
              },
              viz: {
                kind: 'simulation',
                title: 'Filtres RC passe-bas et CR passe-haut',
                config: {
                  simType: 'filter_response',
                  controls: [
                    { key: 'R', label: 'R (kΩ)', min: 1, max: 100, step: 1, default: 10 },
                    { key: 'C', label: 'C (nF)', min: 1, max: 100, step: 1, default: 16 },
                  ],
                },
                annotations: ['Calcule fc = 1/(2πRC).', 'Compare passe-bas et passe-haut.'],
              },
              prediction: {
                question: 'Pour $R = 1\\,\\text{k}\\Omega$ et $C = 159\\,\\text{nF}$, quelle est $f_c$ (en Hz) ?',
                hint: '$RC = 1/(2\\pi f_c)$.',
                explanation: '$RC = 10^3 \\times 159 \\times 10^{-9} \\approx 1{,}59 \\times 10^{-4}$, $f_c \\approx 1000\\,\\text{Hz}$.',
              },
              workedExample: {
                title: 'Dimensionnement d\'un filtre passe-bas',
                steps: [
                  'Objectif : $f_c = 500\\,\\text{Hz}$.',
                  'Choisir $C = 100\\,\\text{nF}$.',
                  '$R = 1/(2\\pi f_c C) = 1/(2\\pi \\times 500 \\times 10^{-7}) \\approx 3{,}2\\,\\text{k}\\Omega$.',
                ],
              },
              practice: {
                question: 'Un filtre CR (condensateur en entrée) est un passe-haut. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : les basses fréquences sont atténuées.',
              },
              commonMistakes: [
                'Inverser montage passe-bas et passe-haut.',
                'Oublier le $2\\pi$ dans $f_c$.',
                'Confondre fréquence de coupure et constante de temps $\\tau = RC$.',
              ],
              recognition: 'Montage RC ou RL, calcul de $f_c$, type de filtre.',
              bacApplication: 'Filtrage de signaux, lissage, élimination de bruit HF ou LF.',
              synthesis: ['RC sur C : passe-bas.', 'CR sur R : passe-haut.', '$f_c = 1/(2\\pi RC)$.'],
              checkpoint: {
                question: 'La fréquence de coupure fc et la constante de temps τ = RC sont liées par fc = 1/(2πτ).',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $f_c = 1/(2\\pi RC) = 1/(2\\pi\\tau)$.',
              },
            },
          },
          {
            slug: 'filtre-rlc',
            name: 'Filtre RLC',
            description: 'Filtre passe-bande ou réjecteur à résonance.',
            skills: [
              { slug: 'analyser-filtre-rlc', name: 'Analyser un filtre RLC passe-bande' },
              { slug: 'dimensionner-rlc', name: 'Dimensionner L, C et R pour une bande donnée' },
            ],
            pedagogy: {
              intro:
                'Un circuit **RLC** peut servir de filtre **passe-bande** (série ou parallèle) grâce à la **résonance** à $f_0 = 1/(2\\pi\\sqrt{LC})$.',
              conceptual:
                'Près de $f_0$, le circuit transmet efficacement ; loin de $f_0$, il atténue. Le facteur $Q$ contrôle la largeur de bande.',
              formal:
                'Passe-bande RLC série : courant maximal à $f_0$. $\\Delta f \\approx f_0/Q$. Filtre coupe-bande : réjecte une bande autour de $f_0$.',
              formula: {
                text: 'f_0 = \\frac{1}{2\\pi\\sqrt{LC}} \\quad ; \\quad \\Delta f \\approx \\frac{f_0}{Q}',
                meaning: 'Fréquence centrale et bande passante du filtre RLC.',
                variables: '$f_0$ (Hz) ; $\\Delta f$ (Hz) ; $Q$ sans dimension.',
                conditions: 'Amortissement faible, résonance nette.',
                manipulation: 'Choisir $L$, $C$ pour $f_0$, puis $R$ pour $Q$.',
              },
              viz: {
                kind: 'simulation',
                title: 'Réponse d\'un filtre RLC passe-bande',
                config: {
                  simType: 'filter_response',
                  controls: [
                    { key: 'L', label: 'L (mH)', min: 1, max: 100, step: 1, default: 10 },
                    { key: 'C', label: 'C (nF)', min: 10, max: 1000, step: 10, default: 100 },
                    { key: 'R', label: 'R (Ω)', min: 1, max: 50, step: 1, default: 10 },
                  ],
                },
                annotations: ['Pic à f₀.', 'Régler Q via R.'],
              },
              prediction: {
                question: 'Pour augmenter la selectivité d\'un filtre RLC passe-bande, faut-il augmenter ou diminuer R ?',
                hint: '$Q = (1/R)\\sqrt{L/C}$.',
                explanation: 'Diminuer $R$ : $Q$ augmente, bande passante plus étroite.',
              },
              workedExample: {
                title: 'Filtre passe-bande pour f₀ = 1 MHz',
                steps: [
                  'Choisir $C = 100\\,\\text{pF}$.',
                  '$L = 1/((2\\pi f_0)^2 C) \\approx 253\\,\\mu\\text{H}$.',
                  'Ajuster $R$ pour obtenir le $Q$ souhaité.',
                ],
              },
              practice: {
                question: 'Un filtre RLC peut être passe-bande grâce à la résonance. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : transmission maximale à $f_0$.',
              },
              commonMistakes: [
                'Confondre filtre passe-bande et coupe-bande.',
                'Oublier le rôle de $R$ sur $Q$.',
                'Utiliser des formules de 1er ordre pour un RLC.',
              ],
              recognition: 'Montage RLC, courbe passe-bande, réglage de selectivité.',
              bacApplication: 'Filtres intermédiaires radio, sélectivité de réception.',
              synthesis: ['$f_0 = 1/(2\\pi\\sqrt{LC})$.', 'Passe-bande : pic à $f_0$.', '$\\Delta f \\approx f_0/Q$.'],
              checkpoint: {
                question: 'La selectivité d\'un filtre RLC passe-bande augmente quand Q augmente.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : bande passante plus étroite.',
              },
            },
          },
        ],
      },
      {
        slug: 'applications-filtres',
        name: 'Applications des filtres',
        description: 'Séparation de fréquences et anti-repliement.',
        concepts: [
          {
            slug: 'separation-frequences',
            name: 'Séparation de fréquences',
            description: 'Multiplexage fréquentiel et chaînes de filtrage.',
            skills: [
              { slug: 'appliquer-filtre-separation', name: 'Appliquer un filtre pour séparer des composantes' },
              { slug: 'chaine-filtrage', name: 'Comprendre une chaîne de filtrage en cascade' },
            ],
            pedagogy: {
              intro:
                'Les filtres permettent de **séparer** des signaux ou composantes de fréquences différentes : voies audio, canaux radio, voies de communication.',
              conceptual:
                'Un signal composite peut être décomposé par filtrage : passe-bas pour les basses, passe-haut pour les aigus, passe-bande pour une voie spécifique.',
              formal:
                'Filtrage idéal : séparation nette des bandes. En pratique : transition progressive, atténuation finie dans les bandes rejetées.',
              prediction: {
                question: 'Pour extraire une voix (300 Hz – 3 kHz) d\'un signal large bande, quel filtre utiliser ?',
                hint: 'Bande de fréquences à conserver.',
                explanation: 'Un filtre passe-bande (ou passe-bas + passe-haut en cascade) centré sur la bande vocale.',
              },
              workedExample: {
                title: 'Séparation LF / HF',
                steps: [
                  'Signal : basses fréquences (LF) + hautes fréquences (HF).',
                  'Filtre passe-bas → récupère LF.',
                  'Filtre passe-haut → récupère HF.',
                ],
              },
              practice: {
                question: 'Un filtre passe-bande peut isoler une station radio. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : selectivité autour de la fréquence porteuse.',
              },
              commonMistakes: [
                'Penser qu\'un filtre réel a une coupure infiniment abrupte.',
                'Oublier les fuites entre bandes (bande de transition).',
                'Confondre séparation fréquentielle et amplification.',
              ],
              recognition: 'Chaîne de réception, extraction de voie, filtre en cascade.',
              bacApplication: 'Récepteurs radio, égaliseurs, traitement du signal.',
              synthesis: ['Filtres séparent les bandes.', 'Passe-bande : voie unique.', 'Transition progressive en pratique.'],
              checkpoint: {
                question: 'La séparation fréquentielle utilise la selectivité des filtres.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : chaque filtre transmet sa bande.',
              },
            },
          },
          {
            slug: 'filtrage-anti-repliement',
            name: 'Filtrage anti-repliement',
            description: 'Filtre avant échantillonnage numérique.',
            skills: [
              { slug: 'comprendre-anti-repliement', name: 'Comprendre le rôle du filtre anti-repliement' },
              { slug: 'relier-fc-fe', name: 'Relier fréquence de coupure et fréquence d\'échantillonnage' },
            ],
            pedagogy: {
              intro:
                'Avant l\'**échantillonnage** numérique, un filtre **anti-repliement** (passe-bas) limite la bande du signal pour éviter le **repliement spectral** (aliasing).',
              conceptual:
                'Si le signal contient des fréquences > $f_e/2$ (fréquence de Nyquist), elles se replient dans la bande utile et dégradent le signal reconstitué.',
              formal:
                'Condition de Shannon : $f_{\\max} < f_e/2$. Filtre anti-repliement : coupure $< f_e/2$, atténuation forte au-delà.',
              formula: {
                text: 'f_{\\text{Nyquist}} = \\frac{f_e}{2}',
                meaning: 'Fréquence maximale sans repliement.',
                variables: '$f_e$ (Hz) : fréquence d\'échantillonnage ; $f_{\\max}$ : fréquence max du signal.',
                conditions: 'Échantillonnage uniforme, filtrage préalable idéal.',
                manipulation: 'Choisir $f_e \\geq 2 f_{\\max}$ (théorème de Shannon).',
              },
              prediction: {
                question: 'Signal bande limitée à 4 kHz. Quelle fréquence d\'échantillonnage minimale ?',
                hint: '$f_e > 2 f_{\\max}$.',
                explanation: '$f_e > 8\\,\\text{kHz}$, typiquement $f_e = 8\\,\\text{kHz}$ ou plus (ex. 8 kHz téléphonie).',
              },
              workedExample: {
                title: 'Anti-repliement audio',
                steps: [
                  'Signal audio : bande 20 Hz – 20 kHz.',
                  'Échantillonnage CD : $f_e = 44{,}1\\,\\text{kHz}$.',
                  'Filtre passe-bas avant CAN : coupure ≈ 20 kHz, atténuation > 20 kHz.',
                ],
              },
              practice: {
                question: 'Le filtre anti-repliement est un passe-bas placé avant l\'échantillonnage. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : limite la bande avant le CAN.',
              },
              commonMistakes: [
                'Oublier le filtre avant échantillonnage.',
                'Confondre $f_e$ et $f_e/2$.',
                'Penser que l\'échantillonnage suffit sans condition sur $f_{\\max}$.',
              ],
              recognition: 'Chaîne CAN, Shannon, repliement spectral.',
              bacApplication: 'Numérisation audio, conversion analogique-numérique.',
              synthesis: ['Filtre passe-bas avant CAN.', '$f_e \\geq 2 f_{\\max}$.', 'Évite l\'aliasing.'],
              checkpoint: {
                question: 'Sans filtre anti-repliement, des fréquences > fe/2 se replient dans la bande utile.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : phénomène d\'aliasing.',
              },
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'production-signaux-non-sinusoidaux',
    name: 'PRODUCTION DE SIGNAUX NON SINUSOÏDAUX',
    description:
      'Signaux périodiques non sinusoïdaux : décomposition harmonique, distorsion et générateurs.',
    prerequisites: 'Signaux sinusoïdaux ; oscillations entretenues ; filtres.',
    topics: [
      {
        slug: 'signaux-periodiques',
        name: 'Signaux périodiques',
        description: 'Décomposition en harmoniques et distorsion.',
        concepts: [
          {
            slug: 'decomposition-harmonique',
            name: 'Décomposition harmonique',
            description: 'Série de Fourier et contenu fréquentiel.',
            skills: [
              { slug: 'identifier-harmoniques', name: 'Identifier les harmoniques d\'un signal périodique' },
              { slug: 'interpreter-spectre', name: 'Interpréter le spectre d\'un signal non sinusoïdal' },
            ],
            pedagogy: {
              intro:
                'Tout signal **périodique** peut se décomposer en somme de **sinusoïdes** de fréquences multiples de la fondamentale $f_0$ : c\'est la décomposition en harmoniques.',
              conceptual:
                'Un signal carré contient la fondamentale et des harmoniques impaires (3f₀, 5f₀…). Plus on ajoute d\'harmoniques, plus la forme se rapproche du signal réel.',
              formal:
                '$s(t) = a_0 + \\sum_{n=1}^{\\infty} \\left(a_n \\cos(2\\pi n f_0 t) + b_n \\sin(2\\pi n f_0 t)\\right)$. Symétries → simplification (ex. carré : impaires seulement).',
              formula: {
                text: 'f_n = n \\cdot f_0 \\quad (n \\in \\mathbb{N}^*)',
                meaning: 'Fréquences des harmoniques.',
                variables: '$f_0$ : fondamentale ; $f_n$ : n-ième harmonique.',
                conditions: 'Signal périodique de période $T = 1/f_0$, décomposition convergente.',
                manipulation: 'Identifier quelles harmoniques sont présentes selon la symétrie du signal.',
              },
              prediction: {
                question: 'Un signal carré possède-t-il des harmoniques paires ?',
                hint: 'Symétrie demi-période.',
                explanation: 'Non : seules les harmoniques impaires (symétrie d\'alternance).',
              },
              workedExample: {
                title: 'Signal carré de fréquence f₀ = 1 kHz',
                steps: [
                  'Fondamentale : 1 kHz.',
                  'Harmoniques impaires : 3 kHz, 5 kHz, 7 kHz…',
                  'Amplitudes décroissantes en $1/n$.',
                ],
              },
              practice: {
                question: 'La fondamentale d\'un signal périodique a la même fréquence que le signal. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $f_0 = 1/T$ est la fréquence du signal.',
              },
              commonMistakes: [
                'Confondre fondamentale et harmonique.',
                'Penser qu\'un signal non sinusoïdal n\'a qu\'une fréquence.',
                'Oublier l\'effet des symétries sur les harmoniques.',
              ],
              recognition: 'Spectre d\'un signal, harmoniques, forme carrée/triangulaire.',
              bacApplication: 'Analyse spectrale, qualité de signal, filtrage sélectif.',
              synthesis: ['Signal périodique = somme de sinusoïdes.', 'Harmoniques : $nf_0$.', 'Symétries simplifient le spectre.'],
              checkpoint: {
                question: 'Un signal carré contient des harmoniques impaires.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : propriété classique du signal carré.',
              },
            },
          },
          {
            slug: 'distorsion-non-linearite',
            name: 'Distorsion et non-linéarité',
            description: 'Déformation d\'un signal par un composant non linéaire.',
            skills: [
              { slug: 'distinguer-lineaire-non-lineaire', name: 'Distinguer comportement linéaire et non linéaire' },
              { slug: 'interpreter-distorsion', name: 'Interpréter la distorsion harmonique' },
            ],
            pedagogy: {
              intro:
                'Un système **linéaire** ne crée pas de nouvelles fréquences. Un composant **non linéaire** (saturation, diode) **déforme** le signal et crée des harmoniques : c\'est la **distorsion**.',
              conceptual:
                'Amplificateur saturé : le sommet du signal est « aplati ». Cette déformation ajoute des composantes fréquentielles absentes à l\'entrée.',
              formal:
                'Sortie non linéaire : $s_{\\text{sortie}} = f(s_{\\text{entrée}})$ avec $f$ non linéaire. Ex. saturation : $f(x) = \\text{sat}(G \\cdot x)$.',
              prediction: {
                question: 'Un filtre linéaire peut-il créer une harmonique à 2f₀ à partir d\'une entrée pure à f₀ ?',
                hint: 'Propriété de linéarité.',
                explanation: 'Non : un système linéaire conserve une sinusoïde pure (même fréquence, amplitude/phase modifiées).',
              },
              workedExample: {
                title: 'Saturation d\'un amplificateur',
                steps: [
                  'Entrée : sinusoïde pure 1 kHz.',
                  'Amplificateur saturé : sortie déformée.',
                  'Spectre de sortie : 1 kHz + harmoniques 3 kHz, 5 kHz…',
                ],
              },
              practice: {
                question: 'La distorsion harmonique apparaît dans un système non linéaire. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : la non-linéarité génère de nouvelles fréquences.',
              },
              commonMistakes: [
                'Attribuer la distorsion à un filtre linéaire.',
                'Confondre distorsion et bruit.',
                'Oublier que la saturation est non linéaire.',
              ],
              recognition: 'Amplificateur saturé, diode, comparateur, harmoniques indésirables.',
              bacApplication: 'Qualité audio, choix de point de fonctionnement, générateurs.',
              synthesis: ['Linéaire : pas de nouvelles fréquences.', 'Non linéaire → distorsion.', 'Saturation = source courante.'],
              checkpoint: {
                question: 'Un amplificateur idéalement linéaire ne distord pas une sinusoïde.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : sortie sinusoïdale de même fréquence.',
              },
            },
          },
        ],
      },
      {
        slug: 'generation-non-sinusoidale',
        name: 'Génération non sinusoïdale',
        description: 'Comparateurs, multivibrateurs et rampes.',
        concepts: [
          {
            slug: 'comparateur-generateur-carre',
            name: 'Comparateur et générateur carré',
            description: 'Production d\'un signal à deux niveaux.',
            skills: [
              { slug: 'analyser-comparateur', name: 'Analyser le fonctionnement d\'un comparateur' },
              { slug: 'generer-signal-carre', name: 'Comprendre la génération d\'un signal carré' },
            ],
            pedagogy: {
              intro:
                'Un **comparateur** compare une tension d\'entrée à une référence et produit une sortie à **deux niveaux** (haut/bas). C\'est la base des signaux **carrés**.',
              conceptual:
                'Si $u_e > u_{\\text{ref}}$ → sortie haute ; sinon → sortie basse. Avec une entrée sinusoïdale, la sortie est un signal carré de même fréquence.',
              formal:
                'Comparateur idéal : $u_s = V_H$ si $u_e > u_{\\text{ref}}$, $u_s = V_B$ sinon. Hystérésis (Schmitt) : deux seuils pour éviter les oscillations.',
              prediction: {
                question: 'Un comparateur alimenté par une sinusoïde produit-il un signal carré ?',
                hint: 'Deux niveaux de sortie.',
                explanation: 'Oui : alternance entre $V_H$ et $V_B$ à chaque passage par le seuil.',
              },
              workedExample: {
                title: 'Comparateur + sinusoïde → carré',
                steps: [
                  'Entrée : $u_e = 5\\sin(2\\pi f t)$ V.',
                  'Seuil : $u_{\\text{ref}} = 0$ V.',
                  'Sortie : carré ±V_sat de fréquence $f$.',
                ],
              },
              practice: {
                question: 'Un comparateur à hystérésis (Schmitt) possède deux seuils. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : seuil haut et seuil bas pour la bascule.',
              },
              commonMistakes: [
                'Confondre comparateur et amplificateur linéaire.',
                'Oublier le rôle de l\'hystérésis contre le bruit.',
                'Penser que la sortie est analogique continue.',
              ],
              recognition: 'Montage comparateur, AOP en saturation, signal carré.',
              bacApplication: 'Générateurs de clock, conversion forme d\'onde, trigger.',
              synthesis: ['Comparateur → deux niveaux.', 'Entrée sinusoïdale → sortie carrée.', 'Schmitt : hystérésis.'],
              checkpoint: {
                question: 'Un signal carré est périodique et ne prend que deux valeurs.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : définition d\'un signal binaire alterné.',
              },
            },
          },
          {
            slug: 'multivibrateur-rampe',
            name: 'Multivibrateurs et signaux triangulaires',
            description: 'Génération de rampes et de triangles.',
            skills: [
              { slug: 'comprendre-rampes', name: 'Comprendre la production de rampes par charge/décharge de C' },
              { slug: 'generer-triangle', name: 'Relier comparateur et intégrateur pour un signal triangulaire' },
            ],
            pedagogy: {
              intro:
                'Une **rampe** s\'obtient en chargeant ou déchargeant un condensateur à ** courant constant** (ou via une source de courant). Un **multivibrateur** peut piloter cette charge pour produire des signaux triangulaires ou en dents de scie.',
              conceptual:
                'Charge linéaire de C : $u_C(t) = (I/C) \\cdot t$ (rampe). Alternance charge/décharge → signal triangulaire.',
              formal:
                'Intégrateur : sortie proportionnelle à $\\int u_e \\, dt$. Multivibrateur astable + intégrateur → triangle.',
              prediction: {
                question: 'La tension aux bornes d\'un condensateur chargé par un courant constant varie-t-elle linéairement ?',
                hint: '$i = C \\, du/dt$ constant.',
                explanation: 'Oui : $u_C = (i/C) \\cdot t$, rampe linéaire.',
              },
              workedExample: {
                title: 'Rampe sur condensateur',
                steps: [
                  'Courant de charge $I = 1\\,\\text{mA}$, $C = 10\\,\\mu\\text{F}$.',
                  '$du/dt = I/C = 100\\,\\text{V/s}$.',
                  'En 10 ms : $\\Delta u = 1\\,\\text{V}$ (rampe linéaire).',
                ],
              },
              practice: {
                question: 'Un signal triangulaire alterne rampe montante et rampe descendante. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : forme caractéristique du triangle.',
              },
              commonMistakes: [
                'Confondre rampe et exponentielle (charge via R).',
                'Oublier que le triangle nécessite charge ET décharge linéaires.',
                'Utiliser $\\tau = RC$ pour une rampe à courant constant.',
              ],
              recognition: 'Générateur de rampes, oscilloscope en dents de scie/triangle.',
              bacApplication: 'Générateurs de formes d\'onde, bases des convertisseurs.',
              synthesis: ['Courant constant + C → rampe.', 'Alternance → triangle.', 'Multivibrateur pilote la période.'],
              checkpoint: {
                question: 'Une rampe linéaire correspond à une variation constante de u_C dans le temps.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $du/dt = \\text{cte}$.',
              },
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'conversion-signaux',
    name: 'CONVERSION DE SIGNAUX',
    description:
      'Conversion analogique-numérique et numérique-analogique : échantillonnage, quantification, CAN et CNA.',
    prerequisites: 'Signaux analogiques ; filtres ; notions binaires.',
    topics: [
      {
        slug: 'can-echantillonnage',
        name: 'CAN et échantillonnage',
        description: 'Numérisation d\'un signal analogique.',
        concepts: [
          {
            slug: 'echantillonnage-numerique',
            name: 'Échantillonnage numérique',
            description: 'Discrétisation temporelle du signal.',
            skills: [
              { slug: 'comprendre-echantillonnage', name: 'Comprendre l\'échantillonnage périodique' },
              { slug: 'appliquer-shannon', name: 'Appliquer le théorème de Shannon' },
            ],
            pedagogy: {
              intro:
                'L\'**échantillonnage** consiste à mesurer la valeur d\'un signal analogique à intervalles réguliers $T_e = 1/f_e$, produisant une suite de valeurs discrètes.',
              conceptual:
                'Plus $f_e$ est grande, plus la reproduction est fidèle. Si $f_e$ est trop faible, le signal reconstitué est déformé (repliement spectral).',
              formal:
                'Échantillons : $s(nT_e)$ avec $n \\in \\mathbb{N}$. Théorème de Shannon : $f_e > 2 f_{\\max}$ pour reconstruire sans perte (signal bande limitée).',
              formula: {
                text: 'f_e > 2 f_{\\max} \\quad \\text{(Shannon)}',
                meaning: 'Condition minimale d\'échantillonnage.',
                variables: '$f_e$ (Hz) : fréquence d\'échantillonnage ; $f_{\\max}$ : fréquence maximale du signal.',
                conditions: 'Signal préalablement filtré (bande limitée).',
                manipulation: 'Calculer $f_e$ minimale connaissant $f_{\\max}$.',
              },
              prediction: {
                question: 'Signal audio limité à 20 kHz. Fréquence d\'échantillonnage minimale théorique ?',
                hint: '$f_e > 2 \\times 20\\,\\text{kHz}$.',
                explanation: '$f_e > 40\\,\\text{kHz}$ ; en pratique 44,1 kHz (CD).',
              },
              workedExample: {
                title: 'Échantillonnage d\'un signal 5 kHz',
                steps: [
                  '$f_{\\max} = 5\\,\\text{kHz}$.',
                  'Shannon : $f_e > 10\\,\\text{kHz}$.',
                  'Choisir $f_e = 12\\,\\text{kHz}$ ou plus en pratique.',
                ],
              },
              practice: {
                question: 'Le théorème de Shannon impose fe > 2 fmax. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : condition de Nyquist-Shannon.',
              },
              commonMistakes: [
                'Confondre $f_e$ et $f_e/2$ (fréquence de Nyquist).',
                'Oublier le filtre anti-repliement avant échantillonnage.',
                'Penser que $f_e = 2 f_{\\max}$ suffit toujours en pratique.',
              ],
              recognition: 'CAN, fréquence d\'échantillonnage, aliasing, Shannon.',
              bacApplication: 'Numérisation audio, choix de $f_e$, chaîne de conversion.',
              synthesis: ['Échantillons : $s(nT_e)$.', 'Shannon : $f_e > 2 f_{\\max}$.', 'Filtre anti-repliement nécessaire.'],
              checkpoint: {
                question: 'L\'échantillonnage transforme un signal continu en suite de valeurs discrètes.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : discrétisation temporelle.',
              },
            },
          },
          {
            slug: 'quantification-resolution',
            name: 'Quantification et résolution',
            description: 'Discrétisation en amplitude et nombre de bits.',
            skills: [
              { slug: 'calculer-resolution-can', name: 'Calculer la résolution d\'un CAN' },
              { slug: 'estimer-erreur-quantification', name: 'Estimer l\'erreur de quantification' },
            ],
            pedagogy: {
              intro:
                'Après échantillonnage, la **quantification** assigne à chaque échantillon la valeur discrète la plus proche. La **résolution** dépend du nombre de **bits** $n$ du CAN.',
              conceptual:
                'Plus de bits → niveaux plus fins → meilleure fidélité. Erreur de quantification : écart entre valeur réelle et valeur codée.',
              formal:
                'CAN $n$ bits : $2^n$ niveaux. Résolution : $\\Delta = V_{\\text{ref}} / 2^n$ (piste uniforme). Erreur max : $\\pm \\Delta/2$.',
              formula: {
                text: '\\Delta = \\frac{V_{\\text{ref}}}{2^n}',
                meaning: 'Pas de quantification (résolution).',
                variables: '$\\Delta$ (V) : pas ; $V_{\\text{ref}}$ : pleine échelle ; $n$ : nombre de bits.',
                conditions: 'Quantification uniforme, CAN mid-tread ou mid-rise.',
                manipulation: 'Calculer $n$ pour une précision donnée.',
              },
              prediction: {
                question: 'CAN 8 bits, $V_{\\text{ref}} = 5\\,\\text{V}$. Quel est le pas $\\Delta$ ?',
                hint: '$\\Delta = V_{\\text{ref}} / 256$.',
                explanation: '$\\Delta = 5/256 \\approx 19{,}5\\,\\text{mV}$.',
              },
              workedExample: {
                title: 'CAN 12 bits, pleine échelle 3,3 V',
                steps: [
                  '$2^{12} = 4096$ niveaux.',
                  '$\\Delta = 3{,}3 / 4096 \\approx 0{,}806\\,\\text{mV}$.',
                  'Chaque bit supplémentaire divise $\\Delta$ par 2.',
                ],
              },
              practice: {
                question: 'Doubler le nombre de bits divise le pas de quantification par 2. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $\\Delta \\propto 1/2^n$.',
              },
              commonMistakes: [
                'Confondre échantillonnage (temps) et quantification (amplitude).',
                'Utiliser $2n$ au lieu de $2^n$.',
                'Oublier que l\'erreur max est $\\Delta/2$.',
              ],
              recognition: 'CAN n bits, résolution, pleine échelle, erreur de quantification.',
              bacApplication: 'Choix du CAN, qualité numérique, acquisition de données.',
              synthesis: ['$n$ bits → $2^n$ niveaux.', '$\\Delta = V_{\\text{ref}}/2^n$.', 'Erreur max ≈ $\\Delta/2$.'],
              checkpoint: {
                question: 'Un CAN 10 bits possède 1024 niveaux de quantification.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $2^{10} = 1024$.',
              },
            },
          },
        ],
      },
      {
        slug: 'cna-reconstitution',
        name: 'CNA et reconstitution',
        description: 'Conversion numérique vers analogique.',
        concepts: [
          {
            slug: 'conversion-numerique-analogique',
            name: 'Conversion numérique → analogique (CNA)',
            description: 'Principe du convertisseur numérique-analogique.',
            skills: [
              { slug: 'comprendre-cna', name: 'Comprendre le fonctionnement d\'un CNA' },
              { slug: 'calculer-tension-cna', name: 'Calculer la tension de sortie d\'un CNA' },
            ],
            pedagogy: {
              intro:
                'Le **CNA** transforme un **mot binaire** (code numérique) en une **tension ou courant analogique** proportionnel à la valeur du code.',
              conceptual:
                'Chaque bit contribue à une fraction de la tension de référence (échelle binaire). Somme pondérée → tension de sortie.',
              formal:
                'CNA $n$ bits : $u_s = V_{\\text{ref}} \\times \\dfrac{N}{2^n}$ où $N$ est la valeur décimale du code ($0 \\leq N < 2^n$).',
              formula: {
                text: 'u_s = V_{\\text{ref}} \\cdot \\frac{N}{2^n}',
                meaning: 'Tension de sortie du CNA.',
                variables: '$N$ : code entier ; $n$ : résolution en bits.',
                conditions: 'CNA idéal linéaire, $N$ sur $n$ bits.',
                manipulation: 'Convertir un code binaire en tension.',
              },
              prediction: {
                question: 'CNA 8 bits, $V_{\\text{ref}} = 10\\,\\text{V}$, code $N = 128$. Quelle est $u_s$ ?',
                hint: '$u_s = V_{\\text{ref}} \\times N / 256$.',
                explanation: '$u_s = 10 \\times 128/256 = 5\\,\\text{V}$.',
              },
              workedExample: {
                title: 'Code binaire → tension',
                steps: [
                  'Code : 1100₂ = 12₁₀, CNA 4 bits, $V_{\\text{ref}} = 5\\,\\text{V}$.',
                  '$u_s = 5 \\times 12/16 = 3{,}75\\,\\text{V}$.',
                ],
              },
              practice: {
                question: 'Le code numérique maximal d\'un CNA n bits correspond à la pleine échelle. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $N = 2^n - 1$ → $u_s \\approx V_{\\text{ref}}$.',
              },
              commonMistakes: [
                'Confondre CAN (A→N) et CNA (N→A).',
                'Utiliser $N/2n$ au lieu de $N/2^n$.',
                'Oublier que le code max est $2^n - 1$, pas $2^n$.',
              ],
              recognition: 'CNA, mot binaire, tension de sortie, échelle.',
              bacApplication: 'Sortie analogique d\'un microcontrôleur, synthèse de signaux.',
              synthesis: ['CNA : code → tension.', '$u_s = V_{\\text{ref}} \\cdot N/2^n$.', 'Inverse du CAN.'],
              checkpoint: {
                question: 'Un CNA produit une tension proportionnelle au code numérique d\'entrée.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : principe fondamental du CNA.',
              },
            },
          },
          {
            slug: 'reconstitution-filtre',
            name: 'Reconstitution et filtre de lissage',
            description: 'Retour au signal analogique continu.',
            skills: [
              { slug: 'comprendre-reconstitution', name: 'Comprendre la reconstitution par filtrage' },
              { slug: 'role-filtre-lissage', name: 'Expliquer le rôle du filtre de lissage après CNA' },
            ],
            pedagogy: {
              intro:
                'La sortie d\'un CNA est une suite de **paliers** (maintien entre échantillons). Un **filtre passe-bas de lissage** supprime les composantes d\'échantillonnage pour retrouver un signal analogique lisse.',
              conceptual:
                'Sans filtre, le signal contient des « marches d\'escalier ». Le filtre atténue les fréquences > $f_{\\max}$ et lisse la forme d\'onde.',
              formal:
                'Reconstruction idéale : interpolation sinc. En pratique : filtre passe-bas de coupure légèrement au-dessus de $f_{\\max}$.',
              prediction: {
                question: 'Pourquoi place-t-on un filtre passe-bas après un CNA ?',
                hint: 'Forme en escalier de la sortie.',
                explanation: 'Pour lisser les paliers et éliminer les composantes haute fréquence liées à $f_e$.',
              },
              workedExample: {
                title: 'Chaîne CAN → CNA',
                steps: [
                  'Signal analogique → CAN ($f_e$, $n$ bits) → traitement numérique.',
                  'CNA → signal en escalier.',
                  'Filtre passe-bas → signal analogique reconstitué.',
                ],
              },
              practice: {
                question: 'La reconstitution parfaite nécessite un filtre idéal passe-bas. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : théoriquement, filtre sinc ; en pratique, filtre réel approché.',
              },
              commonMistakes: [
                'Penser que la sortie CNA est directement analogique lisse.',
                'Oublier le filtre de lissage.',
                'Confondre filtre anti-repliement (entrée CAN) et filtre de lissage (sortie CNA).',
              ],
              recognition: 'Chaîne complète A/N/D/A, filtre de lissage, paliers CNA.',
              bacApplication: 'Lecture audio numérique, sortie DAC, qualité de reconstitution.',
              synthesis: ['CNA → paliers.', 'Filtre passe-bas → lissage.', 'Anti-repliement en entrée, lissage en sortie.'],
              checkpoint: {
                question: 'Le filtre de lissage est un passe-bas placé après le CNA.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : atténue les composantes d\'échantillonnage.',
              },
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'ondes-mecaniques-progressives',
    name: 'ONDES MÉCANIQUES PROGRESSIVES',
    description:
      'Ondes mécaniques progressives : célérité, longueur d\'onde, ondes sonores et intensité.',
    prerequisites: 'Oscillations ; trigonométrie ; notions d\'énergie.',
    topics: [
      {
        slug: 'caracteristiques-onde',
        name: 'Caractéristiques d\'une onde',
        description: 'Longueur d\'onde, période et célérité.',
        concepts: [
          {
            slug: 'longueur-onde-celerite',
            name: 'Longueur d\'onde, période et célérité',
            description: 'Relation fondamentale c = λf = λ/T.',
            skills: [
              { slug: 'relier-lambda-f-c', name: 'Relier λ, f, T et c' },
              { slug: 'calculer-celerite-onde', name: 'Calculer la célérité d\'une onde' },
            ],
            pedagogy: {
              intro:
                'Une **onde progressive** transporte une perturbation sans transport de matière. Elle se caractérise par sa **célérité** $c$, sa **longueur d\'onde** $\\lambda$ et sa **période** $T$ (ou fréquence $f$).',
              conceptual:
                'Pendant une période $T$, l\'onde avance d\'une longueur $\\lambda$. La célérité mesure la vitesse de propagation de la perturbation.',
              formal:
                '$c = \\dfrac{\\lambda}{T} = \\lambda f$. Onde sinusoïdale : $y(x,t) = A \\cos(2\\pi(t/T - x/\\lambda))$.',
              formula: {
                text: 'c = \\lambda f = \\frac{\\lambda}{T}',
                meaning: 'Relation fondamentale des ondes.',
                variables: '$c$ (m/s) ; $\\lambda$ (m) ; $f$ (Hz) ; $T$ (s).',
                conditions: 'Milieu homogène, régime permanent.',
                manipulation: 'Calculer $\\lambda$ connaissant $c$ et $f$, ou inversement.',
              },
              viz: {
                kind: 'simulation',
                title: 'Propagation d\'une onde — λ, T et c',
                config: {
                  simType: 'wave_propagation',
                  controls: [
                    { key: 'f', label: 'f (Hz)', min: 1, max: 1000, step: 1, default: 100 },
                    { key: 'c', label: 'c (m/s)', min: 100, max: 1500, step: 50, default: 340 },
                  ],
                },
                annotations: ['Observe λ = c/f.', 'La perturbation se propage à la vitesse c.'],
              },
              prediction: {
                question: 'Dans l\'air, $c \\approx 340\\,\\text{m/s}$, $f = 170\\,\\text{Hz}$. Quelle est $\\lambda$ ?',
                hint: '$\\lambda = c/f$.',
                explanation: '$\\lambda = 340/170 = 2\\,\\text{m}$.',
              },
              workedExample: {
                title: 'Onde sonore à 1 kHz dans l\'air',
                steps: [
                  '$c = 340\\,\\text{m/s}$, $f = 1000\\,\\text{Hz}$.',
                  '$\\lambda = 340/1000 = 0{,}34\\,\\text{m} = 34\\,\\text{cm}$.',
                ],
              },
              practice: {
                question: 'Si f double à c constante, λ est divisée par 2. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $\\lambda = c/f$, inversement proportionnel à $f$.',
              },
              commonMistakes: [
                'Confondre célérité de l\'onde et vitesse des particules du milieu.',
                'Utiliser $c = \\lambda T$ au lieu de $c = \\lambda/T$.',
                'Oublier les unités SI.',
              ],
              recognition: 'Calcul de λ, f, c ; relation d\'onde ; milieu de propagation.',
              bacApplication: 'Acoustique, ultrasons, mesure de distance par écho.',
              synthesis: ['$c = \\lambda f$.', 'Onde : transport d\'énergie, pas de matière.', 'λ dépend du milieu et de f.'],
              checkpoint: {
                question: 'La célérité d\'une onde sonore dans l\'air est d\'environ 340 m/s.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : ordre de grandeur à température ambiante.',
              },
            },
          },
          {
            slug: 'onde-sinusoidale-progressive',
            name: 'Onde progressive sinusoïdale',
            description: 'Équation d\'onde et double périodicité.',
            skills: [
              { slug: 'ecrire-equation-onde', name: 'Écrire l\'équation d\'une onde progressive sinusoïdale' },
              { slug: 'retard-spatial-temporel', name: 'Interpréter le retard spatial et temporel' },
            ],
            pedagogy: {
              intro:
                'Une **onde sinusoïdale progressive** est périodique en **temps** (période $T$) et en **espace** (longueur d\'onde $\\lambda$). Elle modélise une perturbation harmonique se propageant dans une direction.',
              conceptual:
                'Fixer $x$ : on observe une oscillation temporelle de période $T$. Fixer $t$ : on observe une variation spatiale de période $\\lambda$.',
              formal:
                '$y(x,t) = A \\cos(\\omega t - kx + \\varphi)$ avec $\\omega = 2\\pi f$, $k = 2\\pi/\\lambda$, $c = \\omega/k$.',
              formula: {
                text: 'y(x,t) = A \\cos(\\omega t - kx + \\varphi)',
                meaning: 'Équation d\'une onde progressive harmonique.',
                variables: '$A$ : amplitude ; $\\omega$ (rad/s) ; $k$ (rad/m) : nombre d\'onde.',
                conditions: 'Onde plane, milieu non dispersif.',
                manipulation: 'Identifier $A$, $\\lambda$, $f$ à partir de l\'équation.',
              },
              viz: {
                kind: 'simulation',
                title: 'Onde sinusoïdale — évolution spatiale et temporelle',
                config: {
                  simType: 'wave_propagation',
                  controls: [
                    { key: 'A', label: 'A (cm)', min: 1, max: 10, step: 1, default: 5 },
                    { key: 'lambda', label: 'λ (m)', min: 0.5, max: 5, step: 0.5, default: 2 },
                  ],
                },
                annotations: ['Fixe x : oscillation temporelle.', 'Fixe t : profil spatial.'],
              },
              prediction: {
                question: 'Le signe « − » devant $kx$ dans $\\cos(\\omega t - kx)$ indique-t-il une propagation vers les x croissants ?',
                hint: 'Phase constante qui avance.',
                explanation: 'Oui : pour maintenir la phase, $x$ doit augmenter quand $t$ augmente.',
              },
              workedExample: {
                title: 'Équation $y = 0{,}02 \\cos(100\\pi t - 20\\pi x)$ (SI)',
                steps: [
                  '$\\omega = 100\\pi$ → $f = 50\\,\\text{Hz}$.',
                  '$k = 20\\pi$ → $\\lambda = 2\\pi/k = 0{,}1\\,\\text{m}$.',
                  '$c = \\omega/k = 5\\,\\text{m/s}$.',
                ],
              },
              practice: {
                question: 'Une onde progressive est périodique en espace et en temps. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : double périodicité caractéristique.',
              },
              commonMistakes: [
                'Confondre $\\omega$ et $f$ (radian vs Hz).',
                'Inverser le sens de propagation (signe de $kx$).',
                'Oublier que $k = 2\\pi/\\lambda$.',
              ],
              recognition: 'Équation d\'onde, nombre d\'onde, sens de propagation.',
              bacApplication: 'Modélisation d\'ondes sonores et élastiques.',
              synthesis: ['$y = A\\cos(\\omega t - kx)$.', '$c = \\omega/k = \\lambda f$.', 'Double périodicité T et λ.'],
              checkpoint: {
                question: 'Le nombre d\'onde k vaut 2π/λ.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $k = 2\\pi/\\lambda$ (rad/m).',
              },
            },
          },
        ],
      },
      {
        slug: 'ondes-sonores',
        name: 'Ondes sonores',
        description: 'Ondes longitudinales, intensité et niveau sonore.',
        concepts: [
          {
            slug: 'onde-longitudinale',
            name: 'Onde sonore longitudinale',
            description: 'Compression et dilatation du milieu.',
            skills: [
              { slug: 'distinguer-longitudinale-transversale', name: 'Distinguer onde longitudinale et transversale' },
              { slug: 'decrire-propagation-son', name: 'Décrire la propagation du son dans un milieu' },
            ],
            pedagogy: {
              intro:
                'Le **son** est une **onde mécanique longitudinale** : les particules du milieu oscillent **parallèlement** à la direction de propagation (zones de compression et de dilatation).',
              conceptual:
                'Contrairement aux ondes transversales (corde, eau en surface), le son ne se propage pas dans le vide : il nécessite un milieu matériel (air, eau, solide).',
              formal:
                'Dans l\'air : $c \\approx 340\\,\\text{m/s}$ à 20 °C. $c_{\\text{solide}} > c_{\\text{liquide}} > c_{\\text{gaz}}$ en général.',
              prediction: {
                question: 'Le son peut-il se propager dans le vide ?',
                hint: 'Onde mécanique.',
                explanation: 'Non : il faut un milieu élastique pour transmettre la perturbation.',
              },
              workedExample: {
                title: 'Temps de parcours du son',
                steps: [
                  'Éclair puis tonnerre : $\\Delta t$ mesuré.',
                  'Distance $d = c \\cdot \\Delta t$ avec $c \\approx 340\\,\\text{m/s}$.',
                  'Ex. : $\\Delta t = 3\\,\\text{s}$ → $d \\approx 1\\,\\text{km}$.',
                ],
              },
              practice: {
                question: 'Une onde sonore est longitudinale. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : vibrations parallèles à la propagation.',
              },
              commonMistakes: [
                'Penser que le son se propage dans le vide.',
                'Confondre onde longitudinale et transversale.',
                'Croire que les particules se déplacent sur de longues distances.',
              ],
              recognition: 'Propagation du son, milieu nécessaire, type d\'onde.',
              bacApplication: 'Acoustique, ultrasons, échographie.',
              synthesis: ['Son = onde longitudinale.', 'Nécessite un milieu.', '$c \\approx 340\\,\\text{m/s}$ dans l\'air.'],
              checkpoint: {
                question: 'Dans une onde longitudinale, la vibration est parallèle à la direction de propagation.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : définition de l\'onde longitudinale.',
              },
            },
          },
          {
            slug: 'intensite-niveau-sonore',
            name: 'Intensité sonore et niveau en dB',
            description: 'Puissance par unité de surface et échelle logarithmique.',
            skills: [
              { slug: 'calculer-intensite', name: 'Calculer l\'intensité sonore I = P/S' },
              { slug: 'convertir-dB-sonore', name: 'Convertir entre intensité et niveau sonore L en dB' },
            ],
            pedagogy: {
              intro:
                'L\'**intensité sonore** $I$ est la puissance acoustique par unité de surface ($\\text{W/m}^2$). Le **niveau sonore** $L$ en **décibels** compresse la large plage d\'intensités perceptibles.',
              conceptual:
                'Le seuil d\'audibilité $I_0 = 10^{-12}\\,\\text{W/m}^2$. Chaque augmentation de 10 dB correspond à une intensité multipliée par 10.',
              formal:
                '$I = P/S$. Niveau sonore : $L = 10 \\log_{10}(I/I_0)$ (dB).',
              formula: {
                text: 'L = 10 \\log_{10}\\left(\\frac{I}{I_0}\\right) \\quad ; \\quad I_0 = 10^{-12}\\,\\text{W/m}^2',
                meaning: 'Niveau sonore en décibels.',
                variables: '$L$ (dB) ; $I$ ($\\text{W/m}^2$) ; $I_0$ : seuil d\'audibilité.',
                conditions: '$I > 0$, champ acoustique.',
                manipulation: '$I = I_0 \\times 10^{L/10}$.',
              },
              viz: {
                kind: 'simulation',
                title: 'Atténuation de l\'intensité sonore avec la distance',
                config: {
                  simType: 'wave_propagation',
                  controls: [
                    { key: 'power', label: 'P (W)', min: 0.01, max: 10, step: 0.01, default: 1 },
                    { key: 'distance', label: 'r (m)', min: 1, max: 100, step: 1, default: 10 },
                  ],
                },
                annotations: ['I diminue avec la distance (géométrie).', 'Compare les niveaux en dB.'],
              },
              prediction: {
                question: 'Si l\'intensité est multipliée par 10, de combien de dB augmente le niveau sonore ?',
                hint: '$L = 10 \\log(I/I_0)$.',
                explanation: 'De 10 dB : $\\Delta L = 10 \\log(10) = 10\\,\\text{dB}$.',
              },
              workedExample: {
                title: 'Niveau sonore d\'une source',
                steps: [
                  '$I = 10^{-6}\\,\\text{W/m}^2$.',
                  '$L = 10 \\log(10^{-6}/10^{-12}) = 10 \\log(10^6) = 60\\,\\text{dB}$.',
                ],
              },
              practice: {
                question: 'Le seuil d\'audibilité correspond à I₀ = 10⁻¹² W/m². Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : référence standard en acoustique.',
              },
              commonMistakes: [
                'Confondre L (dB) et I (W/m²).',
                'Utiliser 20 log au lieu de 10 log pour l\'intensité.',
                'Oublier que +10 dB = intensité ×10.',
              ],
              recognition: 'Niveau sonore, dB, intensité, seuil d\'audibilité.',
              bacApplication: 'Acoustique, protection auditive, mesure de bruit.',
              synthesis: ['$I = P/S$.', '$L = 10 \\log(I/I_0)$.', '+10 dB → I × 10.'],
              checkpoint: {
                question: 'Le niveau sonore utilise une échelle logarithmique.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : compression de la plage d\'intensités.',
              },
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'interactions-onde-matiere',
    name: 'INTERACTIONS ONDE-MATIÈRE',
    description:
      'Diffraction, effet Doppler et interférences : interactions entre ondes et matière.',
    prerequisites: 'Ondes progressives ; trigonométrie ; path difference.',
    topics: [
      {
        slug: 'diffraction',
        name: 'Diffraction',
        description: 'Déviation d\'une onde par une ouverture ou un obstacle.',
        concepts: [
          {
            slug: 'ouverture-figure-diffraction',
            name: 'Ouverture et figure de diffraction',
            description: 'Diffraction par une fente ou un obstacle.',
            skills: [
              { slug: 'comprendre-diffraction', name: 'Comprendre le phénomène de diffraction' },
              { slug: 'condition-diffraction', name: 'Appliquer la condition de diffraction a ≈ λ' },
            ],
            pedagogy: {
              intro:
                'La **diffraction** se produit quand une onde rencontre une **ouverture** ou un **obstacle** de dimension comparable à la **longueur d\'onde** $\\lambda$. L\'onde se **déverse** au-delà de l\'ouverture.',
              conceptual:
                'Sans diffraction (ouverture >> λ), l\'onde se propage en ligne droite (optique géométrique). Avec diffraction (a ≈ λ), l\'onde s\'étale et forme une figure caractéristique.',
              formal:
                'Condition de diffraction notable : $a \\lesssim \\lambda$ ou $a \\approx \\lambda$, où $a$ est la largeur de la fente.',
              formula: {
                text: 'a \\approx \\lambda \\Rightarrow \\text{diffraction notable}',
                meaning: 'Condition d\'apparition significative de la diffraction.',
                variables: '$a$ (m) : largeur de l\'ouverture ; $\\lambda$ (m) : longueur d\'onde.',
                conditions: 'Onde monochromatique, ouverture unique.',
                manipulation: 'Prévoir si la diffraction est observable connaissant $a$ et $\\lambda$.',
              },
              viz: {
                kind: 'simulation',
                title: 'Figure de diffraction par une fente',
                config: {
                  simType: 'wave_propagation',
                  controls: [
                    { key: 'a', label: 'a (mm)', min: 0.1, max: 10, step: 0.1, default: 1 },
                    { key: 'lambda', label: 'λ (nm)', min: 400, max: 700, step: 10, default: 550 },
                  ],
                },
                annotations: ['a ≈ λ : diffraction marquée.', 'Observe l\'étalement du faisceau.'],
              },
              prediction: {
                question: 'Fente de 0,5 mm, onde $\\lambda = 500\\,\\text{nm}$. La diffraction est-elle significative ?',
                hint: 'Compare $a$ et $\\lambda$ (convertis en m).',
                explanation: 'Oui : $a = 5 \\times 10^{-4}\\,\\text{m} \\gg \\lambda = 5 \\times 10^{-7}\\,\\text{m}$ mais pour la lumière, $a$ reste de l\'ordre de quelques centaines de $\\lambda$ → diffraction observable.',
              },
              workedExample: {
                title: 'Diffraction de la lumière par une fente',
                steps: [
                  'Fente $a = 0{,}1\\,\\text{mm}$, $\\lambda = 600\\,\\text{nm}$.',
                  '$a \\approx 167 \\lambda$ : diffraction faible mais observable.',
                  'Figure : tache centrale brillante entourée de franges.',
                ],
              },
              practice: {
                question: 'La diffraction apparaît surtout quand la taille de l\'ouverture est comparable à λ. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : condition $a \\approx \\lambda$ ou $a < \\lambda$.',
              },
              commonMistakes: [
                'Penser que la diffraction n\'existe que pour la lumière.',
                'Confondre diffraction et réflexion.',
                'Oublier de comparer $a$ et $\\lambda$ dans les mêmes unités.',
              ],
              recognition: 'Fente, figure de diffraction, tache centrale, franges.',
              bacApplication: 'Diffraction laser, mesure de $\\lambda$, résolution d\'instruments.',
              synthesis: ['Diffraction : ouverture ≈ λ.', 'Onde se déverse.', 'Figure de franges.'],
              checkpoint: {
                question: 'La diffraction est un phénomène ondulatoire général.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : son, lumière, ondes à la surface de l\'eau.',
              },
            },
          },
          {
            slug: 'critere-resolution',
            name: 'Critère de résolution',
            description: 'Limite de résolution d\'un instrument optique.',
            skills: [
              { slug: 'appliquer-critere-rayleigh', name: 'Appliquer le critère de Rayleigh' },
              { slug: 'relier-resolution-diametre', name: 'Relier pouvoir de résolution et diamètre d\'ouverture' },
            ],
            pedagogy: {
              intro:
                'La diffraction **limite la résolution** d\'un instrument : deux sources ponctuelles proches produisent des figures de diffraction qui se chevauchent. Le **critère de Rayleigh** définit la limite de séparation.',
              conceptual:
                'Plus l\'ouverture est grande, plus la diffraction est faible et meilleure est la résolution. Télescope : grand diamètre → meilleure résolution.',
              formal:
                'Critère de Rayleigh : $\\theta_{\\min} \\approx 1{,}22 \\, \\lambda / D$, où $D$ est le diamètre de l\'ouverture et $\\theta_{\\min}$ l\'angle minimal résolvable.',
              formula: {
                text: '\\theta_{\\min} \\approx 1{,}22 \\frac{\\lambda}{D}',
                meaning: 'Angle minimal de résolution (Rayleigh).',
                variables: '$\\theta_{\\min}$ (rad) ; $\\lambda$ (m) ; $D$ (m).',
                conditions: 'Ouverture circulaire, lumière monochromatique.',
                manipulation: 'Calculer la distance minimale de résolution $d = L \\theta_{\\min}$ à distance $L$.',
              },
              prediction: {
                question: 'Doubler le diamètre D d\'un télescope divise-t-il $\\theta_{\\min}$ par 2 ?',
                hint: '$\\theta_{\\min} \\propto 1/D$.',
                explanation: 'Oui : meilleure résolution angulaire.',
              },
              workedExample: {
                title: 'Résolution d\'un télescope',
                steps: [
                  '$D = 2\\,\\text{m}$, $\\lambda = 550\\,\\text{nm}$.',
                  '$\\theta_{\\min} \\approx 1{,}22 \\times 550 \\times 10^{-9} / 2 \\approx 3{,}4 \\times 10^{-7}\\,\\text{rad}$.',
                  'Environ 0,07 seconde d\'arc.',
                ],
              },
              practice: {
                question: 'Un instrument avec une plus grande ouverture a une meilleure résolution. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $\\theta_{\\min} \\propto 1/D$.',
              },
              commonMistakes: [
                'Confondre grossissement et résolution.',
                'Oublier le facteur 1,22 (ou 1,22 λ/D).',
                'Penser que la résolution est illimitée.',
              ],
              recognition: 'Pouvoir de résolution, Rayleigh, télescope, microscope.',
              bacApplication: 'Instruments optiques, limite de diffraction.',
              synthesis: ['$\\theta_{\\min} \\approx 1{,}22 \\lambda/D$.', 'Grand D → bonne résolution.', 'Limite physique de l\'instrument.'],
              checkpoint: {
                question: 'Le critère de Rayleigh définit la limite de résolution due à la diffraction.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : convention standard en optique.',
              },
            },
          },
        ],
      },
      {
        slug: 'doppler-interferences',
        name: 'Effet Doppler et interférences',
        description: 'Décalage fréquentiel et superposition d\'ondes.',
        concepts: [
          {
            slug: 'effet-doppler',
            name: 'Effet Doppler',
            description: 'Changement de fréquence perçue en cas de mouvement relatif.',
            skills: [
              { slug: 'appliquer-doppler', name: 'Appliquer la formule de l\'effet Doppler' },
              { slug: 'interpreter-decalage-f', name: 'Interpréter l\'augmentation ou la diminution de la fréquence perçue' },
            ],
            pedagogy: {
              intro:
                'L\'**effet Doppler** modifie la **fréquence perçue** d\'une onde quand la source et/ou le récepteur sont en **mouvement relatif** l\'un par rapport à l\'autre.',
              conceptual:
                'Source qui s\'approche : fréquence perçue **plus haute** (son plus aigu). Source qui s\'éloigne : fréquence **plus basse** (son plus grave).',
              formal:
                'Source mobile, récepteur fixe (milieu immobile) : $f\' = f \\, c / (c \\mp v_s)$ (+ si éloignement, − si rapprochement). $v_s$ : vitesse de la source, $c$ : célérité.',
              formula: {
                text: 'f\' = f \\frac{c}{c \\mp v_s}',
                meaning: 'Fréquence perçue (source en mouvement).',
                variables: '$f\'$ : fréquence perçue ; $f$ : fréquence émise ; $v_s$ : vitesse source.',
                conditions: '$v_s \\ll c$, mouvement radial.',
                manipulation: 'Signe : rapprochement → dénominateur $c - v_s$ → $f\' > f$.',
              },
              viz: {
                kind: 'simulation',
                title: 'Effet Doppler — source en mouvement',
                config: {
                  simType: 'wave_propagation',
                  controls: [
                    { key: 'vs', label: 'vₛ (m/s)', min: -50, max: 50, step: 5, default: 20 },
                    { key: 'f', label: 'f (Hz)', min: 100, max: 2000, step: 100, default: 500 },
                  ],
                },
                annotations: ['Source qui approche : fréquence plus haute.', 'Observe le resserrement des fronts.'],
              },
              prediction: {
                question: 'Une ambulance s\'éloigne : la sirène semble-t-elle plus grave ou plus aiguë ?',
                hint: 'Éloignement → $f\' < f$.',
                explanation: 'Plus grave : la fréquence perçue diminue.',
              },
              workedExample: {
                title: 'Doppler : source à 30 m/s vers le récepteur',
                steps: [
                  '$f = 1000\\,\\text{Hz}$, $c = 340\\,\\text{m/s}$, $v_s = 30\\,\\text{m/s}$ (approche).',
                  '$f\' = 1000 \\times 340 / (340 - 30) \\approx 1097\\,\\text{Hz}$.',
                ],
              },
              practice: {
                question: 'L\'effet Doppler concerne les ondes en général (son, lumière, radar). Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : phénomène universel des ondes.',
              },
              commonMistakes: [
                'Inverser le sens (approche vs éloignement).',
                'Utiliser $v_s$ au lieu de $c$ dans la formule.',
                'Oublier que le mouvement doit être radial pour la formule simple.',
              ],
              recognition: 'Sirène d\'ambulance, radar, décalage de fréquence, mouvement relatif.',
              bacApplication: 'Radars, échographie Doppler, astronomie (redshift).',
              synthesis: ['Approche → $f\' > f$.', 'Éloignement → $f\' < f$.', 'Formule : $f\' = f \\, c/(c \\mp v_s)$.'],
              checkpoint: {
                question: 'Une source qui s\'approche du récepteur produit une fréquence perçue plus élevée.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : effet Doppler classique.',
              },
            },
          },
          {
            slug: 'interferences',
            name: 'Interférences constructives et destructives',
            description: 'Superposition de deux ondes cohérentes.',
            skills: [
              { slug: 'condition-interference', name: 'Appliquer les conditions de path difference' },
              { slug: 'distinguer-constructive-destructive', name: 'Distinguer interférence constructive et destructive' },
            ],
            pedagogy: {
              intro:
                'Quand deux ondes **cohérentes** se **superposent**, elles **interfèrent** : l\'amplitude résultante dépend de la **différence de marche** $\\delta$ entre les deux ondes.',
              conceptual:
                'Constructive ($\\delta = k\\lambda$) : amplitudes s\'additionnent → maximum. Destructive ($\\delta = (k + 1/2)\\lambda$) : amplitudes s\'annulent → minimum.',
              formal:
                'Différence de marche : $\\delta = d_2 - d_1$. Constructive : $\\delta = k\\lambda$ ($k \\in \\mathbb{Z}$). Destructive : $\\delta = (k + 1/2)\\lambda$.',
              formula: {
                text: '\\delta = k\\lambda \\Rightarrow \\text{constructive} \\quad ; \\quad \\delta = \\left(k+\\tfrac{1}{2}\\right)\\lambda \\Rightarrow \\text{destructive}',
                meaning: 'Conditions d\'interférences.',
                variables: '$\\delta$ (m) : différence de marche ; $\\lambda$ (m).',
                conditions: 'Ondes cohérentes, même fréquence, superposition.',
                manipulation: 'Calculer $\\delta$ à partir de la géométrie (fentes de Young, miroirs).',
              },
              viz: {
                kind: 'simulation',
                title: 'Interférences — franges claires et sombres',
                config: {
                  simType: 'wave_propagation',
                  controls: [
                    { key: 'lambda', label: 'λ (nm)', min: 400, max: 700, step: 10, default: 550 },
                    { key: 'd', label: 'd (mm)', min: 0.1, max: 1, step: 0.1, default: 0.5 },
                  ],
                },
                annotations: ['Franges claires : δ = kλ.', 'Franges sombres : δ = (k+½)λ.'],
              },
              prediction: {
                question: 'Deux ondes de même fréquence arrivent en phase ($\\delta = 0$). L\'interférence est-elle constructive ?',
                hint: '$\\delta = 0 = 0 \\cdot \\lambda$.',
                explanation: 'Oui : amplitude maximale (constructive).',
              },
              workedExample: {
                title: 'Fentes de Young — frange centrale',
                steps: [
                  'Deux fentes cohérentes, $\\delta = 0$ au centre de l\'écran.',
                  'Interférence **constructive** : frange **brillante** centrale.',
                  'Franges suivantes : $\\delta = \\lambda, 2\\lambda…$ → constructives.',
                ],
              },
              practice: {
                question: 'Une différence de marche δ = λ/2 produit une interférence destructive. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : déphasage de $\\pi$, annulation.',
              },
              commonMistakes: [
                'Confondre constructive et destructive.',
                'Oublier la cohérence (même fréquence, phase stable).',
                'Utiliser $\\delta = k\\lambda/2$ sans distinguer pairs/impairs.',
              ],
              recognition: 'Fentes de Young, franges, figures d\'interférences.',
              bacApplication: 'Mesure de $\\lambda$, interférométrie, holographie.',
              synthesis: ['$\\delta = k\\lambda$ → constructive.', '$\\delta = (k+1/2)\\lambda$ → destructive.', 'Cohérence nécessaire.'],
              checkpoint: {
                question: 'Les interférences résultent de la superposition de deux ondes.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : principe de superposition.',
              },
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'transmission-signaux',
    name: 'GÉNÉRALITÉS SUR LA TRANSMISSION DES SIGNAUX',
    description:
      'Transmission des signaux : atténuation, distorsion, lignes de transmission et débit.',
    prerequisites: 'Signaux électriques ; filtres ; notions de numérique.',
    topics: [
      {
        slug: 'caracteristiques-ligne',
        name: 'Caractéristiques d\'une ligne',
        description: 'Atténuation, distorsion et impédance caractéristique.',
        concepts: [
          {
            slug: 'attenuation-distorsion',
            name: 'Atténuation et distorsion',
            description: 'Affaiblissement et déformation du signal en transmission.',
            skills: [
              { slug: 'comprendre-attenuation', name: 'Comprendre l\'atténuation d\'un signal sur une ligne' },
              { slug: 'distinguer-attenuation-distorsion', name: 'Distinguer atténuation et distorsion' },
            ],
            pedagogy: {
              intro:
                'Lors de la **transmission** d\'un signal sur une ligne ou un canal, le signal subit une **atténuation** (diminution d\'amplitude) et éventuellement une **distorsion** (déformation de la forme d\'onde).',
              conceptual:
                'Atténuation : pertes dans le milieu (résistance, radiation). Distorsion : différentes fréquences propagées différemment (dispersion, filtrage involontaire).',
              formal:
                'Atténuation en dB : $A_{\\text{dB}} = 20 \\log(U_{\\text{sortie}}/U_{\\text{entrée}})$. Ligne sans distorsion : $v(t)_{\\text{sortie}} = k \\, v(t - \\tau)$ (retard pur).',
              formula: {
                text: 'A_{\\text{dB}} = 20 \\log_{10}\\left(\\frac{U_s}{U_e}\\right)',
                meaning: 'Atténuation en décibels.',
                variables: '$U_e$, $U_s$ : tensions entrée/sortie.',
                conditions: 'Atténuation linéaire, mesure en tension.',
                manipulation: 'Calculer $U_s$ connaissant l\'atténuation en dB.',
              },
              prediction: {
                question: 'Une atténuation de -6 dB correspond-elle à une division de l\'amplitude par 2 ?',
                hint: '$20 \\log(1/2) \\approx -6$ dB.',
                explanation: 'Oui : $|U_s/U_e| = 1/2$.',
              },
              workedExample: {
                title: 'Atténuation sur une ligne',
                steps: [
                  '$U_e = 1\\,\\text{V}$, atténuation $-20\\,\\text{dB}$.',
                  '$U_s/U_e = 10^{-20/20} = 0{,}1$.',
                  '$U_s = 0{,}1\\,\\text{V}$.',
                ],
              },
              practice: {
                question: 'La distorsion modifie la forme du signal, pas seulement son amplitude. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : distorsion = déformation temporelle.',
              },
              commonMistakes: [
                'Confondre atténuation et distorsion.',
                'Utiliser 10 log au lieu de 20 log pour une tension.',
                'Penser qu\'un câble idéal distord toujours.',
              ],
              recognition: 'Pertes sur ligne, affaiblissement, déformation du signal.',
              bacApplication: 'Choix de câble, répéteurs, qualité de transmission.',
              synthesis: ['Atténuation : amplitude ↓.', 'Distorsion : forme modifiée.', 'Ligne idéale : retard pur.'],
              checkpoint: {
                question: 'L\'atténuation s\'exprime souvent en décibels.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : échelle logarithmique pratique.',
              },
            },
          },
          {
            slug: 'ligne-sans-distorsion',
            name: 'Ligne sans distorsion et impédance caractéristique',
            description: 'Conditions de transmission fidèle et Zc.',
            skills: [
              { slug: 'definir-impedance-caracteristique', name: 'Définir l\'impédance caractéristique Zc d\'une ligne' },
              { slug: 'comprendre-adaptation', name: 'Comprendre l\'adaptation d\'impédance' },
            ],
            pedagogy: {
              intro:
                'Une **ligne de transmission** (câble coaxial, paire torsadée) possède une **impédance caractéristique** $Z_c$. Une **adaptation** ($Z_{\\text{charge}} = Z_c$) évite les réflexions.',
              conceptual:
                'Sans adaptation, une partie du signal est réfléchie à l\'extrémité de la ligne → écho, perte. Ligne adaptée : toute la puissance est transmise à la charge.',
              formal:
                'Coaxial typique : $Z_c = 50\\,\\Omega$ ou $75\\,\\Omega$. Condition de non-réflexion : $Z_L = Z_c$. Coefficient de réflexion $\\Gamma = (Z_L - Z_c)/(Z_L + Z_c)$.',
              formula: {
                text: 'Z_L = Z_c \\Rightarrow \\Gamma = 0',
                meaning: 'Adaptation d\'impédance : pas de réflexion.',
                variables: '$Z_c$ : impédance caractéristique ; $Z_L$ : impédance de charge.',
                conditions: 'Ligne uniforme, régime permanent.',
                manipulation: 'Calculer $\\Gamma$ si $Z_L \\neq Z_c$.',
              },
              prediction: {
                question: 'Si $Z_L = Z_c$, le coefficient de réflexion vaut-il zéro ?',
                hint: '$\\Gamma = (Z_L - Z_c)/(Z_L + Z_c)$.',
                explanation: 'Oui : pas de réflexion, transmission optimale.',
              },
              workedExample: {
                title: 'Adaptation d\'un câble 50 Ω',
                steps: [
                  'Câble coaxial $Z_c = 50\\,\\Omega$.',
                  'Charge $Z_L = 50\\,\\Omega$ → adapté.',
                  'Pas de réflexion, signal transmis intégralement (hors atténuation).',
                ],
              },
              practice: {
                question: 'L\'impédance caractéristique d\'un câble coaxial vidéo est souvent 75 Ω. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : standard RF vidéo ; 50 Ω pour radio/TV numérique.',
              },
              commonMistakes: [
                'Confondre $Z_c$ et la résistance du conducteur.',
                'Oublier l\'adaptation en bout de ligne.',
                'Penser que toute ligne a $Z_c = 50\\,\\Omega$.',
              ],
              recognition: 'Câble coaxial, adaptation 50/75 Ω, réflexions.',
              bacApplication: 'Liaisons HF, réseaux, antennes.',
              synthesis: ['$Z_c$ : propriété de la ligne.', '$Z_L = Z_c$ → pas de réflexion.', 'Adaptation = transmission optimale.'],
              checkpoint: {
                question: 'Une mauvaise adaptation d\'impédance provoque des réflexions du signal.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : $\\Gamma \\neq 0$ si $Z_L \\neq Z_c$.',
              },
            },
          },
        ],
      },
      {
        slug: 'transmission-numerique',
        name: 'Transmission numérique',
        description: 'Débit, bande passante et fiabilité.',
        concepts: [
          {
            slug: 'debit-bande-passante',
            name: 'Débit et bande passante',
            description: 'Relation entre débit de transmission et bande passante du canal.',
            skills: [
              { slug: 'definir-debit', name: 'Définir le débit binaire et le débit utile' },
              { slug: 'relier-debit-bande', name: 'Relier débit et bande passante du canal' },
            ],
            pedagogy: {
              intro:
                'Le **débit** (bit/s ou baud) mesure la quantité d\'information transmise par unité de temps. La **bande passante** du canal limite le débit maximal utilisable.',
              conceptual:
                'Canal étroit (faible bande passante) → débit limité. Numérisation et codage permettent d\'optimiser l\'utilisation de la bande.',
              formal:
                'Débit binaire $D$ (bit/s). Théorème de Shannon (canal bruité) : $C_{\\max} = B \\log_2(1 + S/N)$ où $B$ est la bande passante et $S/N$ le rapport signal/bruit.',
              formula: {
                text: 'D \\leq B \\log_2(1 + S/N)',
                meaning: 'Capacité maximale du canal (Shannon).',
                variables: '$D$ ou $C$ (bit/s) ; $B$ (Hz) ; $S/N$ sans dimension.',
                conditions: 'Canal linéaire avec bruit additif gaussien (modèle simplifié).',
                manipulation: 'Estimer le débit max connaissant $B$ et $S/N$.',
              },
              prediction: {
                question: 'Doubler la bande passante B double-t-il la capacité (à S/N fixe) ?',
                hint: 'Relation linéaire simplifiée.',
                explanation: 'Approximativement oui dans la formule de Shannon (proportionnel à B).',
              },
              workedExample: {
                title: 'Débit et bande passante',
                steps: [
                  'Ligne téléphonique : $B \\approx 3{,}4\\,\\text{kHz}$.',
                  'Modem classique : débit limité par $B$ et le codage.',
                  'ADSL : séparation fréquences voix/données sur la bande.',
                ],
              },
              practice: {
                question: 'Le débit binaire s\'exprime en bit/s. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : bits transmis par seconde.',
              },
              commonMistakes: [
                'Confondre débit (bit/s) et bande passante (Hz).',
                'Confondre bit et baud (symbole).',
                'Penser que le débit est illimité.',
              ],
              recognition: 'Débit ADSL, modem, bande passante, capacité de canal.',
              bacApplication: 'Réseaux, télécommunications, choix de liaison.',
              synthesis: ['Débit en bit/s.', 'Bande passante limite D.', 'Shannon : capacité du canal.'],
              checkpoint: {
                question: 'La bande passante d\'un canal limite le débit de transmission.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : contrainte fondamentale.',
              },
            },
          },
          {
            slug: 'codes-detection-erreurs',
            name: 'Codes et détection d\'erreurs',
            description: 'Fiabilisation de la transmission numérique.',
            skills: [
              { slug: 'comprendre-parite', name: 'Comprendre le principe de la parité' },
              { slug: 'role-codage', name: 'Expliquer le rôle du codage pour la fiabilité' },
            ],
            pedagogy: {
              intro:
                'La transmission numérique est sensible au **bruit** et aux **erreurs**. Des **codes** (parité, CRC, codes correcteurs) permettent de **détecter** ou **corriger** les erreurs.',
              conceptual:
                'Bit de parité : ajout d\'un bit pour que le nombre de 1 soit pair (ou impair). Si une erreur survient, la parité est violée → erreur détectée.',
              formal:
                'Parité paire : $\\sum b_i \\equiv 0 \\pmod{2}$. CRC : reste de division polynomiale, détection d\'erreurs multiples.',
              prediction: {
                question: 'Un bit de parité peut-il corriger une erreur simple ?',
                hint: 'Parité = détection.',
                explanation: 'Non : il détecte une erreur impaire, mais ne localise ni ne corrige sans code supplémentaire.',
              },
              workedExample: {
                title: 'Parité paire',
                steps: [
                  'Données : 1011 (trois 1, impair).',
                  'Bit de parité : 1 → 10111 (quatre 1, pair).',
                  'Erreur sur un bit → parité violée → retransmission.',
                ],
              },
              practice: {
                question: 'Le codage de canal améliore la fiabilité de la transmission. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : détection/correction d\'erreurs.',
              },
              commonMistakes: [
                'Confondre détection et correction.',
                'Penser que la parité corrige toutes les erreurs.',
                'Oublier le surcoût en bits (redondance).',
              ],
              recognition: 'Bit de parité, CRC, retransmission, redondance.',
              bacApplication: 'Protocoles réseau, mémoires, stockage.',
              synthesis: ['Bruit → erreurs de bits.', 'Parité : détection simple.', 'Codes correcteurs : redondance.'],
              checkpoint: {
                question: 'La redondance dans le codage permet de détecter ou corriger des erreurs.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : principe de la théorie du codage.',
              },
            },
          },
        ],
      },
    ],
  },
  {
    slug: 'modulation-demodulation',
    name: 'MODULATION ET DÉMODULATION DES SIGNAUX',
    description:
      'Modulation d\'amplitude, spectre, détecteur d\'enveloppe et démodulation synchrone.',
    prerequisites: 'Signaux sinusoïdaux ; transmission ; fréquences et spectre.',
    topics: [
      {
        slug: 'modulation-amplitude',
        name: 'Modulation d\'amplitude',
        description: 'Porteuse, signal modulant et spectre AM.',
        concepts: [
          {
            slug: 'am-spectre',
            name: 'Modulation d\'amplitude et spectre',
            description: 'Principe AM et bandes latérales.',
            skills: [
              { slug: 'ecrire-signal-am', name: 'Écrire le signal modulé en amplitude' },
              { slug: 'interpreter-spectre-am', name: 'Interpréter le spectre d\'un signal AM' },
            ],
            pedagogy: {
              intro:
                'La **modulation d\'amplitude (AM)** fait varier l\'**amplitude** d\'une **porteuse** haute fréquence $f_p$ selon le **signal modulant** (information) basse fréquence.',
              conceptual:
                'La porteuse « transporte » l\'information sur une fréquence adaptée à la transmission (radio). Le signal modulant est encodé dans l\'enveloppe de la porteuse.',
              formal:
                'AM : $s(t) = A_p [1 + m \\cos(2\\pi f_m t)] \\cos(2\\pi f_p t)$, avec $m$ indice de modulation ($0 < m \\leq 1$), $f_m$ fréquence modulante, $f_p$ porteuse.',
              formula: {
                text: 's(t) = A_p [1 + m \\cos(2\\pi f_m t)] \\cos(2\\pi f_p t)',
                meaning: 'Signal modulé en amplitude.',
                variables: '$m$ : indice de modulation ; $f_p$, $f_m$ (Hz).',
                conditions: '$m \\leq 1$ pour éviter la surmodulation.',
                manipulation: 'Identifier $f_p$, $f_m$, $m$ dans un signal ou un spectre.',
              },
              viz: {
                kind: 'simulation',
                title: 'Modulation d\'amplitude — porteuse et enveloppe',
                config: {
                  simType: 'modulation',
                  controls: [
                    { key: 'fp', label: 'fp (kHz)', min: 100, max: 1000, step: 50, default: 455 },
                    { key: 'fm', label: 'fm (Hz)', min: 100, max: 5000, step: 100, default: 1000 },
                    { key: 'm', label: 'm', min: 0.1, max: 1, step: 0.1, default: 0.8 },
                  ],
                },
                annotations: ['Observe l\'enveloppe = signal modulant.', 'Porteuse fp >> fm.'],
              },
              prediction: {
                question: 'Si $m > 1$, que se produit-il (surmodulation) ?',
                hint: 'Enveloppe négative.',
                explanation: 'L\'enveloppe passe par zéro → distorsion, information perdue.',
              },
              workedExample: {
                title: 'AM : fp = 500 kHz, fm = 5 kHz, m = 0,5',
                steps: [
                  'Spectre : composante porteuse à 500 kHz.',
                  'Bandes latérales à $f_p \\pm f_m$ : 495 kHz et 505 kHz.',
                  'Largeur de bande ≈ $2 f_m = 10\\,\\text{kHz}$.',
                ],
              },
              practice: {
                question: 'En AM, l\'information est portée par l\'enveloppe du signal. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : principe de la modulation d\'amplitude.',
              },
              commonMistakes: [
                'Confondre AM et FM (fréquence).',
                'Dépasser $m = 1$ (surmodulation).',
                'Oublier les bandes latérales dans le spectre.',
              ],
              recognition: 'Signal AM, porteuse, enveloppe, bandes latérales.',
              bacApplication: 'Radio AM, transmission longue distance.',
              synthesis: ['AM : amplitude variable.', '$s = A_p[1 + m\\cos(2\\pi f_m t)]\\cos(2\\pi f_p t)$.', 'Spectre : $f_p$, $f_p \\pm f_m$.'],
              checkpoint: {
                question: 'L\'indice de modulation m doit rester ≤ 1 en AM.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : éviter la surmodulation.',
              },
            },
          },
          {
            slug: 'modulation-double-bande',
            name: 'Modulation à double bande latérale',
            description: 'DSB et suppression de porteuse.',
            skills: [
              { slug: 'distinguer-am-dsb', name: 'Distinguer AM et DSB-SC' },
              { slug: 'comprendre-economie-puissance', name: 'Comprendre l\'intérêt de supprimer la porteuse' },
            ],
            pedagogy: {
              intro:
                'En **modulation à double bande latérale** (DSB), le signal s\'écrit $s(t) = k \\, m(t) \\cos(2\\pi f_p t)$ : la **porteuse pure est supprimée**, seules les bandes latérales restent.',
              conceptual:
                'La porteuse ne porte pas d\'information mais consomme de la puissance. DSB-SC économise la puissance et nécessite une démodulation **synchrone**.',
              formal:
                'DSB-SC : $s(t) = A_m \\cos(2\\pi f_m t) \\cos(2\\pi f_p t)$. Spectre : $f_p - f_m$ et $f_p + f_m$ uniquement (pas de raie à $f_p$).',
              formula: {
                text: 's(t) = m(t) \\cos(2\\pi f_p t)',
                meaning: 'Modulation DSB avec signal modulant m(t).',
                variables: '$m(t)$ : signal modulant ; $f_p$ : fréquence porteuse.',
                conditions: 'DSB-SC (suppression de porteuse).',
                manipulation: 'Identifier les fréquences $f_p \\pm f_m$ dans le spectre.',
              },
              viz: {
                kind: 'simulation',
                title: 'Spectre AM vs DSB-SC',
                config: {
                  simType: 'modulation',
                  controls: [
                    { key: 'mode', label: 'Mode (0=AM, 1=DSB)', min: 0, max: 1, step: 1, default: 1 },
                    { key: 'fm', label: 'fm (kHz)', min: 1, max: 10, step: 1, default: 3 },
                  ],
                },
                annotations: ['DSB : pas de raie à fp.', 'Deux bandes latérales seulement.'],
              },
              prediction: {
                question: 'En DSB-SC, la raie à la fréquence porteuse fp disparaît-elle ?',
                hint: 'Suppression de porteuse.',
                explanation: 'Oui : seules les bandes $f_p \\pm f_m$ subsistent.',
              },
              workedExample: {
                title: 'DSB-SC : fm = 3 kHz, fp = 100 kHz',
                steps: [
                  'Spectre : raies à 97 kHz et 103 kHz.',
                  'Pas de composante à 100 kHz.',
                  'Démodulation : multiplication par $\\cos(2\\pi f_p t)$ + filtre passe-bas.',
                ],
              },
              practice: {
                question: 'La DSB-SC nécessite une démodulation synchrone. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : il faut recréer la porteuse en phase.',
              },
              commonMistakes: [
                'Confondre AM avec porteuse et DSB-SC.',
                'Penser qu\'un détecteur d\'enveloppe suffit pour DSB.',
                'Oublier que DSB contient deux bandes latérales.',
              ],
              recognition: 'Spectre sans raie centrale, DSB, SSB.',
              bacApplication: 'Communications, économie de spectre et de puissance.',
              synthesis: ['DSB : $s = m(t)\\cos(2\\pi f_p t)$.', 'Pas de porteuse.', 'Démodulation synchrone.'],
              checkpoint: {
                question: 'La suppression de porteuse réduit la puissance transmise inutilement.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : la porteuse ne porte pas d\'information.',
              },
            },
          },
        ],
      },
      {
        slug: 'demodulation',
        name: 'Démodulation',
        description: 'Récupération du signal modulant.',
        concepts: [
          {
            slug: 'detecteur-enveloppe',
            name: 'Détecteur d\'enveloppe',
            description: 'Démodulation AM par redressement et filtrage.',
            skills: [
              { slug: 'analyser-detecteur-enveloppe', name: 'Analyser un détecteur d\'enveloppe' },
              { slug: 'conditions-detecteur', name: 'Connaître les conditions de fonctionnement du détecteur' },
            ],
            pedagogy: {
              intro:
                'Le **détecteur d\'enveloppe** extrait le signal modulant d\'un signal **AM** en **redressant** (diode) puis en **filtrant** (condensateur) pour suivre l\'enveloppe.',
              conceptual:
                'Diode : ne laisse passer qu\'une demi-alternance. Condensateur : lisse les creux de la porteuse → récupère l\'enveloppe $1 + m(t)$.',
              formal:
                'Chaîne : signal AM → diode (redressement) → filtre RC passe-bas → signal $m(t)$ (après suppression du offset DC).',
              viz: {
                kind: 'simulation',
                title: 'Détecteur d\'enveloppe AM',
                config: {
                  simType: 'modulation',
                  controls: [
                    { key: 'RC', label: 'Constante RC (μs)', min: 1, max: 100, step: 1, default: 10 },
                    { key: 'fp', label: 'fp (kHz)', min: 100, max: 1000, step: 50, default: 455 },
                  ],
                },
                annotations: ['Redressement puis lissage.', 'RC adapté : fm << 1/(2πRC) << fp.'],
              },
              prediction: {
                question: 'Le détecteur d\'enveloppe fonctionne-t-il pour un signal DSB-SC ?',
                hint: 'Enveloppe de DSB.',
                explanation: 'Non : l\'enveloppe de DSB ne reproduit pas correctement $m(t)$ sans porteuse.',
              },
              workedExample: {
                title: 'Détecteur d\'enveloppe',
                steps: [
                  'Entrée : signal AM modulé.',
                  'Diode : demi-alternances de la porteuse.',
                  'C + R : filtre passe-bas → enveloppe → audio.',
                ],
              },
              practice: {
                question: 'Un détecteur d\'enveloppe utilise une diode et un filtre RC. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : redressement + lissage.',
              },
              commonMistakes: [
                'Utiliser un détecteur d\'enveloppe pour DSB-SC.',
                'Constante RC trop grande (distorsion) ou trop petite (ripple).',
                'Oublier le blocage DC du signal récupéré.',
              ],
              recognition: 'Montage diode + RC, récepteur AM, redressement.',
              bacApplication: 'Récepteur radio AM, récupération audio.',
              synthesis: ['Diode → redressement.', 'RC → enveloppe.', 'Valable pour AM avec porteuse.'],
              checkpoint: {
                question: 'Le détecteur d\'enveloppe est adapté à la modulation AM.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : récupère l\'enveloppe du signal AM.',
              },
            },
          },
          {
            slug: 'demodulation-synchrone',
            name: 'Démodulation synchrone',
            description: 'Multiplication par la porteure reconstituée.',
            skills: [
              { slug: 'comprendre-demod-synchrone', name: 'Comprendre la démodulation synchrone' },
              { slug: 'multiplication-filtre-pb', name: 'Appliquer multiplication + filtre passe-bas' },
            ],
            pedagogy: {
              intro:
                'La **démodulation synchrone** (cohérente) multiplie le signal modulé par une **porteuse reconstituée** (même fréquence et phase), puis filtre passe-bas pour récupérer $m(t)$.',
              conceptual:
                'Produit $\\cos(2\\pi f_p t) \\times m(t)\\cos(2\\pi f_p t) = m(t)\\cos^2(2\\pi f_p t) = \\frac{m(t)}{2}[1 + \\cos(4\\pi f_p t)]$. Filtre PB → $\\frac{m(t)}{2}$.',
              formal:
                'DSB-SC : $s(t) \\times \\cos(2\\pi f_p t) \\xrightarrow{\\text{PB}} k \\, m(t)$. Nécessite synchronisation de phase (PLL).',
              formula: {
                text: 's(t) \\cdot \\cos(2\\pi f_p t) \\xrightarrow{\\text{filtre PB}} \\frac{m(t)}{2}',
                meaning: 'Principe de la démodulation synchrone.',
                variables: 'Filtre PB : coupure > $f_m$, << $f_p$.',
                conditions: 'Porteure locale synchronisée en fréquence et phase.',
                manipulation: 'Chaîne : modulateur → canal → démodulateur synchrone.',
              },
              viz: {
                kind: 'simulation',
                title: 'Démodulation synchrone DSB-SC',
                config: {
                  simType: 'modulation',
                  controls: [
                    { key: 'phase', label: 'Déphasage (°)', min: 0, max: 90, step: 5, default: 0 },
                    { key: 'fm', label: 'fm (Hz)', min: 300, max: 3400, step: 100, default: 1000 },
                  ],
                },
                annotations: ['Phase = 0 : récupération optimale.', 'Déphasage → atténuation du signal.'],
              },
              prediction: {
                question: 'Un déphasage de 90° entre porteuses annule-t-il le signal démodulé ?',
                hint: '$\\cos(2\\pi f_p t + \\pi/2)$ orthogonale.',
                explanation: 'Oui : produit nul en moyenne → pas de récupération de $m(t)$.',
              },
              workedExample: {
                title: 'Démodulation DSB-SC',
                steps: [
                  '$s(t) = m(t)\\cos(2\\pi f_p t)$.',
                  'Multiplier par $\\cos(2\\pi f_p t)$ → terme $m(t)/2$ + terme HF.',
                  'Filtre PB (fc ≈ 4 kHz) → $m(t)/2$ récupéré.',
                ],
              },
              practice: {
                question: 'La démodulation synchrone exige une porteuse locale en phase avec la porteuse reçue. Vrai ou faux ?',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : sensibilité à la phase (sinon atténuation).',
              },
              commonMistakes: [
                'Oublier le filtre passe-bas après multiplication.',
                'Penser que le détecteur d\'enveloppe suffit pour DSB.',
                'Négliger la synchronisation de phase.',
              ],
              recognition: 'Multiplicateur, PLL, démodulateur cohérent, DSB-SC.',
              bacApplication: 'Récepteurs DSB, communications numériques, radiodiffusion.',
              synthesis: ['Multiplier par $\\cos(2\\pi f_p t)$.', 'Filtre PB → $m(t)$.', 'Synchronisation requise.'],
              checkpoint: {
                question: 'La démodulation synchrone convient à la DSB-SC.',
                questionType: 'true_false',
                answer: true,
                explanation: 'Vrai : méthode standard pour DSB sans porteuse.',
              },
            },
          },
        ],
      },
    ],
  },
];
