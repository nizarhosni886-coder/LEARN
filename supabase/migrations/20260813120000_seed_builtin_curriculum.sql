BEGIN;
INSERT INTO sources (id, name, type, source_type, is_official, verification_state) VALUES (
  'b0000001-0001-4001-8001-000000000001',
  'BAC Master — explications pédagogiques',
  'platform', 'platform', false, 'verified'
) ON CONFLICT (id) DO NOTHING;
INSERT INTO subjects (id, slug, name, description, color, sort_order, is_active, is_demo) VALUES (
    'e96aac84-78d2-4f65-0455-4ca28491978b', 'mathematiques', 'Mathématiques', 'Programme de Mathématiques — Baccalauréat Informatique (Tunisie).', '#2563eb', 1, true, false
  ) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false, is_active = true;
INSERT INTO chapters (id, subject_id, slug, name, description, sort_order, is_demo) VALUES (
      'da205346-67e5-4df4-b78f-7430cf61b7d1', 'e96aac84-78d2-4f65-0455-4ca28491978b', 'suites-reelles', 'SUITES RÉELLES', 'Étude des suites numériques : définition, modes de génération, monotonie, bornes, convergence et théorèmes associés.

Référence : Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie), Manuel officiel, pp. 26–46.', 1, false
    ) ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false;
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        '567af5c2-ecef-4ddb-9f48-8de5ad00d21b', 'da205346-67e5-4df4-b78f-7430cf61b7d1', 'notion-suite', 'Notion de suite et modes de définition', 'Comprendre ce qu''est une suite et comment elle peut être définie.', 1, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '6d9c2cc5-c0ad-4c24-0aa8-fbd6e17ab5ba', '567af5c2-ecef-4ddb-9f48-8de5ad00d21b', 'definition-suite', 'Définition et notation d''une suite', 'Une suite numérique associe à chaque entier naturel un réel.', 1, false,
          'Une question demandant « calculer le terme de rang $k$ » ou « écrire les premiers termes » concerne la définition explicite.', 'Au BAC, on teste souvent la lecture d''une suite définie par une formule ou par récurrence, puis l''interprétation de sa variation.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 26–46'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '9978f599-36ae-480b-1be7-82586f1bd24e', '6d9c2cc5-c0ad-4c24-0aa8-fbd6e17ab5ba', 'lire-suite', 'Lire et interpréter une suite', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'f6a107e5-df64-4f2c-6614-fb95cd95aa4c', '6d9c2cc5-c0ad-4c24-0aa8-fbd6e17ab5ba', 'terminologie-suite', 'Utiliser la terminologie (terme, rang, indice)', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '4a7850b3-7e9a-430f-0117-ba5bd9f0de84', '6d9c2cc5-c0ad-4c24-0aa8-fbd6e17ab5ba', 'cours-principal', 'Définition et notation d''une suite', 'Une suite numérique associe à chaque entier naturel un réel.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 26–46'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '4a7850b3-7e9a-430f-0117-ba5bd9f0de84';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4a7850b3-7e9a-430f-0117-ba5bd9f0de84', 'heading', 1, '{"text":"Définition et notation d''une suite"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4a7850b3-7e9a-430f-0117-ba5bd9f0de84', 'explanation', 2, '{"text":"**Chapitre : SUITES RÉELLES**\n\nUne **suite numérique** $(u_n)$ est une fonction définie sur $\\mathbb{N}$ (ou à partir d''un certain rang) à valeurs dans $\\mathbb{R}$. Chaque terme $u_n$ correspond au rang $n$.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4a7850b3-7e9a-430f-0117-ba5bd9f0de84', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nOn peut voir une suite comme une liste ordonnée de nombres réels : $u_0, u_1, u_2, \\ldots$ L''indice $n$ indique la position du terme, pas sa valeur."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4a7850b3-7e9a-430f-0117-ba5bd9f0de84', 'explanation', 4, '{"text":"### Traitement formel\n\nUne suite $(u_n)_{n \\in \\mathbb{N}}$ est une application $n \\mapsto u_n$. On distingue le **terme général** $u_n$ et les **termes particuliers** $u_0, u_1, \\ldots$"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4a7850b3-7e9a-430f-0117-ba5bd9f0de84', 'formula', 5, '{"text":"u_n \\text{ : terme de rang } n","meaning":"Le terme général exprime la règle de calcul au rang n.","variables":"$n \\in \\mathbb{N}$ : rang ; $u_n \\in \\mathbb{R}$ : valeur au rang n.","conditions":"Le domaine de définition peut être $\\mathbb{N}$ ou $\\{n \\in \\mathbb{N} \\mid n \\geq n_0\\}$.","manipulation":"Pour calculer $u_k$, remplacer $n$ par $k$ dans l''expression de $u_n$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4a7850b3-7e9a-430f-0117-ba5bd9f0de84', 'interactive_graph', 6, '{"title":"Visualisation des premiers termes","config":{"vizType":"sequence_terms","defaultUn":"1/(n+1)","nMax":12},"annotations":["Observe la position de chaque terme sur l''axe.","Compare les rangs successifs."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4a7850b3-7e9a-430f-0117-ba5bd9f0de84', 'prediction', 7, '{"question":"Si $u_n = 2n + 1$, que vaut $u_3$ ?","hint":"Remplace $n$ par 3 dans la formule.","explanation":"$u_3 = 2 \\times 3 + 1 = 7$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4a7850b3-7e9a-430f-0117-ba5bd9f0de84', 'worked_example', 8, '{"title":"Calculer les premiers termes de $u_n = \\frac{n+1}{n+2}$","steps":["$u_0 = \\frac{1}{2}$","$u_1 = \\frac{2}{3}$","$u_2 = \\frac{3}{4}$","Les termes augmentent et semblent se rapprocher de 1."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4a7850b3-7e9a-430f-0117-ba5bd9f0de84', 'question', 9, '{"questionType":"numeric","question":"Pour $u_n = n^2 - 1$, calcule $u_4$.","explanation":"$u_4 = 16 - 1 = 15$.","answer":"15","tolerance":0.01}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4a7850b3-7e9a-430f-0117-ba5bd9f0de84', 'common_mistakes', 10, '{"mistakes":["Confondre l''indice $n$ et la valeur du terme.","Oublier le rang initial ($n=0$ ou $n=1$).","Utiliser une formule sans vérifier le domaine de définition."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4a7850b3-7e9a-430f-0117-ba5bd9f0de84', 'recognition_guide', 11, '{"recognition":"Une question demandant « calculer le terme de rang $k$ » ou « écrire les premiers termes » concerne la définition explicite.","bacApplication":"Au BAC, on teste souvent la lecture d''une suite définie par une formule ou par récurrence, puis l''interprétation de sa variation."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4a7850b3-7e9a-430f-0117-ba5bd9f0de84', 'summary', 12, '{"points":["Une suite associe un rang à une valeur réelle.","Le terme général $u_n$ permet de calculer tout terme.","Toujours identifier le rang initial."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4a7850b3-7e9a-430f-0117-ba5bd9f0de84', 'checkpoint', 13, '{"questionType":"true_false","question":"Vrai ou faux : une suite est une fonction $\\mathbb{N} \\to \\mathbb{R}$.","explanation":"Vrai : c''est la définition formelle d''une suite numérique.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4a7850b3-7e9a-430f-0117-ba5bd9f0de84', 'source_reference', 14, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 26–46","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '47bafd98-547c-4bca-7eec-3a2e7a9b1586', '567af5c2-ecef-4ddb-9f48-8de5ad00d21b', 'recurrence-explicite', 'Suite explicite et suite récurrente', 'Deux modes de définition fondamentaux.', 2, false,
          'Si l''énoncé donne $u_0$ et une relation entre $u_{n+1}$ et $u_n$, c''est une suite récurrente.', 'Les exercices BAC demandent souvent de calculer plusieurs termes, puis de conjecturer ou prouver une propriété (monotonie, borne, convergence).', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 26–46'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '25081b9a-c259-4b1b-e824-4545291f30f5', '47bafd98-547c-4bca-7eec-3a2e7a9b1586', 'passer-recurrence-explicite', 'Passer de la récurrence à une forme explicite (cas simples)', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'f6220c9a-13ea-4a05-2a6a-904b2a21cae7', '47bafd98-547c-4bca-7eec-3a2e7a9b1586', 'utiliser-relation-recurrence', 'Calculer des termes via la relation de récurrence', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'd8e0c51f-f26b-48d8-112d-fc3091b96514', '47bafd98-547c-4bca-7eec-3a2e7a9b1586', 'cours-principal', 'Suite explicite et suite récurrente', 'Deux modes de définition fondamentaux.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 26–46'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'd8e0c51f-f26b-48d8-112d-fc3091b96514';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8e0c51f-f26b-48d8-112d-fc3091b96514', 'heading', 1, '{"text":"Suite explicite et suite récurrente"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8e0c51f-f26b-48d8-112d-fc3091b96514', 'explanation', 2, '{"text":"**Chapitre : SUITES RÉELLES**\n\nUne suite peut être définie **directement** par $u_n = f(n)$ (forme explicite) ou **indirectement** par une relation entre termes consécutifs (récurrence).\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8e0c51f-f26b-48d8-112d-fc3091b96514', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nLa récurrence décrit « comment passer au terme suivant ». L''explicite donne « la valeur directement au rang n »."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8e0c51f-f26b-48d8-112d-fc3091b96514', 'explanation', 4, '{"text":"### Traitement formel\n\n**Explicite :** $u_n = f(n)$. **Récurrence :** $u_{n+1} = g(u_n)$ avec une condition initiale $u_0$ (ou $u_1$)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8e0c51f-f26b-48d8-112d-fc3091b96514', 'prediction', 5, '{"question":"Si $u_{n+1} = u_n + 2$ et $u_0 = 1$, que vaut $u_2$ ?","hint":"Calcule terme par terme à partir de $u_0$.","explanation":"$u_1 = 3$, $u_2 = 5$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8e0c51f-f26b-48d8-112d-fc3091b96514', 'worked_example', 6, '{"title":"Suite définie par $u_0 = 1$ et $u_{n+1} = 2u_n$","steps":["$u_0 = 1$","$u_1 = 2$","$u_2 = 4$","$u_3 = 8$ — on reconnaît une suite géométrique de raison 2."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8e0c51f-f26b-48d8-112d-fc3091b96514', 'question', 7, '{"questionType":"numeric","question":"Avec $u_0 = 5$ et $u_{n+1} = u_n - 1$, que vaut $u_3$ ?","explanation":"$u_1=4$, $u_2=3$, $u_3=2$.","answer":"2","tolerance":0.01}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8e0c51f-f26b-48d8-112d-fc3091b96514', 'common_mistakes', 8, '{"mistakes":["Oublier la condition initiale.","Appliquer la récurrence au mauvais indice.","Confondre $u_{n+1}$ et $u_n$ dans les calculs."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8e0c51f-f26b-48d8-112d-fc3091b96514', 'recognition_guide', 9, '{"recognition":"Si l''énoncé donne $u_0$ et une relation entre $u_{n+1}$ et $u_n$, c''est une suite récurrente.","bacApplication":"Les exercices BAC demandent souvent de calculer plusieurs termes, puis de conjecturer ou prouver une propriété (monotonie, borne, convergence)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8e0c51f-f26b-48d8-112d-fc3091b96514', 'summary', 10, '{"points":["Explicite : formule directe en $n$.","Récurrence : condition initiale + relation entre termes.","Toujours vérifier la cohérence des indices."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8e0c51f-f26b-48d8-112d-fc3091b96514', 'checkpoint', 11, '{"questionType":"true_false","question":"Une suite arithmétique peut-elle être définie par récurrence ?","explanation":"Oui : $u_{n+1} = u_n + r$ avec $u_0$ donné.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8e0c51f-f26b-48d8-112d-fc3091b96514', 'source_reference', 12, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 26–46","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        '45873402-a892-4a2d-8673-9cc632bbcf1b', 'da205346-67e5-4df4-b78f-7430cf61b7d1', 'suites-classiques', 'Suites arithmétiques et géométriques', 'Les deux familles de suites les plus fréquentes au lycée.', 2, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '955e5b6a-9c0c-4de1-ab5b-99d06fb042d2', '45873402-a892-4a2d-8673-9cc632bbcf1b', 'suite-arithmetique', 'Suite arithmétique', 'Suite où l''on ajoute une constante à chaque terme.', 1, false,
          'Différence constante entre termes consécutifs $\Rightarrow$ suite arithmétique.', 'Problèmes de croissance linéaire, sommes de termes, placement dans une progression.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 26–46'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '59706317-cb4f-4b10-eb33-6b0cbe053545', '955e5b6a-9c0c-4de1-ab5b-99d06fb042d2', 'identifier-arithmetique', 'Reconnaître une suite arithmétique', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'c49c2d7b-d02c-43ba-e8d1-47d5748e6cea', '955e5b6a-9c0c-4de1-ab5b-99d06fb042d2', 'calculer-terme-arithmetique', 'Calculer le terme général et une somme partielle', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '419d84d1-0dc0-4db5-ab01-b9e771856bd5', '955e5b6a-9c0c-4de1-ab5b-99d06fb042d2', 'cours-principal', 'Suite arithmétique', 'Suite où l''on ajoute une constante à chaque terme.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 26–46'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '419d84d1-0dc0-4db5-ab01-b9e771856bd5';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '419d84d1-0dc0-4db5-ab01-b9e771856bd5', 'heading', 1, '{"text":"Suite arithmétique"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '419d84d1-0dc0-4db5-ab01-b9e771856bd5', 'explanation', 2, '{"text":"**Chapitre : SUITES RÉELLES**\n\nUne suite arithmétique modélise une évolution **additive** constante (ex. augmentation fixe chaque année).\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '419d84d1-0dc0-4db5-ab01-b9e771856bd5', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nPasser d''un terme au suivant revient toujours à ajouter la même valeur $r$ (la raison)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '419d84d1-0dc0-4db5-ab01-b9e771856bd5', 'explanation', 4, '{"text":"### Traitement formel\n\n$(u_n)$ est arithmétique de **premier terme** $u_0$ et de **raison** $r$ si $u_{n+1} = u_n + r$ pour tout $n$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '419d84d1-0dc0-4db5-ab01-b9e771856bd5', 'formula', 5, '{"text":"u_n = u_0 + n r \\quad ; \\quad S_n = \\sum_{k=0}^{n} u_k = \\frac{(n+1)(u_0 + u_n)}{2}","meaning":"Le terme général est linéaire en $n$. La somme utilise la moyenne des extrémités.","variables":"$r$ : raison ; $u_0$ : premier terme ; $S_n$ : somme des $n+1$ premiers termes.","conditions":"La raison $r$ est constante pour tous les rangs.","manipulation":"Pour trouver $r$ : $r = u_{n+1} - u_n$. Pour $u_k$ : $u_k = u_0 + kr$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '419d84d1-0dc0-4db5-ab01-b9e771856bd5', 'interactive_graph', 6, '{"title":"Suite arithmétique — évolution linéaire","config":{"vizType":"arithmetic_sequence","u0":2,"r":3,"nMax":10},"annotations":[]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '419d84d1-0dc0-4db5-ab01-b9e771856bd5', 'prediction', 7, '{"question":"Si $u_0 = 4$ et $r = -2$, la suite est-elle croissante ?","hint":"Regarde le signe de $r$.","explanation":"Non : $r < 0$, la suite est décroissante."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '419d84d1-0dc0-4db5-ab01-b9e771856bd5', 'worked_example', 8, '{"title":"Somme des 10 premiers termes de $u_n = 3 + 2n$","steps":["Suite arithmétique : $u_0 = 3$, $r = 2$.","$u_9 = 3 + 18 = 21$.","$S_9 = \\frac{10 \\times (3 + 21)}{2} = 120$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '419d84d1-0dc0-4db5-ab01-b9e771856bd5', 'question', 9, '{"questionType":"numeric","question":"Suite arithmétique : $u_0 = 1$, $r = 5$. Calcule $u_4$.","explanation":"$u_4 = 1 + 4 \\times 5 = 21$.","answer":"21","tolerance":0.01}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '419d84d1-0dc0-4db5-ab01-b9e771856bd5', 'common_mistakes', 10, '{"mistakes":["Utiliser $u_n = u_0 \\cdot r^n$ (formule géométrique).","Oublier que $S_n$ compte $n+1$ termes si on part de $u_0$.","Confondre raison et premier terme."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '419d84d1-0dc0-4db5-ab01-b9e771856bd5', 'recognition_guide', 11, '{"recognition":"Différence constante entre termes consécutifs $\\Rightarrow$ suite arithmétique.","bacApplication":"Problèmes de croissance linéaire, sommes de termes, placement dans une progression."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '419d84d1-0dc0-4db5-ab01-b9e771856bd5', 'summary', 12, '{"points":["$u_{n+1} - u_n = r$ constant.","$u_n = u_0 + nr$.","Somme : moyenne × nombre de termes."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '419d84d1-0dc0-4db5-ab01-b9e771856bd5', 'checkpoint', 13, '{"questionType":"true_false","question":"Si $u_{n+1} - u_n = 3$ pour tout $n$, la suite est arithmétique de raison 3.","explanation":"Vrai : la différence entre termes consécutifs est constante.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '419d84d1-0dc0-4db5-ab01-b9e771856bd5', 'source_reference', 14, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 26–46","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '59b56cd1-967d-4e4f-b6e2-16ec04d51cde', '45873402-a892-4a2d-8673-9cc632bbcf1b', 'suite-geometrique', 'Suite géométrique', 'Suite où l''on multiplie par une constante à chaque terme.', 2, false,
          'Quotient constant $\frac{u_{n+1}}{u_n} = q$ $\Rightarrow$ suite géométrique.', 'Modèles de population, capitalisation, suites convergentes vers 0 si $|q| < 1$.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 26–46'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'f5fd1f22-6331-40f2-c857-7c418dc80324', '59b56cd1-967d-4e4f-b6e2-16ec04d51cde', 'identifier-geometrique', 'Reconnaître une suite géométrique', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '917b59d3-ecb2-481b-72d9-565f664cbb42', '59b56cd1-967d-4e4f-b6e2-16ec04d51cde', 'calculer-terme-geometrique', 'Calculer terme général et somme finie', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '034c6601-3364-47c1-e164-636ace991758', '59b56cd1-967d-4e4f-b6e2-16ec04d51cde', 'cours-principal', 'Suite géométrique', 'Suite où l''on multiplie par une constante à chaque terme.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 26–46'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '034c6601-3364-47c1-e164-636ace991758';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '034c6601-3364-47c1-e164-636ace991758', 'heading', 1, '{"text":"Suite géométrique"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '034c6601-3364-47c1-e164-636ace991758', 'explanation', 2, '{"text":"**Chapitre : SUITES RÉELLES**\n\nUne suite géométrique modélise une évolution **multiplicative** (ex. intérêts composés, décroissance radioactive simplifiée).\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '034c6601-3364-47c1-e164-636ace991758', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nChaque terme s''obtient en multipliant le précédent par la même constante $q \\neq 0$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '034c6601-3364-47c1-e164-636ace991758', 'explanation', 4, '{"text":"### Traitement formel\n\n$(u_n)$ est géométrique de premier terme $u_0$ et de raison $q$ si $u_{n+1} = q \\cdot u_n$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '034c6601-3364-47c1-e164-636ace991758', 'formula', 5, '{"text":"u_n = u_0 \\cdot q^n \\quad ; \\quad S_n = u_0 \\frac{1 - q^{n+1}}{1 - q} \\ (q \\neq 1)","meaning":"Croissance ou décroissance exponentielle discrète.","variables":"$q$ : raison ; $u_0$ : premier terme.","conditions":"$q \\neq 0$. Cas $q = 1$ : suite constante.","manipulation":"$q = \\frac{u_{n+1}}{u_n}$ (si $u_n \\neq 0$)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '034c6601-3364-47c1-e164-636ace991758', 'interactive_graph', 6, '{"title":"Suite géométrique — effet de la raison q","config":{"vizType":"geometric_sequence","u0":1,"q":1.5,"nMax":10},"annotations":[]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '034c6601-3364-47c1-e164-636ace991758', 'prediction', 7, '{"question":"Si $0 < q < 1$, que deviennent les termes quand $n$ augmente ?","hint":"Multiplier par un nombre entre 0 et 1.","explanation":"Les termes diminuent en valeur absolue et tendent vers 0."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '034c6601-3364-47c1-e164-636ace991758', 'worked_example', 8, '{"title":"Capital : $C_0 = 1000$, $C_{n+1} = 1.05 \\, C_n$","steps":["Suite géométrique de raison $q = 1.05$.","$C_n = 1000 \\times (1.05)^n$.","Modélise 5 % d''intérêt composé par période."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '034c6601-3364-47c1-e164-636ace991758', 'question', 9, '{"questionType":"numeric","question":"$u_0 = 2$, $q = 3$. Calcule $u_3$.","explanation":"$u_3 = 2 \\times 3^3 = 54$.","answer":"54","tolerance":0.01}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '034c6601-3364-47c1-e164-636ace991758', 'common_mistakes', 10, '{"mistakes":["Additionner au lieu de multiplier (confusion arithmétique/géométrique).","Utiliser $q^n$ sans le premier terme.","Oublier que $q$ doit être non nul."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '034c6601-3364-47c1-e164-636ace991758', 'recognition_guide', 11, '{"recognition":"Quotient constant $\\frac{u_{n+1}}{u_n} = q$ $\\Rightarrow$ suite géométrique.","bacApplication":"Modèles de population, capitalisation, suites convergentes vers 0 si $|q| < 1$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '034c6601-3364-47c1-e164-636ace991758', 'summary', 12, '{"points":["$u_{n+1}/u_n = q$ constant.","$u_n = u_0 q^n$.","Somme finie avec formule du $q \\neq 1$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '034c6601-3364-47c1-e164-636ace991758', 'checkpoint', 13, '{"questionType":"true_false","question":"Une suite géométrique de raison $q = 1$ est constante.","explanation":"Vrai : tous les termes sont égaux à $u_0$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '034c6601-3364-47c1-e164-636ace991758', 'source_reference', 14, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 26–46","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        '5986bf94-59a2-496a-7342-b687e7db96b2', 'da205346-67e5-4df4-b78f-7430cf61b7d1', 'monotonie-convergence', 'Monotonie, bornes et convergence', 'Outils pour étudier le comportement asymptotique d''une suite.', 3, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '0f809554-019f-4f26-7fbe-cea3f1b5e42a', '5986bf94-59a2-496a-7342-b687e7db96b2', 'monotonie-borne', 'Monotonie et bornes', 'Caractériser la variation et l''encadrement d''une suite.', 1, false,
          'Demande de « montrer que $(u_n)$ est croissante/majorée » → étude de monotonie et bornes.', 'Démonstrations de convergence par encadrement ou théorème monotone.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 26–46'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '62107c1c-e125-4b78-d79b-38002068b384', '0f809554-019f-4f26-7fbe-cea3f1b5e42a', 'etudier-monotonie', 'Étudier la monotonie d''une suite', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'ba22b8ac-2c0b-4b24-8135-eb2296997a93', '0f809554-019f-4f26-7fbe-cea3f1b5e42a', 'maj-minor', 'Majorer et minorer une suite', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '544491c6-f515-4bce-3e20-7afd0c8d7f1f', '0f809554-019f-4f26-7fbe-cea3f1b5e42a', 'cours-principal', 'Monotonie et bornes', 'Caractériser la variation et l''encadrement d''une suite.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 26–46'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '544491c6-f515-4bce-3e20-7afd0c8d7f1f';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '544491c6-f515-4bce-3e20-7afd0c8d7f1f', 'heading', 1, '{"text":"Monotonie et bornes"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '544491c6-f515-4bce-3e20-7afd0c8d7f1f', 'explanation', 2, '{"text":"**Chapitre : SUITES RÉELLES**\n\nLa **monotonie** (croissante/décroissante) et les **bornes** permettent de comprendre et parfois prouver la convergence.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '544491c6-f515-4bce-3e20-7afd0c8d7f1f', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nUne suite croissante « monte » ; décroissante « descend ». Majorée = ne dépasse pas un plafond ; minorée = reste au-dessus d''un plancher."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '544491c6-f515-4bce-3e20-7afd0c8d7f1f', 'explanation', 4, '{"text":"### Traitement formel\n\nCroissante : $u_{n+1} \\geq u_n$. Majorée : $\\exists M, \\forall n, u_n \\leq M$. Minorée : $\\exists m, \\forall n, u_n \\geq m$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '544491c6-f515-4bce-3e20-7afd0c8d7f1f', 'prediction', 5, '{"question":"Si $(u_n)$ est croissante et majorée, que peut-on conclure ?","hint":"Pense au théorème de convergence monotone.","explanation":"Elle est convergente (théorème fondamental)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '544491c6-f515-4bce-3e20-7afd0c8d7f1f', 'worked_example', 6, '{"title":"Monotonie de $u_n = \\frac{2n+1}{n+2}$","steps":["Étudier $u_{n+1} - u_n$ ou la fonction associée $f(x) = \\frac{2x+1}{x+2}$.","$f''(x) > 0$ pour $x \\geq 0$ : suite croissante.","Majorée par 2 (ex. : $u_n < 2$ pour tout $n$)."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '544491c6-f515-4bce-3e20-7afd0c8d7f1f', 'question', 7, '{"questionType":"true_false","question":"Vrai ou faux : toute suite croissante est convergente.","explanation":"Faux : $u_n = n$ est croissante mais diverge vers $+\\infty$.","answer":false}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '544491c6-f515-4bce-3e20-7afd0c8d7f1f', 'common_mistakes', 8, '{"mistakes":["Confondre croissante et convergente.","Oublier de vérifier les deux conditions du théorème monotone.","Erreur de signe dans $u_{n+1} - u_n$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '544491c6-f515-4bce-3e20-7afd0c8d7f1f', 'recognition_guide', 9, '{"recognition":"Demande de « montrer que $(u_n)$ est croissante/majorée » → étude de monotonie et bornes.","bacApplication":"Démonstrations de convergence par encadrement ou théorème monotone."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '544491c6-f515-4bce-3e20-7afd0c8d7f1f', 'summary', 10, '{"points":["Monotonie : compare $u_{n+1}$ et $u_n$.","Bornes : encadrements explicites.","Monotone + bornée $\\Rightarrow$ convergente."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '544491c6-f515-4bce-3e20-7afd0c8d7f1f', 'checkpoint', 11, '{"questionType":"true_false","question":"Une suite décroissante et minorée est convergente.","explanation":"Vrai : théorème de la limite monotone.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '544491c6-f515-4bce-3e20-7afd0c8d7f1f', 'source_reference', 12, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 26–46","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'd5834678-7f3a-4c21-1529-54fdf4a387b7', '5986bf94-59a2-496a-7342-b687e7db96b2', 'convergence-limite', 'Convergence et limite d''une suite', 'Définir et calculer la limite finie ou infinie.', 2, false,
          'Limite de suite rationnelle en $n$ → factoriser par le plus haut degré.', 'Calcul de limites, théorèmes de comparaison, suites adjacentes.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 26–46'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'e23887b2-0276-49d7-81ab-1513f6356fe8', 'd5834678-7f3a-4c21-1529-54fdf4a387b7', 'calculer-limite-suite', 'Calculer une limite de suite', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '90fe205c-027b-493c-7f43-e4a7dbd98f5a', 'd5834678-7f3a-4c21-1529-54fdf4a387b7', 'theoreme-convergence', 'Appliquer les théorèmes de convergence', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '270a4bf8-da32-42bb-769e-480acd081160', 'd5834678-7f3a-4c21-1529-54fdf4a387b7', 'cours-principal', 'Convergence et limite d''une suite', 'Définir et calculer la limite finie ou infinie.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 26–46'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '270a4bf8-da32-42bb-769e-480acd081160';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '270a4bf8-da32-42bb-769e-480acd081160', 'heading', 1, '{"text":"Convergence et limite d''une suite"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '270a4bf8-da32-42bb-769e-480acd081160', 'explanation', 2, '{"text":"**Chapitre : SUITES RÉELLES**\n\nUne suite **converge** vers $L$ si ses termes se rapprochent de $L$ quand $n$ devient très grand.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '270a4bf8-da32-42bb-769e-480acd081160', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nLa limite décrit le comportement « à l''infini » de la suite — ce qui se passe quand $n \\to +\\infty$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '270a4bf8-da32-42bb-769e-480acd081160', 'explanation', 4, '{"text":"### Traitement formel\n\n$\\lim_{n \\to +\\infty} u_n = L$ signifie : pour tout $\\varepsilon > 0$, il existe $N$ tel que $n \\geq N \\Rightarrow |u_n - L| < \\varepsilon$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '270a4bf8-da32-42bb-769e-480acd081160', 'formula', 5, '{"text":"\\lim_{n \\to +\\infty} \\frac{1}{n} = 0 \\quad ; \\quad \\lim_{n \\to +\\infty} q^n = 0 \\ (|q| < 1)","meaning":"Limites de référence fréquentes au BAC.","variables":"$L$ : limite finie ; $q$ : raison d''une suite géométrique.","conditions":"Les limites usuelles s''appliquent aux formes indéterminées après factorisation ou comparaison.","manipulation":"Factoriser le terme dominant au numérateur et dénominateur pour les fractions rationnelles."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '270a4bf8-da32-42bb-769e-480acd081160', 'interactive_graph', 6, '{"title":"Convergence vers une limite","config":{"vizType":"sequence_limit","formula":"1/(1+0.5*n)","limit":0},"annotations":[]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '270a4bf8-da32-42bb-769e-480acd081160', 'prediction', 7, '{"question":"Que vaut $\\lim_{n \\to +\\infty} \\frac{3n+1}{n+2}$ ?","hint":"Divise numérateur et dénominateur par $n$.","explanation":"Limite = 3 (termes dominants)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '270a4bf8-da32-42bb-769e-480acd081160', 'worked_example', 8, '{"title":"Limite de $u_n = \\frac{n^2 + 1}{2n^2 - 3}$","steps":["Diviser par $n^2$ : $u_n = \\frac{1 + 1/n^2}{2 - 3/n^2}$.","Quand $n \\to +\\infty$, numérateur $\\to 1$, dénominateur $\\to 2$.","Donc $\\lim u_n = \\frac{1}{2}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '270a4bf8-da32-42bb-769e-480acd081160', 'question', 9, '{"questionType":"numeric","question":"$\\lim_{n \\to +\\infty} \\frac{5n}{n+1}$ = ?","explanation":"Limite du quotient des coefficients dominants : 5.","answer":"5","tolerance":0.01}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '270a4bf8-da32-42bb-769e-480acd081160', 'common_mistakes', 10, '{"mistakes":["Substituer $n = +\\infty$ comme une valeur.","Oublier le terme dominant.","Conclure sans justification (théorème de comparaison mal appliqué)."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '270a4bf8-da32-42bb-769e-480acd081160', 'recognition_guide', 11, '{"recognition":"Limite de suite rationnelle en $n$ → factoriser par le plus haut degré.","bacApplication":"Calcul de limites, théorèmes de comparaison, suites adjacentes."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '270a4bf8-da32-42bb-769e-480acd081160', 'summary', 12, '{"points":["Limite finie : termes proches de $L$.","Fractions rationnelles : terme dominant.","Théorèmes : monotone, comparaison, gendarmes."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '270a4bf8-da32-42bb-769e-480acd081160', 'checkpoint', 13, '{"questionType":"true_false","question":"$\\lim_{n \\to +\\infty} \\frac{1}{n^k} = 0$ pour $k > 0$.","explanation":"Vrai : limite usuelle fondamentale.","answer":true}', false, 'approved'
            );
BEGIN;
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '270a4bf8-da32-42bb-769e-480acd081160', 'source_reference', 14, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 26–46","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        '79feb82f-d6c6-4be3-b277-9ec38b82e65f', 'da205346-67e5-4df4-b78f-7430cf61b7d1', 'operations-limites', 'Opérations sur les limites', 'Somme, produit et quotient de suites convergentes — tableaux du manuel.', 4, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '724e04b9-1b24-4797-d73f-4a654a168255', '79feb82f-d6c6-4be3-b277-9ec38b82e65f', 'operations-limites-suites', 'Opérations sur les limites de suites', 'Combiner les limites de deux suites (somme, produit, quotient).', 1, false,
          'Deux suites avec limites connues → chercher somme/produit/quotient et vérifier indétermination.', 'Questions combinant suites et calcul de limites — souvent une étape intermédiaire.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 26–46'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '58228c33-e35d-488e-49d7-17d1d2c8a07a', '724e04b9-1b24-4797-d73f-4a654a168255', 'appliquer-tableau-limites', 'Utiliser les tableaux d''opérations sur les limites', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '68e38685-d710-43a7-e886-67583ff10c6e', '724e04b9-1b24-4797-d73f-4a654a168255', 'lever-indetermination-suite', 'Lever une forme indéterminée simple sur une suite', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '9d3a8cac-d49a-4ce2-af7f-15409a329f15', '724e04b9-1b24-4797-d73f-4a654a168255', 'cours-principal', 'Opérations sur les limites de suites', 'Combiner les limites de deux suites (somme, produit, quotient).', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 26–46'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '9d3a8cac-d49a-4ce2-af7f-15409a329f15';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '9d3a8cac-d49a-4ce2-af7f-15409a329f15', 'heading', 1, '{"text":"Opérations sur les limites de suites"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '9d3a8cac-d49a-4ce2-af7f-15409a329f15', 'explanation', 2, '{"text":"**Chapitre : SUITES RÉELLES**\n\nQuand $\\lim u_n = L$ et $\\lim v_n = L''$, on peut parfois déduire la limite de $u_n + v_n$, $u_n v_n$ ou $\\frac{u_n}{v_n}$ — sauf **formes indéterminées**.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '9d3a8cac-d49a-4ce2-af7f-15409a329f15', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nLes opérations sur les limites généralisent l''intuition « si deux quantités tendent vers des valeurs finies, leur somme/produit tend vers… » avec des exceptions."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '9d3a8cac-d49a-4ce2-af7f-15409a329f15', 'explanation', 4, '{"text":"### Traitement formel\n\nSi $\\lim u_n = L$ et $\\lim v_n = L''$ (finies), alors sous réserve de non-indétermination : $\\lim(u_n+v_n)=L+L''$, $\\lim(u_n v_n)=LL''$, $\\lim\\frac{u_n}{v_n}=\\frac{L}{L''}$ si $L''\\neq 0$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '9d3a8cac-d49a-4ce2-af7f-15409a329f15', 'formula', 5, '{"text":"\\lim(u_n+v_n)=L+L'' \\quad ; \\quad \\lim(u_n v_n)=LL'' \\quad ; \\quad \\lim\\frac{u_n}{v_n}=\\frac{L}{L''}\\ (L''\\neq 0)","meaning":"Règles valides uniquement hors formes indéterminées ($\\infty-\\infty$, $\\frac{\\infty}{\\infty}$, etc.).","variables":"$L, L''$ : limites finies des suites.","conditions":"Formes indéterminées → factoriser, comparer ou encadrer (théorème des gendarmes).","manipulation":"Identifier d''abord les limites individuelles, puis vérifier le cas du tableau."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '9d3a8cac-d49a-4ce2-af7f-15409a329f15', 'prediction', 6, '{"question":"Si $\\lim u_n = 2$ et $\\lim v_n = +\\infty$, que vaut $\\lim(u_n + v_n)$ ?","hint":"Somme finie + infinie.","explanation":"$+\\infty$ (pas une forme indéterminée ici)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '9d3a8cac-d49a-4ce2-af7f-15409a329f15', 'worked_example', 7, '{"title":"Limite de $w_n = u_n + v_n$ avec $\\lim u_n = 1$ et $\\lim v_n = 3$","steps":["Les deux limites sont finies.","Pas d''indétermination pour la somme.","$\\lim w_n = 1 + 3 = 4$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '9d3a8cac-d49a-4ce2-af7f-15409a329f15', 'question', 8, '{"questionType":"numeric","question":"$\\lim u_n = 5$, $\\lim v_n = 0$. Que vaut $\\lim(u_n \\cdot v_n)$ ?","explanation":"Produit d''une limite finie et de 0 : la limite du produit est 0.","answer":"0","tolerance":0.01}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '9d3a8cac-d49a-4ce2-af7f-15409a329f15', 'common_mistakes', 9, '{"mistakes":["Appliquer le tableau sans vérifier les formes indéterminées.","Confondre $\\lim\\frac{u_n}{v_n}$ quand $\\lim v_n = 0$.","Oublier le théorème de comparaison quand le tableau ne conclut pas."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '9d3a8cac-d49a-4ce2-af7f-15409a329f15', 'recognition_guide', 10, '{"recognition":"Deux suites avec limites connues → chercher somme/produit/quotient et vérifier indétermination.","bacApplication":"Questions combinant suites et calcul de limites — souvent une étape intermédiaire."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '9d3a8cac-d49a-4ce2-af7f-15409a329f15', 'summary', 11, '{"points":["Vérifier limites finies ou infinies.","Tableaux d''opérations.","Indétermination → autre méthode."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '9d3a8cac-d49a-4ce2-af7f-15409a329f15', 'checkpoint', 12, '{"questionType":"true_false","question":"Si $\\lim u_n = +\\infty$ et $\\lim v_n = +\\infty$, $\\lim(u_n - v_n)$ est toujours définie.","explanation":"Faux : $\\infty - \\infty$ est une forme indéterminée.","answer":false}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '9d3a8cac-d49a-4ce2-af7f-15409a329f15', 'source_reference', 13, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 26–46","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        'bd40e929-dd45-46b0-5717-088e1f8583c0', 'da205346-67e5-4df4-b78f-7430cf61b7d1', 'suites-et-fonctions', 'Suites et fonctions', 'Relier le comportement d''une suite $u_n = f(n)$ à la limite de $f$ en $+\infty$.', 5, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '3b2bf1a0-83be-44c3-1140-6966f4221477', 'bd40e929-dd45-46b0-5717-088e1f8583c0', 'lien-suite-fonction', 'Passage suite → fonction', 'Utiliser la limite d''une fonction pour étudier une suite.', 1, false,
          'Suite définie par une expression en $n$ identique à une fonction $f$ → passer à la limite de $f$.', 'Étude de limites de suites via fonctions rationnelles ou usuelles.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 26–46'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '5b78b1b5-9e24-45f5-24fb-0fb3e581f93d', '3b2bf1a0-83be-44c3-1140-6966f4221477', 'relier-suite-fonction', 'Relier $u_n = f(n)$ à $\lim_{x\to+\infty} f(x)$', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '603db3f8-c842-474e-a990-efe18b718b93', '3b2bf1a0-83be-44c3-1140-6966f4221477', 'interpreter-graphique-suite', 'Interpréter graphiquement une suite via sa fonction associée', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'a2a53e3e-2898-410b-3e2d-b844d33b2b73', '3b2bf1a0-83be-44c3-1140-6966f4221477', 'cours-principal', 'Passage suite → fonction', 'Utiliser la limite d''une fonction pour étudier une suite.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 26–46'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'a2a53e3e-2898-410b-3e2d-b844d33b2b73';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a2a53e3e-2898-410b-3e2d-b844d33b2b73', 'heading', 1, '{"text":"Passage suite → fonction"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a2a53e3e-2898-410b-3e2d-b844d33b2b73', 'explanation', 2, '{"text":"**Chapitre : SUITES RÉELLES**\n\nSi $u_n = f(n)$ pour $n \\in \\mathbb{N}$, le comportement de la suite est lié à celui de $f$ sur $[0, +\\infty[$ — outil central au BAC.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a2a53e3e-2898-410b-3e2d-b844d33b2b73', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nLes termes de la suite sont des **valeurs discrètes** de la fonction aux entiers ; la courbe de $f$ aide à visualiser la tendance."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a2a53e3e-2898-410b-3e2d-b844d33b2b73', 'explanation', 4, '{"text":"### Traitement formel\n\nSi $f$ est définie sur $[a, +\\infty[$ et $u_n = f(n)$, alors sous hypothèses usuelles du programme : $\\lim_{n\\to+\\infty} u_n = \\lim_{x\\to+\\infty} f(x)$ lorsque cette dernière existe."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a2a53e3e-2898-410b-3e2d-b844d33b2b73', 'interactive_graph', 5, '{"title":"Suite et fonction associée","config":{"vizType":"sequence_terms","defaultUn":"1/(n+1)","nMax":15},"annotations":["Points $(n, u_n)$ sur la courbe de $f$.","La suite suit la tendance de $f$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a2a53e3e-2898-410b-3e2d-b844d33b2b73', 'prediction', 6, '{"question":"Si $f(x) = \\frac{1}{x+1}$ et $u_n = f(n)$, que vaut $\\lim u_n$ ?","hint":"Calcule $\\lim_{x\\to+\\infty} f(x)$.","explanation":"$\\lim u_n = 0$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a2a53e3e-2898-410b-3e2d-b844d33b2b73', 'worked_example', 7, '{"title":"$u_n = \\frac{2n+1}{n+3}$ et $f(x) = \\frac{2x+1}{x+3}$","steps":["$u_n = f(n)$ pour tout $n \\in \\mathbb{N}$.","$\\lim_{x\\to+\\infty} f(x) = 2$ (termes dominants).","Donc $\\lim_{n\\to+\\infty} u_n = 2$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a2a53e3e-2898-410b-3e2d-b844d33b2b73', 'question', 8, '{"questionType":"true_false","question":"$f(x)=e^{-x}$ et $u_n=f(n)$. $\\lim u_n$ vaut 0.","explanation":"Vrai : $e^{-n}\\to 0$ quand $n\\to+\\infty$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a2a53e3e-2898-410b-3e2d-b844d33b2b73', 'common_mistakes', 9, '{"mistakes":["Appliquer le lien sans vérifier que $u_n = f(n)$.","Confondre limite en $+\\infty$ et valeur en un point fini.","Oublier que la suite ne voit que les entiers."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a2a53e3e-2898-410b-3e2d-b844d33b2b73', 'recognition_guide', 10, '{"recognition":"Suite définie par une expression en $n$ identique à une fonction $f$ → passer à la limite de $f$.","bacApplication":"Étude de limites de suites via fonctions rationnelles ou usuelles."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a2a53e3e-2898-410b-3e2d-b844d33b2b73', 'summary', 11, '{"points":["Modéliser $u_n$ comme $f(n)$.","Limite de $f$ en $+\\infty$ si elle existe.","Graphique : points sur la courbe."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a2a53e3e-2898-410b-3e2d-b844d33b2b73', 'checkpoint', 12, '{"questionType":"true_false","question":"Si $\\lim_{x\\to+\\infty} f(x) = L$, alors $\\lim_{n\\to+\\infty} f(n) = L$ (dans les cas du programme).","explanation":"Vrai : principe fondamental « suites et fonctions » du manuel.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a2a53e3e-2898-410b-3e2d-b844d33b2b73', 'source_reference', 13, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 26–46","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO chapters (id, subject_id, slug, name, description, sort_order, is_demo) VALUES (
      '59ca4453-2de4-4a8d-1e78-d2e58d189cd6', 'e96aac84-78d2-4f65-0455-4ca28491978b', 'limites-fonctions', 'LIMITES DE FONCTIONS', 'Comprendre et calculer les limites d''une fonction en un point ou à l''infini, avec les opérations et formes indéterminées.

Référence : Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie), Manuel officiel, pp. 47–64.', 2, false
    ) ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false;
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        '9d0df951-0c87-4de4-3728-eafa5c3952f3', '59ca4453-2de4-4a8d-1e78-d2e58d189cd6', 'notion-limite-fonction', 'Notion de limite et limites usuelles', 'Interpréter graphiquement et calculer les limites en un point et à l''infini.', 1, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '9840006c-ee85-4917-e78d-510b8a793467', '9d0df951-0c87-4de4-3728-eafa5c3952f3', 'limite-point', 'Limite d''une fonction en un point', 'Comportement de $f(x)$ quand $x$ se rapproche d''une valeur finie $a$.', 1, false,
          'Fraction rationnelle avec dénominateur nul en $a$ → factoriser numérateur et dénominateur.', 'Au BAC, les limites en un point servent à lever des indéterminations et à préparer l''étude de continuité et de dérivabilité.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 47–64'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '8138a6d8-a794-4483-d917-6e7ab68855c6', '9840006c-ee85-4917-e78d-510b8a793467', 'interpreter-limite-point', 'Interpréter une limite en un point sur un graphique', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '5584c1b0-c46a-4a48-2e6a-8a5b218ec49a', '9840006c-ee85-4917-e78d-510b8a793467', 'calculer-limite-point', 'Calculer une limite en un point par substitution ou factorisation', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '99eee1ef-74ca-4825-871a-ee31b3458897', '9840006c-ee85-4917-e78d-510b8a793467', 'cours-principal', 'Limite d''une fonction en un point', 'Comportement de $f(x)$ quand $x$ se rapproche d''une valeur finie $a$.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 47–64'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '99eee1ef-74ca-4825-871a-ee31b3458897';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '99eee1ef-74ca-4825-871a-ee31b3458897', 'heading', 1, '{"text":"Limite d''une fonction en un point"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '99eee1ef-74ca-4825-871a-ee31b3458897', 'explanation', 2, '{"text":"**Chapitre : LIMITES DE FONCTIONS**\n\nLa **limite en $a$** décrit la valeur vers laquelle $f(x)$ tend lorsque $x$ s''approche de $a$ **sans forcément prendre la valeur $a$**. C''est l''outil central pour étudier les fonctions au BAC.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '99eee1ef-74ca-4825-871a-ee31b3458897', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nOn observe le comportement de $f$ près de $a$ : les ordonnées se rapprochent d''un nombre $L$, ou divergent vers $+\\infty$ ou $-\\infty$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '99eee1ef-74ca-4825-871a-ee31b3458897', 'explanation', 4, '{"text":"### Traitement formel\n\n$\\lim_{x \\to a} f(x) = L$ signifie : pour tout $\\varepsilon > 0$, il existe $\\delta > 0$ tel que $0 < |x - a| < \\delta \\Rightarrow |f(x) - L| < \\varepsilon$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '99eee1ef-74ca-4825-871a-ee31b3458897', 'formula', 5, '{"text":"\\lim_{x \\to a} f(x) = L \\quad ; \\quad \\lim_{x \\to a} \\frac{x^2 - a^2}{x - a} = 2a","meaning":"La limite peut exister même si $f(a)$ n''est pas définie ; la factorisation lève parfois une indétermination.","variables":"$a$ : point visé ; $L$ : limite finie ; $f(a)$ : peut être absente ou différente de $L$.","conditions":"On distingue limite à gauche $f(a^-)$ et limite à droite $f(a^+)$ ; elles doivent coïncider pour que la limite existe.","manipulation":"Factoriser, simplifier les fractions rationnelles, utiliser les limites usuelles ($\\sin x / x$, etc.)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '99eee1ef-74ca-4825-871a-ee31b3458897', 'interactive_graph', 6, '{"title":"Approche d''une limite finie","config":{"vizType":"limit_approach","formula":"(x^2-4)/(x-2)","point":2,"limit":4},"annotations":["Observe les ordonnées quand $x \\to 2$.","La trou en $x = 2$ n''empêche pas la limite."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '99eee1ef-74ca-4825-871a-ee31b3458897', 'prediction', 7, '{"question":"Si $\\lim_{x \\to 1} f(x) = 3$ mais $f(1)$ n''est pas défini, que peut-on dire de $f$ en $1$ ?","hint":"La limite ne dépend pas de la valeur en $a$.","explanation":"La limite existe et vaut 3 ; seule la valeur en $a$ manque (prolongement possible)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '99eee1ef-74ca-4825-871a-ee31b3458897', 'worked_example', 8, '{"title":"Calculer $\\lim_{x \\to 3} \\frac{x^2 - 9}{x - 3}$","steps":["Forme indéterminée $\\frac{0}{0}$ en $x = 3$.","Factoriser : $\\frac{(x-3)(x+3)}{x-3} = x + 3$ pour $x \\neq 3$.","Donc la limite vaut $3 + 3 = 6$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '99eee1ef-74ca-4825-871a-ee31b3458897', 'question', 9, '{"questionType":"numeric","question":"$\\lim_{x \\to 2} \\frac{x^2 - 4}{x - 2}$ = ?","explanation":"Après simplification $x + 2$, on obtient $4$ en $x = 2$.","answer":"4","tolerance":0.01}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '99eee1ef-74ca-4825-871a-ee31b3458897', 'common_mistakes', 10, '{"mistakes":["Confondre $f(a)$ et $\\lim_{x \\to a} f(x)$.","Conclure « limite n''existe pas » sans étudier les limites à gauche et à droite.","Simplifier avant de vérifier la forme indéterminée."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '99eee1ef-74ca-4825-871a-ee31b3458897', 'recognition_guide', 11, '{"recognition":"Fraction rationnelle avec dénominateur nul en $a$ → factoriser numérateur et dénominateur.","bacApplication":"Au BAC, les limites en un point servent à lever des indéterminations et à préparer l''étude de continuité et de dérivabilité."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '99eee1ef-74ca-4825-871a-ee31b3458897', 'summary', 12, '{"points":["La limite décrit le comportement local près de $a$.","Elle peut exister sans que $f(a)$ soit définie.","Comparer $f(a^-)$ et $f(a^+)$ est indispensable aux points critiques."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '99eee1ef-74ca-4825-871a-ee31b3458897', 'checkpoint', 13, '{"questionType":"true_false","question":"Si $f(2) = 5$ et $\\lim_{x \\to 2} f(x) = 3$, alors $f$ est continue en 2.","explanation":"Faux : continuité exige $\\lim_{x \\to 2} f(x) = f(2)$.","answer":false}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '99eee1ef-74ca-4825-871a-ee31b3458897', 'source_reference', 14, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 47–64","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '2d1cc9da-f512-4d6e-b5c7-30a500a2cc89', '9d0df951-0c87-4de4-3728-eafa5c3952f3', 'limite-infini', 'Limite d''une fonction à l''infini', 'Comportement asymptotique quand $x \to +\infty$ ou $x \to -\infty$.', 2, false,
          'Fonction rationnelle en $+\infty$ → comparer degrés ou factoriser par $x^n$.', 'Les limites à l''infini permettent de déterminer asymptotes horizontales et obliques dans l''étude de fonctions.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 47–64'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '3894c903-55aa-477c-ba75-d2733bfcb475', '2d1cc9da-f512-4d6e-b5c7-30a500a2cc89', 'calculer-limite-infini', 'Calculer une limite à l''infini d''une fonction rationnelle', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'eac632ce-a021-41bb-55eb-b2bccc938983', '2d1cc9da-f512-4d6e-b5c7-30a500a2cc89', 'comparer-croissances', 'Comparer les croissances (polynôme, exponentielle, logarithme)', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'ebbe36e5-397f-4b7c-6ae8-9024a5fc299a', '2d1cc9da-f512-4d6e-b5c7-30a500a2cc89', 'cours-principal', 'Limite d''une fonction à l''infini', 'Comportement asymptotique quand $x \to +\infty$ ou $x \to -\infty$.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 47–64'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'ebbe36e5-397f-4b7c-6ae8-9024a5fc299a';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ebbe36e5-397f-4b7c-6ae8-9024a5fc299a', 'heading', 1, '{"text":"Limite d''une fonction à l''infini"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ebbe36e5-397f-4b7c-6ae8-9024a5fc299a', 'explanation', 2, '{"text":"**Chapitre : LIMITES DE FONCTIONS**\n\nÀ l''infini, on étudie la **branche infinie** de la courbe : horizontale, oblique ou parabolique selon le degré et la nature de $f$.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ebbe36e5-397f-4b7c-6ae8-9024a5fc299a', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nQuand $x$ devient très grand, seul le **terme dominant** (plus haut degré, ou fonction la plus rapide) gouverne le comportement."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ebbe36e5-397f-4b7c-6ae8-9024a5fc299a', 'explanation', 4, '{"text":"### Traitement formel\n\nPour une fraction rationnelle $\\frac{P(x)}{Q(x)}$, comparer les degrés de $P$ et $Q$ donne la limite en $\\pm\\infty$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ebbe36e5-397f-4b7c-6ae8-9024a5fc299a', 'formula', 5, '{"text":"\\lim_{x \\to +\\infty} \\frac{a_n x^n + \\cdots}{b_m x^m + \\cdots} = \\begin{cases} 0 & n < m \\\\ \\frac{a_n}{b_m} & n = m \\\\ \\pm\\infty & n > m \\end{cases}","meaning":"Le degré dominant détermine la limite à l''infini.","variables":"$n, m$ : degrés ; $a_n, b_m$ : coefficients dominants.","conditions":"Pour les fonctions usuelles : $\\lim_{x \\to +\\infty} e^x = +\\infty$, $\\lim_{x \\to +\\infty} \\ln x = +\\infty$ (sur $]0,+\\infty[$).","manipulation":"Factoriser par le terme de plus haut degré au numérateur et au dénominateur."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ebbe36e5-397f-4b7c-6ae8-9024a5fc299a', 'interactive_graph', 6, '{"title":"Limite à l''infini d''une rationnelle","config":{"vizType":"limit_approach","formula":"(2*x^2+1)/(x^2-3)","point":100,"limit":2},"annotations":["Les ordonnées se stabilisent autour de 2.","Asymptote horizontale $y = 2$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ebbe36e5-397f-4b7c-6ae8-9024a5fc299a', 'prediction', 7, '{"question":"Que vaut $\\lim_{x \\to +\\infty} \\frac{3x + 1}{x^2 + 2}$ ?","hint":"Compare les degrés : numérateur degré 1, dénominateur degré 2.","explanation":"Degré du numérateur $<$ degré du dénominateur, donc la limite vaut $0$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ebbe36e5-397f-4b7c-6ae8-9024a5fc299a', 'worked_example', 8, '{"title":"Limite de $f(x) = \\frac{2x^2 + x - 1}{x^2 + 3}$ en $+\\infty$","steps":["Degrés égaux (2), factoriser par $x^2$ : $f(x) = \\frac{2 + 1/x - 1/x^2}{1 + 3/x^2}$.","Quand $x \\to +\\infty$, numérateur $\\to 2$, dénominateur $\\to 1$.","Donc $\\lim_{x \\to +\\infty} f(x) = 2$ : asymptote horizontale $y = 2$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ebbe36e5-397f-4b7c-6ae8-9024a5fc299a', 'question', 9, '{"questionType":"numeric","question":"$\\lim_{x \\to +\\infty} \\frac{5x^2 - 1}{x^2 + 4}$ = ?","explanation":"Degrés égaux : rapport des coefficients dominants $5/1 = 5$.","answer":"5","tolerance":0.01}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ebbe36e5-397f-4b7c-6ae8-9024a5fc299a', 'common_mistakes', 10, '{"mistakes":["Oublier de factoriser par le plus haut degré.","Confondre limite finie et divergence.","Appliquer la règle des degrés sans réduire la fraction."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ebbe36e5-397f-4b7c-6ae8-9024a5fc299a', 'recognition_guide', 11, '{"recognition":"Fonction rationnelle en $+\\infty$ → comparer degrés ou factoriser par $x^n$.","bacApplication":"Les limites à l''infini permettent de déterminer asymptotes horizontales et obliques dans l''étude de fonctions."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ebbe36e5-397f-4b7c-6ae8-9024a5fc299a', 'summary', 12, '{"points":["Terme dominant = clé à l''infini.","Rationnelle : comparer degrés numérateur/dénominateur.","Résultat fini $\\Rightarrow$ asymptote horizontale possible."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ebbe36e5-397f-4b7c-6ae8-9024a5fc299a', 'checkpoint', 13, '{"questionType":"true_false","question":"$\\lim_{x \\to +\\infty} \\frac{x}{x+1} = 1$.","explanation":"Vrai : degrés égaux, coefficients dominants 1 et 1.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ebbe36e5-397f-4b7c-6ae8-9024a5fc299a', 'source_reference', 14, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 47–64","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        'a5d434cb-c451-4197-365b-1a0c97d5c2e5', '59ca4453-2de4-4a8d-1e78-d2e58d189cd6', 'operations-indeterminations', 'Opérations sur les limites et formes indéterminées', 'Combiner les limites et lever les formes $\frac{0}{0}$, $\frac{\infty}{\infty}$, $+\infty - \infty$.', 2, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'f89de1c5-83a6-4912-4786-644056a2894f', 'a5d434cb-c451-4197-365b-1a0c97d5c2e5', 'operations-limites', 'Opérations sur les limites', 'Somme, produit, quotient et composition de limites finies ou infinies.', 1, false,
          'Somme de racines en $+\infty$ → conjugué ; produit avec $\sin$ ou $e^x$ → équivalents.', 'Le BAC propose souvent des limites combinant opérations et indéterminations sur fractions et expressions avec racines.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 47–64'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '97f96e34-6951-42d3-9cc3-93f04ed6d02f', 'f89de1c5-83a6-4912-4786-644056a2894f', 'appliquer-regles-operations', 'Appliquer les règles opératoires sur les limites', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '01c396cd-891e-43c3-6012-4126ed2e6a33', 'f89de1c5-83a6-4912-4786-644056a2894f', 'gerer-limites-infinies', 'Gérer les formes $\infty - \infty$ et $\infty \times 0$', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '7523f389-9ea6-4080-5a3a-ff256e62e2b2', 'f89de1c5-83a6-4912-4786-644056a2894f', 'cours-principal', 'Opérations sur les limites', 'Somme, produit, quotient et composition de limites finies ou infinies.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 47–64'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '7523f389-9ea6-4080-5a3a-ff256e62e2b2';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7523f389-9ea6-4080-5a3a-ff256e62e2b2', 'heading', 1, '{"text":"Opérations sur les limites"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7523f389-9ea6-4080-5a3a-ff256e62e2b2', 'explanation', 2, '{"text":"**Chapitre : LIMITES DE FONCTIONS**\n\nLes limites se **combinent** comme les nombres lorsque les formes ne sont pas indéterminées : somme, produit, quotient de limites finies restent finies (sauf division par zéro).\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7523f389-9ea6-4080-5a3a-ff256e62e2b2', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nChaque opération a des règles ; si le résultat est une **forme indéterminée**, il faut transformer l''expression avant de conclure."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7523f389-9ea6-4080-5a3a-ff256e62e2b2', 'explanation', 4, '{"text":"### Traitement formel\n\nSi $\\lim f = L$ et $\\lim g = M$ finies : $\\lim(f+g) = L+M$, $\\lim(fg) = LM$, $\\lim(f/g) = L/M$ si $M \\neq 0$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7523f389-9ea6-4080-5a3a-ff256e62e2b2', 'formula', 5, '{"text":"\\lim(f \\pm g) = \\lim f \\pm \\lim g \\quad ; \\quad \\lim\\frac{f}{g} = \\frac{\\lim f}{\\lim g} \\ (\\lim g \\neq 0)","meaning":"Les opérations s''appliquent terme à terme si les limites existent et ne produisent pas d''indétermination.","variables":"$L, M$ : limites finies ; cas infinis : tableau des formes usuelles.","conditions":"Formes indéterminées : $\\frac{0}{0}$, $\\frac{\\infty}{\\infty}$, $0 \\times \\infty$, $+\\infty - \\infty$, $1^\\infty$, $0^0$.","manipulation":"Factoriser, conjugué, mettre au même dénominateur, équivalents usuels ($\\sin x \\sim x$ près de 0)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7523f389-9ea6-4080-5a3a-ff256e62e2b2', 'prediction', 6, '{"question":"Si $\\lim_{x \\to 0} f(x) = 2$ et $\\lim_{x \\to 0} g(x) = 0$, que vaut $\\lim_{x \\to 0} \\frac{f(x)}{g(x)}$ ?","hint":"Forme $\\frac{2}{0}$ : étudier le signe de $g(x)$ près de 0.","explanation":"Pas indéterminée : limite infinie (signe selon $g$), pas une valeur finie."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7523f389-9ea6-4080-5a3a-ff256e62e2b2', 'worked_example', 7, '{"title":"Calculer $\\lim_{x \\to +\\infty} \\left(\\sqrt{x^2 + x} - x\\right)$","steps":["Forme $+\\infty - \\infty$ : multiplier par le conjugué.","$\\frac{x}{\\sqrt{x^2+x}+x} = \\frac{1}{\\sqrt{1+1/x}+1}$.","Quand $x \\to +\\infty$, expression $\\to \\frac{1}{2}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7523f389-9ea6-4080-5a3a-ff256e62e2b2', 'question', 8, '{"questionType":"numeric","question":"Si $\\lim f = 3$ et $\\lim g = -1$, que vaut $\\lim (2f - g)$ ?","explanation":"$2 \\times 3 - (-1) = 7$.","answer":"7","tolerance":0.01}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7523f389-9ea6-4080-5a3a-ff256e62e2b2', 'common_mistakes', 9, '{"mistakes":["Appliquer les règles sur une forme indéterminée sans transformation.","Oublier le conjugué pour $\\infty - \\infty$ avec racines.","Confondre $\\frac{L}{0}$ et $\\frac{0}{0}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7523f389-9ea6-4080-5a3a-ff256e62e2b2', 'recognition_guide', 10, '{"recognition":"Somme de racines en $+\\infty$ → conjugué ; produit avec $\\sin$ ou $e^x$ → équivalents.","bacApplication":"Le BAC propose souvent des limites combinant opérations et indéterminations sur fractions et expressions avec racines."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7523f389-9ea6-4080-5a3a-ff256e62e2b2', 'summary', 11, '{"points":["Opérations directes si pas d''indétermination.","Identifier la forme avant de calculer.","Conjugué et factorisation sont les outils de base."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7523f389-9ea6-4080-5a3a-ff256e62e2b2', 'checkpoint', 12, '{"questionType":"true_false","question":"$\\lim (f + g) = \\lim f + \\lim g$ est toujours vrai.","explanation":"Faux : seulement si les deux limites existent et la somme n''est pas indéterminée.","answer":false}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7523f389-9ea6-4080-5a3a-ff256e62e2b2', 'source_reference', 13, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 47–64","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'e0091c62-e305-4b10-58d0-4100f1471b53', 'a5d434cb-c451-4197-365b-1a0c97d5c2e5', 'formes-indeterminees', 'Formes indéterminées et techniques de résolution', 'Reconnaître et lever les principales formes indéterminées du programme.', 2, false,
          'Produit $x^n \sin(1/x)$ en 0 → encadrement ; fraction nulle en $a$ → factoriser $(x-a)$.', 'Les exercices de limites au BAC alternent factorisations, conjugués et encadrements sur fonctions trigonométriques ou rationnelles.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 47–64'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '55e2d124-5842-4df8-1a33-9a412c94b6a1', 'e0091c62-e305-4b10-58d0-4100f1471b53', 'identifier-forme-indeterminee', 'Identifier une forme indéterminée', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'a834c4d9-61f7-4390-87af-09792820fedb', 'e0091c62-e305-4b10-58d0-4100f1471b53', 'lever-indetermination', 'Lever une indétermination par factorisation ou comparaison', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '552e5b27-d3cc-40cb-29af-6e0d64b0019e', 'e0091c62-e305-4b10-58d0-4100f1471b53', 'cours-principal', 'Formes indéterminées et techniques de résolution', 'Reconnaître et lever les principales formes indéterminées du programme.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 47–64'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '552e5b27-d3cc-40cb-29af-6e0d64b0019e';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '552e5b27-d3cc-40cb-29af-6e0d64b0019e', 'heading', 1, '{"text":"Formes indéterminées et techniques de résolution"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '552e5b27-d3cc-40cb-29af-6e0d64b0019e', 'explanation', 2, '{"text":"**Chapitre : LIMITES DE FONCTIONS**\n\nUne **forme indéterminée** signifie que les règles opératoires ne suffisent pas : il faut **transformer** l''expression (factoriser, simplifier, encadrer).\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '552e5b27-d3cc-40cb-29af-6e0d64b0019e', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nLe même symbole ($\\frac{0}{0}$, par exemple) peut mener à des limites différentes selon la fonction — d''où la nécessité d''analyser la structure."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '552e5b27-d3cc-40cb-29af-6e0d64b0019e', 'explanation', 4, '{"text":"### Traitement formel\n\nPrincipales formes au BAC : $\\frac{0}{0}$, $\\frac{\\infty}{\\infty}$, $+\\infty - \\infty$, $0 \\times \\infty$. Techniques : factorisation, division par terme dominant, théorème des gendarmes."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '552e5b27-d3cc-40cb-29af-6e0d64b0019e', 'formula', 5, '{"text":"\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1 \\quad ; \\quad |u(x)| \\leq v(x),\\ \\lim v = 0 \\Rightarrow \\lim u = 0","meaning":"Limite trigonométrique fondamentale et encadrement (gendarmes).","variables":"$u, v$ : fonctions ; $\\varepsilon$ : encadrement.","conditions":"Gendarmes : $v(x) \\geq 0$ sur un voisinage, $\\lim v = 0$.","manipulation":"Pour $\\frac{0}{0}$ rationnelle : factoriser. Pour trigonométrique : utiliser $\\sin x / x$ ou encadrement."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '552e5b27-d3cc-40cb-29af-6e0d64b0019e', 'interactive_graph', 6, '{"title":"Limite $\\sin(x)/x$ en 0","config":{"vizType":"limit_approach","formula":"sin(x)/x","point":0,"limit":1},"annotations":["La courbe se prolonge par continuité en $(0,1)$.","Indétermination $\\frac{0}{0}$ levée."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '552e5b27-d3cc-40cb-29af-6e0d64b0019e', 'prediction', 7, '{"question":"Quelle forme indéterminée reconnais-tu dans $\\lim_{x \\to 1} \\frac{x^2 - 1}{x - 1}$ ?","hint":"Substitue $x = 1$ au numérateur et au dénominateur.","explanation":"Forme $\\frac{0}{0}$ ; après factorisation la limite vaut $2$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '552e5b27-d3cc-40cb-29af-6e0d64b0019e', 'worked_example', 8, '{"title":"Gendarmes : $\\lim_{x \\to 0} x^2 \\sin\\frac{1}{x}$","steps":["Pour $x \\neq 0$ : $-1 \\leq \\sin\\frac{1}{x} \\leq 1$.","Donc $-x^2 \\leq x^2 \\sin\\frac{1}{x} \\leq x^2$.","$\\lim x^2 = 0$ : par encadrement, la limite vaut $0$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '552e5b27-d3cc-40cb-29af-6e0d64b0019e', 'question', 9, '{"questionType":"numeric","question":"$\\lim_{x \\to 0} \\frac{\\sin(3x)}{x}$ = ?","explanation":"$\\frac{\\sin(3x)}{3x} \\times 3 \\to 1 \\times 3 = 3$.","answer":"3","tolerance":0.01}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '552e5b27-d3cc-40cb-29af-6e0d64b0019e', 'common_mistakes', 10, '{"mistakes":["Annuler sans factoriser (division par zéro symbolique).","Utiliser $\\sin x / x = 1$ loin de 0 sans limite $x \\to 0$.","Oublier les hypothèses du théorème des gendarmes."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '552e5b27-d3cc-40cb-29af-6e0d64b0019e', 'recognition_guide', 11, '{"recognition":"Produit $x^n \\sin(1/x)$ en 0 → encadrement ; fraction nulle en $a$ → factoriser $(x-a)$.","bacApplication":"Les exercices de limites au BAC alternent factorisations, conjugués et encadrements sur fonctions trigonométriques ou rationnelles."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '552e5b27-d3cc-40cb-29af-6e0d64b0019e', 'summary', 12, '{"points":["Nommer la forme indéterminée avant d''agir.","$\\frac{0}{0}$ rationnelle → factorisation.","Gendarmes : encadrer par une fonction de limite 0."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '552e5b27-d3cc-40cb-29af-6e0d64b0019e', 'checkpoint', 13, '{"questionType":"true_false","question":"$\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$ est une limite usuelle du programme.","explanation":"Vrai : référence incontournable pour les limites trigonométriques.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '552e5b27-d3cc-40cb-29af-6e0d64b0019e', 'source_reference', 14, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 47–64","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO chapters (id, subject_id, slug, name, description, sort_order, is_demo) VALUES (
      'ccdae765-d25c-4f28-841f-8b93cc302300', 'e96aac84-78d2-4f65-0455-4ca28491978b', 'continuite', 'CONTINUITÉ', 'Définir la continuité en un point et sur un intervalle, et appliquer le théorème des valeurs intermédiaires.

Référence : Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie), Manuel officiel, pp. 65–86.', 3, false
    ) ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false;
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        'f786fc2c-b65a-4300-f91d-7e2b9d2d6dd1', 'ccdae765-d25c-4f28-841f-8b93cc302300', 'definition-continuite', 'Continuité en un point et sur un intervalle', 'Relier limite et valeur de la fonction ; prolongement par continuité.', 1, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'a98cf407-3615-46a1-f791-7514cedd4a3d', 'f786fc2c-b65a-4300-f91d-7e2b9d2d6dd1', 'continuite-point', 'Continuité en un point', '$f$ est continue en $a$ si $\lim_{x \to a} f(x) = f(a)$.', 1, false,
          'Point où le dénominateur s''annule → calculer la limite puis prolonger si finie.', 'Au BAC, on demande fréquemment de justifier la continuité ou de définir un prolongement continu sur un intervalle.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 65–86'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '32f3a939-c447-4e8b-2dc9-b396d499c0fe', 'a98cf407-3615-46a1-f791-7514cedd4a3d', 'verifier-continuite-point', 'Vérifier la continuité en un point', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'dab6e1ee-d365-4be9-3c4d-6b1039aeae27', 'a98cf407-3615-46a1-f791-7514cedd4a3d', 'prolonger-continuite', 'Prolonger une fonction par continuité en un point', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'dbec3613-78df-4e36-ecb8-5075f2d3db12', 'a98cf407-3615-46a1-f791-7514cedd4a3d', 'cours-principal', 'Continuité en un point', '$f$ est continue en $a$ si $\lim_{x \to a} f(x) = f(a)$.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 65–86'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'dbec3613-78df-4e36-ecb8-5075f2d3db12';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dbec3613-78df-4e36-ecb8-5075f2d3db12', 'heading', 1, '{"text":"Continuité en un point"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dbec3613-78df-4e36-ecb8-5075f2d3db12', 'explanation', 2, '{"text":"**Chapitre : CONTINUITÉ**\n\nUne fonction est **continue en $a$** lorsque sa courbe ne « saute » pas : la limite en $a$ existe et coïncide avec la valeur $f(a)$.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dbec3613-78df-4e36-ecb8-5075f2d3db12', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nGraphiquement, on peut tracer la courbe autour de $a$ sans lever le crayon. Une discontinuité correspond à un trou, un saut ou une asymptote verticale."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dbec3613-78df-4e36-ecb8-5075f2d3db12', 'explanation', 4, '{"text":"### Traitement formel\n\n$f$ continue en $a$ $\\Leftrightarrow$ $\\lim_{x \\to a^-} f(x) = \\lim_{x \\to a^+} f(x) = f(a)$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dbec3613-78df-4e36-ecb8-5075f2d3db12', 'formula', 5, '{"text":"f \\text{ continue en } a \\Leftrightarrow \\lim_{x \\to a} f(x) = f(a)","meaning":"Trois quantités égales : limite à gauche, limite à droite, valeur en $a$.","variables":"$a$ : point étudié ; $f(a)$ : doit être définie.","conditions":"Sur un intervalle $I$, $f$ continue en tout point de $I$ $\\Rightarrow$ $f$ continue sur $I$.","manipulation":"Calculer les limites latérales ; si égales à $f(a)$, conclure ; sinon classifier la discontinuité."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dbec3613-78df-4e36-ecb8-5075f2d3db12', 'interactive_graph', 6, '{"title":"Continuité vs discontinuité","config":{"vizType":"function_study","formula":"x^2","domain":[-2,2]},"annotations":["$x^2$ est continue sur $\\mathbb{R}$.","Pas de saut ni de trou."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dbec3613-78df-4e36-ecb8-5075f2d3db12', 'prediction', 7, '{"question":"Si $\\lim_{x \\to 2} f(x) = 5$ et $f(2) = 5$, que peut-on dire de $f$ en 2 ?","hint":"Compare limite et valeur.","explanation":"$f$ est continue en $2$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dbec3613-78df-4e36-ecb8-5075f2d3db12', 'worked_example', 8, '{"title":"Prolonger $g(x) = \\frac{x^2 - 1}{x - 1}$ par continuité en $1$","steps":["$g(1)$ n''est pas définie ; $\\lim_{x \\to 1} g(x) = \\lim (x+1) = 2$.","On pose $\\tilde{g}(1) = 2$ et $\\tilde{g}(x) = g(x)$ si $x \\neq 1$.","$\\tilde{g}$ est le prolongement continu de $g$ en $1$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dbec3613-78df-4e36-ecb8-5075f2d3db12', 'question', 9, '{"questionType":"true_false","question":"$f(x) = |x|$ est-elle continue en $0$ ?","explanation":"Vrai : $\\lim_{x \\to 0} |x| = 0 = f(0)$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dbec3613-78df-4e36-ecb8-5075f2d3db12', 'common_mistakes', 10, '{"mistakes":["Conclure à la continuité sans vérifier $f(a)$.","Oublier les limites latérales aux points de raccord.","Confondre discontinuité évitable et asymptote verticale."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dbec3613-78df-4e36-ecb8-5075f2d3db12', 'recognition_guide', 11, '{"recognition":"Point où le dénominateur s''annule → calculer la limite puis prolonger si finie.","bacApplication":"Au BAC, on demande fréquemment de justifier la continuité ou de définir un prolongement continu sur un intervalle."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dbec3613-78df-4e36-ecb8-5075f2d3db12', 'summary', 12, '{"points":["Continuité = limite = valeur.","Prolongement : poser $f(a) = \\lim_{x \\to a} f(x)$ si la limite existe.","Fonctions usuelles continues sur leur domaine de définition."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dbec3613-78df-4e36-ecb8-5075f2d3db12', 'checkpoint', 13, '{"questionType":"true_false","question":"Toute fonction dérivable en $a$ est continue en $a$.","explanation":"Vrai : dérivabilité implique continuité (réciproque fausse).","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dbec3613-78df-4e36-ecb8-5075f2d3db12', 'source_reference', 14, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 65–86","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '47ca6233-4ea5-43bb-7f15-0f960e231356', 'f786fc2c-b65a-4300-f91d-7e2b9d2d6dd1', 'continuite-intervalle', 'Continuité sur un intervalle et théorèmes', 'Somme, produit, quotient de fonctions continues ; continuité des fonctions usuelles.', 2, false,
          'Expression composée de fonctions usuelles → identifier le domaine maximal de continuité.', 'Justifier la continuité sur $[a,b]$ est une étape standard avant d''appliquer le théorème des valeurs intermédiaires ou l''existence d''une solution d''équation.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 65–86'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'c9072443-adeb-40e3-a1e3-7442b7b9b12d', '47ca6233-4ea5-43bb-7f15-0f960e231356', 'composer-fonctions-continues', 'Utiliser la stabilité de la continuité par opérations', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '8cc4ce8e-5c56-41a5-a6a8-5e7e08cbe4f3', '47ca6233-4ea5-43bb-7f15-0f960e231356', 'justifier-continuite-intervalle', 'Justifier la continuité sur $[a,b]$ ou $\mathbb{R}$', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'fe3e080a-7d46-4aa9-ea62-67aa2a7be657', '47ca6233-4ea5-43bb-7f15-0f960e231356', 'cours-principal', 'Continuité sur un intervalle et théorèmes', 'Somme, produit, quotient de fonctions continues ; continuité des fonctions usuelles.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 65–86'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'fe3e080a-7d46-4aa9-ea62-67aa2a7be657';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'fe3e080a-7d46-4aa9-ea62-67aa2a7be657', 'heading', 1, '{"text":"Continuité sur un intervalle et théorèmes"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'fe3e080a-7d46-4aa9-ea62-67aa2a7be657', 'explanation', 2, '{"text":"**Chapitre : CONTINUITÉ**\n\nLes fonctions **usuelles** (polynômes, rationnelles sur leur domaine, $\\sin$, $\\cos$, $e^x$, $\\ln$) sont continues sur leur ensemble de définition ; les opérations préservent la continuité.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'fe3e080a-7d46-4aa9-ea62-67aa2a7be657', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nSur un intervalle, la continuité garantit l''absence de « cassure » sur tout le segment étudié — condition des grands théorèmes (TVI, existence d''extremums sur segment compact)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'fe3e080a-7d46-4aa9-ea62-67aa2a7be657', 'explanation', 4, '{"text":"### Traitement formel\n\nSi $f$ et $g$ continues sur $I$, alors $f+g$, $f-g$, $fg$, et $f/g$ (si $g \\neq 0$) sont continues sur $I$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'fe3e080a-7d46-4aa9-ea62-67aa2a7be657', 'prediction', 5, '{"question":"Si $f$ continue sur $[0,3]$ et $f(0) < 0 < f(3)$, que garantit le TVI ?","hint":"Pense à une valeur intermédiaire nulle.","explanation":"Il existe $c \\in ]0,3[$ tel que $f(c) = 0$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'fe3e080a-7d46-4aa9-ea62-67aa2a7be657', 'worked_example', 6, '{"title":"Continuité de $h(x) = \\frac{x^2 + 1}{x - 2}$","steps":["Numérateur et dénominateur : polynômes, donc continus sur $\\mathbb{R}$.","Quotient continu si dénominateur $\\neq 0$ : $x \\neq 2$.","$h$ continue sur $\\mathbb{R} \\setminus \\{2\\}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'fe3e080a-7d46-4aa9-ea62-67aa2a7be657', 'question', 7, '{"questionType":"true_false","question":"La somme de deux fonctions continues sur $I$ est-elle continue sur $I$ ?","explanation":"Vrai : stabilité de la continuité par addition.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'fe3e080a-7d46-4aa9-ea62-67aa2a7be657', 'common_mistakes', 8, '{"mistakes":["Affirmer la continuité sur $\\mathbb{R}$ sans exclure les points où le dénominateur s''annule.","Appliquer le TVI sans vérifier la continuité sur le segment.","Confondre continuité sur ouvert et sur segment fermé."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'fe3e080a-7d46-4aa9-ea62-67aa2a7be657', 'recognition_guide', 9, '{"recognition":"Expression composée de fonctions usuelles → identifier le domaine maximal de continuité.","bacApplication":"Justifier la continuité sur $[a,b]$ est une étape standard avant d''appliquer le théorème des valeurs intermédiaires ou l''existence d''une solution d''équation."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'fe3e080a-7d46-4aa9-ea62-67aa2a7be657', 'summary', 10, '{"points":["Opérations : continuité stable sur $I$.","Domaine = ensemble où l''expression a un sens.","TVI requiert continuité sur segment $[a,b]$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'fe3e080a-7d46-4aa9-ea62-67aa2a7be657', 'checkpoint', 11, '{"questionType":"true_false","question":"Le produit de deux fonctions continues est continu.","explanation":"Vrai : propriété algébrique de la continuité.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'fe3e080a-7d46-4aa9-ea62-67aa2a7be657', 'source_reference', 12, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 65–86","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        'a0320fb0-3c1f-45e6-e8bd-cb5b37088c1d', 'ccdae765-d25c-4f28-841f-8b93cc302300', 'tvi-applications', 'Théorème des valeurs intermédiaires', 'Existence de solutions d''équations et dichotomie.', 2, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '94509977-edd9-4da1-c005-caac7c36a881', 'a0320fb0-3c1f-45e6-e8bd-cb5b37088c1d', 'tvi-enonce', 'Énoncé et interprétation du TVI', 'Une fonction continue sur $[a,b]$ prend toute valeur intermédiaire entre $f(a)$ et $f(b)$.', 1, false,
          'Équation $f(x) = k$ avec $f$ continue → encadrer $k$ entre $f(a)$ et $f(b)$.', 'Les exercices d''analyse au BAC utilisent le TVI pour prouver l''existence d''intersections ou de racines d''équations transcendantes.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 65–86'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '4b1ea18f-6d27-4369-3865-ac278cb54805', '94509977-edd9-4da1-c005-caac7c36a881', 'appliquer-tvi', 'Appliquer le TVI pour prouver l''existence d''une solution', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '6cd33ebf-1857-456f-ac0a-2eeff387aee2', '94509977-edd9-4da1-c005-caac7c36a881', 'encadrer-solution', 'Encadrer une solution par dichotomie ou tableau de signes', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'ea93a480-65d9-429b-f4b7-ec80d188b755', '94509977-edd9-4da1-c005-caac7c36a881', 'cours-principal', 'Énoncé et interprétation du TVI', 'Une fonction continue sur $[a,b]$ prend toute valeur intermédiaire entre $f(a)$ et $f(b)$.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 65–86'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'ea93a480-65d9-429b-f4b7-ec80d188b755';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ea93a480-65d9-429b-f4b7-ec80d188b755', 'heading', 1, '{"text":"Énoncé et interprétation du TVI"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ea93a480-65d9-429b-f4b7-ec80d188b755', 'explanation', 2, '{"text":"**Chapitre : CONTINUITÉ**\n\nLe **théorème des valeurs intermédiaires** (TVI) affirme qu''une fonction continue sur $[a,b]$ ne peut pas « sauter » une valeur entre $f(a)$ et $f(b)$.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ea93a480-65d9-429b-f4b7-ec80d188b755', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nSi la courbe part en dessous d''une droite horizontale $y = k$ et finit au-dessus (ou l''inverse), elle coupe nécessairement $y = k$ au moins une fois."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ea93a480-65d9-429b-f4b7-ec80d188b755', 'explanation', 4, '{"text":"### Traitement formel\n\nSi $f$ continue sur $[a,b]$ et $k$ est compris entre $f(a)$ et $f(b)$, alors $\\exists\\, c \\in [a,b]$ tel que $f(c) = k$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ea93a480-65d9-429b-f4b7-ec80d188b755', 'formula', 5, '{"text":"f \\text{ continue sur } [a,b],\\ f(a) \\cdot f(b) < 0 \\Rightarrow \\exists c \\in ]a,b[,\\ f(c) = 0","meaning":"Cas particulier très utilisé : existence d''un zéro si changement de signe.","variables":"$a, b$ : bornes ; $c$ : point intermédiaire ; $k$ : valeur cible.","conditions":"Continuité sur **segment fermé** $[a,b]$ indispensable.","manipulation":"Calculer $f(a)$ et $f(b)$ ; vérifier encadrement de $k$ ou produit négatif pour un zéro."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ea93a480-65d9-429b-f4b7-ec80d188b755', 'interactive_graph', 6, '{"title":"TVI — existence d''un zéro","config":{"vizType":"function_study","formula":"x^3 - x - 1","domain":[1,2]},"annotations":["$f(1) < 0$ et $f(2) > 0$.","Au moins un zéro sur $]1,2[$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ea93a480-65d9-429b-f4b7-ec80d188b755', 'prediction', 7, '{"question":"Si $f$ continue sur $[0,4]$, $f(0) = -2$ et $f(4) = 3$, existe-t-il $c$ avec $f(c) = 0$ ?","hint":"0 est entre $-2$ et $3$.","explanation":"Oui, par le TVI (corollaire du changement de signe)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ea93a480-65d9-429b-f4b7-ec80d188b755', 'worked_example', 8, '{"title":"Montrer que $x^3 + x - 1 = 0$ admet une unique solution sur $]0,1[$","steps":["Poser $f(x) = x^3 + x - 1$, continue sur $\\mathbb{R}$ (polynôme).","$f(0) = -1 < 0$ et $f(1) = 1 > 0$ : existence d''un zéro sur $]0,1[$ par TVI.","Étude de monotonie ($f'' > 0$) pour l''unicité (hors TVI strict, mais classique au BAC)."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ea93a480-65d9-429b-f4b7-ec80d188b755', 'question', 9, '{"questionType":"true_false","question":"Le TVI garantit-il l''unicité de la solution $f(c) = k$ ?","explanation":"Faux : le TVI garantit l''existence, pas l''unicité.","answer":false}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ea93a480-65d9-429b-f4b7-ec80d188b755', 'common_mistakes', 10, '{"mistakes":["Appliquer le TVI sans continuité sur un segment fermé.","Confondre existence (TVI) et unicité (monotonie stricte).","Oublier de calculer $f(a)$ et $f(b)$ numériquement."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ea93a480-65d9-429b-f4b7-ec80d188b755', 'recognition_guide', 11, '{"recognition":"Équation $f(x) = k$ avec $f$ continue → encadrer $k$ entre $f(a)$ et $f(b)$.","bacApplication":"Les exercices d''analyse au BAC utilisent le TVI pour prouver l''existence d''intersections ou de racines d''équations transcendantes."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ea93a480-65d9-429b-f4b7-ec80d188b755', 'summary', 12, '{"points":["TVI : valeurs intermédiaires atteintes.","Changement de signe $\\Rightarrow$ au moins un zéro.","Unicité : étude de monotonie en complément."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ea93a480-65d9-429b-f4b7-ec80d188b755', 'checkpoint', 13, '{"questionType":"true_false","question":"Si $f$ continue sur $[a,b]$ et $f(a) = f(b)$, alors $f$ est constante.","explanation":"Faux : le TVI ne dit pas cela (contre-exemple : parabole).","answer":false}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ea93a480-65d9-429b-f4b7-ec80d188b755', 'source_reference', 14, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 65–86","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'fd57c06a-6862-4cf6-fad4-917f51bba507', 'a0320fb0-3c1f-45e6-e8bd-cb5b37088c1d', 'tvi-dichotomie', 'Encadrement et dichotomie', 'Approcher une solution par divisions successives de l''intervalle.', 2, false,
          'Demande d''« encadrement de $\sqrt{2}$ » ou « approcher une racine » → dichotomie + TVI.', 'La dichotomie illustre une méthode numérique d''approximation de racines, fréquente dans les problèmes d''existence et d''encadrement.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 65–86'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'ba3a091c-a418-40b2-ee23-43bf5cb66806', 'fd57c06a-6862-4cf6-fad4-917f51bba507', 'dichotomie-intervalle', 'Appliquer une étape de dichotomie', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '0e2056d4-36a7-437e-2d9c-1b414f4b6ad9', 'fd57c06a-6862-4cf6-fad4-917f51bba507', 'precision-encadrement', 'Estimer la précision d''un encadrement', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '286f5b45-c88f-4c19-9bf2-943c2597db97', 'fd57c06a-6862-4cf6-fad4-917f51bba507', 'cours-principal', 'Encadrement et dichotomie', 'Approcher une solution par divisions successives de l''intervalle.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 65–86'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '286f5b45-c88f-4c19-9bf2-943c2597db97';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '286f5b45-c88f-4c19-9bf2-943c2597db97', 'heading', 1, '{"text":"Encadrement et dichotomie"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '286f5b45-c88f-4c19-9bf2-943c2597db97', 'explanation', 2, '{"text":"**Chapitre : CONTINUITÉ**\n\nLa **dichotomie** exploite le TVI : on coupe l''intervalle en deux et on conserve la moitié où le changement de signe persiste, affinant l''encadrement de la solution.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '286f5b45-c88f-4c19-9bf2-943c2597db97', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nChaque étape réduit la longueur de l''intervalle de moitié ; après $n$ étapes, la précision est environ $\\frac{b-a}{2^n}$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '286f5b45-c88f-4c19-9bf2-943c2597db97', 'explanation', 4, '{"text":"### Traitement formel\n\nSi $f(a) \\cdot f(m) < 0$ avec $m = \\frac{a+b}{2}$, une solution est dans $[a,m]$ ; sinon dans $[m,b]$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '286f5b45-c88f-4c19-9bf2-943c2597db97', 'prediction', 5, '{"question":"Après 3 dichotomies sur $[0,8]$, quelle est la longueur maximale de l''intervalle restant ?","hint":"Diviser par 2 à chaque étape.","explanation":"$8 / 2^3 = 1$ : longueur au plus 1."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '286f5b45-c88f-4c19-9bf2-943c2597db97', 'worked_example', 6, '{"title":"Une étape de dichotomie pour $f(x) = x^2 - 2$ sur $[1,2]$","steps":["$f(1) = -1 < 0$, $f(2) = 2 > 0$ : zéro sur $[1,2]$.","$m = 1{,}5$ : $f(1{,}5) = 0{,}25 > 0$ → conserver $[1, 1{,}5]$.","$\\sqrt{2}$ est encadré dans un intervalle de longueur $0{,}5$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '286f5b45-c88f-4c19-9bf2-943c2597db97', 'question', 7, '{"questionType":"numeric","question":"Sur $[0,4]$, après 2 dichotomies, longueur max de l''intervalle ?","explanation":"$4 / 2^2 = 1$.","answer":"1","tolerance":0.01}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '286f5b45-c88f-4c19-9bf2-943c2597db97', 'common_mistakes', 8, '{"mistakes":["Conserver le mauvais sous-intervalle (sans changement de signe).","Oublier que la fonction doit rester continue sur le segment.","Confondre nombre d''étapes et précision décimale."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '286f5b45-c88f-4c19-9bf2-943c2597db97', 'recognition_guide', 9, '{"recognition":"Demande d''« encadrement de $\\sqrt{2}$ » ou « approcher une racine » → dichotomie + TVI.","bacApplication":"La dichotomie illustre une méthode numérique d''approximation de racines, fréquente dans les problèmes d''existence et d''encadrement."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '286f5b45-c88f-4c19-9bf2-943c2597db97', 'summary', 10, '{"points":["Dichotomie = TVI + division répétée.","Précision $\\approx (b-a)/2^n$ après $n$ coupes.","Conserver l''intervalle où $f$ change de signe."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '286f5b45-c88f-4c19-9bf2-943c2597db97', 'checkpoint', 11, '{"questionType":"true_false","question":"La dichotomie nécessite $f(a) \\cdot f(b) < 0$ sur le segment initial.","explanation":"Vrai : sinon on ne sait pas qu''un zéro est sur le segment.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '286f5b45-c88f-4c19-9bf2-943c2597db97', 'source_reference', 12, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 65–86","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO chapters (id, subject_id, slug, name, description, sort_order, is_demo) VALUES (
      '637d47e1-ec73-424d-6ca1-0171449fa1db', 'e96aac84-78d2-4f65-0455-4ca28491978b', 'derivation-primitives', 'DÉRIVATION – PRIMITIVES', 'Nombre dérivé, règles de dérivation, lien dérivée-variations et calcul de primitives usuelles.

Référence : Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie), Manuel officiel, pp. 87–108.', 4, false
    ) ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false;
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        '9e46a26e-39d4-4b9f-aae4-31ced9f8c017', '637d47e1-ec73-424d-6ca1-0171449fa1db', 'nombre-derive', 'Nombre dérivé et fonction dérivée', 'Taux de variation instantané et tangente à la courbe.', 1, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'b7c359ee-f24f-47f2-0961-9615d5eac461', '9e46a26e-39d4-4b9f-aae4-31ced9f8c017', 'taux-accroissement', 'Taux d''accroissement et nombre dérivé', 'La dérivée en $a$ est la limite du taux de variation lorsque $h \to 0$.', 1, false,
          'Demande de « pente de la tangente en $a$ » → nombre dérivé $f''(a)$.', 'Au BAC, la définition du nombre dérivé sert à démontrer des formules ou à étudier la dérivabilité en un point.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 87–108'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '72d2eac3-9f67-4b5a-6fde-a5b638b5b459', 'b7c359ee-f24f-47f2-0961-9615d5eac461', 'calculer-taux-accroissement', 'Calculer un taux d''accroissement', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '6d9a923e-e1c5-41e4-bb9e-edac8d5b019c', 'b7c359ee-f24f-47f2-0961-9615d5eac461', 'calculer-nombre-derive', 'Calculer un nombre dérivé par la définition', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '3b2d95c9-0b90-4464-860f-f782e87d0636', 'b7c359ee-f24f-47f2-0961-9615d5eac461', 'cours-principal', 'Taux d''accroissement et nombre dérivé', 'La dérivée en $a$ est la limite du taux de variation lorsque $h \to 0$.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 87–108'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '3b2d95c9-0b90-4464-860f-f782e87d0636';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b2d95c9-0b90-4464-860f-f782e87d0636', 'heading', 1, '{"text":"Taux d''accroissement et nombre dérivé"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b2d95c9-0b90-4464-860f-f782e87d0636', 'explanation', 2, '{"text":"**Chapitre : DÉRIVATION – PRIMITIVES**\n\nLe **nombre dérivé** $f''(a)$ mesure la vitesse de variation instantanée de $f$ en $a$ ; c''est la pente de la **tangente** à la courbe au point d''abscisse $a$.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b2d95c9-0b90-4464-860f-f782e87d0636', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nLe taux d''accroissement moyen sur $[a, a+h]$ se rapproche d''une valeur limite quand $h$ tend vers $0$ : c''est la pente locale de la courbe."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b2d95c9-0b90-4464-860f-f782e87d0636', 'explanation', 4, '{"text":"### Traitement formel\n\n$f''(a) = \\lim_{h \\to 0} \\frac{f(a+h) - f(a)}{h}$ (si la limite existe, $f$ est dérivable en $a$)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b2d95c9-0b90-4464-860f-f782e87d0636', 'formula', 5, '{"text":"f''(a) = \\lim_{h \\to 0} \\frac{f(a+h)-f(a)}{h} \\quad ; \\quad y = f''(a)(x-a) + f(a)","meaning":"Définition du nombre dérivé et équation de la tangente.","variables":"$h$ : accroissement ; $f''(a)$ : coefficient directeur de la tangente.","conditions":"Dérivabilité en $a$ $\\Rightarrow$ continuité en $a$ (réciproque fausse).","manipulation":"Calculer le quotient de différence, simplifier, prendre la limite quand $h \\to 0$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b2d95c9-0b90-4464-860f-f782e87d0636', 'interactive_graph', 6, '{"title":"Tangente à une parabole","config":{"vizType":"quadratic_tangent","a":1,"b":-2,"c":1,"x0":2},"annotations":["La tangente touche la courbe en un seul point localement.","Sa pente vaut $f''(x_0)$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b2d95c9-0b90-4464-860f-f782e87d0636', 'prediction', 7, '{"question":"Si $f(x) = x^2$, que vaut $f''(2)$ par la définition ?","hint":"Calcule $\\frac{(2+h)^2 - 4}{h}$ puis fais $h \\to 0$.","explanation":"$f''(2) = 4$ (pente de la tangente en $x = 2$)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b2d95c9-0b90-4464-860f-f782e87d0636', 'worked_example', 8, '{"title":"Dérivée de $f(x) = x^2$ en $a = 3$ par la définition","steps":["$\\frac{f(3+h)-f(3)}{h} = \\frac{(3+h)^2 - 9}{h} = \\frac{6h + h^2}{h} = 6 + h$.","$\\lim_{h \\to 0} (6 + h) = 6$.","Donc $f''(3) = 6$ ; tangente : $y = 6(x-3) + 9 = 6x - 9$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b2d95c9-0b90-4464-860f-f782e87d0636', 'question', 9, '{"questionType":"numeric","question":"Pour $f(x) = 5x + 2$, $f''(1)$ = ?","explanation":"Fonction affine : dérivée constante égale au coefficient directeur, 5.","answer":"5","tolerance":0.01}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b2d95c9-0b90-4464-860f-f782e87d0636', 'common_mistakes', 10, '{"mistakes":["Oublier de simplifier par $h$ avant la limite.","Confondre tangente et sécante.","Utiliser $f(a+h)-f(a)$ sans diviser par $h$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b2d95c9-0b90-4464-860f-f782e87d0636', 'recognition_guide', 11, '{"recognition":"Demande de « pente de la tangente en $a$ » → nombre dérivé $f''(a)$.","bacApplication":"Au BAC, la définition du nombre dérivé sert à démontrer des formules ou à étudier la dérivabilité en un point."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b2d95c9-0b90-4464-860f-f782e87d0636', 'summary', 12, '{"points":["Dérivée = limite du taux d''accroissement.","Interprétation géométrique : pente de la tangente.","Dérivable $\\Rightarrow$ continue."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b2d95c9-0b90-4464-860f-f782e87d0636', 'checkpoint', 13, '{"questionType":"true_false","question":"Si $f$ est dérivable en $a$, alors $f$ est continue en $a$.","explanation":"Vrai : théorème fondamental (réciproque fausse).","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b2d95c9-0b90-4464-860f-f782e87d0636', 'source_reference', 14, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 87–108","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '26a262e4-5f4b-4314-4590-b163f439c5e8', '9e46a26e-39d4-4b9f-aae4-31ced9f8c017', 'regles-derivation', 'Règles de dérivation et dérivées usuelles', 'Formules $(u+v)''$, $(uv)''$, $(u/v)''$, $(u \circ v)''$ et tableau des dérivées.', 2, false,
          'Produit de deux fonctions → règle $(uv)''$ ; fraction → quotient ; $e^{u(x)}$ → composée.', 'Le calcul de dérivées est omniprésent au BAC pour tableaux de variations, tangentes et optimisation.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 87–108'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'a2ee9aa4-01ec-441b-fbed-dede8e966587', '26a262e4-5f4b-4314-4590-b163f439c5e8', 'deriver-polynome', 'Dériver polynômes et fonctions usuelles', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'd390a0ee-58f0-493c-cadf-808e9352550b', '26a262e4-5f4b-4314-4590-b163f439c5e8', 'appliquer-regles-composition', 'Appliquer la dérivation de composées simples', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '3955eaa8-7e39-4695-627d-c50d80bc54aa', '26a262e4-5f4b-4314-4590-b163f439c5e8', 'cours-principal', 'Règles de dérivation et dérivées usuelles', 'Formules $(u+v)''$, $(uv)''$, $(u/v)''$, $(u \circ v)''$ et tableau des dérivées.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 87–108'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '3955eaa8-7e39-4695-627d-c50d80bc54aa';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3955eaa8-7e39-4695-627d-c50d80bc54aa', 'heading', 1, '{"text":"Règles de dérivation et dérivées usuelles"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3955eaa8-7e39-4695-627d-c50d80bc54aa', 'explanation', 2, '{"text":"**Chapitre : DÉRIVATION – PRIMITIVES**\n\nLes **règles de dérivation** permettent de calculer $f''(x)$ sans repasser par la définition : somme, produit, quotient et composée.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3955eaa8-7e39-4695-627d-c50d80bc54aa', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nChaque fonction élémentaire ($x^n$, $e^x$, $\\ln x$, $\\sin x$…) a une dérivée mémorisée ; les règles combinent ces briques."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3955eaa8-7e39-4695-627d-c50d80bc54aa', 'explanation', 4, '{"text":"### Traitement formel\n\n$(u+v)'' = u'' + v''$ ; $(uv)'' = u''v + uv''$ ; $\\left(\\frac{u}{v}\\right)'' = \\frac{u''v - uv''}{v^2}$ ; $(u \\circ v)'' = (u'' \\circ v) \\times v''$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3955eaa8-7e39-4695-627d-c50d80bc54aa', 'formula', 5, '{"text":"(x^n)'' = n x^{n-1} \\quad ; \\quad (e^x)'' = e^x \\quad ; \\quad (\\ln x)'' = \\frac{1}{x} \\quad ; \\quad (\\sin x)'' = \\cos x","meaning":"Tableau des dérivées usuelles du programme tunisien.","variables":"$n \\in \\mathbb{Z}$ pour les puissances ; $\\ln x$ défini sur $]0,+\\infty[$.","conditions":"Quotient : $v(x) \\neq 0$ ; composée : domaines compatibles.","manipulation":"Identifier $u$ et $v$ ; dériver terme à terme ; simplifier le résultat."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3955eaa8-7e39-4695-627d-c50d80bc54aa', 'interactive_graph', 6, '{"title":"Courbe et tangente — dérivée graphique","config":{"vizType":"quadratic_tangent","a":1,"b":0,"c":-4,"x0":1},"annotations":[]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3955eaa8-7e39-4695-627d-c50d80bc54aa', 'prediction', 7, '{"question":"Que vaut la dérivée de $f(x) = x^3 - 2x$ en $x = 1$ ?","hint":"Dérive terme à terme puis substitue $x = 1$.","explanation":"$f''(x) = 3x^2 - 2$ donc $f''(1) = 1$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3955eaa8-7e39-4695-627d-c50d80bc54aa', 'worked_example', 8, '{"title":"Dériver $g(x) = (2x+1)(x^2 - 3)$","steps":["Produit : $g'' = (2)(x^2-3) + (2x+1)(2x)$.","$g''(x) = 2x^2 - 6 + 4x^2 + 2x = 6x^2 + 2x - 6$.","Vérification possible en développant d''abord $g$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3955eaa8-7e39-4695-627d-c50d80bc54aa', 'question', 9, '{"questionType":"true_false","question":"$(x^2)'' = 2x$ — vrai ou faux ?","explanation":"Vrai : formule de dérivation des puissances.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3955eaa8-7e39-4695-627d-c50d80bc54aa', 'common_mistakes', 10, '{"mistakes":["Oublier la règle du produit ($(uv)'' \\neq u''v''$).","Erreur de signe dans $\\frac{u''v - uv''}{v^2}$.","Dériver $e^{2x}$ comme $e^{2x}$ sans facteur 2 (composée)."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3955eaa8-7e39-4695-627d-c50d80bc54aa', 'recognition_guide', 11, '{"recognition":"Produit de deux fonctions → règle $(uv)''$ ; fraction → quotient ; $e^{u(x)}$ → composée.","bacApplication":"Le calcul de dérivées est omniprésent au BAC pour tableaux de variations, tangentes et optimisation."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3955eaa8-7e39-4695-627d-c50d80bc54aa', 'summary', 12, '{"points":["Mémoriser dérivées usuelles.","Produit, quotient, composée : trois règles essentielles.","Toujours simplifier $f''(x)$ avant étude de signe."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3955eaa8-7e39-4695-627d-c50d80bc54aa', 'checkpoint', 13, '{"questionType":"true_false","question":"$(\\cos x)'' = -\\sin x$.","explanation":"Vrai : dérivée trigonométrique standard.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3955eaa8-7e39-4695-627d-c50d80bc54aa', 'source_reference', 14, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 87–108","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        'a00da15c-ffe8-40aa-ef11-eeb8dbfc501a', '637d47e1-ec73-424d-6ca1-0171449fa1db', 'primitives', 'Primitives et équations différentielles simples', 'Rechercher $F$ telle que $F'' = f$ ; primitives usuelles.', 2, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'ab886dff-195e-41d0-051c-c6e61032cff3', 'a00da15c-ffe8-40aa-ef11-eeb8dbfc501a', 'notion-primitive', 'Notion de primitive', '$F$ est une primitive de $f$ sur $I$ si $F''(x) = f(x)$ pour tout $x \in I$.', 1, false,
          '« Trouver $F$ telle que $F'' = f$ » → recherche de primitive.', 'Les primitives préparent le calcul intégral et la résolution d''équations différentielles $y'' = ay + b$.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 87–108'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '8ee5b240-2c4c-45ca-4ee3-7115d36786f6', 'ab886dff-195e-41d0-051c-c6e61032cff3', 'verifier-primitive', 'Vérifier qu''une fonction est primitive d''une autre', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '3ae3dc1e-fec4-4a96-7aa7-1cfd4f99e3e1', 'ab886dff-195e-41d0-051c-c6e61032cff3', 'trouver-primitive-polynome', 'Trouver une primitive d''un polynôme', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'a35923c5-7047-488b-a4ac-d1daafd3138f', 'ab886dff-195e-41d0-051c-c6e61032cff3', 'cours-principal', 'Notion de primitive', '$F$ est une primitive de $f$ sur $I$ si $F''(x) = f(x)$ pour tout $x \in I$.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 87–108'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'a35923c5-7047-488b-a4ac-d1daafd3138f';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a35923c5-7047-488b-a4ac-d1daafd3138f', 'heading', 1, '{"text":"Notion de primitive"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a35923c5-7047-488b-a4ac-d1daafd3138f', 'explanation', 2, '{"text":"**Chapitre : DÉRIVATION – PRIMITIVES**\n\nUne **primitive** de $f$ « remonte » la dérivation : c''est l''opération inverse locale de la dérivée, à constante près.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a35923c5-7047-488b-a4ac-d1daafd3138f', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nSi $F'' = f$, alors connaître $F$ permet de retrouver des informations globales sur $f$ (aires, évolution cumulée)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a35923c5-7047-488b-a4ac-d1daafd3138f', 'explanation', 4, '{"text":"### Traitement formel\n\nSi $F$ primitive de $f$ sur $I$, alors toute primitive est $F + C$ ($C \\in \\mathbb{R}$) : famille de primitives."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a35923c5-7047-488b-a4ac-d1daafd3138f', 'formula', 5, '{"text":"F'' = f \\Rightarrow F(x) = \\int f(x)\\,dx + C \\quad ; \\quad \\text{primitives de } x^n : \\frac{x^{n+1}}{n+1} + C \\ (n \\neq -1)","meaning":"Notation intégrale informelle ; règle inverse de $(x^n)''$.","variables":"$C$ : constante d''intégration ; $I$ : intervalle ouvert.","conditions":"$f$ continue sur $I$ garantit l''existence de primitives (théorème admis).","manipulation":"Dériver la candidate $F$ : si on retrouve $f$, c''est une primitive."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a35923c5-7047-488b-a4ac-d1daafd3138f', 'prediction', 6, '{"question":"Quelle est une primitive de $f(x) = 2x$ ?","hint":"Quelle fonction a pour dérivée $2x$ ?","explanation":"$F(x) = x^2 + C$ convient pour tout $C$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a35923c5-7047-488b-a4ac-d1daafd3138f', 'worked_example', 7, '{"title":"Primitive de $f(x) = 3x^2 - 4x + 1$","steps":["Primitive terme à terme : $F(x) = x^3 - 2x^2 + x + C$.","Vérification : $F''(x) = 3x^2 - 4x + 1 = f(x)$.","$C$ reste arbitraire sans condition initiale."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a35923c5-7047-488b-a4ac-d1daafd3138f', 'question', 8, '{"questionType":"true_false","question":"Une primitive de $f(x) = 5$ sur $\\mathbb{R}$ est $5x + 3$. Vrai ou faux ?","explanation":"Vrai : $(5x+3)'' = 5$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a35923c5-7047-488b-a4ac-d1daafd3138f', 'common_mistakes', 9, '{"mistakes":["Oublier la constante $C$.","Erreur sur $\\frac{x^{n+1}}{n+1}$ quand $n = -1$ (cas $\\ln |x|$).","Confondre primitive et intégrale définie."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a35923c5-7047-488b-a4ac-d1daafd3138f', 'recognition_guide', 10, '{"recognition":"« Trouver $F$ telle que $F'' = f$ » → recherche de primitive.","bacApplication":"Les primitives préparent le calcul intégral et la résolution d''équations différentielles $y'' = ay + b$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a35923c5-7047-488b-a4ac-d1daafd3138f', 'summary', 11, '{"points":["Primitive : opération inverse de dérivation.","Infinité de primitives : $F + C$.","Vérifier en dérivant."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a35923c5-7047-488b-a4ac-d1daafd3138f', 'checkpoint', 12, '{"questionType":"true_false","question":"Deux primitives d''une même fonction sur un intervalle diffèrent d''une constante.","explanation":"Vrai : conséquence directe du théorème sur les primitives.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'a35923c5-7047-488b-a4ac-d1daafd3138f', 'source_reference', 13, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 87–108","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '5f017e68-b511-4efa-5145-133dc9e5cde6', 'a00da15c-ffe8-40aa-ef11-eeb8dbfc501a', 'primitives-usuelles', 'Tableau des primitives usuelles', 'Primitives de $x^n$, $e^x$, $\frac{1}{x}$, $\sin x$, $\cos x$ et formes $u'' e^u$, $\frac{u''}{u}$.', 2, false,
          'Numérateur = dérivée du dénominateur → $\ln |u|$ ; facteur $u''$ avec $e^u$ → $e^u$.', 'Reconnaître $u''/u$ et $u'' e^u$ est une compétence clé pour les intégrales au BAC.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 87–108'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'a80de434-1a0c-4960-f29c-09691bb39ede', '5f017e68-b511-4efa-5145-133dc9e5cde6', 'utiliser-tableau-primitives', 'Utiliser le tableau des primitives usuelles', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '0845c986-4aa9-4ab3-595a-48c49a89f190', '5f017e68-b511-4efa-5145-133dc9e5cde6', 'reconnaitre-forme-u-prime', 'Reconnaître les formes $u''e^u$ et $u''/u$', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '45af1df3-8527-441d-7bab-10d8569bd21d', '5f017e68-b511-4efa-5145-133dc9e5cde6', 'cours-principal', 'Tableau des primitives usuelles', 'Primitives de $x^n$, $e^x$, $\frac{1}{x}$, $\sin x$, $\cos x$ et formes $u'' e^u$, $\frac{u''}{u}$.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 87–108'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '45af1df3-8527-441d-7bab-10d8569bd21d';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '45af1df3-8527-441d-7bab-10d8569bd21d', 'heading', 1, '{"text":"Tableau des primitives usuelles"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '45af1df3-8527-441d-7bab-10d8569bd21d', 'explanation', 2, '{"text":"**Chapitre : DÉRIVATION – PRIMITIVES**\n\nComme pour les dérivées, un **tableau de primitives** accélère le calcul : il faut reconnaître la structure $u'' \\times g(u)$.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '45af1df3-8527-441d-7bab-10d8569bd21d', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nLes formes $u'' e^u$ et $\\frac{u''}{u}$ apparaissent très souvent ; leur primitive s''écrit immédiatement en $e^u$ et $\\ln |u|$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '45af1df3-8527-441d-7bab-10d8569bd21d', 'explanation', 4, '{"text":"### Traitement formel\n\n$\\int u'' e^u\\, dx = e^u + C$ ; $\\int \\frac{u''}{u}\\, dx = \\ln |u| + C$ (avec $u$ ne s''annulant pas sur $I$)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '45af1df3-8527-441d-7bab-10d8569bd21d', 'formula', 5, '{"text":"\\int e^x dx = e^x + C \\quad ; \\quad \\int \\frac{1}{x} dx = \\ln|x| + C \\quad ; \\quad \\int \\cos x\\, dx = \\sin x + C","meaning":"Primitives de référence du programme.","variables":"$u$ : fonction composée ; $C$ : constante.","conditions":"Domaine adapté : $x \\neq 0$ pour $\\frac{1}{x}$ ; $u > 0$ ou $\\ln |u|$.","manipulation":"Identifier $u$ et $u''$ ; ajuster un coefficient multiplicatif si nécessaire."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '45af1df3-8527-441d-7bab-10d8569bd21d', 'prediction', 6, '{"question":"Une primitive de $e^{2x}$ est $\\frac{1}{2} e^{2x} + C$. Pourquoi le facteur $\\frac{1}{2}$ ?","hint":"Dérivée de $e^{2x}$ : composée avec $u = 2x$.","explanation":"$(\\frac{1}{2} e^{2x})'' = e^{2x}$ car $(2x)'' = 2$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '45af1df3-8527-441d-7bab-10d8569bd21d', 'worked_example', 7, '{"title":"Primitive de $f(x) = \\frac{2x}{x^2 + 1}$ sur $\\mathbb{R}$","steps":["Poser $u = x^2 + 1$, alors $u'' = 2x$.","$f = \\frac{u''}{u}$ : primitive $F(x) = \\ln(x^2 + 1) + C$ ($u > 0$).","Vérification : $F'' = \\frac{2x}{x^2+1}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '45af1df3-8527-441d-7bab-10d8569bd21d', 'question', 8, '{"questionType":"true_false","question":"Une primitive de $\\cos x$ est $\\sin x + 1$. Vrai ou faux ?","explanation":"Vrai : $(\\sin x + 1)'' = \\cos x$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '45af1df3-8527-441d-7bab-10d8569bd21d', 'common_mistakes', 9, '{"mistakes":["Oublier le coefficient $\\frac{1}{a}$ pour $e^{ax}$.","Utiliser $\\ln u$ sans valeur absolue quand $u$ peut être négative.","Confondre $\\int u'' u^n$ et $\\int \\frac{u''}{u}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '45af1df3-8527-441d-7bab-10d8569bd21d', 'recognition_guide', 10, '{"recognition":"Numérateur = dérivée du dénominateur → $\\ln |u|$ ; facteur $u''$ avec $e^u$ → $e^u$.","bacApplication":"Reconnaître $u''/u$ et $u'' e^u$ est une compétence clé pour les intégrales au BAC."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '45af1df3-8527-441d-7bab-10d8569bd21d', 'summary', 11, '{"points":["Tableau miroir des dérivées usuelles.","Formes $u'' e^u$ et $u''/u$ : primitives immédiates.","Toujours ajuster les coefficients."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '45af1df3-8527-441d-7bab-10d8569bd21d', 'checkpoint', 12, '{"questionType":"true_false","question":"$\\int \\frac{1}{x}\\, dx = \\ln x + C$ sur $]0,+\\infty[$.","explanation":"Vrai : sur les positifs, $|x| = x$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '45af1df3-8527-441d-7bab-10d8569bd21d', 'source_reference', 13, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 87–108","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO chapters (id, subject_id, slug, name, description, sort_order, is_demo) VALUES (
      '0a986ad4-f5c8-4657-cd52-8affecfe8762', 'e96aac84-78d2-4f65-0455-4ca28491978b', 'etude-fonctions', 'ÉTUDE DE FONCTIONS', 'Construire un tableau de variations, identifier extremums, asymptotes et convexité à partir de la dérivée.', 5, false
    ) ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false;
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        '7fc579d4-82a2-4d80-b4a5-f06f64098f0e', '0a986ad4-f5c8-4657-cd52-8affecfe8762', 'variations-extremums', 'Variations et extremums', 'Lien entre signe de $f''$ et monotonie ; maxima et minima locaux.', 1, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'b9493dda-2311-475b-feca-a284deeeccc5', '7fc579d4-82a2-4d80-b4a5-f06f64098f0e', 'tableau-variations', 'Tableau de variations', 'Organiser le signe de $f''$ et les limites aux bornes du domaine.', 1, false,
          'Énoncé « étudier et représenter $f$ » → enchaîner limites, $f''$, tableau, courbe.', 'L''étude de fonctions est un exercice-type au BAC : polynômes, rationnelles, ou combinaisons avec $\ln$ et $e^x$.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'cf235f17-2329-4ea6-4f0c-b9429da129aa', 'b9493dda-2311-475b-feca-a284deeeccc5', 'construire-tableau-variations', 'Construire un tableau de variations complet', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '2b631106-173a-4aec-e280-9b071c2c0054', 'b9493dda-2311-475b-feca-a284deeeccc5', 'interpreter-signe-derivee', 'Interpréter le signe de $f''$ sur un intervalle', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'b4900037-daf2-40d5-a00a-ae7d4f82f1be', 'b9493dda-2311-475b-feca-a284deeeccc5', 'cours-principal', 'Tableau de variations', 'Organiser le signe de $f''$ et les limites aux bornes du domaine.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'b4900037-daf2-40d5-a00a-ae7d4f82f1be';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b4900037-daf2-40d5-a00a-ae7d4f82f1be', 'heading', 1, '{"text":"Tableau de variations"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b4900037-daf2-40d5-a00a-ae7d4f82f1be', 'explanation', 2, '{"text":"**Chapitre : ÉTUDE DE FONCTIONS**\n\nL''**étude de fonction** au BAC suit une démarche systématique : domaine, limites, dérivée, signe de $f''$, tableau de variations, courbe.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b4900037-daf2-40d5-a00a-ae7d4f82f1be', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nSi $f'' > 0$ sur un intervalle, $f$ y est croissante ; si $f'' < 0$, décroissante. Les zéros de $f''$ signalent des extremums possibles."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b4900037-daf2-40d5-a00a-ae7d4f82f1be', 'explanation', 4, '{"text":"### Traitement formel\n\nSi $f$ dérivable sur $I$ : $f'' > 0$ sur $I$ $\\Rightarrow$ $f$ strictement croissante ; $f'' < 0$ $\\Rightarrow$ strictement décroissante."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b4900037-daf2-40d5-a00a-ae7d4f82f1be', 'formula', 5, '{"text":"f'' > 0 \\Rightarrow f \\nearrow \\quad ; \\quad f'' < 0 \\Rightarrow f \\searrow \\quad ; \\quad f''(a) = 0 \\Rightarrow \\text{ extremum possible}","meaning":"Règles de monotonie et condition nécessaire d''extremum intérieur.","variables":"$f''$ : dérivée première ; $a$ : point critique.","conditions":"$f''(a) = 0$ ne garantit pas un extremum (ex. $x^3$ en 0).","manipulation":"Factoriser $f''(x)$ ; tableau de signes ; relier aux variations de $f$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b4900037-daf2-40d5-a00a-ae7d4f82f1be', 'interactive_graph', 6, '{"title":"Étude complète d''une fonction rationnelle","config":{"vizType":"function_study","formula":"(x^2-1)/(x+2)","domain":[-4,4]},"annotations":["Repère domaine et asymptotes.","Relie tableau et graphique."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b4900037-daf2-40d5-a00a-ae7d4f82f1be', 'prediction', 7, '{"question":"Si $f''(x) = x(x-2)$, sur quels intervalles $f$ est-elle croissante ?","hint":"Signe du produit $x(x-2)$.","explanation":"$f'' > 0$ sur $]-\\infty,0[ \\cup ]2,+\\infty[$ : croissante sur ces intervalles."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b4900037-daf2-40d5-a00a-ae7d4f82f1be', 'worked_example', 8, '{"title":"Variations de $f(x) = x^3 - 3x + 1$","steps":["$f''(x) = 3x^2 - 3 = 3(x-1)(x+1)$.","$f'' > 0$ si $x < -1$ ou $x > 1$ ; $f'' < 0$ si $-1 < x < 1$.","Maximum local en $-1$, minimum local en $1$ ; tableau de variations complet."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b4900037-daf2-40d5-a00a-ae7d4f82f1be', 'question', 9, '{"questionType":"true_false","question":"Si $f'' > 0$ sur $[1,3]$, $f$ est croissante sur $[1,3]$. Vrai ou faux ?","explanation":"Vrai : théorème de monotonie par la dérivée.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b4900037-daf2-40d5-a00a-ae7d4f82f1be', 'common_mistakes', 10, '{"mistakes":["Oublier le domaine de définition dans le tableau.","Conclure à un extremum dès $f''(a) = 0$ sans changement de signe.","Erreur de signe sur produit ou quotient de facteurs."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b4900037-daf2-40d5-a00a-ae7d4f82f1be', 'recognition_guide', 11, '{"recognition":"Énoncé « étudier et représenter $f$ » → enchaîner limites, $f''$, tableau, courbe.","bacApplication":"L''étude de fonctions est un exercice-type au BAC : polynômes, rationnelles, ou combinaisons avec $\\ln$ et $e^x$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b4900037-daf2-40d5-a00a-ae7d4f82f1be', 'summary', 12, '{"points":["Signe de $f''$ $\\Rightarrow$ variations de $f$.","Points critiques : zéros de $f''$ dans le domaine.","Tableau = synthèse limites + variations."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b4900037-daf2-40d5-a00a-ae7d4f82f1be', 'checkpoint', 13, '{"questionType":"true_false","question":"$f''(a) = 0$ implique toujours un extremum en $a$.","explanation":"Faux : point d''inflexion possible (ex. $x^3$ en 0).","answer":false}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '28e37c22-e6ae-4384-782a-02c8cebb900a', '7fc579d4-82a2-4d80-b4a5-f06f64098f0e', 'extremums-optimisation', 'Extremums locaux et problèmes d''optimisation', 'Identifier maxima/minima et modéliser un problème concret.', 2, false,
          'Problème de « plus grande aire », « coût minimal » → modèle $f(x)$ + étude de $f$.', 'Les problèmes d''optimisation au BAC mêlent géométrie ou économie élémentaire et étude de fonction sur un intervalle.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'f5253152-8b35-4194-1f30-817e7608664a', '28e37c22-e6ae-4384-782a-02c8cebb900a', 'determiner-extremum-local', 'Déterminer les extremums locaux d''une fonction', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '6872ab8e-dce1-4a79-3264-7496c7c62a64', '28e37c22-e6ae-4384-782a-02c8cebb900a', 'modeliser-optimisation', 'Modéliser et résoudre un problème d''optimisation simple', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '211e10bb-4481-4b75-48cc-0c218c9a9103', '28e37c22-e6ae-4384-782a-02c8cebb900a', 'cours-principal', 'Extremums locaux et problèmes d''optimisation', 'Identifier maxima/minima et modéliser un problème concret.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '211e10bb-4481-4b75-48cc-0c218c9a9103';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '211e10bb-4481-4b75-48cc-0c218c9a9103', 'heading', 1, '{"text":"Extremums locaux et problèmes d''optimisation"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '211e10bb-4481-4b75-48cc-0c218c9a9103', 'explanation', 2, '{"text":"**Chapitre : ÉTUDE DE FONCTIONS**\n\nUn **extremum local** est un maximum ou minimum « au voisinage » d''un point ; en optimisation, on cherche la meilleure valeur d''une grandeur modélisée par $f$.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '211e10bb-4481-4b75-48cc-0c218c9a9103', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nAu sommet d''une col (maximum) ou au fond d''un creux (minimum), la tangente est horizontale si $f$ est dérivable : $f''(a) = 0$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '211e10bb-4481-4b75-48cc-0c218c9a9103', 'explanation', 4, '{"text":"### Traitement formel\n\nMaximum local en $a$ : $\\exists\\, \\eta > 0$, $\\forall x \\in ]a-\\eta, a+\\eta[$, $f(x) \\leq f(a)$. Minimum local : inégalité inversée."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '211e10bb-4481-4b75-48cc-0c218c9a9103', 'formula', 5, '{"text":"f''(a) = 0 \\text{ et } f'' \\text{ change de } + \\text{ à } - \\Rightarrow \\text{ max local}","meaning":"Critère du changement de signe de $f''$.","variables":"$a$ : abscisse critique ; $f(a)$ : valeur extrémale locale.","conditions":"Sur segment fermé $[a,b]$, extremum global : comparer valeurs aux critiques et aux bornes.","manipulation":"Résoudre $f''(x) = 0$ ; étudier signe ; calculer $f$ aux points retenus."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '211e10bb-4481-4b75-48cc-0c218c9a9103', 'interactive_graph', 6, '{"title":"Extremums d''une cubique","config":{"vizType":"function_study","formula":"x^3 - 3*x","domain":[-3,3]},"annotations":["Maximum en $x = -1$, minimum en $x = 1$.","Courbe cohérente avec $f''$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '211e10bb-4481-4b75-48cc-0c218c9a9103', 'prediction', 7, '{"question":"Pour $f(x) = -x^2 + 4x$, où se situe le maximum ?","hint":"$f''(x) = -2x + 4$ ; annule en $x = 2$.","explanation":"Maximum en $x = 2$ (parabole tournée vers le bas)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '211e10bb-4481-4b75-48cc-0c218c9a9103', 'worked_example', 8, '{"title":"Optimiser l''aire d''un rectangle de périmètre 20","steps":["Modèle : largeur $x$, longueur $10 - x$, aire $A(x) = x(10-x)$, $x \\in ]0,10[$.","$A''(x) = 10 - 2x = 0 \\Rightarrow x = 5$ (carré).","$A(5) = 25$ : aire maximale pour le carré."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '211e10bb-4481-4b75-48cc-0c218c9a9103', 'question', 9, '{"questionType":"true_false","question":"Sur $[0,2]$, $f(x) = x(2-x)$ admet un maximum en $x = 1$. Vrai ou faux ?","explanation":"Vrai : parabole, sommet en $x = 1$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '211e10bb-4481-4b75-48cc-0c218c9a9103', 'common_mistakes', 10, '{"mistakes":["Ne comparer que les points critiques sans les bornes du segment.","Confondre maximum local et global.","Oublier les contraintes du modèle (domaine physique)."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '211e10bb-4481-4b75-48cc-0c218c9a9103', 'recognition_guide', 11, '{"recognition":"Problème de « plus grande aire », « coût minimal » → modèle $f(x)$ + étude de $f$.","bacApplication":"Les problèmes d''optimisation au BAC mêlent géométrie ou économie élémentaire et étude de fonction sur un intervalle."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '211e10bb-4481-4b75-48cc-0c218c9a9103', 'summary', 12, '{"points":["Extremum local : changement de signe de $f''$.","Extremum global sur segment : comparer critiques et bornes.","Modéliser avant de dériver."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '211e10bb-4481-4b75-48cc-0c218c9a9103', 'checkpoint', 13, '{"questionType":"true_false","question":"Sur un segment, l''extremum global est toujours atteint en un point où $f'' = 0$.","explanation":"Faux : peut être atteint aux bornes $a$ ou $b$.","answer":false}', false, 'approved'
            );
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        '3a7f9dd7-9048-426b-91fc-7bdba1171811', '0a986ad4-f5c8-4657-cd52-8affecfe8762', 'convexite-asymptotes', 'Convexité et asymptotes', 'Inflexion, concavité et branches infinies.', 2, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'ac88a007-fbc9-411c-be88-4b175cf192fe', '3a7f9dd7-9048-426b-91fc-7bdba1171811', 'convexite-concavite', 'Convexité et point d''inflexion', 'Signe de $f''''$ et courbure de la courbe.', 1, false,
          'Demande de « convexité » ou « point d''inflexion » → dérivée seconde et signe.', 'La convexité complète l''étude de fonction au BAC, notamment pour les fonctions mélangeant polynôme et exponentielle.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '520b5abb-c42b-4c51-e44a-213282fa3545', 'ac88a007-fbc9-411c-be88-4b175cf192fe', 'etudier-convexite', 'Étudier la convexité via $f''''$', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'a69258f0-da60-4d69-1894-22184291c2d7', 'ac88a007-fbc9-411c-be88-4b175cf192fe', 'identifier-point-inflexion', 'Identifier un point d''inflexion', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '25da6fd7-cd00-4941-cb32-41d80a6ecb78', 'ac88a007-fbc9-411c-be88-4b175cf192fe', 'cours-principal', 'Convexité et point d''inflexion', 'Signe de $f''''$ et courbure de la courbe.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '25da6fd7-cd00-4941-cb32-41d80a6ecb78';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '25da6fd7-cd00-4941-cb32-41d80a6ecb78', 'heading', 1, '{"text":"Convexité et point d''inflexion"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '25da6fd7-cd00-4941-cb32-41d80a6ecb78', 'explanation', 2, '{"text":"**Chapitre : ÉTUDE DE FONCTIONS**\n\nLa **convexité** décrit la « forme » de la courbe : convexe si elle « encadre » ses tangentes, concave si elle est « au-dessus » de ses tangentes localement.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '25da6fd7-cd00-4941-cb32-41d80a6ecb78', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nSi $f'''' > 0$, la courbe est convexe (croissance de $f''$) ; si $f'''' < 0$, concave. Un **point d''inflexion** change de convexité."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '25da6fd7-cd00-4941-cb32-41d80a6ecb78', 'explanation', 4, '{"text":"### Traitement formel\n\n$f$ convexe sur $I$ si $\\forall a,b \\in I$, $f((1-t)a + tb) \\leq (1-t)f(a) + tf(b)$. Pratique : $f'''' > 0$ sur $I$ $\\Rightarrow$ convexe."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '25da6fd7-cd00-4941-cb32-41d80a6ecb78', 'formula', 5, '{"text":"f'''' > 0 \\Rightarrow \\text{ convexe} \\quad ; \\quad f'''' < 0 \\Rightarrow \\text{ concave} \\quad ; \\quad f''''(a) = 0 \\text{ et changement de signe } \\Rightarrow \\text{ inflexion}","meaning":"Critères par la dérivée seconde.","variables":"$f''''$ : dérivée seconde ; tangente en point d''inflexion traverse la courbe.","conditions":"$f$ doit être deux fois dérivable sur l''intervalle étudié.","manipulation":"Calculer $f''''$ ; tableau de signes ; relier à la forme de la courbe."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '25da6fd7-cd00-4941-cb32-41d80a6ecb78', 'interactive_graph', 6, '{"title":"Point d''inflexion d''une cubique","config":{"vizType":"function_study","formula":"x^3","domain":[-2,2]},"annotations":["Inflexion en $(0,0)$.","$f''''$ change de signe en 0."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '25da6fd7-cd00-4941-cb32-41d80a6ecb78', 'prediction', 7, '{"question":"Si $f(x) = x^3$, que vaut $f''''(0)$ et que peut-on conclure ?","hint":"$f''''(x) = 6x$.","explanation":"$f''''(0) = 0$ avec changement de signe : point d''inflexion en 0."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '25da6fd7-cd00-4941-cb32-41d80a6ecb78', 'worked_example', 8, '{"title":"Convexité de $f(x) = x e^{-x}$ sur $[0,+\\infty[$","steps":["$f''(x) = (1-x)e^{-x}$ ; $f''''(x) = (x-2)e^{-x}$.","$f'''' > 0$ si $x > 2$ : convexe sur $[2,+\\infty[$.","$f'''' < 0$ si $0 \\leq x < 2$ : concave sur $[0,2[$ ; inflexion en $x = 2$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '25da6fd7-cd00-4941-cb32-41d80a6ecb78', 'question', 9, '{"questionType":"true_false","question":"$f(x) = x^2$ est convexe sur $\\mathbb{R}$. Vrai ou faux ?","explanation":"Vrai : $f''''(x) = 2 > 0$ partout.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '25da6fd7-cd00-4941-cb32-41d80a6ecb78', 'common_mistakes', 10, '{"mistakes":["Confondre point d''inflexion et extremum ($x^3$ en 0).","Conclure à inflexion dès $f''''(a) = 0$ sans changement de signe.","Oublier de calculer $f''''$ après une $f''$ produit/quotient."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '25da6fd7-cd00-4941-cb32-41d80a6ecb78', 'recognition_guide', 11, '{"recognition":"Demande de « convexité » ou « point d''inflexion » → dérivée seconde et signe.","bacApplication":"La convexité complète l''étude de fonction au BAC, notamment pour les fonctions mélangeant polynôme et exponentielle."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '25da6fd7-cd00-4941-cb32-41d80a6ecb78', 'summary', 12, '{"points":["$f'''' > 0$ : convexe ; $f'''' < 0$ : concave.","Inflexion : $f''''$ s''annule en changeant de signe.","Compléter le tableau de variations avec la convexité."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '25da6fd7-cd00-4941-cb32-41d80a6ecb78', 'checkpoint', 13, '{"questionType":"true_false","question":"Un extremum local implique toujours un point d''inflexion.","explanation":"Faux : maximum d''une parabole sans changement de convexité global.","answer":false}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '4cd9c2a6-d69f-445d-10d7-aeede1ae758d', '3a7f9dd7-9048-426b-91fc-7bdba1171811', 'asymptotes-branches', 'Asymptotes et branches infinies', 'Asymptotes verticales, horizontales et obliques.', 2, false,
          'Fonction rationnelle → limites en poles et en $\pm\infty$ ; division pour oblique.', 'Le tracé de courbe au BAC exige asymptotes correctes et cohérence avec le tableau de variations.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'be5f5d73-2f96-456b-c1fe-57c5b8928704', '4cd9c2a6-d69f-445d-10d7-aeede1ae758d', 'determiner-asymptotes', 'Déterminer asymptotes verticales et horizontales', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'aa029b8e-b579-4223-466a-0b29b41b24df', '4cd9c2a6-d69f-445d-10d7-aeede1ae758d', 'asymptote-oblique', 'Rechercher une asymptote oblique en $\pm\infty$', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '5220bd7b-c455-45ac-e7b6-4fde86179238', '4cd9c2a6-d69f-445d-10d7-aeede1ae758d', 'cours-principal', 'Asymptotes et branches infinies', 'Asymptotes verticales, horizontales et obliques.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '5220bd7b-c455-45ac-e7b6-4fde86179238';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5220bd7b-c455-45ac-e7b6-4fde86179238', 'heading', 1, '{"text":"Asymptotes et branches infinies"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5220bd7b-c455-45ac-e7b6-4fde86179238', 'explanation', 2, '{"text":"**Chapitre : ÉTUDE DE FONCTIONS**\n\nLes **asymptotes** décrivent le comportement de la courbe à l''infini ou près d''une discontinuité ; elles guident le tracé au BAC.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5220bd7b-c455-45ac-e7b6-4fde86179238', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nAsymptote verticale $x = a$ : la courbe « monte ou descend » verticalement près de $a$. Horizontale $y = b$ : la courbe se rapproche de la droite $y = b$ à l''infini."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5220bd7b-c455-45ac-e7b6-4fde86179238', 'explanation', 4, '{"text":"### Traitement formel\n\nAsymptote verticale $x = a$ si $\\lim_{x \\to a^\\pm} f(x) = \\pm\\infty$. Horizontale $y = b$ si $\\lim_{x \\to \\pm\\infty} f(x) = b$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5220bd7b-c455-45ac-e7b6-4fde86179238', 'formula', 5, '{"text":"y = b \\text{ horizontale si } \\lim_{x \\to \\pm\\infty} f(x) = b \\quad ; \\quad y = ax + b \\text{ oblique si } \\lim_{x \\to \\pm\\infty} [f(x) - (ax+b)] = 0","meaning":"Définitions par limites ; oblique : division euclidienne du numérateur si rationnelle.","variables":"$a$ : pole vertical ; $b$ : ordonnée à l''infini ; $a, b$ oblique : coefficients.","conditions":"Oblique pour rationnelle : degré numérateur = degré dénominateur + 1.","manipulation":"Limites en $\\pm\\infty$ ; pour oblique : $a = \\lim \\frac{f(x)}{x}$, $b = \\lim (f(x)-ax)$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5220bd7b-c455-45ac-e7b6-4fde86179238', 'interactive_graph', 6, '{"title":"Hyperbole et asymptotes","config":{"vizType":"function_study","formula":"(2*x+1)/(x-1)","domain":[-4,6]},"annotations":["Asymptote verticale $x = 1$.","Horizontale $y = 2$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5220bd7b-c455-45ac-e7b6-4fde86179238', 'prediction', 7, '{"question":"Pour $f(x) = \\frac{1}{x}$, quelle asymptote verticale ?","hint":"Dénominateur nul en $x = 0$.","explanation":"Asymptote verticale $x = 0$ ; horizontale $y = 0$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5220bd7b-c455-45ac-e7b6-4fde86179238', 'worked_example', 8, '{"title":"Asymptote oblique de $f(x) = \\frac{x^2 + 1}{x}$","steps":["Division : $f(x) = x + \\frac{1}{x}$.","$\\lim_{x \\to \\pm\\infty} \\frac{1}{x} = 0$ : oblique $y = x$.","Asymptote verticale $x = 0$ (dénominateur)."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5220bd7b-c455-45ac-e7b6-4fde86179238', 'question', 9, '{"questionType":"true_false","question":"$f(x) = \\frac{1}{x-3}$ admet une asymptote verticale $x = 3$. Vrai ou faux ?","explanation":"Vrai : pôle en $x = 3$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5220bd7b-c455-45ac-e7b6-4fde86179238', 'common_mistakes', 10, '{"mistakes":["Confondre trou et asymptote verticale.","Oublier l''asymptote oblique quand degré num = degré den + 1.","Tracer une asymptote qui coupe la courbe (normal pour oblique)."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5220bd7b-c455-45ac-e7b6-4fde86179238', 'recognition_guide', 11, '{"recognition":"Fonction rationnelle → limites en poles et en $\\pm\\infty$ ; division pour oblique.","bacApplication":"Le tracé de courbe au BAC exige asymptotes correctes et cohérence avec le tableau de variations."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5220bd7b-c455-45ac-e7b6-4fde86179238', 'summary', 12, '{"points":["Verticale : limite infinie en $a$.","Horizontale : limite finie à l''infini.","Oblique : quotient euclidien ou limites de $f(x)/x$ et $f(x)-ax$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5220bd7b-c455-45ac-e7b6-4fde86179238', 'checkpoint', 13, '{"questionType":"true_false","question":"Toute fonction rationnelle propre admet une asymptote oblique.","explanation":"Faux : si degré num $\\leq$ degré den, horizontale ou pas d''oblique.","answer":false}', false, 'approved'
            );
INSERT INTO chapters (id, subject_id, slug, name, description, sort_order, is_demo) VALUES (
      'e247307d-a398-4d2e-aeb0-1d51833357e9', 'e96aac84-78d2-4f65-0455-4ca28491978b', 'logarithme-neperien', 'LOGARITHME NÉPÉRIEN', 'Fonction $\ln$ : définition, propriétés algébriques, dérivée, étude et équations logarithmiques.

Référence : Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie), Manuel officiel, pp. 131–163.', 6, false
    ) ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false;
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        'ce46e665-56eb-4da3-0446-f884347d6bce', 'e247307d-a398-4d2e-aeb0-1d51833357e9', 'definition-proprietes-ln', 'Définition et propriétés algébriques', 'Réciproque de l''exponentielle sur $]0,+\infty[$ ; règles de calcul.', 1, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'ee6091ec-eb94-4e32-9779-e213214bd267', 'ce46e665-56eb-4da3-0446-f884347d6bce', 'definition-ln', 'Définition de la fonction logarithme népérien', '$\ln$ est la réciproque de $x \mapsto e^x$ sur $\mathbb{R}^*$.', 1, false,
          'Équation $e^{f(x)} = k$ avec $k > 0$ → passer à $\ln$ des deux côtés.', 'La fonction $\ln$ intervient dans les équations exponentielles et l''étude de fonctions logarithmiques au BAC.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 131–163'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'c1d3f042-514e-477c-50fc-6a91bcacb644', 'ee6091ec-eb94-4e32-9779-e213214bd267', 'interpreter-ln', 'Interpréter $\ln x$ comme réciproque de $e^x$', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '22937758-b60b-4309-dc2c-62c0aad35a65', 'ee6091ec-eb94-4e32-9779-e213214bd267', 'domaine-ln', 'Identifier le domaine de définition de $\ln$', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '3e9ccc83-5f75-4b8c-807c-f7c6bc3a1510', 'ee6091ec-eb94-4e32-9779-e213214bd267', 'cours-principal', 'Définition de la fonction logarithme népérien', '$\ln$ est la réciproque de $x \mapsto e^x$ sur $\mathbb{R}^*$.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 131–163'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '3e9ccc83-5f75-4b8c-807c-f7c6bc3a1510';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e9ccc83-5f75-4b8c-807c-f7c6bc3a1510', 'heading', 1, '{"text":"Définition de la fonction logarithme népérien"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e9ccc83-5f75-4b8c-807c-f7c6bc3a1510', 'explanation', 2, '{"text":"**Chapitre : LOGARITHME NÉPÉRIEN**\n\nLe **logarithme népérien** $\\ln$ est la fonction réciproque de l''exponentielle sur $]0,+\\infty[$ : $\\ln x = y \\Leftrightarrow e^y = x$ avec $x > 0$.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e9ccc83-5f75-4b8c-807c-f7c6bc3a1510', 'explanation', 3, '{"text":"### Comprendre l''idée\n\n$\\ln x$ mesure l''exposant auquel il faut élever $e$ pour obtenir $x$. Il n''existe que pour $x > 0$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e9ccc83-5f75-4b8c-807c-f7c6bc3a1510', 'explanation', 4, '{"text":"### Traitement formel\n\nPour $x > 0$ : $\\ln x = y \\iff e^y = x$. Propriétés : $\\ln 1 = 0$, $\\ln e = 1$, $\\ln$ strictement croissante sur $]0,+\\infty[$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e9ccc83-5f75-4b8c-807c-f7c6bc3a1510', 'formula', 5, '{"text":"e^{\\ln x} = x \\ (x > 0) \\quad ; \\quad \\ln(e^x) = x","meaning":"Relations fondamentales réciproque entre $\\ln$ et $\\exp$.","variables":"$x > 0$ pour $\\ln x$ ; $x \\in \\mathbb{R}$ pour $e^x$.","conditions":"Ne jamais appliquer $\\ln$ à une expression pouvant être $\\leq 0$ sans étude préalable.","manipulation":"Pour résoudre $e^A = B$ : $A = \\ln B$ si $B > 0$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e9ccc83-5f75-4b8c-807c-f7c6bc3a1510', 'interactive_graph', 6, '{"title":"Courbe de $\\ln$","config":{"vizType":"logarithm_graph","base":"e","domain":[0.1,8]},"annotations":["Domaine $]0,+\\infty[$.","Passe par $(1,0)$ et $(e,1)$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e9ccc83-5f75-4b8c-807c-f7c6bc3a1510', 'prediction', 7, '{"question":"Que vaut $\\ln 1$ ? Et $\\ln e$ ?","hint":"Réciproque de $e^x$ : $e^0 = 1$, $e^1 = e$.","explanation":"$\\ln 1 = 0$ et $\\ln e = 1$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e9ccc83-5f75-4b8c-807c-f7c6bc3a1510', 'worked_example', 8, '{"title":"Résoudre $e^{2x} = 5$","steps":["$x \\in \\mathbb{R}$ ; $5 > 0$ : on peut prendre $\\ln$.","$2x = \\ln 5$ donc $x = \\frac{\\ln 5}{2}$.","Solution unique sur $\\mathbb{R}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e9ccc83-5f75-4b8c-807c-f7c6bc3a1510', 'question', 9, '{"questionType":"true_false","question":"$\\ln x$ est défini pour $x = -2$. Vrai ou faux ?","explanation":"Faux : domaine $]0,+\\infty[$ uniquement.","answer":false}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e9ccc83-5f75-4b8c-807c-f7c6bc3a1510', 'common_mistakes', 10, '{"mistakes":["Appliquer $\\ln$ aux deux membres sans vérifier la positivité.","Écrire $\\ln(a+b) = \\ln a + \\ln b$ (faux).","Oublier que $\\ln 0$ n''existe pas."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e9ccc83-5f75-4b8c-807c-f7c6bc3a1510', 'recognition_guide', 11, '{"recognition":"Équation $e^{f(x)} = k$ avec $k > 0$ → passer à $\\ln$ des deux côtés.","bacApplication":"La fonction $\\ln$ intervient dans les équations exponentielles et l''étude de fonctions logarithmiques au BAC."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e9ccc83-5f75-4b8c-807c-f7c6bc3a1510', 'summary', 12, '{"points":["$\\ln$ = réciproque de $\\exp$ sur $]0,+\\infty[$.","Valeurs repères : $\\ln 1 = 0$, $\\ln e = 1$.","Toujours vérifier $x > 0$ avant $\\ln x$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e9ccc83-5f75-4b8c-807c-f7c6bc3a1510', 'checkpoint', 13, '{"questionType":"true_false","question":"Pour tout $x > 0$, $e^{\\ln x} = x$.","explanation":"Vrai : définition de la réciproque.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e9ccc83-5f75-4b8c-807c-f7c6bc3a1510', 'source_reference', 14, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 131–163","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '7e667944-5efc-4699-25db-eeedd11458b7', 'ce46e665-56eb-4da3-0446-f884347d6bce', 'proprietes-algebriques-ln', 'Propriétés $\ln(ab)$, $\ln(a/b)$, $\ln(a^n)$', 'Le logarithme transforme produits en sommes et puissances en facteurs.', 2, false,
          'Somme de logarithmes → regrouper en un seul ; différence → quotient.', 'La simplification d''expressions logarithmiques précède souvent la résolution d''équations ou la dérivation au BAC.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 131–163'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '54c1f0ce-a48e-4e45-bf34-2c6d2aba16ef', '7e667944-5efc-4699-25db-eeedd11458b7', 'appliquer-regles-ln', 'Appliquer les règles algébriques du logarithme', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '0ff7ef74-6d28-4a50-cd59-00344cb7d36e', '7e667944-5efc-4699-25db-eeedd11458b7', 'simplifier-expression-ln', 'Simplifier une expression contenant des logarithmes', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'babdf19a-4e66-4af0-352f-6f7b395387fb', '7e667944-5efc-4699-25db-eeedd11458b7', 'cours-principal', 'Propriétés $\ln(ab)$, $\ln(a/b)$, $\ln(a^n)$', 'Le logarithme transforme produits en sommes et puissances en facteurs.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 131–163'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'babdf19a-4e66-4af0-352f-6f7b395387fb';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'babdf19a-4e66-4af0-352f-6f7b395387fb', 'heading', 1, '{"text":"Propriétés $\\ln(ab)$, $\\ln(a/b)$, $\\ln(a^n)$"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'babdf19a-4e66-4af0-352f-6f7b395387fb', 'explanation', 2, '{"text":"**Chapitre : LOGARITHME NÉPÉRIEN**\n\nLes **propriétés algébriques** du logarithme simplifient les calculs : produit $\\to$ somme, quotient $\\to$ différence, puissance $\\to$ facteur.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'babdf19a-4e66-4af0-352f-6f7b395387fb', 'explanation', 3, '{"text":"### Comprendre l''idée\n\n$\\ln$ « abaisse » les exponentielles : une multiplication sous $\\ln$ devient une addition."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'babdf19a-4e66-4af0-352f-6f7b395387fb', 'explanation', 4, '{"text":"### Traitement formel\n\nPour $a, b > 0$ et $n \\in \\mathbb{Z}$ : $\\ln(ab) = \\ln a + \\ln b$ ; $\\ln(a/b) = \\ln a - \\ln b$ ; $\\ln(a^n) = n \\ln a$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'babdf19a-4e66-4af0-352f-6f7b395387fb', 'formula', 5, '{"text":"\\ln(ab) = \\ln a + \\ln b \\quad ; \\quad \\ln\\left(\\frac{a}{b}\\right) = \\ln a - \\ln b \\quad ; \\quad \\ln(a^n) = n\\ln a","meaning":"Règles de calcul indispensables au BAC.","variables":"$a, b > 0$ ; $n$ entier relatif.","conditions":"Arguments strictement positifs ; $\\ln 1 = 0$ simplifie les constantes.","manipulation":"Factoriser sous une seule $\\ln$ ou développer selon l''objectif (résolution ou dérivation)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'babdf19a-4e66-4af0-352f-6f7b395387fb', 'interactive_graph', 6, '{"title":"Comparaison $\\ln x$ et $\\ln(2x)$","config":{"vizType":"logarithm_graph","base":"e","domain":[0.2,10],"compare":"ln(2x)"},"annotations":[]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'babdf19a-4e66-4af0-352f-6f7b395387fb', 'prediction', 7, '{"question":"Simplifie $\\ln 3 + \\ln 5$.","hint":"Produit $\\to$ somme, donc l''inverse : somme $\\to$ produit.","explanation":"$\\ln 3 + \\ln 5 = \\ln 15$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'babdf19a-4e66-4af0-352f-6f7b395387fb', 'worked_example', 8, '{"title":"Simplifier $A = \\ln 8 - \\ln 2 + \\ln e^3$","steps":["$\\ln 8 - \\ln 2 = \\ln(8/2) = \\ln 4$.","$\\ln e^3 = 3$.","$A = \\ln 4 + 3$ (ou $\\ln(4e^3)$)."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'babdf19a-4e66-4af0-352f-6f7b395387fb', 'question', 9, '{"questionType":"true_false","question":"$\\ln(9) = 2\\ln 3$. Vrai ou faux ?","explanation":"Vrai : $\\ln(3^2) = 2\\ln 3$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'babdf19a-4e66-4af0-352f-6f7b395387fb', 'common_mistakes', 10, '{"mistakes":["Distribuer $\\ln$ sur une somme.","Oublier que $\\ln(a-b)$ n''a pas de formule simple.","Utiliser $\\ln(a^n) = n\\ln a$ avec $a \\leq 0$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'babdf19a-4e66-4af0-352f-6f7b395387fb', 'recognition_guide', 11, '{"recognition":"Somme de logarithmes → regrouper en un seul ; différence → quotient.","bacApplication":"La simplification d''expressions logarithmiques précède souvent la résolution d''équations ou la dérivation au BAC."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'babdf19a-4e66-4af0-352f-6f7b395387fb', 'summary', 12, '{"points":["Produit $\\to$ somme ; quotient $\\to$ différence.","Puissance $\\to$ facteur : $\\ln(a^n) = n\\ln a$.","Arguments toujours $> 0$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'babdf19a-4e66-4af0-352f-6f7b395387fb', 'checkpoint', 13, '{"questionType":"true_false","question":"$\\ln(ab) = \\ln a \\times \\ln b$ pour $a,b > 0$.","explanation":"Faux : c''est une somme, pas un produit.","answer":false}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'babdf19a-4e66-4af0-352f-6f7b395387fb', 'source_reference', 14, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 131–163","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        'f6710f3a-f6bc-4083-a498-2827d330fde2', 'e247307d-a398-4d2e-aeb0-1d51833357e9', 'derivee-equations-ln', 'Dérivée et équations logarithmiques', '$(\ln u)'' = u''/u$ ; résolution d''inéquations et d''équations.', 2, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'd18e900f-5a8e-4b2e-b627-43c5cd23195d', 'f6710f3a-f6bc-4083-a498-2827d330fde2', 'derivee-ln', 'Dérivée de $\ln u$', 'Formule $(\ln u)'' = \frac{u''}{u}$ avec $u > 0$.', 1, false,
          'Fonction $\ln(u(x))$ → dérivée $u''/u$ ; étude classique $\frac{\ln x}{x}$.', 'Les fonctions $x \ln x$, $\frac{\ln x}{x}$ et $\ln(1+x)$ sont des classiques d''étude au BAC.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 131–163'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '5c82357d-aabc-4229-bdba-df7c7997da9c', 'd18e900f-5a8e-4b2e-b627-43c5cd23195d', 'deriver-ln-u', 'Dériver une composée $\ln(u(x))$', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '00a2bdf2-19a1-4b1a-d6ce-849e712c593e', 'd18e900f-5a8e-4b2e-b627-43c5cd23195d', 'etudier-fonction-ln', 'Étudier une fonction contenant $\ln$', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '59b3956e-440d-4452-6d39-9b5e6580840c', 'd18e900f-5a8e-4b2e-b627-43c5cd23195d', 'cours-principal', 'Dérivée de $\ln u$', 'Formule $(\ln u)'' = \frac{u''}{u}$ avec $u > 0$.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 131–163'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '59b3956e-440d-4452-6d39-9b5e6580840c';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '59b3956e-440d-4452-6d39-9b5e6580840c', 'heading', 1, '{"text":"Dérivée de $\\ln u$"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '59b3956e-440d-4452-6d39-9b5e6580840c', 'explanation', 2, '{"text":"**Chapitre : LOGARITHME NÉPÉRIEN**\n\nLa dérivée de $\\ln x$ est $\\frac{1}{x}$ ; plus généralement $(\\ln u)'' = \\frac{u''}{u}$, condition essentielle pour l''étude de fonctions logarithmiques.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '59b3956e-440d-4452-6d39-9b5e6580840c', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nLa pente de $\\ln x$ diminue quand $x$ augmente : croissance de plus en plus lente, concave sur $]0,+\\infty[$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '59b3956e-440d-4452-6d39-9b5e6580840c', 'explanation', 4, '{"text":"### Traitement formel\n\n$(\\ln x)'' = \\frac{1}{x}$ sur $]0,+\\infty[$ ; $(\\ln u)'' = \\frac{u''}{u}$ où $u(x) > 0$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '59b3956e-440d-4452-6d39-9b5e6580840c', 'formula', 5, '{"text":"(\\ln x)'' = \\frac{1}{x} \\quad ; \\quad (\\ln u)'' = \\frac{u''}{u}","meaning":"Dérivée usuelle et règle de composée.","variables":"$u$ : fonction strictement positive sur l''intervalle.","conditions":"$u > 0$ sur $I$ ; domaine de $\\ln u$ = domaine où $u > 0$.","manipulation":"Identifier $u$ et $u''$ ; simplifier la fraction $u''/u$ avant tableau de signes."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '59b3956e-440d-4452-6d39-9b5e6580840c', 'interactive_graph', 6, '{"title":"Étude de $x \\ln x$","config":{"vizType":"logarithm_graph","base":"e","formula":"x*ln(x)","domain":[0.05,4]},"annotations":[]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '59b3956e-440d-4452-6d39-9b5e6580840c', 'prediction', 7, '{"question":"Dérive $f(x) = \\ln(2x + 1)$ sur $]-\\frac{1}{2}, +\\infty[$.","hint":"$u = 2x+1$, $u'' = 2$.","explanation":"$f''(x) = \\frac{2}{2x+1}$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '59b3956e-440d-4452-6d39-9b5e6580840c', 'worked_example', 8, '{"title":"Étude de $g(x) = \\frac{\\ln x}{x}$ sur $]0,+\\infty[$","steps":["$g''(x) = \\frac{1 - \\ln x}{x^2}$ (formule du quotient).","$g'' > 0$ si $\\ln x < 1$ i.e. $0 < x < e$ : croissante.","Maximum en $x = e$ : $g(e) = \\frac{1}{e}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '59b3956e-440d-4452-6d39-9b5e6580840c', 'question', 9, '{"questionType":"true_false","question":"$(\\ln(3x))'' = \\frac{1}{x}$ sur $]0,+\\infty[$. Vrai ou faux ?","explanation":"Vrai : $\\frac{3}{3x} = \\frac{1}{x}$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '59b3956e-440d-4452-6d39-9b5e6580840c', 'common_mistakes', 10, '{"mistakes":["Oublier le numérateur $u''$ (dériver $\\ln u$ comme $1/u$ seulement).","Dériver $\\ln(-x)$ sans vérifier le domaine.","Erreur de signe dans le quotient pour $\\frac{\\ln x}{x}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '59b3956e-440d-4452-6d39-9b5e6580840c', 'recognition_guide', 11, '{"recognition":"Fonction $\\ln(u(x))$ → dérivée $u''/u$ ; étude classique $\\frac{\\ln x}{x}$.","bacApplication":"Les fonctions $x \\ln x$, $\\frac{\\ln x}{x}$ et $\\ln(1+x)$ sont des classiques d''étude au BAC."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '59b3956e-440d-4452-6d39-9b5e6580840c', 'summary', 12, '{"points":["$(\\ln x)'' = 1/x$.","Composée : $(\\ln u)'' = u''/u$.","Signe de $f''$ souvent lié à comparaison avec $\\ln x = 1$ ($x = e$)."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '59b3956e-440d-4452-6d39-9b5e6580840c', 'checkpoint', 13, '{"questionType":"true_false","question":"La fonction $\\ln x$ est croissante sur son domaine.","explanation":"Vrai : dérivée $1/x > 0$ sur $]0,+\\infty[$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '59b3956e-440d-4452-6d39-9b5e6580840c', 'source_reference', 14, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 131–163","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'd5eea726-768b-4635-48f6-e3be7973a7de', 'f6710f3a-f6bc-4083-a498-2827d330fde2', 'equations-inequations-ln', 'Équations et inéquations logarithmiques', 'Résoudre $\ln A = \ln B$ et inéquations avec $\ln$ croissant.', 2, false,
          'Équation avec $\ln$ des deux côtés → égalité d''arguments ; inéquation → comparer arguments.', 'Les équations et inéquations logarithmiques testent la rigueur sur le domaine et la croissance de $\ln$ au BAC.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 131–163'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'aa173523-5dde-4b07-e160-ce283b6010e1', 'd5eea726-768b-4635-48f6-e3be7973a7de', 'resoudre-equation-ln', 'Résoudre une équation logarithmique', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '3c9f2bed-2046-4c1f-48df-cfb48f1d4207', 'd5eea726-768b-4635-48f6-e3be7973a7de', 'resoudre-inequation-ln', 'Résoudre une inéquation avec $\ln$', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '87307954-098e-4bc2-7d7d-eafdfeb7e38c', 'd5eea726-768b-4635-48f6-e3be7973a7de', 'cours-principal', 'Équations et inéquations logarithmiques', 'Résoudre $\ln A = \ln B$ et inéquations avec $\ln$ croissant.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 131–163'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '87307954-098e-4bc2-7d7d-eafdfeb7e38c';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87307954-098e-4bc2-7d7d-eafdfeb7e38c', 'heading', 1, '{"text":"Équations et inéquations logarithmiques"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87307954-098e-4bc2-7d7d-eafdfeb7e38c', 'explanation', 2, '{"text":"**Chapitre : LOGARITHME NÉPÉRIEN**\n\nRésoudre $\\ln A = \\ln B$ équivaut à $A = B$ **avec** $A > 0$ et $B > 0$. La croissance de $\\ln$ préserve l''ordre dans les inéquations.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87307954-098e-4bc2-7d7d-eafdfeb7e38c', 'explanation', 3, '{"text":"### Comprendre l''idée\n\n$\\ln$ est une bijection croissante de $]0,+\\infty[$ vers $\\mathbb{R}$ : on peut « enlever les ln » si les arguments sont positifs et égaux (ou comparés)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87307954-098e-4bc2-7d7d-eafdfeb7e38c', 'explanation', 4, '{"text":"### Traitement formel\n\n$\\ln A = \\ln B \\Leftrightarrow A = B > 0$ ; $\\ln A < \\ln B \\Leftrightarrow 0 < A < B$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87307954-098e-4bc2-7d7d-eafdfeb7e38c', 'formula', 5, '{"text":"\\ln A = \\ln B \\Leftrightarrow A = B > 0 \\quad ; \\quad \\ln A < \\ln B \\Leftrightarrow 0 < A < B","meaning":"Équivalence fondamentale pour équations et inéquations.","variables":"$A, B$ : expressions strictement positives.","conditions":"Domaine : ensemble où $A > 0$ **et** $B > 0$ ; ne pas oublier les solutions extraneous.","manipulation":"Regrouper en un seul membre ; factoriser ; étudier signe de l''argument."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87307954-098e-4bc2-7d7d-eafdfeb7e38c', 'prediction', 6, '{"question":"Résous $\\ln(x-1) = \\ln 3$.","hint":"Égalité des arguments si positifs.","explanation":"$x - 1 = 3$ et $x - 1 > 0$ : $x = 4$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87307954-098e-4bc2-7d7d-eafdfeb7e38c', 'worked_example', 7, '{"title":"Inéquation $\\ln(2x) \\leq \\ln(x+3)$","steps":["Conditions : $2x > 0$ et $x+3 > 0$ $\\Rightarrow$ $x > 0$.","$\\ln$ croissante : $2x \\leq x + 3$ donc $x \\leq 3$.","Solution : $x \\in ]0, 3]$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87307954-098e-4bc2-7d7d-eafdfeb7e38c', 'question', 8, '{"questionType":"true_false","question":"$\\ln x = 0$ a pour solution $x = 1$. Vrai ou faux ?","explanation":"Vrai : $\\ln 1 = 0$ et $x > 0$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87307954-098e-4bc2-7d7d-eafdfeb7e38c', 'common_mistakes', 9, '{"mistakes":["Égaliser les arguments sans imposer la positivité.","Perdre des solutions en divisant par une expression de signe variable.","Oublier de intersecter avec le domaine."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87307954-098e-4bc2-7d7d-eafdfeb7e38c', 'recognition_guide', 10, '{"recognition":"Équation avec $\\ln$ des deux côtés → égalité d''arguments ; inéquation → comparer arguments.","bacApplication":"Les équations et inéquations logarithmiques testent la rigueur sur le domaine et la croissance de $\\ln$ au BAC."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87307954-098e-4bc2-7d7d-eafdfeb7e38c', 'summary', 11, '{"points":["Équation : $\\ln A = \\ln B \\Leftrightarrow A = B > 0$.","Inéquation : $\\ln$ conserve l''ordre.","Toujours résoudre le système domaine + équation."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87307954-098e-4bc2-7d7d-eafdfeb7e38c', 'checkpoint', 12, '{"questionType":"true_false","question":"Si $\\ln A < \\ln B$, alors nécessairement $A < B$.","explanation":"Faux : il faut aussi $A > 0$ et $B > 0$ ; sinon comparaison impossible.","answer":false}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87307954-098e-4bc2-7d7d-eafdfeb7e38c', 'source_reference', 13, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 131–163","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO chapters (id, subject_id, slug, name, description, sort_order, is_demo) VALUES (
      '273b072e-2d5b-407e-48e8-1038930e3d85', 'e96aac84-78d2-4f65-0455-4ca28491978b', 'fonctions-exponentielles', 'FONCTIONS EXPONENTIELLES', 'Fonction $x \mapsto e^x$ : propriétés, dérivée, équations et modélisation de croissance ou décroissance.

Référence : Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie), Manuel officiel, pp. 164–188.', 7, false
    ) ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false;
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        '748a7c1a-9d70-4219-fe9a-cf48cb83a106', '273b072e-2d5b-407e-48e8-1038930e3d85', 'fonction-exp', 'Définition et propriétés de $e^x$', 'Unique fonction dérivable égale à sa dérivée avec $f(0)=1$.', 1, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'df502ce8-ff04-4ca3-973d-c946536abba4', '748a7c1a-9d70-4219-fe9a-cf48cb83a106', 'definition-exp', 'Définition et propriétés algébriques de $e^x$', 'Règles $e^{a+b} = e^a e^b$, croissance sur $\mathbb{R}$, valeurs repères.', 1, false,
          'Produit/quotient d''exponentielles → combiner les exposants.', 'La fonction $e^x$ est omniprésente au BAC : équations, études de fonctions et modèles de croissance.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 164–188'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '02350a61-60aa-45ae-85cc-463715a72b37', 'df502ce8-ff04-4ca3-973d-c946536abba4', 'utiliser-proprietes-exp', 'Utiliser les propriétés algébriques de $e^x$', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '981d1932-f909-4f19-c857-583bc96d7a12', 'df502ce8-ff04-4ca3-973d-c946536abba4', 'interpreter-graphique-exp', 'Interpréter le graphique de la fonction exponentielle', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '5b2f6515-e68e-4f5b-38d2-c7918da87fff', 'df502ce8-ff04-4ca3-973d-c946536abba4', 'cours-principal', 'Définition et propriétés algébriques de $e^x$', 'Règles $e^{a+b} = e^a e^b$, croissance sur $\mathbb{R}$, valeurs repères.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 164–188'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '5b2f6515-e68e-4f5b-38d2-c7918da87fff';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5b2f6515-e68e-4f5b-38d2-c7918da87fff', 'heading', 1, '{"text":"Définition et propriétés algébriques de $e^x$"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5b2f6515-e68e-4f5b-38d2-c7918da87fff', 'explanation', 2, '{"text":"**Chapitre : FONCTIONS EXPONENTIELLES**\n\nLa fonction **exponentielle népérienne** $x \\mapsto e^x$ est la réciproque de $\\ln$, définie sur $\\mathbb{R}$, strictement croissante, à valeurs dans $]0,+\\infty[$.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5b2f6515-e68e-4f5b-38d2-c7918da87fff', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nElle modélise une croissance « proportionnelle à la quantité présente » : plus $x$ est grand, plus $e^x$ augmente très vite."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5b2f6515-e68e-4f5b-38d2-c7918da87fff', 'explanation', 4, '{"text":"### Traitement formel\n\nPropriétés : $e^{a+b} = e^a \\cdot e^b$ ; $e^0 = 1$ ; $(e^x)'' = e^x$ ; $\\lim_{x \\to -\\infty} e^x = 0$, $\\lim_{x \\to +\\infty} e^x = +\\infty$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5b2f6515-e68e-4f5b-38d2-c7918da87fff', 'formula', 5, '{"text":"e^{a+b} = e^a e^b \\quad ; \\quad (e^x)'' = e^x \\quad ; \\quad e^{\\ln x} = x \\ (x > 0)","meaning":"Propriétés algébriques et analytiques fondamentales.","variables":"$a, b \\in \\mathbb{R}$ ; $x > 0$ pour la dernière relation.","conditions":"$e^x > 0$ pour tout $x$ : jamais nul, donc pas de vertical asymptote.","manipulation":"Factoriser $e^{f(x)}$ ; isoler l''exposant dans les équations."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5b2f6515-e68e-4f5b-38d2-c7918da87fff', 'interactive_graph', 6, '{"title":"Courbe de $e^x$","config":{"vizType":"exponential_graph","base":"e","domain":[-3,3]},"annotations":["Toujours strictement positive.","Passe par $(0,1)$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5b2f6515-e68e-4f5b-38d2-c7918da87fff', 'prediction', 7, '{"question":"Simplifie $e^{2x} \\cdot e^{-x}$.","hint":"Somme des exposants.","explanation":"$e^{2x-x} = e^x$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5b2f6515-e68e-4f5b-38d2-c7918da87fff', 'worked_example', 8, '{"title":"Simplifier $A = \\frac{e^{3x} \\cdot e^{-x}}{e^{x}}$","steps":["Numérateur : $e^{3x-x} = e^{2x}$.","$A = \\frac{e^{2x}}{e^x} = e^{2x-x} = e^x$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5b2f6515-e68e-4f5b-38d2-c7918da87fff', 'question', 9, '{"questionType":"true_false","question":"$e^x > 0$ pour tout $x \\in \\mathbb{R}$. Vrai ou faux ?","explanation":"Vrai : image $]0,+\\infty[$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5b2f6515-e68e-4f5b-38d2-c7918da87fff', 'common_mistakes', 10, '{"mistakes":["Écrire $e^a + e^b = e^{a+b}$ (faux).","Oublier que $e^0 = 1$.","Confondre croissance de $e^x$ et de $x^2$ à l''infini."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5b2f6515-e68e-4f5b-38d2-c7918da87fff', 'recognition_guide', 11, '{"recognition":"Produit/quotient d''exponentielles → combiner les exposants.","bacApplication":"La fonction $e^x$ est omniprésente au BAC : équations, études de fonctions et modèles de croissance."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5b2f6515-e68e-4f5b-38d2-c7918da87fff', 'summary', 12, '{"points":["$e^{a+b} = e^a e^b$ ; jamais nulle.","Réciproque de $\\ln$ ; croissante sur $\\mathbb{R}$.","Limites : $0$ en $-\\infty$, $+\\infty$ en $+\\infty$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5b2f6515-e68e-4f5b-38d2-c7918da87fff', 'checkpoint', 13, '{"questionType":"true_false","question":"$(e^x)'' = e^x$ pour tout $x$.","explanation":"Vrai : propriété caractéristique de l''exponentielle.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5b2f6515-e68e-4f5b-38d2-c7918da87fff', 'source_reference', 14, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 164–188","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'ce61309f-5bfe-4f56-6f91-31cc50883c02', '748a7c1a-9d70-4219-fe9a-cf48cb83a106', 'derivee-exp-u', 'Dérivée de $e^{u(x)}$', 'Formule $(e^u)'' = u'' e^u$ et applications.', 2, false,
          'Fonction $e^{u(x)}$ → variations = signe de $u''$.', 'Les fonctions $x e^x$, $e^x - x$ et $e^{2x} - 3e^x + 2$ sont des exercices types au BAC.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 164–188'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'a84feecb-f487-4c91-e34c-e46c7d50e541', 'ce61309f-5bfe-4f56-6f91-31cc50883c02', 'deriver-exp-u', 'Dériver une composée $e^{u(x)}$', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'd38288d8-9aab-4a2f-3357-9a048af59915', 'ce61309f-5bfe-4f56-6f91-31cc50883c02', 'signe-derivee-exp', 'Étudier le signe de $u'' e^u$', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'e8b662f7-a24f-42f9-dedb-8112e47d0e00', 'ce61309f-5bfe-4f56-6f91-31cc50883c02', 'cours-principal', 'Dérivée de $e^{u(x)}$', 'Formule $(e^u)'' = u'' e^u$ et applications.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 164–188'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'e8b662f7-a24f-42f9-dedb-8112e47d0e00';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e8b662f7-a24f-42f9-dedb-8112e47d0e00', 'heading', 1, '{"text":"Dérivée de $e^{u(x)}$"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e8b662f7-a24f-42f9-dedb-8112e47d0e00', 'explanation', 2, '{"text":"**Chapitre : FONCTIONS EXPONENTIELLES**\n\nLa dérivée de $e^{u(x)}$ est $u''(x) \\cdot e^{u(x)}$ : le facteur $e^u$ est toujours positif, donc le signe de la dérivée est celui de $u''$.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e8b662f7-a24f-42f9-dedb-8112e47d0e00', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nComme $e^u > 0$ toujours, les variations de $e^u$ copient celles de l''exposant $u$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e8b662f7-a24f-42f9-dedb-8112e47d0e00', 'explanation', 4, '{"text":"### Traitement formel\n\n$(e^u)'' = u'' e^u$ sur $\\mathbb{R}$ (ou sur le domaine de $u$)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e8b662f7-a24f-42f9-dedb-8112e47d0e00', 'formula', 5, '{"text":"(e^u)'' = u'' e^u","meaning":"Règle de dérivation des composées exponentielles.","variables":"$u$ : fonction dérivable ; $e^u > 0$.","conditions":"Signe de $(e^u)'' = $ signe de $u''$.","manipulation":"Factoriser $e^u$ dans $f''$ ; étudier le signe du facteur non exponentiel."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e8b662f7-a24f-42f9-dedb-8112e47d0e00', 'interactive_graph', 6, '{"title":"Fonction $e^{-x^2}$","config":{"vizType":"exponential_graph","formula":"exp(-x^2)","domain":[-2,2]},"annotations":[]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e8b662f7-a24f-42f9-dedb-8112e47d0e00', 'prediction', 7, '{"question":"Dérive $f(x) = e^{2x+1}$.","hint":"$u = 2x+1$, $u'' = 2$.","explanation":"$f''(x) = 2 e^{2x+1}$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e8b662f7-a24f-42f9-dedb-8112e47d0e00', 'worked_example', 8, '{"title":"Variations de $h(x) = x e^x$","steps":["$h''(x) = e^x + x e^x = e^x(1+x)$ (produit).","$e^x > 0$ : signe de $h''$ = signe de $1+x$.","Minimum en $x = -1$ : $h(-1) = -\\frac{1}{e}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e8b662f7-a24f-42f9-dedb-8112e47d0e00', 'question', 9, '{"questionType":"true_false","question":"$(e^{3x})'' = 3e^{3x}$. Vrai ou faux ?","explanation":"Vrai : $(e^u)'' = u'' e^u$ avec $u = 3x$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e8b662f7-a24f-42f9-dedb-8112e47d0e00', 'common_mistakes', 10, '{"mistakes":["Oublier de multiplier par $u''$.","Penser que $e^u$ peut s''annuler.","Erreur de produit sur $x e^x$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e8b662f7-a24f-42f9-dedb-8112e47d0e00', 'recognition_guide', 11, '{"recognition":"Fonction $e^{u(x)}$ → variations = signe de $u''$.","bacApplication":"Les fonctions $x e^x$, $e^x - x$ et $e^{2x} - 3e^x + 2$ sont des exercices types au BAC."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e8b662f7-a24f-42f9-dedb-8112e47d0e00', 'summary', 12, '{"points":["$(e^u)'' = u'' e^u$.","$e^u > 0$ : signe de $f''$ = signe du facteur non exp.","Factoriser $e^u$ avant tableau de signes."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e8b662f7-a24f-42f9-dedb-8112e47d0e00', 'checkpoint', 13, '{"questionType":"true_false","question":"Si $u'' > 0$, alors $e^u$ est strictement croissante.","explanation":"Vrai : dérivée $u'' e^u > 0$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e8b662f7-a24f-42f9-dedb-8112e47d0e00', 'source_reference', 14, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 164–188","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        '3197b7d7-9293-484e-d11d-d9c4e841d31d', '273b072e-2d5b-407e-48e8-1038930e3d85', 'equations-modeles-exp', 'Équations exponentielles et modélisation', 'Résoudre $e^A = e^B$ et modèles de croissance ou décroissance.', 2, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '2be61ede-3c9b-4fcc-33f0-4a0ea3c1b68f', '3197b7d7-9293-484e-d11d-d9c4e841d31d', 'equations-exponentielles', 'Équations de la forme $e^A = e^B$ et $e^A = k$', 'Utiliser injectivité de $\exp$ et le logarithme pour $k > 0$.', 1, false,
          'Équation polynomiale en $e^x$ → substitution $X = e^x$.', 'Les équations du second degré en $e^x$ sont un classique du BAC scientifique.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 164–188'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'e5051bc8-f8ad-4d39-cf8c-3542cddd986c', '2be61ede-3c9b-4fcc-33f0-4a0ea3c1b68f', 'resoudre-equation-exp', 'Résoudre une équation exponentielle', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '899633fa-0bb2-4625-6cc4-5cf1b25c5d13', '2be61ede-3c9b-4fcc-33f0-4a0ea3c1b68f', 'utiliser-ln-resolution', 'Utiliser $\ln$ pour $e^A = k$, $k > 0$', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'aab0ae6c-ab14-4ab7-a5ce-df6311c9e0ac', '2be61ede-3c9b-4fcc-33f0-4a0ea3c1b68f', 'cours-principal', 'Équations de la forme $e^A = e^B$ et $e^A = k$', 'Utiliser injectivité de $\exp$ et le logarithme pour $k > 0$.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 164–188'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'aab0ae6c-ab14-4ab7-a5ce-df6311c9e0ac';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aab0ae6c-ab14-4ab7-a5ce-df6311c9e0ac', 'heading', 1, '{"text":"Équations de la forme $e^A = e^B$ et $e^A = k$"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aab0ae6c-ab14-4ab7-a5ce-df6311c9e0ac', 'explanation', 2, '{"text":"**Chapitre : FONCTIONS EXPONENTIELLES**\n\nL''**injectivité** de $e^x$ permet : $e^A = e^B \\Leftrightarrow A = B$. Si $e^A = k$ avec $k > 0$, alors $A = \\ln k$.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aab0ae6c-ab14-4ab7-a5ce-df6311c9e0ac', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nUne équation exponentielle revient à comparer ou isoler les exposants, après avoir vérifié la positivité si on utilise $\\ln$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aab0ae6c-ab14-4ab7-a5ce-df6311c9e0ac', 'explanation', 4, '{"text":"### Traitement formel\n\n$e^A = e^B \\Leftrightarrow A = B$ ; $e^A = k > 0 \\Leftrightarrow A = \\ln k$ ; $e^A = k \\leq 0$ : pas de solution."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aab0ae6c-ab14-4ab7-a5ce-df6311c9e0ac', 'formula', 5, '{"text":"e^A = e^B \\Leftrightarrow A = B \\quad ; \\quad e^A = k > 0 \\Leftrightarrow A = \\ln k","meaning":"Réduction algébrique standard.","variables":"$A, B$ : expressions réelles ; $k > 0$.","conditions":"Pas de solution si $k \\leq 0$ pour $e^A = k$.","manipulation":"Factoriser $e^{...}$ ; regrouper ; passer à $\\ln$ si constante positive."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aab0ae6c-ab14-4ab7-a5ce-df6311c9e0ac', 'prediction', 6, '{"question":"Résous $e^{2x} = e^{x+3}$.","hint":"Égalité des exposants.","explanation":"$2x = x + 3$ donc $x = 3$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aab0ae6c-ab14-4ab7-a5ce-df6311c9e0ac', 'worked_example', 7, '{"title":"Résoudre $e^{2x} - 3e^x + 2 = 0$","steps":["Poser $X = e^x > 0$ : $X^2 - 3X + 2 = 0$.","$(X-1)(X-2) = 0$ : $X = 1$ ou $X = 2$.","$e^x = 1 \\Rightarrow x = 0$ ; $e^x = 2 \\Rightarrow x = \\ln 2$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aab0ae6c-ab14-4ab7-a5ce-df6311c9e0ac', 'question', 8, '{"questionType":"true_false","question":"$e^x = -1$ admet une solution réelle. Vrai ou faux ?","explanation":"Faux : $e^x > 0$ pour tout $x$.","answer":false}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aab0ae6c-ab14-4ab7-a5ce-df6311c9e0ac', 'common_mistakes', 9, '{"mistakes":["Chercher une solution à $e^x = k$ pour $k \\leq 0$.","Oublier le changement $X = e^x > 0$.","Perte de solutions en manipulant les exposants."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aab0ae6c-ab14-4ab7-a5ce-df6311c9e0ac', 'recognition_guide', 10, '{"recognition":"Équation polynomiale en $e^x$ → substitution $X = e^x$.","bacApplication":"Les équations du second degré en $e^x$ sont un classique du BAC scientifique."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aab0ae6c-ab14-4ab7-a5ce-df6311c9e0ac', 'summary', 11, '{"points":["$e^A = e^B \\Leftrightarrow A = B$.","$e^A = k > 0 \\Leftrightarrow A = \\ln k$.","Substitution $X = e^x$ pour formes polynomiales."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aab0ae6c-ab14-4ab7-a5ce-df6311c9e0ac', 'checkpoint', 12, '{"questionType":"true_false","question":"L''équation $e^x = 1$ a une unique solution $x = 0$.","explanation":"Vrai : injectivité de $\\exp$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aab0ae6c-ab14-4ab7-a5ce-df6311c9e0ac', 'source_reference', 13, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 164–188","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'd54814e9-70ce-462a-d97c-2653579cc568', '3197b7d7-9293-484e-d11d-d9c4e841d31d', 'modeles-croissance', 'Modélisation par exponentielle', 'Croissance ou décroissance exponentielle ; équations $y'' = ay$.', 2, false,
          '« Variation proportionnelle à la quantité » → $y'' = ay$ → $y = y_0 e^{ax}$.', 'Les problèmes de population, radioactivité ou capitalisation composée mènent à des EDO $y'' = ay$ au BAC.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 164–188'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'fe59bdf6-5aa4-487b-441f-f7c0f82ef95a', 'd54814e9-70ce-462a-d97c-2653579cc568', 'interpreter-modele-exp', 'Interpréter un modèle $k e^{at}$', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '81465e38-81b7-4d38-e306-ed39ab91c2b2', 'd54814e9-70ce-462a-d97c-2653579cc568', 'resoudre-edo-lineaire', 'Résoudre une EDO $y'' = ay$ avec condition initiale', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '1b36ad78-5c87-49ab-61f8-86163fbf7ad5', 'd54814e9-70ce-462a-d97c-2653579cc568', 'cours-principal', 'Modélisation par exponentielle', 'Croissance ou décroissance exponentielle ; équations $y'' = ay$.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, pp. 164–188'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '1b36ad78-5c87-49ab-61f8-86163fbf7ad5';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '1b36ad78-5c87-49ab-61f8-86163fbf7ad5', 'heading', 1, '{"text":"Modélisation par exponentielle"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '1b36ad78-5c87-49ab-61f8-86163fbf7ad5', 'explanation', 2, '{"text":"**Chapitre : FONCTIONS EXPONENTIELLES**\n\nLes modèles **$N(t) = N_0 e^{kt}$** décrivent une croissance ($k > 0$) ou décroissance ($k < 0$) proportionnelle à la quantité présente.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '1b36ad78-5c87-49ab-61f8-86163fbf7ad5', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nSi la vitesse de variation est proportionnelle à la quantité ($y'' = ay$), la solution est exponentielle."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '1b36ad78-5c87-49ab-61f8-86163fbf7ad5', 'explanation', 4, '{"text":"### Traitement formel\n\nÉquation différentielle $y'' = ay$ : solutions $y(x) = C e^{ax}$. Avec $y(0) = y_0$ : $y(x) = y_0 e^{ax}$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '1b36ad78-5c87-49ab-61f8-86163fbf7ad5', 'formula', 5, '{"text":"y'' = ay \\Rightarrow y = C e^{ax} \\quad ; \\quad y(0) = y_0 \\Rightarrow y = y_0 e^{ax}","meaning":"Modèle de croissance ou décroissance exponentielle.","variables":"$a$ : taux ; $y_0$ : condition initiale ; $C$ : constante.","conditions":"EDO linéaire du premier ordre sans second membre.","manipulation":"Identifier $a$ et $y_0$ ; vérifier cohérence des unités et du signe de $a$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '1b36ad78-5c87-49ab-61f8-86163fbf7ad5', 'interactive_graph', 6, '{"title":"Croissance et décroissance exponentielle","config":{"vizType":"exponential_graph","compare":["exp(0.5*x)","exp(-0.5*x)"],"domain":[0,5]},"annotations":["$k > 0$ : croissance.","$k < 0$ : décroissance vers 0."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '1b36ad78-5c87-49ab-61f8-86163fbf7ad5', 'prediction', 7, '{"question":"Une population $P(t) = 1000 e^{0.02t}$ : quelle est la population à $t = 0$ ?","hint":"Évaluer en $t = 0$.","explanation":"$P(0) = 1000$ (population initiale)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '1b36ad78-5c87-49ab-61f8-86163fbf7ad5', 'worked_example', 8, '{"title":"Résoudre $y'' = -2y$ avec $y(0) = 5$","steps":["Solution générale : $y(x) = C e^{-2x}$.","$y(0) = C = 5$.","$y(x) = 5 e^{-2x}$ : décroissance exponentielle."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '1b36ad78-5c87-49ab-61f8-86163fbf7ad5', 'question', 9, '{"questionType":"true_false","question":"Si $y'' = 3y$ et $y(0) = 2$, alors $y(1) = 2e^3$. Vrai ou faux ?","explanation":"Vrai : $y(x) = 2e^{3x}$, donc $y(1) = 2e^3$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '1b36ad78-5c87-49ab-61f8-86163fbf7ad5', 'common_mistakes', 10, '{"mistakes":["Confondre modèle exponentiel et linéaire.","Oublier la condition initiale pour déterminer $C$.","Mauvais signe du taux $a$ dans $e^{ax}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '1b36ad78-5c87-49ab-61f8-86163fbf7ad5', 'recognition_guide', 11, '{"recognition":"« Variation proportionnelle à la quantité » → $y'' = ay$ → $y = y_0 e^{ax}$.","bacApplication":"Les problèmes de population, radioactivité ou capitalisation composée mènent à des EDO $y'' = ay$ au BAC."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '1b36ad78-5c87-49ab-61f8-86163fbf7ad5', 'summary', 12, '{"points":["$y'' = ay$ $\\Rightarrow$ $y = C e^{ax}$.","Condition initiale fixe $C$.","$a > 0$ croissance ; $a < 0$ décroissance."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '1b36ad78-5c87-49ab-61f8-86163fbf7ad5', 'checkpoint', 13, '{"questionType":"true_false","question":"La solution de $y'' = 0$ est une exponentielle non constante.","explanation":"Faux : $y'' = 0$ $\\Rightarrow$ $y = C$ constante.","answer":false}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '1b36ad78-5c87-49ab-61f8-86163fbf7ad5', 'source_reference', 14, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, pp. 164–188","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO chapters (id, subject_id, slug, name, description, sort_order, is_demo) VALUES (
      'e70d871a-af8c-4cd1-f46a-69d1ef03eed4', 'e96aac84-78d2-4f65-0455-4ca28491978b', 'calcul-integral', 'CALCUL INTÉGRAL', 'Intégrale définie, interprétation aire, théorème fondamental et calcul de primitives pour les applications.

Référence : Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie), Manuel officiel, p. 189 et suiv..', 8, false
    ) ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false;
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        'b3ae4553-96c3-44c4-3bc0-75537d54b884', 'e70d871a-af8c-4cd1-f46a-69d1ef03eed4', 'integrale-definie', 'Intégrale définie et interprétation géométrique', 'Aire algébrique sous la courbe ; propriétés de linéarité et d''additivité.', 1, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '3c374c8e-3044-4f82-719d-ef47cd9cb6c0', 'b3ae4553-96c3-44c4-3bc0-75537d54b884', 'definition-integrale', 'Définition et propriétés de l''intégrale définie', '$\int_a^b f(x)\, dx$ : aire algébrique sous la courbe de $f$ (si $f$ continue).', 1, false,
          '« Aire sous la courbe » sur segment → intégrale définie ; vérifier le signe de $f$.', 'Au BAC, le calcul d''aires et l''interprétation de $\int_a^b f$ sont des questions récurrentes du chapitre intégration.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, p. 189 et suiv.'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '2dc5124f-6ef9-4de3-39fe-6df8b0575573', '3c374c8e-3044-4f82-719d-ef47cd9cb6c0', 'interpreter-integrale-aire', 'Interpréter une intégrale comme aire algébrique', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '0eba6768-c2e6-4898-4b0e-02c94283ed09', '3c374c8e-3044-4f82-719d-ef47cd9cb6c0', 'appliquer-linearite-integrale', 'Utiliser linéarité et relation de Chasles', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '7016ad3e-94df-48c5-d348-69cd44dc3c8b', '3c374c8e-3044-4f82-719d-ef47cd9cb6c0', 'cours-principal', 'Définition et propriétés de l''intégrale définie', '$\int_a^b f(x)\, dx$ : aire algébrique sous la courbe de $f$ (si $f$ continue).', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, p. 189 et suiv.'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '7016ad3e-94df-48c5-d348-69cd44dc3c8b';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7016ad3e-94df-48c5-d348-69cd44dc3c8b', 'heading', 1, '{"text":"Définition et propriétés de l''intégrale définie"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7016ad3e-94df-48c5-d348-69cd44dc3c8b', 'explanation', 2, '{"text":"**Chapitre : CALCUL INTÉGRAL**\n\nL''**intégrale définie** $\\int_a^b f(x)\\, dx$ mesure l''aire algébrique entre la courbe de $f$, l''axe des abscisses et les droites $x = a$, $x = b$ (avec signe si $f < 0$).\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7016ad3e-94df-48c5-d348-69cd44dc3c8b', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nSi $f \\geq 0$ sur $[a,b]$, l''intégrale est l''aire sous la courbe. Si $f$ change de signe, on somme aires positives et négatives."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7016ad3e-94df-48c5-d348-69cd44dc3c8b', 'explanation', 4, '{"text":"### Traitement formel\n\nPour $f$ continue sur $[a,b]$ : $\\int_a^b f = F(b) - F(a)$ où $F$ est une primitive de $f$ (théorème fondamental). Linéarité : $\\int (\\alpha f + \\beta g) = \\alpha \\int f + \\beta \\int g$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7016ad3e-94df-48c5-d348-69cd44dc3c8b', 'formula', 5, '{"text":"\\int_a^b f(x)\\, dx = [F(x)]_a^b = F(b) - F(a) \\quad ; \\quad \\int_a^b f + \\int_b^c f = \\int_a^c f","meaning":"Calcul via primitive ; additivité (Chasles).","variables":"$F'' = f$ ; $a \\leq b \\leq c$.","conditions":"$f$ continue sur le segment d''intégration (programme BAC).","manipulation":"Trouver une primitive ; évaluer aux bornes ; décomposer l''intervalle si changement de signe."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7016ad3e-94df-48c5-d348-69cd44dc3c8b', 'interactive_graph', 6, '{"title":"Aire sous une parabole positive","config":{"vizType":"integral_area","formula":"x^2","a":0,"b":2},"annotations":["$f \\geq 0$ : aire = intégrale.","Rectangle unité en abscisse et ordonnée."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7016ad3e-94df-48c5-d348-69cd44dc3c8b', 'prediction', 7, '{"question":"Si $f(x) = 2$ sur $[1,4]$, que vaut $\\int_1^4 f(x)\\, dx$ ?","hint":"Aire d''un rectangle de hauteur 2 et largeur 3.","explanation":"$2 \\times (4-1) = 6$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7016ad3e-94df-48c5-d348-69cd44dc3c8b', 'worked_example', 8, '{"title":"Calculer $\\int_0^2 (3x^2 + 1)\\, dx$","steps":["Primitive : $F(x) = x^3 + x$.","$F(2) = 8 + 2 = 10$ ; $F(0) = 0$.","$\\int_0^2 (3x^2+1)\\, dx = 10$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7016ad3e-94df-48c5-d348-69cd44dc3c8b', 'question', 9, '{"questionType":"numeric","question":"$\\int_1^3 2\\, dx$ = ?","explanation":"$2 \\times (3-1) = 4$.","answer":"4","tolerance":0.01}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7016ad3e-94df-48c5-d348-69cd44dc3c8b', 'common_mistakes', 10, '{"mistakes":["Oublier de soustraire $F(a)$ de $F(b)$.","Confondre aire et intégrale quand $f < 0$.","Primitive incorrecte avant évaluation."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7016ad3e-94df-48c5-d348-69cd44dc3c8b', 'recognition_guide', 11, '{"recognition":"« Aire sous la courbe » sur segment → intégrale définie ; vérifier le signe de $f$.","bacApplication":"Au BAC, le calcul d''aires et l''interprétation de $\\int_a^b f$ sont des questions récurrentes du chapitre intégration."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7016ad3e-94df-48c5-d348-69cd44dc3c8b', 'summary', 12, '{"points":["Intégrale = aire algébrique si $f$ continue.","Calcul : primitive puis $F(b)-F(a)$.","Chasles : découper l''intervalle."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7016ad3e-94df-48c5-d348-69cd44dc3c8b', 'checkpoint', 13, '{"questionType":"true_false","question":"Si $f \\geq 0$ sur $[a,b]$, alors $\\int_a^b f \\geq 0$.","explanation":"Vrai : aire sous une courbe au-dessus de l''axe.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '7016ad3e-94df-48c5-d348-69cd44dc3c8b', 'source_reference', 14, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, p. 189 et suiv.","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'ee78c64c-8588-476b-e177-ebd1cb79dfb4', 'b3ae4553-96c3-44c4-3bc0-75537d54b884', 'aire-entre-courbes', 'Aire entre deux courbes', 'Calculer $\int_a^b |f(x) - g(x)|\, dx$ ou intégrale de la courbe du dessus moins celle du dessous.', 2, false,
          'Deux courbes et domaine borné → intersections + intégrale de $|f-g|$ ou morceaux.', 'Les exercices d''aire plane au BAC combinent étude de fonction, intersections et intégration.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, p. 189 et suiv.'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '6257829b-df74-4312-bbd2-b4663383a234', 'ee78c64c-8588-476b-e177-ebd1cb79dfb4', 'calculer-aire-entre-courbes', 'Calculer l''aire entre deux courbes', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '825d7880-43ef-4005-f04b-bc3a2f0bb5f2', 'ee78c64c-8588-476b-e177-ebd1cb79dfb4', 'decouper-intervalle-signe', 'Découper l''intervalle selon le signe de $f - g$', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '412c09a1-00ed-47f1-88bc-c2bbb39d6da5', 'ee78c64c-8588-476b-e177-ebd1cb79dfb4', 'cours-principal', 'Aire entre deux courbes', 'Calculer $\int_a^b |f(x) - g(x)|\, dx$ ou intégrale de la courbe du dessus moins celle du dessous.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, p. 189 et suiv.'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '412c09a1-00ed-47f1-88bc-c2bbb39d6da5';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '412c09a1-00ed-47f1-88bc-c2bbb39d6da5', 'heading', 1, '{"text":"Aire entre deux courbes"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '412c09a1-00ed-47f1-88bc-c2bbb39d6da5', 'explanation', 2, '{"text":"**Chapitre : CALCUL INTÉGRAL**\n\nL''**aire plane** entre deux courbes $y = f(x)$ et $y = g(x)$ sur $[a,b]$ se calcule en intégrant la différence de la courbe supérieure et inférieure.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '412c09a1-00ed-47f1-88bc-c2bbb39d6da5', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nSi $f \\geq g$ sur $[a,b]$, l''aire vaut $\\int_a^b (f - g)(x)\\, dx$. Sinon, découper aux points d''intersection."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '412c09a1-00ed-47f1-88bc-c2bbb39d6da5', 'explanation', 4, '{"text":"### Traitement formel\n\nAire $= \\int_a^b |f(x) - g(x)|\\, dx$ ; si $f \\geq g$ sur $[a,b]$ : $\\mathcal{A} = \\int_a^b (f-g)(x)\\, dx$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '412c09a1-00ed-47f1-88bc-c2bbb39d6da5', 'formula', 5, '{"text":"\\mathcal{A} = \\int_a^b (f(x) - g(x))\\, dx \\quad \\text{si } f \\geq g \\text{ sur } [a,b]","meaning":"Intégrale de la différence lorsque l''ordre est connu.","variables":"$f, g$ : fonctions continues ; $a, b$ : bornes.","conditions":"Repérer intersections et signe de $f-g$ sur chaque sous-intervalle.","manipulation":"Résoudre $f(x) = g(x)$ ; tableau de signes de $f-g$ ; intégrer morceau par morceau."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '412c09a1-00ed-47f1-88bc-c2bbb39d6da5', 'interactive_graph', 6, '{"title":"Aire entre $x^2$ et $x$","config":{"vizType":"integral_area","formula":"x^2","secondFormula":"x","a":0,"b":1,"mode":"between"},"annotations":["Sur $[0,1]$, $x \\geq x^2$.","Aire = $\\int_0^1 (x - x^2)\\, dx$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '412c09a1-00ed-47f1-88bc-c2bbb39d6da5', 'prediction', 7, '{"question":"Entre $y = x$ et $y = x^2$ sur $[0,1]$, quelle courbe est au-dessus ?","hint":"Compare $x$ et $x^2$ pour $x \\in ]0,1[$.","explanation":"$x \\geq x^2$ : $y = x$ est au-dessus."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '412c09a1-00ed-47f1-88bc-c2bbb39d6da5', 'worked_example', 8, '{"title":"Aire entre $y = x$ et $y = x^2$ sur $[0,1]$","steps":["Sur $[0,1]$ : $x \\geq x^2$ donc aire $= \\int_0^1 (x - x^2)\\, dx$.","Primitive : $\\frac{x^2}{2} - \\frac{x^3}{3}$.","$\\left[\\frac{1}{2} - \\frac{1}{3}\\right] - 0 = \\frac{1}{6}$ unité d''aire."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '412c09a1-00ed-47f1-88bc-c2bbb39d6da5', 'question', 9, '{"questionType":"true_false","question":"L''aire entre deux courbes peut se calculer par $\\int |f-g|$ sur le segment. Vrai ou faux ?","explanation":"Vrai : définition générale avec valeur absolue ou découpage.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '412c09a1-00ed-47f1-88bc-c2bbb39d6da5', 'common_mistakes', 10, '{"mistakes":["Intégrer $f - g$ sans vérifier quelle courbe est au-dessus.","Oublier de découper aux points d''intersection.","Confondre aire et intégrale algébrique de $f-g$ si signe variable."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '412c09a1-00ed-47f1-88bc-c2bbb39d6da5', 'recognition_guide', 11, '{"recognition":"Deux courbes et domaine borné → intersections + intégrale de $|f-g|$ ou morceaux.","bacApplication":"Les exercices d''aire plane au BAC combinent étude de fonction, intersections et intégration."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '412c09a1-00ed-47f1-88bc-c2bbb39d6da5', 'summary', 12, '{"points":["Identifier courbe supérieure sur chaque intervalle.","Découper aux points où $f = g$.","Sommer les intégrales sur les sous-intervalles."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '412c09a1-00ed-47f1-88bc-c2bbb39d6da5', 'checkpoint', 13, '{"questionType":"true_false","question":"Si $f \\geq g$ sur $[a,b]$, l''aire entre les courbes vaut $\\int_a^b (f-g)$.","explanation":"Vrai : cas standard du programme.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '412c09a1-00ed-47f1-88bc-c2bbb39d6da5', 'source_reference', 14, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, p. 189 et suiv.","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        'd22a76b2-fe61-4c17-9329-13d0eb045ed2', 'e70d871a-af8c-4cd1-f46a-69d1ef03eed4', 'techniques-integrales', 'Techniques de calcul et applications', 'Primitives usuelles, aire et interprétation dans des modèles simples.', 2, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '4f598a84-adc9-4448-29a7-0c29ece5ce99', 'd22a76b2-fe61-4c17-9329-13d0eb045ed2', 'calcul-primitives-definies', 'Calcul d''intégrales via primitives', 'Techniques $u'' e^u$, $u''/u$, polynômes et composées simples.', 1, false,
          'Intégrande avec numérateur = dérivée du dénominateur → $\ln|u|$ ; $f'' e^f$ → $e^f$.', 'Le BAC évalue le calcul direct d''intégrales et la reconnaissance des formes $u''/u$ et $u'' e^u$.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, p. 189 et suiv.'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '0827a620-82ae-404e-09cf-72994f915bbe', '4f598a84-adc9-4448-29a7-0c29ece5ce99', 'integrer-formes-usuelles', 'Intégrer $u''e^u$, $u''/u$ et polynômes', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '6347ac15-c6c1-4330-2a3e-46d0bf87d4b1', '4f598a84-adc9-4448-29a7-0c29ece5ce99', 'evaluer-integrale-definie', 'Évaluer une intégrale définie aux bornes', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'c8a193f5-0bd0-47fa-d393-13f82d53243d', '4f598a84-adc9-4448-29a7-0c29ece5ce99', 'cours-principal', 'Calcul d''intégrales via primitives', 'Techniques $u'' e^u$, $u''/u$, polynômes et composées simples.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, p. 189 et suiv.'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'c8a193f5-0bd0-47fa-d393-13f82d53243d';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8a193f5-0bd0-47fa-d393-13f82d53243d', 'heading', 1, '{"text":"Calcul d''intégrales via primitives"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8a193f5-0bd0-47fa-d393-13f82d53243d', 'explanation', 2, '{"text":"**Chapitre : CALCUL INTÉGRAL**\n\nLe calcul effectif d''intégrales repose sur le **tableau de primitives** : reconnaître la structure de l''intégrande avant d''évaluer $F(b)-F(a)$.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8a193f5-0bd0-47fa-d393-13f82d53243d', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nChaque intégrande est l''image d''une règle de dérivation inverse : $u'' e^u$, $\\frac{u''}{u}$, puissances, trigonométrie."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8a193f5-0bd0-47fa-d393-13f82d53243d', 'explanation', 4, '{"text":"### Traitement formel\n\n$\\int_a^b u'' e^u\\, dx = [e^u]_a^b$ ; $\\int_a^b \\frac{u''}{u}\\, dx = [\\ln|u|]_a^b$ (si $u \\neq 0$ sur $[a,b]$)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8a193f5-0bd0-47fa-d393-13f82d53243d', 'formula', 5, '{"text":"\\int u'' e^u\\, dx = e^u + C \\quad ; \\quad \\int \\frac{u''}{u}\\, dx = \\ln|u| + C","meaning":"Formes immédiates les plus fréquentes au BAC.","variables":"$u$ : fonction dérivable ; bornes $a, b$.","conditions":"Vérifier que $u$ ne s''annule pas sur le segment pour $\\ln|u|$.","manipulation":"Repérer $u$ et $u''$ ; ajuster coefficients ; appliquer $[F]_a^b$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8a193f5-0bd0-47fa-d393-13f82d53243d', 'interactive_graph', 6, '{"title":"Aire sous $e^x$ sur $[0,1]$","config":{"vizType":"integral_area","formula":"exp(x)","a":0,"b":1},"annotations":[]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8a193f5-0bd0-47fa-d393-13f82d53243d', 'prediction', 7, '{"question":"Calcule $\\int_0^1 2x\\, e^{x^2}\\, dx$.","hint":"Forme $u'' e^u$ avec $u = x^2$.","explanation":"$[e^{x^2}]_0^1 = e - 1$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8a193f5-0bd0-47fa-d393-13f82d53243d', 'worked_example', 8, '{"title":"Calculer $\\int_1^e \\frac{1}{x}\\, dx$","steps":["Primitive de $\\frac{1}{x}$ : $\\ln x$ sur $]0,+\\infty[$.","$[\\ln x]_1^e = \\ln e - \\ln 1 = 1 - 0 = 1$.","Interprétation : aire sous $y = 1/x$ entre 1 et $e$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8a193f5-0bd0-47fa-d393-13f82d53243d', 'question', 9, '{"questionType":"numeric","question":"$\\int_0^1 x^2\\, dx$ = ?","explanation":"$[\\frac{x^3}{3}]_0^1 = \\frac{1}{3}$.","answer":"0.3333333333333333","tolerance":0.01}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8a193f5-0bd0-47fa-d393-13f82d53243d', 'common_mistakes', 10, '{"mistakes":["Oublier d''ajuster le coefficient pour $u'' e^u$.","Utiliser $\\ln x$ sans vérifier $x > 0$ sur le segment.","Erreur dans $F(b) - F(a)$ (signe ou bornes inversées)."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8a193f5-0bd0-47fa-d393-13f82d53243d', 'recognition_guide', 11, '{"recognition":"Intégrande avec numérateur = dérivée du dénominateur → $\\ln|u|$ ; $f'' e^f$ → $e^f$.","bacApplication":"Le BAC évalue le calcul direct d''intégrales et la reconnaissance des formes $u''/u$ et $u'' e^u$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8a193f5-0bd0-47fa-d393-13f82d53243d', 'summary', 12, '{"points":["Primitive puis évaluation aux bornes.","Formes $u'' e^u$ et $u''/u$ : prioritaires.","Vérifier domaine et continuité sur $[a,b]$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8a193f5-0bd0-47fa-d393-13f82d53243d', 'checkpoint', 13, '{"questionType":"true_false","question":"$\\int_0^1 e^x\\, dx = e - 1$.","explanation":"Vrai : $[e^x]_0^1 = e - 1$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8a193f5-0bd0-47fa-d393-13f82d53243d', 'source_reference', 14, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, p. 189 et suiv.","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '3063fc0c-d675-4139-e384-3d989f4498c7', 'd22a76b2-fe61-4c17-9329-13d0eb045ed2', 'applications-integrales', 'Applications : aire, valeur moyenne et modèles', 'Valeur moyenne ; interprétation dans des contextes géométriques ou physiques simples.', 2, false,
          '« Niveau moyen », « hauteur équivalente » → $\mu = \frac{1}{b-a}\int_a^b f$.', 'Les applications d''intégrales au BAC incluent aires, valeurs moyennes et parfois des modèles de cumul simple.', 'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, p. 189 et suiv.'
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'cf80aa7d-8ec2-4d2c-c5f8-a0f7c8ba601b', '3063fc0c-d675-4139-e384-3d989f4498c7', 'calculer-valeur-moyenne', 'Calculer la valeur moyenne d''une fonction sur $[a,b]$', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '8ac445ad-e56f-4084-3453-d360450839a2', '3063fc0c-d675-4139-e384-3d989f4498c7', 'interpreter-modele-integral', 'Interpréter une intégrale dans un modèle concret', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'c640a5f5-a062-40a8-e1d1-fe23e3bad3ca', '3063fc0c-d675-4139-e384-3d989f4498c7', 'cours-principal', 'Applications : aire, valeur moyenne et modèles', 'Valeur moyenne ; interprétation dans des contextes géométriques ou physiques simples.', 1, 20, false, 'approved',
            'Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)', 'Manuel officiel, p. 189 et suiv.'
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'c640a5f5-a062-40a8-e1d1-fe23e3bad3ca';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c640a5f5-a062-40a8-e1d1-fe23e3bad3ca', 'heading', 1, '{"text":"Applications : aire, valeur moyenne et modèles"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c640a5f5-a062-40a8-e1d1-fe23e3bad3ca', 'explanation', 2, '{"text":"**Chapitre : CALCUL INTÉGRAL**\n\nLa **valeur moyenne** de $f$ sur $[a,b]$ est $\\mu = \\frac{1}{b-a}\\int_a^b f(x)\\, dx$ : hauteur du rectangle de même aire.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c640a5f5-a062-40a8-e1d1-fe23e3bad3ca', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nL''intégrale cumule une grandeur (aire, quantité totale) ; la valeur moyenne donne un niveau équivalent constant sur l''intervalle."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c640a5f5-a062-40a8-e1d1-fe23e3bad3ca', 'explanation', 4, '{"text":"### Traitement formel\n\nValeur moyenne : $\\mu = \\frac{1}{b-a}\\int_a^b f(x)\\, dx$. Si $f$ continue, $\\exists c \\in [a,b]$ tel que $f(c) = \\mu$ (théorème admis)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c640a5f5-a062-40a8-e1d1-fe23e3bad3ca', 'formula', 5, '{"text":"\\mu = \\frac{1}{b-a} \\int_a^b f(x)\\, dx","meaning":"Hauteur moyenne de $f$ sur le segment.","variables":"$\\mu$ : moyenne ; $b - a$ : longueur de l''intervalle.","conditions":"$f$ continue sur $[a,b]$ ; $a < b$.","manipulation":"Calculer l''intégrale puis diviser par $(b-a)$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c640a5f5-a062-40a8-e1d1-fe23e3bad3ca', 'interactive_simulation', 6, '{"title":"Aire sous une sinusoïde paramétrique","config":{"vizType":"parametric_sin","a":0,"b":6.283185307179586,"amplitude":1},"annotations":["Aire sur une période.","Lien avec intégrale de $\\sin$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c640a5f5-a062-40a8-e1d1-fe23e3bad3ca', 'prediction', 7, '{"question":"Si $f(x) = 4$ sur $[0,3]$, quelle est la valeur moyenne de $f$ ?","hint":"Fonction constante : moyenne = valeur.","explanation":"$\\mu = 4$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c640a5f5-a062-40a8-e1d1-fe23e3bad3ca', 'worked_example', 8, '{"title":"Valeur moyenne de $f(x) = x$ sur $[0,2]$","steps":["$\\int_0^2 x\\, dx = [\\frac{x^2}{2}]_0^2 = 2$.","$\\mu = \\frac{2}{2-0} = 1$.","Géométriquement : triangle de base 2 et hauteur 2, aire 2, hauteur moyenne 1."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c640a5f5-a062-40a8-e1d1-fe23e3bad3ca', 'question', 9, '{"questionType":"true_false","question":"La valeur moyenne de $f$ sur $[a,b]$ est $\\frac{1}{b-a}\\int_a^b f$. Vrai ou faux ?","explanation":"Vrai : définition du programme.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c640a5f5-a062-40a8-e1d1-fe23e3bad3ca', 'common_mistakes', 10, '{"mistakes":["Oublier de diviser par $(b-a)$.","Confondre valeur moyenne et valeur au milieu $f(\\frac{a+b}{2})$.","Mauvaise interprétation d''unités dans un modèle."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c640a5f5-a062-40a8-e1d1-fe23e3bad3ca', 'recognition_guide', 11, '{"recognition":"« Niveau moyen », « hauteur équivalente » → $\\mu = \\frac{1}{b-a}\\int_a^b f$.","bacApplication":"Les applications d''intégrales au BAC incluent aires, valeurs moyennes et parfois des modèles de cumul simple."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c640a5f5-a062-40a8-e1d1-fe23e3bad3ca', 'summary', 12, '{"points":["Intégrale = cumul (aire, quantité).","Valeur moyenne = intégrale / longueur.","Toujours interpréter le résultat dans le contexte."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c640a5f5-a062-40a8-e1d1-fe23e3bad3ca', 'checkpoint', 13, '{"questionType":"true_false","question":"Pour $f$ constante $k$ sur $[a,b]$, la valeur moyenne vaut $k$.","explanation":"Vrai : $\\frac{1}{b-a}\\int_a^b k\\, dx = k$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c640a5f5-a062-40a8-e1d1-fe23e3bad3ca', 'source_reference', 14, '{"document":"Manuel officiel — Mathématiques 4ème SI (CNP, Tunisie)","pages":"Manuel officiel, p. 189 et suiv.","note":"Référence pour vérification — le parcours d''apprentissage reste interactif sur BAC Master."}', false, 'approved'
            );
INSERT INTO subjects (id, slug, name, description, color, sort_order, is_active, is_demo) VALUES (
    'e5320f5e-2c82-41f0-9e9f-212a24eeb121', 'physique', 'Physique', 'Programme de Physique — Baccalauréat Informatique (Tunisie).', '#7c3aed', 2, true, false
  ) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false, is_active = true;
INSERT INTO chapters (id, subject_id, slug, name, description, sort_order, is_demo) VALUES (
      '2bcf89dd-e7a3-465c-b15b-b682ed228841', 'e5320f5e-2c82-41f0-9e9f-212a24eeb121', 'condensateur-dipole-rc', 'LE CONDENSATEUR — LE DIPÔLE RC', 'Étude du condensateur : charge, capacité, énergie électrostatique et comportement transitoire du dipôle RC.', 1, false
    ) ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false;
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        '3f28f076-39ee-43a5-7b4a-ba46cae20be3', '2bcf89dd-e7a3-465c-b15b-b682ed228841', 'le-condensateur', 'Le condensateur', 'Propriétés fondamentales du condensateur et stockage d''énergie.', 1, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'f643d54f-8e40-4828-6438-bfc99cc0ccc1', '3f28f076-39ee-43a5-7b4a-ba46cae20be3', 'charge-capacite', 'Charge et capacité d''un condensateur', 'Relation entre charge, tension et capacité C.', 1, false,
          'Questions sur $q$, $C$, $u$ ou associations série/parallèle de condensateurs.', 'Calcul de capacité équivalente et de charge dans un montage de filtrage ou de temporisation.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '8694f188-423a-4fd9-4d72-4f4db06f6b31', 'f643d54f-8e40-4828-6438-bfc99cc0ccc1', 'relier-q-u-c', 'Relier charge, tension et capacité', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '56260784-813a-4182-5e0d-609d0d220e06', 'f643d54f-8e40-4828-6438-bfc99cc0ccc1', 'associer-condensateurs', 'Associer des condensateurs en série et en parallèle', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'b234a44e-dcef-4a66-c3d5-fcc4dafe479a', 'f643d54f-8e40-4828-6438-bfc99cc0ccc1', 'cours-principal', 'Charge et capacité d''un condensateur', 'Relation entre charge, tension et capacité C.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'b234a44e-dcef-4a66-c3d5-fcc4dafe479a';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b234a44e-dcef-4a66-c3d5-fcc4dafe479a', 'heading', 1, '{"text":"Charge et capacité d''un condensateur"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b234a44e-dcef-4a66-c3d5-fcc4dafe479a', 'explanation', 2, '{"text":"**Chapitre : LE CONDENSATEUR — LE DIPÔLE RC**\n\nUn **condensateur** stocke des charges électriques sur ses armatures. Sa capacité $C$ mesure sa aptitude à accumuler une charge pour une tension donnée.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b234a44e-dcef-4a66-c3d5-fcc4dafe479a', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nPlus $C$ est grand, plus le condensateur peut stocker de charge à tension fixe. L''armature positive accumule $+Q$, l''autre $-Q$ : la charge totale reste nulle."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b234a44e-dcef-4a66-c3d5-fcc4dafe479a', 'explanation', 4, '{"text":"### Traitement formel\n\nPour un condensateur idéal : $q = C \\cdot u_C$, où $q$ est la charge de l''armature repérée et $u_C$ la tension à ses bornes. Unité SI : $C$ en farad (F)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b234a44e-dcef-4a66-c3d5-fcc4dafe479a', 'formula', 5, '{"text":"q = C \\cdot u_C","meaning":"La charge est proportionnelle à la tension aux bornes.","variables":"$q$ (C) : charge ; $C$ (F) : capacité ; $u_C$ (V) : tension.","conditions":"Condensateur linéaire idéal, régime où les effets de frange sont négligeables.","manipulation":"Calculer $q$ connaissant $C$ et $u$, ou déduire $u = q/C$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b234a44e-dcef-4a66-c3d5-fcc4dafe479a', 'prediction', 6, '{"question":"Si $C = 10\\,\\mu\\text{F}$ et $u_C = 12\\,\\text{V}$, quelle est la charge $q$ ?","hint":"Utilise $q = C \\cdot u_C$ en unités SI.","explanation":"$q = 10 \\times 10^{-6} \\times 12 = 1{,}2 \\times 10^{-4}\\,\\text{C} = 120\\,\\mu\\text{C}$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b234a44e-dcef-4a66-c3d5-fcc4dafe479a', 'worked_example', 7, '{"title":"Association en parallèle de deux condensateurs","steps":["$C_1 = 4\\,\\mu\\text{F}$ et $C_2 = 6\\,\\mu\\text{F}$ en parallèle.","$C_{\\text{eq}} = C_1 + C_2 = 10\\,\\mu\\text{F}$.","Sous $U = 5\\,\\text{V}$ : $q_{\\text{tot}} = C_{\\text{eq}} \\cdot U = 50\\,\\mu\\text{C}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b234a44e-dcef-4a66-c3d5-fcc4dafe479a', 'question', 8, '{"questionType":"numeric","question":"Un condensateur de $2\\,\\mu\\text{F}$ est soumis à $6\\,\\text{V}$. Calcule $q$ en $\\mu\\text{C}$.","explanation":"$q = 2 \\times 6 = 12\\,\\mu\\text{C}$.","answer":"12","tolerance":0.01}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b234a44e-dcef-4a66-c3d5-fcc4dafe479a', 'common_mistakes', 9, '{"mistakes":["Oublier de convertir $\\mu\\text{F}$ en F.","Confondre charge $q$ et courant $i$.","Additionner les capacités en série au lieu de l''inverse."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b234a44e-dcef-4a66-c3d5-fcc4dafe479a', 'recognition_guide', 10, '{"recognition":"Questions sur $q$, $C$, $u$ ou associations série/parallèle de condensateurs.","bacApplication":"Calcul de capacité équivalente et de charge dans un montage de filtrage ou de temporisation."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b234a44e-dcef-4a66-c3d5-fcc4dafe479a', 'summary', 11, '{"points":["$q = C \\cdot u_C$.","Parallèle : $C_{\\text{eq}} = \\sum C_i$.","Série : $1/C_{\\text{eq}} = \\sum 1/C_i$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'b234a44e-dcef-4a66-c3d5-fcc4dafe479a', 'checkpoint', 12, '{"questionType":"true_false","question":"La charge totale d''un condensateur isolé est toujours nulle.","explanation":"Vrai : les charges des deux armatures sont opposées.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'c8bcb3b2-ab17-499a-3719-00363ab1bfa4', '3f28f076-39ee-43a5-7b4a-ba46cae20be3', 'energie-condensateur', 'Énergie stockée dans un condensateur', 'Énergie électrostatique emmagasinée entre les armatures.', 2, false,
          'Calcul d''énergie stockée ou bilan énergétique lors d''une charge/décharge.', 'Comparaison d''énergies dans un circuit LC ou RC, interprétation de graphes $u(t)$.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'f58945f1-83e5-4bd6-7c59-ea0cd1c443d2', 'c8bcb3b2-ab17-499a-3719-00363ab1bfa4', 'calculer-energie-c', 'Calculer l''énergie d''un condensateur chargé', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'd08dd4e3-839c-4085-99af-2a72b26ff893', 'c8bcb3b2-ab17-499a-3719-00363ab1bfa4', 'bilan-energetique-c', 'Interpréter les échanges d''énergie avec un condensateur', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '3b6434d8-0822-42ac-6e0a-9280b409185c', 'c8bcb3b2-ab17-499a-3719-00363ab1bfa4', 'cours-principal', 'Énergie stockée dans un condensateur', 'Énergie électrostatique emmagasinée entre les armatures.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '3b6434d8-0822-42ac-6e0a-9280b409185c';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b6434d8-0822-42ac-6e0a-9280b409185c', 'heading', 1, '{"text":"Énergie stockée dans un condensateur"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b6434d8-0822-42ac-6e0a-9280b409185c', 'explanation', 2, '{"text":"**Chapitre : LE CONDENSATEUR — LE DIPÔLE RC**\n\nCharger un condensateur nécessite un **travail** pour déplacer des charges contre le champ électrique. Cette énergie est stockée dans le condensateur.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b6434d8-0822-42ac-6e0a-9280b409185c', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nL''énergie croît avec la capacité et surtout avec le carré de la tension : doubler la tension quadruple l''énergie stockée."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b6434d8-0822-42ac-6e0a-9280b409185c', 'explanation', 4, '{"text":"### Traitement formel\n\n$W_C = \\frac{1}{2} C u_C^2 = \\frac{q^2}{2C} = \\frac{1}{2} q u_C$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b6434d8-0822-42ac-6e0a-9280b409185c', 'formula', 5, '{"text":"W_C = \\frac{1}{2} C u_C^2","meaning":"Énergie électrostatique emmagasinée.","variables":"$W_C$ (J) : énergie ; $C$ (F) ; $u_C$ (V).","conditions":"Condensateur idéal, pas de pertes diélectriques.","manipulation":"Exprimer $W_C$ en fonction de $q$ ou de $u$ selon les données."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b6434d8-0822-42ac-6e0a-9280b409185c', 'prediction', 6, '{"question":"Si la tension aux bornes d''un condensateur chargé est multipliée par 2, son énergie est multipliée par combien ?","hint":"Regarde la dépendance en $u^2$.","explanation":"Par 4, car $W \\propto u^2$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b6434d8-0822-42ac-6e0a-9280b409185c', 'worked_example', 7, '{"title":"Énergie d''un condensateur $C = 100\\,\\mu\\text{F}$ sous $U = 10\\,\\text{V}$","steps":["$W = \\frac{1}{2} \\times 100 \\times 10^{-6} \\times 10^2$.","$W = 0{,}5 \\times 10^{-6} \\times 100 = 5 \\times 10^{-3}\\,\\text{J} = 5\\,\\text{mJ}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b6434d8-0822-42ac-6e0a-9280b409185c', 'question', 8, '{"questionType":"numeric","question":"$C = 4\\,\\mu\\text{F}$, $u = 5\\,\\text{V}$. Calcule $W$ en mJ.","explanation":"$W = 0{,}5 \\times 4 \\times 10^{-6} \\times 25 = 50\\,\\mu\\text{J} = 0{,}05\\,\\text{mJ}$.","answer":"0.05","tolerance":0.001}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b6434d8-0822-42ac-6e0a-9280b409185c', 'common_mistakes', 9, '{"mistakes":["Utiliser $W = C u$ au lieu de $\\frac{1}{2} C u^2$.","Oublier le facteur $\\frac{1}{2}$.","Confondre puissance instantanée et énergie totale."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b6434d8-0822-42ac-6e0a-9280b409185c', 'recognition_guide', 10, '{"recognition":"Calcul d''énergie stockée ou bilan énergétique lors d''une charge/décharge.","bacApplication":"Comparaison d''énergies dans un circuit LC ou RC, interprétation de graphes $u(t)$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b6434d8-0822-42ac-6e0a-9280b409185c', 'summary', 11, '{"points":["$W_C = \\frac{1}{2} C u^2$.","Énergie proportionnelle à $u^2$.","Se libère lors de la décharge."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3b6434d8-0822-42ac-6e0a-9280b409185c', 'checkpoint', 12, '{"questionType":"true_false","question":"Un condensateur déchargé possède une énergie nulle.","explanation":"Vrai : si $u = 0$, alors $W = 0$.","answer":true}', false, 'approved'
            );
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        'a28cda89-0387-493a-560b-8a15541b3824', '2bcf89dd-e7a3-465c-b15b-b682ed228841', 'dipole-rc', 'Le dipôle RC', 'Charge et décharge d''un condensateur à travers une résistance.', 2, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'fcb7cc18-1885-4896-358f-cb969cf807dc', 'a28cda89-0387-493a-560b-8a15541b3824', 'charge-decharge-rc', 'Charge et décharge du condensateur', 'Évolution temporelle de la tension aux bornes du condensateur.', 1, false,
          'Graphe exponentiel de $u_C(t)$, montage générateur-$R$-$C$ ou décharge à travers $R$.', 'Temporisation, filtre passe-bas RC, mesure de $\tau$ à partir d''un oscillogramme.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'fed96b0a-34c5-441e-6081-f70aecd8daa4', 'fcb7cc18-1885-4896-358f-cb969cf807dc', 'interpreter-graphe-rc', 'Interpréter les graphes de charge et décharge', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '1e311e8f-5d9c-49e0-6138-d199f4e8fb3c', 'fcb7cc18-1885-4896-358f-cb969cf807dc', 'loi-evolution-rc', 'Appliquer la loi exponentielle du dipôle RC', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '3037972a-38e1-441d-2d07-c50849cfb793', 'fcb7cc18-1885-4896-358f-cb969cf807dc', 'cours-principal', 'Charge et décharge du condensateur', 'Évolution temporelle de la tension aux bornes du condensateur.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '3037972a-38e1-441d-2d07-c50849cfb793';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3037972a-38e1-441d-2d07-c50849cfb793', 'heading', 1, '{"text":"Charge et décharge du condensateur"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3037972a-38e1-441d-2d07-c50849cfb793', 'explanation', 2, '{"text":"**Chapitre : LE CONDENSATEUR — LE DIPÔLE RC**\n\nUn circuit **RC** combine résistance et condensateur. Lors d''une charge, le condensateur se remplit progressivement ; lors d''une décharge, il se vide à travers $R$.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3037972a-38e1-441d-2d07-c50849cfb793', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nLe condensateur ne peut pas changer de tension instantanément : le courant dépend de la différence entre la tension d''alimentation et $u_C$. La tension évolue de façon **exponentielle**."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3037972a-38e1-441d-2d07-c50849cfb793', 'explanation', 4, '{"text":"### Traitement formel\n\nCharge ( générateur $E$ ) : $u_C(t) = E\\left(1 - e^{-t/\\tau}\\right)$. Décharge : $u_C(t) = U_0 \\, e^{-t/\\tau}$, avec $\\tau = RC$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3037972a-38e1-441d-2d07-c50849cfb793', 'formula', 5, '{"text":"u_C(t) = E\\left(1 - e^{-t/\\tau}\\right) \\quad ; \\quad \\tau = RC","meaning":"Loi de charge exponentielle et constante de temps.","variables":"$\\tau$ (s) : constante de temps ; $R$ ($\\Omega$) ; $C$ (F).","conditions":"Générateur idéal de f.é.m. $E$, condensateur initialement déchargé (charge).","manipulation":"Calculer $u_C$ à un instant $t$, ou déterminer $t$ pour une fraction de $E$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3037972a-38e1-441d-2d07-c50849cfb793', 'interactive_simulation', 6, '{"title":"Charge et décharge d''un dipôle RC","config":{"simType":"rc_circuit","controls":[{"key":"R","label":"R (kΩ)","min":1,"max":100,"step":1,"default":10},{"key":"C","label":"C (μF)","min":1,"max":100,"step":1,"default":10},{"key":"E","label":"E (V)","min":1,"max":12,"step":1,"default":6}]},"annotations":["Observe la montée exponentielle lors de la charge.","Compare l''effet de τ = RC sur la vitesse."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3037972a-38e1-441d-2d07-c50849cfb793', 'prediction', 7, '{"question":"À $t = \\tau$ lors d''une charge, quelle fraction de $E$ atteint $u_C$ ?","hint":"Calcule $1 - e^{-1}$.","explanation":"$u_C(\\tau) = E(1 - e^{-1}) \\approx 0{,}63\\,E$, soit environ 63 % de $E$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3037972a-38e1-441d-2d07-c50849cfb793', 'worked_example', 8, '{"title":"Charge : $R = 2\\,\\text{k}\\Omega$, $C = 50\\,\\mu\\text{F}$, $E = 9\\,\\text{V}$","steps":["$\\tau = RC = 2000 \\times 50 \\times 10^{-6} = 0{,}1\\,\\text{s}$.","À $t = 0{,}1\\,\\text{s}$ : $u_C \\approx 0{,}63 \\times 9 \\approx 5{,}7\\,\\text{V}$.","Le régime permanent est $u_C = E = 9\\,\\text{V}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3037972a-38e1-441d-2d07-c50849cfb793', 'question', 9, '{"questionType":"true_false","question":"Lors d''une charge, à $t = 2\\tau$, $u_C$ vaut environ 86 % de $E$. Vrai ou faux ?","explanation":"$1 - e^{-2} \\approx 0{,}865$, soit environ 86 %.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3037972a-38e1-441d-2d07-c50849cfb793', 'common_mistakes', 10, '{"mistakes":["Confondre charge et décharge (signe de l''exposant).","Oublier que $u_C$ est continue (pas de saut).","Utiliser $\\tau = R/C$ au lieu de $RC$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3037972a-38e1-441d-2d07-c50849cfb793', 'recognition_guide', 11, '{"recognition":"Graphe exponentiel de $u_C(t)$, montage générateur-$R$-$C$ ou décharge à travers $R$.","bacApplication":"Temporisation, filtre passe-bas RC, mesure de $\\tau$ à partir d''un oscillogramme."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3037972a-38e1-441d-2d07-c50849cfb793', 'summary', 12, '{"points":["Charge : $u_C = E(1 - e^{-t/\\tau})$.","Décharge : $u_C = U_0 e^{-t/\\tau}$.","$\\tau = RC$ caractérise la rapidité."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3037972a-38e1-441d-2d07-c50849cfb793', 'checkpoint', 13, '{"questionType":"true_false","question":"À $t = 3\\tau$, lors d''une décharge, il reste environ 5 % de la tension initiale.","explanation":"$e^{-3} \\approx 0{,}05$, soit 5 % de $U_0$.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'f683844b-833b-4e03-f7d0-77cd0c696379', 'a28cda89-0387-493a-560b-8a15541b3824', 'constante-temps-rc', 'Constante de temps et régime permanent', 'Interprétation de τ = RC et comportement à long terme.', 2, false,
          'Questions sur la durée de montée, dimensionnement d''un temporisateur RC.', 'Conception de filtres RC, mesure de capacité par méthode chronologique.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '3a0f43fd-50e1-4324-fb8e-0cc38d1198f3', 'f683844b-833b-4e03-f7d0-77cd0c696379', 'determiner-tau-rc', 'Déterminer τ à partir de R et C', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'f2f14cb7-14c2-4de6-d0a8-eb2969d5a4a0', 'f683844b-833b-4e03-f7d0-77cd0c696379', 'analyser-regime-permanent-rc', 'Analyser le régime permanent du dipôle RC', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'acad613e-1a19-4365-8fbe-3660b1f7d846', 'f683844b-833b-4e03-f7d0-77cd0c696379', 'cours-principal', 'Constante de temps et régime permanent', 'Interprétation de τ = RC et comportement à long terme.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'acad613e-1a19-4365-8fbe-3660b1f7d846';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'acad613e-1a19-4365-8fbe-3660b1f7d846', 'heading', 1, '{"text":"Constante de temps et régime permanent"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'acad613e-1a19-4365-8fbe-3660b1f7d846', 'explanation', 2, '{"text":"**Chapitre : LE CONDENSATEUR — LE DIPÔLE RC**\n\nLa **constante de temps** $\\tau = RC$ mesure la durée caractéristique du transitoire. Après quelques $\\tau$, le régime permanent est pratiquement atteint.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'acad613e-1a19-4365-8fbe-3660b1f7d846', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nGrand $\\tau$ : évolution lente (grand $R$ ou grand $C$). Petit $\\tau$ : réponse rapide. En régime permanent continu, le condensateur se comporte comme un **circuit ouvert**."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'acad613e-1a19-4365-8fbe-3660b1f7d846', 'explanation', 4, '{"text":"### Traitement formel\n\nEn régime permanent continu : $i = 0$, $u_C = E$ (charge), condensateur équivalent à une coupure. En régime alternatif sinusoïdal, le condensateur a une impédance $Z_C = 1/(C\\omega)$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'acad613e-1a19-4365-8fbe-3660b1f7d846', 'formula', 5, '{"text":"\\tau = R \\cdot C","meaning":"Durée caractéristique du transitoire RC.","variables":"$\\tau$ (s) ; $R$ ($\\Omega$) ; $C$ (F).","conditions":"Dipôle RC idéal, générateur continu pour le régime permanent.","manipulation":"Déterminer $R$ ou $C$ connaissant $\\tau$ et l''autre paramètre."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'acad613e-1a19-4365-8fbe-3660b1f7d846', 'interactive_simulation', 6, '{"title":"Effet de τ sur la réponse RC","config":{"simType":"rc_circuit","controls":[{"key":"R","label":"R (kΩ)","min":1,"max":50,"step":1,"default":5},{"key":"C","label":"C (μF)","min":10,"max":200,"step":10,"default":100}]},"annotations":["Augmente R ou C : τ augmente, la courbe s''étale.","Repère t = τ sur la courbe."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'acad613e-1a19-4365-8fbe-3660b1f7d846', 'prediction', 7, '{"question":"On double $R$ et $C$ simultanément. Que devient $\\tau$ ?","hint":"$\\tau = RC$.","explanation":"$\\tau$ est multipliée par 4 (double × double)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'acad613e-1a19-4365-8fbe-3660b1f7d846', 'worked_example', 8, '{"title":"Détermination de $C$ à partir de $\\tau$","steps":["Mesure : $\\tau = 0{,}02\\,\\text{s}$, $R = 1\\,\\text{k}\\Omega = 1000\\,\\Omega$.","$C = \\tau / R = 0{,}02 / 1000 = 2 \\times 10^{-5}\\,\\text{F}$.","Donc $C = 20\\,\\mu\\text{F}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'acad613e-1a19-4365-8fbe-3660b1f7d846', 'question', 9, '{"questionType":"numeric","question":"$R = 4\\,\\text{k}\\Omega$, $C = 25\\,\\mu\\text{F}$. Calcule $\\tau$ en ms.","explanation":"$\\tau = 4000 \\times 25 \\times 10^{-6} = 0{,}1\\,\\text{s} = 100\\,\\text{ms}$.","answer":"100","tolerance":0.01}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'acad613e-1a19-4365-8fbe-3660b1f7d846', 'common_mistakes', 10, '{"mistakes":["Penser que le courant circule en permanente en régime continu.","Confondre $\\tau$ avec la durée totale du transitoire (≈ 5τ).","Erreur d''unités entre kΩ, MΩ et F."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'acad613e-1a19-4365-8fbe-3660b1f7d846', 'recognition_guide', 11, '{"recognition":"Questions sur la durée de montée, dimensionnement d''un temporisateur RC.","bacApplication":"Conception de filtres RC, mesure de capacité par méthode chronologique."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'acad613e-1a19-4365-8fbe-3660b1f7d846', 'summary', 12, '{"points":["$\\tau = RC$.","Régime permanent DC : condensateur = coupure.","Transitoire ≈ 5τ."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'acad613e-1a19-4365-8fbe-3660b1f7d846', 'checkpoint', 13, '{"questionType":"true_false","question":"En régime permanent continu, la tension aux bornes du condensateur chargé vaut la f.é.m. du générateur.","explanation":"Vrai : plus de courant, $u_C = E$.","answer":true}', false, 'approved'
            );
INSERT INTO chapters (id, subject_id, slug, name, description, sort_order, is_demo) VALUES (
      '1147653b-c2cc-4caa-d924-82abe08e2f10', 'e5320f5e-2c82-41f0-9e9f-212a24eeb121', 'bobine-dipole-rl', 'LA BOBINE — LE DIPÔLE RL', 'Étude de la bobine : auto-induction, énergie magnétique et établissement du courant dans un dipôle RL.', 2, false
    ) ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false;
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        '3db44648-0b48-4095-3afb-f067a9bd276e', '1147653b-c2cc-4caa-d924-82abe08e2f10', 'la-bobine', 'La bobine', 'Inductance et phénomène d''auto-induction.', 1, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'b8028a8c-97cd-4c05-a3e6-417bf31d13ad', '3db44648-0b48-4095-3afb-f067a9bd276e', 'self-induction', 'Auto-induction et inductance', 'Tension aux bornes d''une bobine et coefficient L.', 1, false,
          'Montage avec bobine, graphe $i(t)$ ou $u_L(t)$, phénomène de retard du courant.', 'Analyse du dipôle RL, filtres RL, circuits oscillants.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'a0147703-812e-4828-a482-54afbbc9c77f', 'b8028a8c-97cd-4c05-a3e6-417bf31d13ad', 'relier-u-l-di-dt', 'Relier tension de bobine et dérivée du courant', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '6dadffb0-9d23-4d2a-054e-85a67f8935b0', 'b8028a8c-97cd-4c05-a3e6-417bf31d13ad', 'comprendre-opposition-variation', 'Comprendre l''opposition à la variation du courant', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '2863c4ed-aba8-43a1-c333-b1302451483a', 'b8028a8c-97cd-4c05-a3e6-417bf31d13ad', 'cours-principal', 'Auto-induction et inductance', 'Tension aux bornes d''une bobine et coefficient L.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '2863c4ed-aba8-43a1-c333-b1302451483a';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '2863c4ed-aba8-43a1-c333-b1302451483a', 'heading', 1, '{"text":"Auto-induction et inductance"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '2863c4ed-aba8-43a1-c333-b1302451483a', 'explanation', 2, '{"text":"**Chapitre : LA BOBINE — LE DIPÔLE RL**\n\nUne **bobine** crée un flux magnétique proportionnel au courant qui la traverse. Toute variation de courant induit une tension qui s''oppose à cette variation (**auto-induction**).\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '2863c4ed-aba8-43a1-c333-b1302451483a', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nLa bobine « résiste » aux changements de courant : elle ne bloque pas le courant continu en régime permanent, mais s''oppose aux variations brusques."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '2863c4ed-aba8-43a1-c333-b1302451483a', 'explanation', 4, '{"text":"### Traitement formel\n\nTension aux bornes : $u_L = L \\dfrac{di}{dt} + R_b \\, i$, où $L$ est l''inductance (H) et $R_b$ la résistance interne. Bobine idéale : $u_L = L \\dfrac{di}{dt}$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '2863c4ed-aba8-43a1-c333-b1302451483a', 'formula', 5, '{"text":"u_L = L \\frac{di}{dt}","meaning":"Tension induite proportionnelle à la vitesse de variation du courant.","variables":"$u_L$ (V) ; $L$ (H) ; $i$ (A) ; $t$ (s).","conditions":"Bobine idéale sans saturation magnétique.","manipulation":"Intégrer pour trouver $i(t)$ si $u_L$ est connu, ou dériver $i$ pour obtenir $u_L$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '2863c4ed-aba8-43a1-c333-b1302451483a', 'prediction', 6, '{"question":"Le courant dans une bobine idéale est constant. Quelle est la tension à ses bornes ?","hint":"Que vaut $\\dfrac{di}{dt}$ ?","explanation":"$di/dt = 0$, donc $u_L = 0$ : pas de tension en régime permanent continu."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '2863c4ed-aba8-43a1-c333-b1302451483a', 'worked_example', 7, '{"title":"Tension aux bornes d''une bobine idéale","steps":["$L = 50\\,\\text{mH}$, $i(t) = 0{,}5\\,t$ (A) pour $t > 0$.","$\\dfrac{di}{dt} = 0{,}5\\,\\text{A/s}$.","$u_L = L \\dfrac{di}{dt} = 0{,}05 \\times 0{,}5 = 0{,}025\\,\\text{V} = 25\\,\\text{mV}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '2863c4ed-aba8-43a1-c333-b1302451483a', 'question', 8, '{"questionType":"true_false","question":"En régime permanent continu, une bobine idéale se comporte comme un court-circuit. Vrai ou faux ?","explanation":"Vrai : $u_L = 0$, seule $R_b$ limite le courant si elle est prise en compte.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '2863c4ed-aba8-43a1-c333-b1302451483a', 'common_mistakes', 9, '{"mistakes":["Penser que la bobine bloque le courant continu.","Oublier la résistance interne $R_b$ dans les montages réels.","Confondre $L$ (inductance) et $l$ (longueur)."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '2863c4ed-aba8-43a1-c333-b1302451483a', 'recognition_guide', 10, '{"recognition":"Montage avec bobine, graphe $i(t)$ ou $u_L(t)$, phénomène de retard du courant.","bacApplication":"Analyse du dipôle RL, filtres RL, circuits oscillants."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '2863c4ed-aba8-43a1-c333-b1302451483a', 'summary', 11, '{"points":["$u_L = L \\, di/dt$ (bobine idéale).","S''oppose à la variation de $i$.","Court-circuit en DC permanent."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '2863c4ed-aba8-43a1-c333-b1302451483a', 'checkpoint', 12, '{"questionType":"true_false","question":"L''inductance $L$ s''exprime en henry (H).","explanation":"Vrai : unité SI de l''inductance.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '6478066a-eaaa-4f0a-d47a-b603051f1070', '3db44648-0b48-4095-3afb-f067a9bd276e', 'energie-bobine', 'Énergie magnétique dans une bobine', 'Énergie emmagasinée dans le champ magnétique.', 2, false,
          'Bilan énergétique dans un circuit LC ou RL.', 'Échanges C ↔ L dans les oscillations libres, étincelle de rupture.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '4d0042c3-22bc-4d47-31da-3331fab27c27', '6478066a-eaaa-4f0a-d47a-b603051f1070', 'calculer-energie-l', 'Calculer l''énergie magnétique d''une bobine', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '189ed80b-fff9-4836-f35c-263109c9afdd', '6478066a-eaaa-4f0a-d47a-b603051f1070', 'bilan-energetique-l', 'Interpréter les échanges d''énergie avec une bobine', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '86fdfd88-4594-4a68-f286-c1316779d76a', '6478066a-eaaa-4f0a-d47a-b603051f1070', 'cours-principal', 'Énergie magnétique dans une bobine', 'Énergie emmagasinée dans le champ magnétique.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '86fdfd88-4594-4a68-f286-c1316779d76a';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '86fdfd88-4594-4a68-f286-c1316779d76a', 'heading', 1, '{"text":"Énergie magnétique dans une bobine"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '86fdfd88-4594-4a68-f286-c1316779d76a', 'explanation', 2, '{"text":"**Chapitre : LA BOBINE — LE DIPÔLE RL**\n\nLe courant dans une bobine crée un **champ magnétique** qui emmagasine de l''énergie. Cette énergie est récupérable lorsque le courant décroît.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '86fdfd88-4594-4a68-f286-c1316779d76a', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nComme pour le condensateur, l''énergie dépend du carré de la « variable d''état » : ici $i^2$ au lieu de $u^2$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '86fdfd88-4594-4a68-f286-c1316779d76a', 'explanation', 4, '{"text":"### Traitement formel\n\n$W_L = \\frac{1}{2} L i^2$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '86fdfd88-4594-4a68-f286-c1316779d76a', 'formula', 5, '{"text":"W_L = \\frac{1}{2} L i^2","meaning":"Énergie magnétique stockée dans la bobine.","variables":"$W_L$ (J) ; $L$ (H) ; $i$ (A).","conditions":"Bobine idéale, pas de pertes fer.","manipulation":"Calculer $W_L$ ou $i$ connaissant l''énergie."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '86fdfd88-4594-4a68-f286-c1316779d76a', 'prediction', 6, '{"question":"Si le courant dans une bobine est divisé par 2, son énergie est divisée par combien ?","hint":"$W \\propto i^2$.","explanation":"Par 4."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '86fdfd88-4594-4a68-f286-c1316779d76a', 'worked_example', 7, '{"title":"Énergie d''une bobine $L = 0{,}2\\,\\text{H}$ parcourue par $I = 2\\,\\text{A}$","steps":["$W_L = \\frac{1}{2} \\times 0{,}2 \\times 2^2$.","$W_L = 0{,}1 \\times 4 = 0{,}4\\,\\text{J}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '86fdfd88-4594-4a68-f286-c1316779d76a', 'question', 8, '{"questionType":"numeric","question":"$L = 100\\,\\text{mH}$, $i = 1\\,\\text{A}$. Calcule $W_L$ en mJ.","explanation":"$W = 0{,}5 \\times 0{,}1 \\times 1 = 0{,}05\\,\\text{J} = 50\\,\\text{mJ}$.","answer":"50","tolerance":0.01}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '86fdfd88-4594-4a68-f286-c1316779d76a', 'common_mistakes', 9, '{"mistakes":["Utiliser $W = L i$ sans le carré ni le facteur $\\frac{1}{2}$.","Confondre énergie du condensateur et de la bobine.","Oublier que $W = 0$ si $i = 0$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '86fdfd88-4594-4a68-f286-c1316779d76a', 'recognition_guide', 10, '{"recognition":"Bilan énergétique dans un circuit LC ou RL.","bacApplication":"Échanges C ↔ L dans les oscillations libres, étincelle de rupture."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '86fdfd88-4594-4a68-f286-c1316779d76a', 'summary', 11, '{"points":["$W_L = \\frac{1}{2} L i^2$.","Analogie avec $\\frac{1}{2} C u^2$.","Énergie liée au carré du courant."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '86fdfd88-4594-4a68-f286-c1316779d76a', 'checkpoint', 12, '{"questionType":"true_false","question":"L''énergie d''une bobine dépend du carré du courant.","explanation":"Vrai : $W_L \\propto i^2$.","answer":true}', false, 'approved'
            );
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        '8cd9e273-967a-4800-dcea-3c6513c39885', '1147653b-c2cc-4caa-d924-82abe08e2f10', 'dipole-rl', 'Le dipôle RL', 'Établissement et coupure du courant dans un circuit RL.', 2, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'cce16308-3fa1-4fde-e602-1317230d4cae', '8cd9e273-967a-4800-dcea-3c6513c39885', 'etablissement-courant-rl', 'Établissement du courant', 'Montée exponentielle du courant dans un dipôle RL.', 1, false,
          'Montage générateur-$R$-$L$, retard du courant à la fermeture.', 'Protection contre surtension à la coupure, filtres RL.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'f758ac70-ce2a-4cef-e5b8-2ffc9566be68', 'cce16308-3fa1-4fde-e602-1317230d4cae', 'loi-evolution-rl', 'Appliquer la loi d''évolution du courant dans un RL', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '325c9794-28a3-4ecc-c91d-c7194af364e1', 'cce16308-3fa1-4fde-e602-1317230d4cae', 'interpreter-graphe-rl', 'Interpréter les graphes i(t) du dipôle RL', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'd7bfe243-8e57-47b0-a38a-ee6e3d61e81f', 'cce16308-3fa1-4fde-e602-1317230d4cae', 'cours-principal', 'Établissement du courant', 'Montée exponentielle du courant dans un dipôle RL.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'd7bfe243-8e57-47b0-a38a-ee6e3d61e81f';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd7bfe243-8e57-47b0-a38a-ee6e3d61e81f', 'heading', 1, '{"text":"Établissement du courant"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd7bfe243-8e57-47b0-a38a-ee6e3d61e81f', 'explanation', 2, '{"text":"**Chapitre : LA BOBINE — LE DIPÔLE RL**\n\nLors de la fermeture d''un circuit **RL**, le courant ne s''établit pas instantanément : la bobine s''oppose à sa croissance. Le courant tend exponentiellement vers $I_0 = E/R$.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd7bfe243-8e57-47b0-a38a-ee6e3d61e81f', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nAu instant initial, la bobine se comporte comme une coupure ($i = 0$). Progressivement, elle laisse passer le courant jusqu''au régime permanent."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd7bfe243-8e57-47b0-a38a-ee6e3d61e81f', 'explanation', 4, '{"text":"### Traitement formel\n\nÉtablissement : $i(t) = \\dfrac{E}{R}\\left(1 - e^{-t/\\tau}\\right)$ avec $\\tau = L/R$. Coupure : $i(t) = I_0 \\, e^{-t/\\tau}$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd7bfe243-8e57-47b0-a38a-ee6e3d61e81f', 'formula', 5, '{"text":"i(t) = \\frac{E}{R}\\left(1 - e^{-t/\\tau}\\right) \\quad ; \\quad \\tau = \\frac{L}{R}","meaning":"Courant d''établissement et constante de temps RL.","variables":"$\\tau$ (s) ; $L$ (H) ; $R$ ($\\Omega$).","conditions":"Générateur idéal $E$, bobine initialement sans courant.","manipulation":"Calculer $i$ à un instant donné ou déterminer $\\tau$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd7bfe243-8e57-47b0-a38a-ee6e3d61e81f', 'interactive_simulation', 6, '{"title":"Établissement du courant dans un dipôle RL","config":{"simType":"rl_circuit","controls":[{"key":"R","label":"R (Ω)","min":10,"max":500,"step":10,"default":100},{"key":"L","label":"L (mH)","min":10,"max":500,"step":10,"default":100},{"key":"E","label":"E (V)","min":1,"max":12,"step":1,"default":6}]},"annotations":["Le courant part de 0 et tend vers E/R.","Compare l''effet de τ = L/R."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd7bfe243-8e57-47b0-a38a-ee6e3d61e81f', 'prediction', 7, '{"question":"À $t = \\tau$ lors de l''établissement, le courant vaut environ 63 % de $E/R$. Vrai ou faux ?","hint":"Même forme que le RC.","explanation":"Vrai : $1 - e^{-1} \\approx 0{,}63$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd7bfe243-8e57-47b0-a38a-ee6e3d61e81f', 'worked_example', 8, '{"title":"RL : $E = 12\\,\\text{V}$, $R = 200\\,\\Omega$, $L = 0{,}4\\,\\text{H}$","steps":["$I_0 = E/R = 0{,}06\\,\\text{A} = 60\\,\\text{mA}$.","$\\tau = L/R = 0{,}4/200 = 2\\,\\text{ms}$.","À $t = 2\\,\\text{ms}$ : $i \\approx 0{,}63 \\times 60 \\approx 38\\,\\text{mA}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd7bfe243-8e57-47b0-a38a-ee6e3d61e81f', 'question', 9, '{"questionType":"numeric","question":"$E = 6\\,\\text{V}$, $R = 100\\,\\Omega$. Quel est le courant permanent $I_0$ en mA ?","explanation":"$I_0 = 6/100 = 0{,}06\\,\\text{A} = 60\\,\\text{mA}$.","answer":"60","tolerance":0.01}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd7bfe243-8e57-47b0-a38a-ee6e3d61e81f', 'common_mistakes', 10, '{"mistakes":["Penser que $i$ est instantané à $E/R$.","Utiliser $\\tau = LR$ au lieu de $L/R$.","Confondre loi du courant (RL) et loi de la tension (RC)."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd7bfe243-8e57-47b0-a38a-ee6e3d61e81f', 'recognition_guide', 11, '{"recognition":"Montage générateur-$R$-$L$, retard du courant à la fermeture.","bacApplication":"Protection contre surtension à la coupure, filtres RL."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd7bfe243-8e57-47b0-a38a-ee6e3d61e81f', 'summary', 12, '{"points":["$i(t) = (E/R)(1 - e^{-t/\\tau})$.","$\\tau = L/R$.","Courant continu en régime permanent."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd7bfe243-8e57-47b0-a38a-ee6e3d61e81f', 'checkpoint', 13, '{"questionType":"true_false","question":"À $t = 0^+$, le courant dans une bobine ne peut pas varier brusquement (continuité du courant).","explanation":"Vrai : le courant dans une bobine est une fonction continue.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'b8bd5625-92fb-40a9-41e1-6d39de6ad415', '8cd9e273-967a-4800-dcea-3c6513c39885', 'constante-temps-rl', 'Constante de temps et coupure du courant', 'Décroissance exponentielle du courant et effet de τ = L/R.', 2, false,
          'Diode de roue libre, étincelle de rupture, graphe de décroissance de $i$.', 'Protection des transistors, freewheeling diode, dimensionnement de $\tau$.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '588ce3c1-039d-4a77-2f9d-7112f1dee693', 'b8bd5625-92fb-40a9-41e1-6d39de6ad415', 'determiner-tau-rl', 'Déterminer τ = L/R', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'e6ba2583-8977-407e-ea93-a2b72379f2eb', 'b8bd5625-92fb-40a9-41e1-6d39de6ad415', 'analyser-coupure-rl', 'Analyser la coupure du courant et la surtension', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '4b9cafaf-cdd8-4626-4b84-442f2ca1d474', 'b8bd5625-92fb-40a9-41e1-6d39de6ad415', 'cours-principal', 'Constante de temps et coupure du courant', 'Décroissance exponentielle du courant et effet de τ = L/R.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '4b9cafaf-cdd8-4626-4b84-442f2ca1d474';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4b9cafaf-cdd8-4626-4b84-442f2ca1d474', 'heading', 1, '{"text":"Constante de temps et coupure du courant"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4b9cafaf-cdd8-4626-4b84-442f2ca1d474', 'explanation', 2, '{"text":"**Chapitre : LA BOBINE — LE DIPÔLE RL**\n\nLors de l''**ouverture** du circuit, le courant décroît exponentiellement. La bobine, qui emmagistre de l''énergie, peut provoquer une surtension importante.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4b9cafaf-cdd8-4626-4b84-442f2ca1d474', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nLa bobine maintient le courant le plus longtemps possible : couper brusquement le circuit peut créer une étincelle (f.é.m. auto-induite $e = -L \\, di/dt$)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4b9cafaf-cdd8-4626-4b84-442f2ca1d474', 'explanation', 4, '{"text":"### Traitement formel\n\nCoupure (circuit ouvert) : $i(t) = I_0 \\, e^{-t/\\tau}$. La f.é.m. induite peut valoir $|e| \\approx L \\, |di/dt|$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4b9cafaf-cdd8-4626-4b84-442f2ca1d474', 'formula', 5, '{"text":"i(t) = I_0 \\, e^{-t/\\tau} \\quad ; \\quad \\tau = \\frac{L}{R}","meaning":"Décroissance du courant lors de la coupure.","variables":"$I_0$ : courant avant ouverture ; $\\tau = L/R$.","conditions":"Circuit RL idéal, résistance de décharge $R$.","manipulation":"Calculer le temps pour atteindre une fraction de $I_0$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4b9cafaf-cdd8-4626-4b84-442f2ca1d474', 'interactive_simulation', 6, '{"title":"Coupure du courant dans un dipôle RL","config":{"simType":"rl_circuit","controls":[{"key":"R","label":"R (Ω)","min":50,"max":1000,"step":50,"default":200},{"key":"L","label":"L (H)","min":0.1,"max":2,"step":0.1,"default":0.5}]},"annotations":["Observe la décroissance exponentielle.","Grande L : coupure plus lente."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4b9cafaf-cdd8-4626-4b84-442f2ca1d474', 'prediction', 7, '{"question":"On augmente $L$ sans changer $R$. Que devient $\\tau$ ?","hint":"$\\tau = L/R$.","explanation":"$\\tau$ augmente : la coupure est plus lente."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4b9cafaf-cdd8-4626-4b84-442f2ca1d474', 'worked_example', 8, '{"title":"Temps de chute à 10 % du courant initial","steps":["On cherche $t$ tel que $e^{-t/\\tau} = 0{,}1$.","$-t/\\tau = \\ln(0{,}1) \\approx -2{,}3$.","$t \\approx 2{,}3\\,\\tau$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4b9cafaf-cdd8-4626-4b84-442f2ca1d474', 'question', 9, '{"questionType":"numeric","question":"$L = 0{,}5\\,\\text{H}$, $R = 250\\,\\Omega$. Calcule $\\tau$ en ms.","explanation":"$\\tau = 0{,}5/250 = 0{,}002\\,\\text{s} = 2\\,\\text{ms}$.","answer":"2","tolerance":0.01}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4b9cafaf-cdd8-4626-4b84-442f2ca1d474', 'common_mistakes', 10, '{"mistakes":["Négliger la surtension à la coupure.","Confondre $\\tau = L/R$ (RL) et $\\tau = RC$ (RC).","Oublier que le courant décroît, pas la tension du générateur."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4b9cafaf-cdd8-4626-4b84-442f2ca1d474', 'recognition_guide', 11, '{"recognition":"Diode de roue libre, étincelle de rupture, graphe de décroissance de $i$.","bacApplication":"Protection des transistors, freewheeling diode, dimensionnement de $\\tau$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4b9cafaf-cdd8-4626-4b84-442f2ca1d474', 'summary', 12, '{"points":["Coupure : $i = I_0 e^{-t/\\tau}$.","$\\tau = L/R$.","Risque de surtension si coupure brutale."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4b9cafaf-cdd8-4626-4b84-442f2ca1d474', 'checkpoint', 13, '{"questionType":"true_false","question":"La constante de temps d''un dipôle RL vaut L/R.","explanation":"Vrai : $\\tau = L/R$ (homogène à un temps).","answer":true}', false, 'approved'
            );
INSERT INTO chapters (id, subject_id, slug, name, description, sort_order, is_demo) VALUES (
      '6059c214-338d-42b6-c3d4-9334e1e202d0', 'e5320f5e-2c82-41f0-9e9f-212a24eeb121', 'oscillations-electriques-libres', 'OSCILLATIONS ÉLECTRIQUES LIBRES', 'Oscillations dans un circuit LC idéal et oscillations libres amorties d''un circuit RLC.', 3, false
    ) ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false;
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        'edcaecf4-192c-4ccc-b523-fabfa9cf2e18', '6059c214-338d-42b6-c3d4-9334e1e202d0', 'circuit-lc-ideal', 'Circuit LC idéal', 'Échanges d''énergie entre condensateur et bobine.', 1, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '2ea88219-d4dd-466a-ff9e-1205bdac68e5', 'edcaecf4-192c-4ccc-b523-fabfa9cf2e18', 'echanges-energie-lc', 'Échanges d''énergie entre C et L', 'Conversion périodique entre énergie électrique et magnétique.', 1, false,
          'Circuit LC, graphes sinusoïdaux décalés de $\pi/2$ entre $u$ et $i$.', 'Calcul de $I_{\max}$, interprétation d''oscillogrammes LC.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'f81fe68a-5dfa-4835-4b9a-1a2f370a292f', '2ea88219-d4dd-466a-ff9e-1205bdac68e5', 'bilan-energetique-lc', 'Analyser le bilan énergétique d''un circuit LC', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '910d72c6-23f1-4618-2ea6-5690f3e51db1', '2ea88219-d4dd-466a-ff9e-1205bdac68e5', 'interpreter-evolution-lc', 'Interpréter l''évolution de u et i en régime libre', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '44580d0a-230d-4666-9d7b-ad0b21e01044', '2ea88219-d4dd-466a-ff9e-1205bdac68e5', 'cours-principal', 'Échanges d''énergie entre C et L', 'Conversion périodique entre énergie électrique et magnétique.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '44580d0a-230d-4666-9d7b-ad0b21e01044';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '44580d0a-230d-4666-9d7b-ad0b21e01044', 'heading', 1, '{"text":"Échanges d''énergie entre C et L"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '44580d0a-230d-4666-9d7b-ad0b21e01044', 'explanation', 2, '{"text":"**Chapitre : OSCILLATIONS ÉLECTRIQUES LIBRES**\n\nUn circuit **LC** idéal (sans résistance) réalise des oscillations libres : l''énergie passe du condensateur à la bobine et inversement, sans perte.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '44580d0a-230d-4666-9d7b-ad0b21e01044', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nQuand $u_C$ est maximal, $i = 0$ (toute l''énergie est électrique). Quand $i$ est maximal, $u_C = 0$ (toute l''énergie est magnétique)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '44580d0a-230d-4666-9d7b-ad0b21e01044', 'explanation', 4, '{"text":"### Traitement formel\n\nConservation : $W_{\\text{tot}} = \\frac{1}{2} C u^2 + \\frac{1}{2} L i^2 = \\text{cte}$. Équation différentielle : $\\ddot{u} + \\omega_0^2 u = 0$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '44580d0a-230d-4666-9d7b-ad0b21e01044', 'formula', 5, '{"text":"W_{\\text{tot}} = \\frac{1}{2} C u^2 + \\frac{1}{2} L i^2 = \\text{cte}","meaning":"Conservation de l''énergie totale en LC idéal.","variables":"$C$ (F) ; $L$ (H) ; $u$ (V) ; $i$ (A).","conditions":"Circuit LC sans résistance ni pertes.","manipulation":"Relier les instants où $u$ ou $i$ est maximal."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '44580d0a-230d-4666-9d7b-ad0b21e01044', 'interactive_simulation', 6, '{"title":"Oscillations libres LC — échanges d''énergie","config":{"simType":"free_oscillation","controls":[{"key":"C","label":"C (μF)","min":1,"max":50,"step":1,"default":10},{"key":"L","label":"L (mH)","min":10,"max":200,"step":10,"default":50}]},"annotations":["Observe l''alternance u max / i max.","L''énergie totale reste constante."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '44580d0a-230d-4666-9d7b-ad0b21e01044', 'prediction', 7, '{"question":"Au moment où $u_C = 0$, où se trouve toute l''énergie ?","hint":"Que vaut $W_C$ si $u = 0$ ?","explanation":"Dans la bobine : $W = \\frac{1}{2} L i^2$, le courant est maximal."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '44580d0a-230d-4666-9d7b-ad0b21e01044', 'worked_example', 8, '{"title":"LC : $C = 2\\,\\mu\\text{F}$, $L = 0{,}5\\,\\text{H}$, $U_0 = 10\\,\\text{V}$","steps":["Énergie initiale : $W = \\frac{1}{2} C U_0^2 = \\frac{1}{2} \\times 2 \\times 10^{-6} \\times 100 = 10^{-4}\\,\\text{J}$.","Courant maximal : $W = \\frac{1}{2} L I_{\\max}^2$ → $I_{\\max} = \\sqrt{2W/L} \\approx 20\\,\\text{mA}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '44580d0a-230d-4666-9d7b-ad0b21e01044', 'question', 9, '{"questionType":"true_false","question":"Dans un LC idéal sans pertes, l''énergie totale diminue avec le temps. Vrai ou faux ?","explanation":"Faux : l''énergie totale est conservée.","answer":false}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '44580d0a-230d-4666-9d7b-ad0b21e01044', 'common_mistakes', 10, '{"mistakes":["Penser que $u$ et $i$ sont maxima simultanément.","Oublier la conservation de l''énergie totale.","Introduire une résistance dans un LC « idéal »."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '44580d0a-230d-4666-9d7b-ad0b21e01044', 'recognition_guide', 11, '{"recognition":"Circuit LC, graphes sinusoïdaux décalés de $\\pi/2$ entre $u$ et $i$.","bacApplication":"Calcul de $I_{\\max}$, interprétation d''oscillogrammes LC."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '44580d0a-230d-4666-9d7b-ad0b21e01044', 'summary', 12, '{"points":["Énergie C ↔ L périodiquement.","$u$ max quand $i = 0$.","Conservation en LC idéal."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '44580d0a-230d-4666-9d7b-ad0b21e01044', 'checkpoint', 13, '{"questionType":"true_false","question":"En LC idéal, u et i ne sont jamais simultanément maximaux.","explanation":"Vrai : quand l''un est max, l''autre est nul.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'aa370ce3-1dd7-4b96-686a-8cafdcb87752', 'edcaecf4-192c-4ccc-b523-fabfa9cf2e18', 'pulsation-propre-lc', 'Pulsation propre et période propre', 'Fréquence des oscillations non amorties ω₀ = 1/√(LC).', 2, false,
          'Calcul de fréquence propre d''un circuit LC ou d''un oscillateur.', 'Dimensionnement d''oscillateurs, résonance en LC.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'f2e41e4a-93bd-48be-d318-dccf75eba040', 'aa370ce3-1dd7-4b96-686a-8cafdcb87752', 'calculer-omega0', 'Calculer ω₀ et T₀ d''un circuit LC', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '7da3afb0-3f7e-49bf-6f46-17b2ea62025a', 'aa370ce3-1dd7-4b96-686a-8cafdcb87752', 'solution-harmonique-lc', 'Écrire la solution harmonique u(t) = U_m cos(ω₀t + φ)', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '46ec7bcc-3ee1-4877-4745-d26200374220', 'aa370ce3-1dd7-4b96-686a-8cafdcb87752', 'cours-principal', 'Pulsation propre et période propre', 'Fréquence des oscillations non amorties ω₀ = 1/√(LC).', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '46ec7bcc-3ee1-4877-4745-d26200374220';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46ec7bcc-3ee1-4877-4745-d26200374220', 'heading', 1, '{"text":"Pulsation propre et période propre"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46ec7bcc-3ee1-4877-4745-d26200374220', 'explanation', 2, '{"text":"**Chapitre : OSCILLATIONS ÉLECTRIQUES LIBRES**\n\nLa fréquence des oscillations libres dépend uniquement de $L$ et $C$. Plus le produit $LC$ est grand, plus les oscillations sont **lentes**.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46ec7bcc-3ee1-4877-4745-d26200374220', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nGrand condensateur ou grande bobine → période longue. La solution est sinusoïdale de pulsation $\\omega_0$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46ec7bcc-3ee1-4877-4745-d26200374220', 'explanation', 4, '{"text":"### Traitement formel\n\n$\\omega_0 = \\dfrac{1}{\\sqrt{LC}}$, $f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}$, $T_0 = 2\\pi\\sqrt{LC}$. Solution : $u(t) = U_m \\cos(\\omega_0 t + \\varphi)$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46ec7bcc-3ee1-4877-4745-d26200374220', 'formula', 5, '{"text":"\\omega_0 = \\frac{1}{\\sqrt{LC}} \\quad ; \\quad T_0 = 2\\pi\\sqrt{LC}","meaning":"Pulsation et période propres du circuit LC.","variables":"$\\omega_0$ (rad/s) ; $T_0$ (s) ; $L$ (H) ; $C$ (F).","conditions":"Circuit LC idéal, conditions initiales données.","manipulation":"Calculer $L$ ou $C$ connaissant $f_0$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46ec7bcc-3ee1-4877-4745-d26200374220', 'interactive_simulation', 6, '{"title":"Influence de L et C sur la période propre","config":{"simType":"free_oscillation","controls":[{"key":"C","label":"C (nF)","min":10,"max":500,"step":10,"default":100},{"key":"L","label":"L (mH)","min":1,"max":100,"step":1,"default":10}]},"annotations":["Augmente LC : la période augmente.","Observe la sinusoïde u(t)."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46ec7bcc-3ee1-4877-4745-d26200374220', 'prediction', 7, '{"question":"On quadruple $C$ sans changer $L$. Que devient $f_0$ ?","hint":"$f_0 \\propto 1/\\sqrt{C}$.","explanation":"$f_0$ est divisée par 2."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46ec7bcc-3ee1-4877-4745-d26200374220', 'worked_example', 8, '{"title":"Calcul de $T_0$ pour $L = 25\\,\\text{mH}$, $C = 16\\,\\mu\\text{F}$","steps":["$LC = 0{,}025 \\times 16 \\times 10^{-6} = 4 \\times 10^{-7}$.","$\\sqrt{LC} = 6{,}32 \\times 10^{-4}\\,\\text{s}$.","$T_0 = 2\\pi \\times 6{,}32 \\times 10^{-4} \\approx 3{,}97\\,\\text{ms}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46ec7bcc-3ee1-4877-4745-d26200374220', 'question', 9, '{"questionType":"numeric","question":"$L = 0{,}1\\,\\text{H}$, $C = 10\\,\\mu\\text{F}$. Calcule $f_0$ en Hz (arrondi à l''unité).","explanation":"$f_0 = 1/(2\\pi\\sqrt{0{,}1 \\times 10^{-5}}) \\approx 159\\,\\text{Hz}$.","answer":"159","tolerance":2}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46ec7bcc-3ee1-4877-4745-d26200374220', 'common_mistakes', 10, '{"mistakes":["Oublier la racine carrée dans $1/\\sqrt{LC}$.","Confondre $\\omega_0$ (rad/s) et $f_0$ (Hz).","Utiliser $T = \\sqrt{LC}$ sans le $2\\pi$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46ec7bcc-3ee1-4877-4745-d26200374220', 'recognition_guide', 11, '{"recognition":"Calcul de fréquence propre d''un circuit LC ou d''un oscillateur.","bacApplication":"Dimensionnement d''oscillateurs, résonance en LC."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46ec7bcc-3ee1-4877-4745-d26200374220', 'summary', 12, '{"points":["$\\omega_0 = 1/\\sqrt{LC}$.","$T_0 = 2\\pi\\sqrt{LC}$.","$u(t)$ sinusoïdale."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46ec7bcc-3ee1-4877-4745-d26200374220', 'checkpoint', 13, '{"questionType":"true_false","question":"La période propre T₀ augmente si L ou C augmente.","explanation":"Vrai : $T_0 \\propto \\sqrt{LC}$.","answer":true}', false, 'approved'
            );
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        'a29e0e8d-da42-4ec7-23be-e84c86a2877e', '6059c214-338d-42b6-c3d4-9334e1e202d0', 'oscillations-amorties', 'Oscillations libres amorties', 'Régimes du circuit RLC série en oscillations libres.', 2, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'f7d004a5-44bb-45eb-9a45-c4c8823599db', 'a29e0e8d-da42-4ec7-23be-e84c86a2877e', 'regimes-rlc', 'Régimes pseudo-périodique, critique et apériodique', 'Classification selon l''amortissement réduit.', 1, false,
          'Graphe amorti, enveloppe exponentielle, classification de régime.', 'Analyse d''oscillogrammes RLC, choix de $R$ pour un amortissement donné.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '4331ff08-94ed-4602-0235-84e40eabc6ca', 'f7d004a5-44bb-45eb-9a45-c4c8823599db', 'identifier-regime-rlc', 'Identifier le régime d''un circuit RLC', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'a0878e32-7c19-4b8c-0855-8ed7a55394fe', 'f7d004a5-44bb-45eb-9a45-c4c8823599db', 'comparer-amortissement', 'Comparer les trois régimes d''amortissement', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '46fb816e-959e-4798-c29e-347302eb3343', 'f7d004a5-44bb-45eb-9a45-c4c8823599db', 'cours-principal', 'Régimes pseudo-périodique, critique et apériodique', 'Classification selon l''amortissement réduit.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '46fb816e-959e-4798-c29e-347302eb3343';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46fb816e-959e-4798-c29e-347302eb3343', 'heading', 1, '{"text":"Régimes pseudo-périodique, critique et apériodique"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46fb816e-959e-4798-c29e-347302eb3343', 'explanation', 2, '{"text":"**Chapitre : OSCILLATIONS ÉLECTRIQUES LIBRES**\n\nEn ajoutant une **résistance** au circuit LC, les oscillations s''**amortissent** : l''énergie est dissipée par effet Joule. Le régime dépend de $R$, $L$ et $C$.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46fb816e-959e-4798-c29e-347302eb3343', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nFaible $R$ : oscillations pseudo-périodiques (sinusoïde amortie). $R$ critique : retour au repos sans dépassement. Fort $R$ : réponse apériodique (exponentielle)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46fb816e-959e-4798-c29e-347302eb3343', 'explanation', 4, '{"text":"### Traitement formel\n\nÉquation : $\\ddot{q} + \\dfrac{R}{L}\\dot{q} + \\dfrac{1}{LC}q = 0$. Discriminant lié à $\\lambda = R/(2L)$ et $\\omega_0 = 1/\\sqrt{LC}$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46fb816e-959e-4798-c29e-347302eb3343', 'formula', 5, '{"text":"\\lambda = \\frac{R}{2L} \\quad ; \\quad \\omega_0 = \\frac{1}{\\sqrt{LC}}","meaning":"Paramètres d''amortissement et pulsation propre.","variables":"$\\lambda$ (s⁻¹) : amortissement ; $\\omega_0$ (rad/s).","conditions":"Circuit RLC série, oscillations libres.","manipulation":"Comparer $\\lambda$ et $\\omega_0$ pour le régime."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46fb816e-959e-4798-c29e-347302eb3343', 'interactive_simulation', 6, '{"title":"Régimes d''amortissement du circuit RLC","config":{"simType":"free_oscillation","controls":[{"key":"R","label":"R (Ω)","min":1,"max":500,"step":1,"default":20},{"key":"L","label":"L (mH)","min":10,"max":100,"step":10,"default":50},{"key":"C","label":"C (μF)","min":1,"max":20,"step":1,"default":5}]},"annotations":["Faible R : pseudo-périodique.","Fort R : apériodique."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46fb816e-959e-4798-c29e-347302eb3343', 'prediction', 7, '{"question":"Si $R$ augmente, l''amortissement augmente-t-il ?","hint":"$\\lambda = R/(2L)$.","explanation":"Oui : $\\lambda$ augmente, les oscillations s''éteignent plus vite."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46fb816e-959e-4798-c29e-347302eb3343', 'worked_example', 8, '{"title":"Identification du régime","steps":["$R = 50\\,\\Omega$, $L = 0{,}1\\,\\text{H}$, $C = 10\\,\\mu\\text{F}$.","$\\lambda = 50/(2 \\times 0{,}1) = 250\\,\\text{s}^{-1}$.","$\\omega_0 = 1/\\sqrt{10^{-3}} \\approx 31{,}6\\,\\text{rad/s}$ → $\\lambda > \\omega_0$ : régime apériodique."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46fb816e-959e-4798-c29e-347302eb3343', 'question', 9, '{"questionType":"true_false","question":"Un régime pseudo-périodique correspond à des oscillations amorties. Vrai ou faux ?","explanation":"Vrai : sinusoïde dont l''amplitude décroît.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46fb816e-959e-4798-c29e-347302eb3343', 'common_mistakes', 10, '{"mistakes":["Confondre régime critique et pseudo-périodique.","Penser que toute RLC oscille toujours.","Négliger l''effet de $R$ sur la fréquence réelle."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46fb816e-959e-4798-c29e-347302eb3343', 'recognition_guide', 11, '{"recognition":"Graphe amorti, enveloppe exponentielle, classification de régime.","bacApplication":"Analyse d''oscillogrammes RLC, choix de $R$ pour un amortissement donné."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46fb816e-959e-4798-c29e-347302eb3343', 'summary', 12, '{"points":["Pseudo-périodique : faible R.","Critique : frontière.","Apériodique : fort R."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '46fb816e-959e-4798-c29e-347302eb3343', 'checkpoint', 13, '{"questionType":"true_false","question":"L''amortissement disperse l''énergie en chaleur dans la résistance.","explanation":"Vrai : effet Joule dans $R$.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '7113a05b-e84c-4769-2b66-868c6ab97ac1', 'a29e0e8d-da42-4ec7-23be-e84c86a2877e', 'facteur-qualite', 'Facteur de qualité Q', 'Mesure de la selectivité et de l''amortissement faible.', 2, false,
          'Questions de sélectivité, bande passante, amortissement réduit.', 'Filtres sélectifs, circuits résonants, bande passante à -3 dB.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '86cee906-a691-4f0d-ac98-fc7006c35cf9', '7113a05b-e84c-4769-2b66-868c6ab97ac1', 'calculer-Q', 'Calculer le facteur de qualité Q', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'f5493b1c-ed89-44e6-feb4-7eeeda2e4950', '7113a05b-e84c-4769-2b66-868c6ab97ac1', 'interpreter-Q', 'Interpréter Q en termes de bande passante et d''amortissement', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '88854772-e863-4250-5d35-aa094fc5f8eb', '7113a05b-e84c-4769-2b66-868c6ab97ac1', 'cours-principal', 'Facteur de qualité Q', 'Mesure de la selectivité et de l''amortissement faible.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '88854772-e863-4250-5d35-aa094fc5f8eb';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '88854772-e863-4250-5d35-aa094fc5f8eb', 'heading', 1, '{"text":"Facteur de qualité Q"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '88854772-e863-4250-5d35-aa094fc5f8eb', 'explanation', 2, '{"text":"**Chapitre : OSCILLATIONS ÉLECTRIQUES LIBRES**\n\nLe **facteur de qualité** $Q$ caractérise la « finesse » des oscillations : plus $Q$ est grand, moins l''amortissement est important.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '88854772-e863-4250-5d35-aa094fc5f8eb', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nGrand $Q$ : oscillations longues, circuit sélectif. Petit $Q$ : amortissement rapide, faible sélectivité."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '88854772-e863-4250-5d35-aa094fc5f8eb', 'explanation', 4, '{"text":"### Traitement formel\n\nPour un RLC série : $Q = \\dfrac{L\\omega_0}{R} = \\dfrac{1}{R}\\sqrt{\\dfrac{L}{C}} = \\dfrac{\\omega_0}{2\\lambda}$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '88854772-e863-4250-5d35-aa094fc5f8eb', 'formula', 5, '{"text":"Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{L\\omega_0}{R}","meaning":"Facteur de qualité du circuit RLC série.","variables":"$Q$ sans dimension ; $R$ ($\\Omega$) ; $L$ (H) ; $C$ (F).","conditions":"Amortissement faible ($Q \\gg 1$), régime pseudo-périodique.","manipulation":"Relier $Q$ à la bande passante : $\\Delta f \\approx f_0 / Q$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '88854772-e863-4250-5d35-aa094fc5f8eb', 'prediction', 6, '{"question":"Si $R$ diminue, que devient $Q$ ?","hint":"$Q \\propto 1/R$.","explanation":"$Q$ augmente : moins d''amortissement."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '88854772-e863-4250-5d35-aa094fc5f8eb', 'worked_example', 7, '{"title":"Calcul de $Q$","steps":["$R = 10\\,\\Omega$, $L = 0{,}2\\,\\text{H}$, $C = 5\\,\\mu\\text{F}$.","$\\sqrt{L/C} = \\sqrt{0{,}2 / (5 \\times 10^{-6})} \\approx 200$.","$Q = 200/10 = 20$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '88854772-e863-4250-5d35-aa094fc5f8eb', 'question', 8, '{"questionType":"true_false","question":"$Q = 50$ signifie un amortissement faible. Vrai ou faux ?","explanation":"Vrai : $Q \\gg 1$ indique un faible amortissement.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '88854772-e863-4250-5d35-aa094fc5f8eb', 'common_mistakes', 9, '{"mistakes":["Confondre $Q$ (qualité) et charge $q$.","Utiliser une formule de $Q$ pour un autre montage sans vérifier.","Oublier que $Q$ diminue quand $R$ augmente."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '88854772-e863-4250-5d35-aa094fc5f8eb', 'recognition_guide', 10, '{"recognition":"Questions de sélectivité, bande passante, amortissement réduit.","bacApplication":"Filtres sélectifs, circuits résonants, bande passante à -3 dB."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '88854772-e863-4250-5d35-aa094fc5f8eb', 'summary', 11, '{"points":["$Q = (1/R)\\sqrt{L/C}$.","Grand Q → faible amortissement.","$\\Delta f \\approx f_0/Q$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '88854772-e863-4250-5d35-aa094fc5f8eb', 'checkpoint', 12, '{"questionType":"true_false","question":"Le facteur de qualité Q est sans dimension.","explanation":"Vrai : rapport de fréquences ou d''énergies, sans unité.","answer":true}', false, 'approved'
            );
INSERT INTO chapters (id, subject_id, slug, name, description, sort_order, is_demo) VALUES (
      '29a94942-b400-4b39-122e-6b144d124885', 'e5320f5e-2c82-41f0-9e9f-212a24eeb121', 'oscillations-electriques-entretenues', 'OSCILLATIONS ÉLECTRIQUES ENTRETENUES', 'Entretien des oscillations par un amplificateur, multivibrateurs et générateurs.', 4, false
    ) ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false;
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        '77565cd0-9a5b-49e1-6c8a-bdcd00b2635c', '29a94942-b400-4b39-122e-6b144d124885', 'entretien-oscillations', 'Entretien des oscillations', 'Compensation des pertes par un élément actif.', 1, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'e9603fca-05ca-4e1c-576b-3a7776e11a5b', '77565cd0-9a5b-49e1-6c8a-bdcd00b2635c', 'role-amplificateur', 'Rôle de l''amplificateur et du comparateur', 'Apport d''énergie pour compenser l''amortissement.', 1, false,
          'Montage avec amplificateur opérationnel, boucle de retour, générateur.', 'Oscillateurs sinusoïdaux, multivibrateurs, générateurs de signaux.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '4cc7a791-579d-4ddc-ee2a-31a01341f86c', 'e9603fca-05ca-4e1c-576b-3a7776e11a5b', 'comprendre-entretien', 'Comprendre le principe d''entretien des oscillations', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '1161ffa0-a0da-4aee-b3d7-09789d2298b8', 'e9603fca-05ca-4e1c-576b-3a7776e11a5b', 'identifier-boucle-retour', 'Identifier la boucle de contre-réaction positive', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '15f7bb3d-e514-4636-b846-65c081c04ce9', 'e9603fca-05ca-4e1c-576b-3a7776e11a5b', 'cours-principal', 'Rôle de l''amplificateur et du comparateur', 'Apport d''énergie pour compenser l''amortissement.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '15f7bb3d-e514-4636-b846-65c081c04ce9';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '15f7bb3d-e514-4636-b846-65c081c04ce9', 'heading', 1, '{"text":"Rôle de l''amplificateur et du comparateur"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '15f7bb3d-e514-4636-b846-65c081c04ce9', 'explanation', 2, '{"text":"**Chapitre : OSCILLATIONS ÉLECTRIQUES ENTRETENUES**\n\nLes oscillations **entretenues** compensent les pertes ohmiques grâce à un **amplificateur** alimenté par le générateur. Le circuit actif fournit l''énergie perdue à chaque cycle.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '15f7bb3d-e514-4636-b846-65c081c04ce9', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nSans entretien, un RLC amorti s''arrête. Avec entretien, l''amplitude se stabilise lorsque l''énergie apportée égale l''énergie dissipée."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '15f7bb3d-e514-4636-b846-65c081c04ce9', 'explanation', 4, '{"text":"### Traitement formel\n\nCondition d''entretien (simplifiée) : le gain de la boucle $\\geq 1$ à la fréquence d''oscillation et déphasage total multiple de $2\\pi$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '15f7bb3d-e514-4636-b846-65c081c04ce9', 'prediction', 5, '{"question":"Pourquoi un circuit RLC seul ne peut-il pas osciller indéfiniment ?","hint":"Que devient l''énergie dans $R$ ?","explanation":"L''amortissement dissipe l''énergie en chaleur ; sans apport, les oscillations s''éteignent."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '15f7bb3d-e514-4636-b846-65c081c04ce9', 'worked_example', 6, '{"title":"Oscillateur à pont de Wien (principe)","steps":["Filtre RC sélectif une fréquence $f_0$.","Amplificateur non inverseur compense les pertes.","Contre-réaction positive maintient les oscillations à $f_0$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '15f7bb3d-e514-4636-b846-65c081c04ce9', 'question', 7, '{"questionType":"true_false","question":"L''entretien des oscillations nécessite un élément actif. Vrai ou faux ?","explanation":"Vrai : il faut compenser les pertes passives.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '15f7bb3d-e514-4636-b846-65c081c04ce9', 'common_mistakes', 8, '{"mistakes":["Confondre oscillations libres et entretenues.","Penser qu''un générateur continu suffit sans boucle de retour.","Oublier la condition de phase."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '15f7bb3d-e514-4636-b846-65c081c04ce9', 'recognition_guide', 9, '{"recognition":"Montage avec amplificateur opérationnel, boucle de retour, générateur.","bacApplication":"Oscillateurs sinusoïdaux, multivibrateurs, générateurs de signaux."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '15f7bb3d-e514-4636-b846-65c081c04ce9', 'summary', 10, '{"points":["Entretien = compensation des pertes.","Élément actif nécessaire.","Condition de gain et de phase."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '15f7bb3d-e514-4636-b846-65c081c04ce9', 'checkpoint', 11, '{"questionType":"true_false","question":"Un oscillateur entretenu convertit l''énergie continue en énergie oscillante.","explanation":"Vrai : le générateur DC alimente le dispositif actif.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '1d3adde2-7ccd-4e00-5c57-7e7f440c12c3', '77565cd0-9a5b-49e1-6c8a-bdcd00b2635c', 'condition-entretien', 'Condition d''entretien et fréquence propre', 'Fréquence d''oscillation et stabilisation de l''amplitude.', 2, false,
          'Oscillateur LC/RC avec AOP, condition de Barkhausen (niveau BAC).', 'Dimensionnement d''oscillateurs, mesure de $f_0$.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '16435f38-b826-4605-a454-a6ec7a50d2b7', '1d3adde2-7ccd-4e00-5c57-7e7f440c12c3', 'determiner-f-oscillation', 'Déterminer la fréquence d''oscillation entretenue', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '3186d21f-76b8-4651-7c19-fa02d3186818', '1d3adde2-7ccd-4e00-5c57-7e7f440c12c3', 'analyser-stabilite-amplitude', 'Analyser la stabilisation de l''amplitude', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '62986bb7-99c6-4e01-1faf-59e27465e235', '1d3adde2-7ccd-4e00-5c57-7e7f440c12c3', 'cours-principal', 'Condition d''entretien et fréquence propre', 'Fréquence d''oscillation et stabilisation de l''amplitude.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '62986bb7-99c6-4e01-1faf-59e27465e235';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '62986bb7-99c6-4e01-1faf-59e27465e235', 'heading', 1, '{"text":"Condition d''entretien et fréquence propre"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '62986bb7-99c6-4e01-1faf-59e27465e235', 'explanation', 2, '{"text":"**Chapitre : OSCILLATIONS ÉLECTRIQUES ENTRETENUES**\n\nLa **fréquence d''oscillation** est imposée par le circuit passif (souvent LC ou filtre RC). L''**amplitude** se stabilise lorsque le gain en boucle vaut exactement 1.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '62986bb7-99c6-4e01-1faf-59e27465e235', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nSi le gain > 1, l''amplitude augmente jusqu''à saturation. Si le gain < 1, elle décroît. L''amplitude nominale correspond à l''équilibre."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '62986bb7-99c6-4e01-1faf-59e27465e235', 'explanation', 4, '{"text":"### Traitement formel\n\nFréquence proche de $f_0 = 1/(2\\pi\\sqrt{LC})$ pour un oscillateur LC entretenu. Stabilisation par non-linéarité (diode, saturation)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '62986bb7-99c6-4e01-1faf-59e27465e235', 'interactive_simulation', 5, '{"title":"Oscillations entretenues — amplitude stabilisée","config":{"simType":"free_oscillation","controls":[{"key":"gain","label":"Gain boucle","min":0.8,"max":1.2,"step":0.05,"default":1},{"key":"L","label":"L (mH)","min":10,"max":100,"step":10,"default":50}]},"annotations":["Gain = 1 : amplitude stable.","Observe la sinusoïde entretenue."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '62986bb7-99c6-4e01-1faf-59e27465e235', 'prediction', 6, '{"question":"Si le gain en boucle est légèrement supérieur à 1, que se passe-t-il ?","hint":"Équilibre énergie apportée / perdue.","explanation":"L''amplitude augmente jusqu''à ce que la saturation limite le gain effectif à 1."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '62986bb7-99c6-4e01-1faf-59e27465e235', 'worked_example', 7, '{"title":"Fréquence d''un oscillateur LC entretenu","steps":["$L = 10\\,\\text{mH}$, $C = 100\\,\\text{nF}$.","$f_0 = 1/(2\\pi\\sqrt{10^{-2} \\times 10^{-7}}) \\approx 5033\\,\\text{Hz}$.","L''oscillation entretenue se produit près de $f_0$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '62986bb7-99c6-4e01-1faf-59e27465e235', 'question', 8, '{"questionType":"true_false","question":"La fréquence d''oscillation entretenue dépend principalement de L et C. Vrai ou faux ?","explanation":"Vrai : le circuit résonant fixe $f_0$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '62986bb7-99c6-4e01-1faf-59e27465e235', 'common_mistakes', 9, '{"mistakes":["Croire que le gain > 1 donne une amplitude infinie linéairement.","Confondre fréquence d''oscillation et fréquence d''alimentation DC.","Négliger la stabilisation non linéaire."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '62986bb7-99c6-4e01-1faf-59e27465e235', 'recognition_guide', 10, '{"recognition":"Oscillateur LC/RC avec AOP, condition de Barkhausen (niveau BAC).","bacApplication":"Dimensionnement d''oscillateurs, mesure de $f_0$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '62986bb7-99c6-4e01-1faf-59e27465e235', 'summary', 11, '{"points":["$f_0$ imposée par LC (ou RC).","Gain boucle = 1 en régime établi.","Saturation stabilise l''amplitude."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '62986bb7-99c6-4e01-1faf-59e27465e235', 'checkpoint', 12, '{"questionType":"true_false","question":"Un oscillateur entretenu produit un signal périodique de amplitude constante.","explanation":"Vrai : régime permanent entretenu.","answer":true}', false, 'approved'
            );
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        'a8dced5e-be60-4229-e778-49b8c794667c', '29a94942-b400-4b39-122e-6b144d124885', 'multivibrateur-generateur', 'Multivibrateur et générateur', 'Production de signaux périodiques non sinusoïdaux entretenus.', 2, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '22f3cec1-f567-4f37-b210-2cd51ffb783b', 'a8dced5e-be60-4229-e778-49b8c794667c', 'contre-reaction-positive', 'Montage à contre-réaction positive', 'Basculement entre deux états instables.', 1, false,
          'Montage à deux transistors, signal carré, temporisation.', 'Générateurs de clock, signaux numériques, bases de l''horloge.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '63eae7b1-a977-416d-6ab8-125a5142b359', '22f3cec1-f567-4f37-b210-2cd51ffb783b', 'analyser-multivibrateur', 'Analyser le fonctionnement d''un multivibrateur', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'c052e790-ead6-4664-b3e9-f60b0c50697b', '22f3cec1-f567-4f37-b210-2cd51ffb783b', 'comprendre-basculement', 'Comprendre le basculement entre deux états', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '6728edd6-0266-4b3f-b7b5-404ddafbe38a', '22f3cec1-f567-4f37-b210-2cd51ffb783b', 'cours-principal', 'Montage à contre-réaction positive', 'Basculement entre deux états instables.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '6728edd6-0266-4b3f-b7b5-404ddafbe38a';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '6728edd6-0266-4b3f-b7b5-404ddafbe38a', 'heading', 1, '{"text":"Montage à contre-réaction positive"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '6728edd6-0266-4b3f-b7b5-404ddafbe38a', 'explanation', 2, '{"text":"**Chapitre : OSCILLATIONS ÉLECTRIQUES ENTRETENUES**\n\nUn **multivibrateur** utilise une **contre-réaction positive** et des éléments de mémorisation (C, L) pour basculer périodiquement entre deux états.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '6728edd6-0266-4b3f-b7b5-404ddafbe38a', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nLe circuit n''a pas d''état stable : il alterne entre deux configurations (ex. saturation haute / basse), produisant un signal périodique."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '6728edd6-0266-4b3f-b7b5-404ddafbe38a', 'explanation', 4, '{"text":"### Traitement formel\n\nExemple astable : deux transistors (ou AOP) couplés, charge/décharge alternée de condensateurs → signal carré ou pseudo-carré."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '6728edd6-0266-4b3f-b7b5-404ddafbe38a', 'prediction', 5, '{"question":"Un multivibrateur astable possède-t-il un état stable ?","hint":"Signification de « astable ».","explanation":"Non : il oscille continuellement entre deux états."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '6728edd6-0266-4b3f-b7b5-404ddafbe38a', 'worked_example', 6, '{"title":"Multivibrateur astable (principe)","steps":["Transistor T1 saturé → T2 bloqué : C se charge.","Basculement quand la base de T2 atteint le seuil.","Rôles inversés : oscillation entre les deux états."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '6728edd6-0266-4b3f-b7b5-404ddafbe38a', 'question', 7, '{"questionType":"true_false","question":"Un multivibrateur monostable revient spontanément à son état stable après un déclenchement. Vrai ou faux ?","explanation":"Vrai : un seul état stable, retour automatique.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '6728edd6-0266-4b3f-b7b5-404ddafbe38a', 'common_mistakes', 8, '{"mistakes":["Confondre astable, monostable et bistable.","Penser que tout oscillateur produit une sinusoïde.","Oublier le rôle des condensateurs de couplage."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '6728edd6-0266-4b3f-b7b5-404ddafbe38a', 'recognition_guide', 9, '{"recognition":"Montage à deux transistors, signal carré, temporisation.","bacApplication":"Générateurs de clock, signaux numériques, bases de l''horloge."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '6728edd6-0266-4b3f-b7b5-404ddafbe38a', 'summary', 10, '{"points":["Contre-réaction positive → oscillation.","Astable : pas d''état stable.","Signal souvent non sinusoïdal."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '6728edd6-0266-4b3f-b7b5-404ddafbe38a', 'checkpoint', 11, '{"questionType":"true_false","question":"Un multivibrateur astable génère un signal périodique sans excitation extérieure continue.","explanation":"Vrai : auto-oscillation entretenue.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'c496c61b-7616-4d30-ba2e-f77de6cbacfb', 'a8dced5e-be60-4229-e778-49b8c794667c', 'forme-signal-sortie', 'Forme du signal de sortie', 'Signaux carré, triangulaire et paramètres temporels.', 2, false,
          'Oscillogramme carré/triangulaire, mesure de période et de rapport cyclique.', 'Réglage de fréquence d''un générateur, horloge numérique.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '49cc520d-b767-41f0-52ca-f5e3929ed0d6', 'c496c61b-7616-4d30-ba2e-f77de6cbacfb', 'relier-periode-montage', 'Relier période du signal aux composants du montage', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'b88d929a-f521-4e12-f658-5b2cdb575246', 'c496c61b-7616-4d30-ba2e-f77de6cbacfb', 'interpreter-oscillogramme-generateur', 'Interpréter l''oscillogramme d''un générateur', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'db0cd665-3f7b-4226-e951-fc1a51e2fa7b', 'c496c61b-7616-4d30-ba2e-f77de6cbacfb', 'cours-principal', 'Forme du signal de sortie', 'Signaux carré, triangulaire et paramètres temporels.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'db0cd665-3f7b-4226-e951-fc1a51e2fa7b';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'db0cd665-3f7b-4226-e951-fc1a51e2fa7b', 'heading', 1, '{"text":"Forme du signal de sortie"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'db0cd665-3f7b-4226-e951-fc1a51e2fa7b', 'explanation', 2, '{"text":"**Chapitre : OSCILLATIONS ÉLECTRIQUES ENTRETENUES**\n\nLes générateurs entretenus produisent des signaux de formes variées : **carré**, **triangulaire**, **sinusoïdal**, selon le montage.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'db0cd665-3f7b-4226-e951-fc1a51e2fa7b', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nLa période dépend des constantes de temps RC ou des valeurs LC. Le rapport cyclique (duty cycle) dépend des composants dissymétriques."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'db0cd665-3f7b-4226-e951-fc1a51e2fa7b', 'explanation', 4, '{"text":"### Traitement formel\n\nAstable symétrique (ordre de grandeur) : $T \\approx 2 RC \\ln 2$ pour certains montages RC. Signal carré : harmoniques impaires."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'db0cd665-3f7b-4226-e951-fc1a51e2fa7b', 'interactive_simulation', 5, '{"title":"Formes de signaux générés","config":{"simType":"free_oscillation","controls":[{"key":"waveform","label":"Forme","min":0,"max":2,"step":1,"default":1},{"key":"freq","label":"f (kHz)","min":1,"max":100,"step":1,"default":10}]},"annotations":["Compare sinusoïde et signal carré.","Observe la période T."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'db0cd665-3f7b-4226-e951-fc1a51e2fa7b', 'prediction', 6, '{"question":"Un signal carré contient-il uniquement la fréquence fondamentale ?","hint":"Décomposition en harmoniques.","explanation":"Non : il contient la fondamentale et des harmoniques impaires."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'db0cd665-3f7b-4226-e951-fc1a51e2fa7b', 'worked_example', 7, '{"title":"Période d''un astable RC","steps":["$R = 10\\,\\text{k}\\Omega$, $C = 10\\,\\mu\\text{F}$.","Constante de temps $\\tau = RC = 0{,}1\\,\\text{s}$.","Période typique de l''ordre de $\\tau$ (selon le montage exact)."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'db0cd665-3f7b-4226-e951-fc1a51e2fa7b', 'question', 8, '{"questionType":"true_false","question":"La fréquence d''un générateur est l''inverse de la période. Vrai ou faux ?","explanation":"Vrai : $f = 1/T$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'db0cd665-3f7b-4226-e951-fc1a51e2fa7b', 'common_mistakes', 9, '{"mistakes":["Appliquer $T = 2\\pi\\sqrt{LC}$ à un multivibrateur RC.","Confondre amplitude et fréquence.","Oublier le rapport cyclique pour les signaux dissymétriques."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'db0cd665-3f7b-4226-e951-fc1a51e2fa7b', 'recognition_guide', 10, '{"recognition":"Oscillogramme carré/triangulaire, mesure de période et de rapport cyclique.","bacApplication":"Réglage de fréquence d''un générateur, horloge numérique."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'db0cd665-3f7b-4226-e951-fc1a51e2fa7b', 'summary', 11, '{"points":["Formes : sinusoïde, carré, triangle.","$f = 1/T$.","Paramètres liés à RC ou LC."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'db0cd665-3f7b-4226-e951-fc1a51e2fa7b', 'checkpoint', 12, '{"questionType":"true_false","question":"Un signal carré est périodique.","explanation":"Vrai : se répète identiquement.","answer":true}', false, 'approved'
            );
INSERT INTO chapters (id, subject_id, slug, name, description, sort_order, is_demo) VALUES (
      '800c42b5-9459-4d90-5688-ecb130412fd9', 'e5320f5e-2c82-41f0-9e9f-212a24eeb121', 'oscillations-forcees-sinusoidal', 'OSCILLATIONS FORCÉES EN RÉGIME SINUSOÏDAL', 'Réponse d''un circuit à une excitation sinusoïdale : impédance, déphasage et résonance.', 5, false
    ) ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false;
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        '8e2ef30c-0a75-42ff-b720-70f43e30054f', '800c42b5-9459-4d90-5688-ecb130412fd9', 'excitation-sinusoidale', 'Excitation sinusoïdale', 'Impédance complexe et loi d''Ohm généralisée.', 1, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '6c438d1f-e2e8-4336-0f56-944f4495495c', '8e2ef30c-0a75-42ff-b720-70f43e30054f', 'impedance-complexe', 'Impédance complexe Z', 'Résistance, réactance et module |Z|.', 1, false,
          'Circuit en sinusoïdal, calcul de $|Z|$, association d''impédances.', 'Analyse de circuits RLC en AC, filtres, résonance.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '4b191c57-4d1f-48e4-701c-de9a076ea34c', '6c438d1f-e2e8-4336-0f56-944f4495495c', 'calculer-impedance', 'Calculer l''impédance d''un dipôle R, L ou C', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '132ea29f-34f4-4f0d-38c3-526d2d6c0d1b', '6c438d1f-e2e8-4336-0f56-944f4495495c', 'loi-ohm-generalisee', 'Appliquer u = Z · i en régime sinusoïdal', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'aea49f27-47ff-49d3-e12f-c28ecf76f7c0', '6c438d1f-e2e8-4336-0f56-944f4495495c', 'cours-principal', 'Impédance complexe Z', 'Résistance, réactance et module |Z|.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'aea49f27-47ff-49d3-e12f-c28ecf76f7c0';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aea49f27-47ff-49d3-e12f-c28ecf76f7c0', 'heading', 1, '{"text":"Impédance complexe Z"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aea49f27-47ff-49d3-e12f-c28ecf76f7c0', 'explanation', 2, '{"text":"**Chapitre : OSCILLATIONS FORCÉES EN RÉGIME SINUSOÏDAL**\n\nEn **régime sinusoïdal permanent**, on utilise l''**impédance complexe** $\\underline{Z}$ pour relier tension et courant, généralisant la loi d''Ohm.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aea49f27-47ff-49d3-e12f-c28ecf76f7c0', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nLa résistance $R$ est réelle. Le condensateur et la bobine introduisent une **réactance** (imaginaire) qui dépend de la fréquence."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aea49f27-47ff-49d3-e12f-c28ecf76f7c0', 'explanation', 4, '{"text":"### Traitement formel\n\n$\\underline{Z}_R = R$ ; $\\underline{Z}_C = \\dfrac{1}{jC\\omega}$ ; $\\underline{Z}_L = jL\\omega$. Loi d''Ohm : $\\underline{u} = \\underline{Z} \\cdot \\underline{i}$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aea49f27-47ff-49d3-e12f-c28ecf76f7c0', 'formula', 5, '{"text":"Z_R = R \\quad ; \\quad Z_C = \\frac{1}{jC\\omega} \\quad ; \\quad Z_L = jL\\omega","meaning":"Impédances des dipôles élémentaires.","variables":"$\\omega = 2\\pi f$ (rad/s) ; $j^2 = -1$.","conditions":"Régime sinusoïdal établi, signaux de même fréquence.","manipulation":"Combiner en série ($Z_{\\text{eq}} = \\sum Z_i$) ou parallèle."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aea49f27-47ff-49d3-e12f-c28ecf76f7c0', 'interactive_simulation', 6, '{"title":"Impédance en fonction de la fréquence","config":{"simType":"forced_oscillation","controls":[{"key":"R","label":"R (Ω)","min":10,"max":200,"step":10,"default":50},{"key":"L","label":"L (mH)","min":10,"max":100,"step":10,"default":50},{"key":"C","label":"C (μF)","min":1,"max":20,"step":1,"default":5}]},"annotations":["Observe |Z| vs f.","Repère la résonance."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aea49f27-47ff-49d3-e12f-c28ecf76f7c0', 'prediction', 7, '{"question":"Quand $f$ augmente, l''impédance d''un condensateur diminue-t-elle ?","hint":"$|Z_C| = 1/(C\\omega)$.","explanation":"Oui : $|Z_C| = 1/(C\\omega)$ décroît avec $f$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aea49f27-47ff-49d3-e12f-c28ecf76f7c0', 'worked_example', 8, '{"title":"Impédance d''un condensateur à 50 Hz","steps":["$C = 10\\,\\mu\\text{F}$, $f = 50\\,\\text{Hz}$ → $\\omega = 100\\pi\\,\\text{rad/s}$.","$|Z_C| = 1/(10 \\times 10^{-6} \\times 100\\pi) \\approx 318\\,\\Omega$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aea49f27-47ff-49d3-e12f-c28ecf76f7c0', 'question', 9, '{"questionType":"true_false","question":"En régime sinusoïdal, la loi d''Ohm s''écrit u = Z · i avec Z complexe. Vrai ou faux ?","explanation":"Vrai : loi d''Ohm généralisée en complexe.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aea49f27-47ff-49d3-e12f-c28ecf76f7c0', 'common_mistakes', 10, '{"mistakes":["Utiliser les formules DC pour un régime AC.","Oublier que $Z_C$ dépend de $\\omega$.","Confondre impédance et admittance."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aea49f27-47ff-49d3-e12f-c28ecf76f7c0', 'recognition_guide', 11, '{"recognition":"Circuit en sinusoïdal, calcul de $|Z|$, association d''impédances.","bacApplication":"Analyse de circuits RLC en AC, filtres, résonance."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aea49f27-47ff-49d3-e12f-c28ecf76f7c0', 'summary', 12, '{"points":["$Z_R = R$.","$Z_C = 1/(jC\\omega)$, $|Z_C|$ ↓ quand f ↑.","$Z_L = jL\\omega$, $|Z_L|$ ↑ quand f ↑."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aea49f27-47ff-49d3-e12f-c28ecf76f7c0', 'checkpoint', 13, '{"questionType":"true_false","question":"L''impédance d''une bobine idéale augmente avec la fréquence.","explanation":"Vrai : $|Z_L| = L\\omega = 2\\pi f L$.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '212d48dc-2924-464d-a62b-383d51c22d5a', '8e2ef30c-0a75-42ff-b720-70f43e30054f', 'dephasage-courant-tension', 'Déphasage entre courant et tension', 'Avance ou retard de phase selon le dipôle.', 2, false,
          'Oscillogrammes décalés, diagramme de Fresnel, circuit capacitif/inductif.', 'Résonance (φ = 0), facteur de puissance, filtres.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '53632068-9dac-4498-3521-414fbf0255df', '212d48dc-2924-464d-a62b-383d51c22d5a', 'determiner-dephasage', 'Déterminer le déphasage φ entre u et i', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'b2f46059-5412-4b66-65bd-4e6e58ccddbe', '212d48dc-2924-464d-a62b-383d51c22d5a', 'diagramme-fresnel', 'Utiliser un diagramme de Fresnel (module et phase)', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '3e81bdd1-76ce-40cf-d273-7f1f9cebdc6a', '212d48dc-2924-464d-a62b-383d51c22d5a', 'cours-principal', 'Déphasage entre courant et tension', 'Avance ou retard de phase selon le dipôle.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '3e81bdd1-76ce-40cf-d273-7f1f9cebdc6a';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e81bdd1-76ce-40cf-d273-7f1f9cebdc6a', 'heading', 1, '{"text":"Déphasage entre courant et tension"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e81bdd1-76ce-40cf-d273-7f1f9cebdc6a', 'explanation', 2, '{"text":"**Chapitre : OSCILLATIONS FORCÉES EN RÉGIME SINUSOÏDAL**\n\nEn régime sinusoïdal, tension et courant peuvent être **déphasés** : le condensateur retarde le courant, la bobine retarde la tension.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e81bdd1-76ce-40cf-d273-7f1f9cebdc6a', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nArgument de $\\underline{Z}$ = déphasage de $u$ par rapport à $i$. Condensateur : $u$ retarde sur $i$ de $\\pi/2$. Bobine : $u$ avance sur $i$ de $\\pi/2$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e81bdd1-76ce-40cf-d273-7f1f9cebdc6a', 'explanation', 4, '{"text":"### Traitement formel\n\n$\\underline{u} = |\\underline{u}| e^{j\\varphi_u}$, $\\underline{i} = |\\underline{i}| e^{j\\varphi_i}$. Déphasage $\\varphi = \\varphi_u - \\varphi_i = \\arg(\\underline{Z})$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e81bdd1-76ce-40cf-d273-7f1f9cebdc6a', 'formula', 5, '{"text":"\\varphi = \\arg(\\underline{Z})","meaning":"Déphasage de la tension par rapport au courant.","variables":"$\\varphi$ (rad) : angle de phase.","conditions":"Grandeurs sinusoïdales de même fréquence.","manipulation":"Sommer les phases en série ou utiliser le diagramme vectoriel."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e81bdd1-76ce-40cf-d273-7f1f9cebdc6a', 'interactive_simulation', 6, '{"title":"Déphasage u/i dans un circuit RLC","config":{"simType":"forced_oscillation","controls":[{"key":"f","label":"f (Hz)","min":10,"max":1000,"step":10,"default":100},{"key":"C","label":"C (μF)","min":1,"max":50,"step":1,"default":10}]},"annotations":["Observe le retard/avance entre u et i.","À la résonance, φ = 0 (série)."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e81bdd1-76ce-40cf-d273-7f1f9cebdc6a', 'prediction', 7, '{"question":"Dans un circuit capacitif pur, le courant est-il en avance sur la tension ?","hint":"Condensateur : $\\varphi = -\\pi/2$ pour $u$ par rapport à $i$.","explanation":"Oui : le courant est en avance de $\\pi/2$ sur la tension."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e81bdd1-76ce-40cf-d273-7f1f9cebdc6a', 'worked_example', 8, '{"title":"Déphasage dans un RC série","steps":["$\\underline{Z} = R + 1/(jC\\omega)$.","$\\varphi = \\arg(R - j/(C\\omega)) = -\\arctan(1/(RC\\omega))$.","Le courant est en avance sur la tension (circuit capacitif)."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e81bdd1-76ce-40cf-d273-7f1f9cebdc6a', 'question', 9, '{"questionType":"true_false","question":"Dans une bobine idéale pure, u est en avance de π/2 sur i. Vrai ou faux ?","explanation":"Vrai : $\\underline{Z}_L = jL\\omega$, phase de $u$ = +π/2 par rapport à $i$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e81bdd1-76ce-40cf-d273-7f1f9cebdc6a', 'common_mistakes', 10, '{"mistakes":["Confondre avance et retard de phase.","Oublier que R n''introduit pas de déphasage.","Mélanger convention $u$ par rapport à $i$ et inverse."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e81bdd1-76ce-40cf-d273-7f1f9cebdc6a', 'recognition_guide', 11, '{"recognition":"Oscillogrammes décalés, diagramme de Fresnel, circuit capacitif/inductif.","bacApplication":"Résonance (φ = 0), facteur de puissance, filtres."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e81bdd1-76ce-40cf-d273-7f1f9cebdc6a', 'summary', 12, '{"points":["$\\varphi = \\arg(Z)$.","C pur : i en avance.","L pur : u en avance."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3e81bdd1-76ce-40cf-d273-7f1f9cebdc6a', 'checkpoint', 13, '{"questionType":"true_false","question":"Une résistance pure ne déphase pas le courant et la tension.","explanation":"Vrai : $Z_R = R$ réel, $\\varphi = 0$.","answer":true}', false, 'approved'
            );
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        'b785fd1f-110a-473c-903b-bb173c3be873', '800c42b5-9459-4d90-5688-ecb130412fd9', 'resonance', 'Résonance', 'Résonance en tension, en courant et bande passante.', 2, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'ddb50348-b8c6-4020-7eec-e80c2f66eebd', 'b785fd1f-110a-473c-903b-bb173c3be873', 'resonance-tension-courant', 'Résonance en tension et en courant', 'Maxima de u ou i à la fréquence de résonance.', 1, false,
          'Pic de courant ou d''impédance, fréquence de résonance, surtension.', 'Filtres sélectifs, récepteurs radio, mesure de $f_0$.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'bbeb5dbb-b612-4114-28c2-c6301a5c1632', 'ddb50348-b8c6-4020-7eec-e80c2f66eebd', 'identifier-resonance', 'Identifier la fréquence de résonance', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '6a3f2278-7788-48c6-a3da-628f39794a3e', 'ddb50348-b8c6-4020-7eec-e80c2f66eebd', 'comparer-serie-parallele', 'Comparer résonance série et parallèle', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'd1744eb0-020b-4691-9dc4-8382cc5a711f', 'ddb50348-b8c6-4020-7eec-e80c2f66eebd', 'cours-principal', 'Résonance en tension et en courant', 'Maxima de u ou i à la fréquence de résonance.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'd1744eb0-020b-4691-9dc4-8382cc5a711f';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd1744eb0-020b-4691-9dc4-8382cc5a711f', 'heading', 1, '{"text":"Résonance en tension et en courant"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd1744eb0-020b-4691-9dc4-8382cc5a711f', 'explanation', 2, '{"text":"**Chapitre : OSCILLATIONS FORCÉES EN RÉGIME SINUSOÏDAL**\n\nÀ la **résonance**, l''impédance du circuit présente une particularité : en **série**, $|Z|$ est minimal et le courant est maximal ; en **parallèle**, $|Z|$ est maximal.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd1744eb0-020b-4691-9dc4-8382cc5a711f', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nLa fréquence de résonance $f_0$ correspond à l''annulation de la réactance totale ($\\omega_0 = 1/\\sqrt{LC}$ pour RLC idéal)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd1744eb0-020b-4691-9dc4-8382cc5a711f', 'explanation', 4, '{"text":"### Traitement formel\n\nRLC série : $f_0 = 1/(2\\pi\\sqrt{LC})$, courant maximal, $u_C$ et $u_L$ peuvent dépasser $U_g$ (surtension). RLC parallèle : impédance maximale."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd1744eb0-020b-4691-9dc4-8382cc5a711f', 'formula', 5, '{"text":"f_0 = \\frac{1}{2\\pi\\sqrt{LC}}","meaning":"Fréquence de résonance d''un circuit LC/RLC.","variables":"$f_0$ (Hz) ; $L$ (H) ; $C$ (F).","conditions":"Amortissement faible, résonance nette.","manipulation":"Calculer $L$ ou $C$ pour une $f_0$ imposée."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd1744eb0-020b-4691-9dc4-8382cc5a711f', 'interactive_simulation', 6, '{"title":"Courbe de résonance I(f)","config":{"simType":"forced_oscillation","controls":[{"key":"R","label":"R (Ω)","min":1,"max":100,"step":1,"default":10},{"key":"Q","label":"Q","min":5,"max":50,"step":5,"default":20}]},"annotations":["Pic de courant à f₀.","Largeur du pic liée à Q."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd1744eb0-020b-4691-9dc4-8382cc5a711f', 'prediction', 7, '{"question":"En RLC série à la résonance, le déphasage entre u_g et i est-il nul ?","hint":"$Z$ est purement réelle à $f_0$.","explanation":"Oui : $Z = R$, comportement purement résistif, $\\varphi = 0$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd1744eb0-020b-4691-9dc4-8382cc5a711f', 'worked_example', 8, '{"title":"Résonance RLC série","steps":["$L = 0{,}5\\,\\text{H}$, $C = 8\\,\\mu\\text{F}$.","$f_0 = 1/(2\\pi\\sqrt{0{,}5 \\times 8 \\times 10^{-6}}) \\approx 79{,}6\\,\\text{Hz}$.","À $f_0$, $|Z| = R$ : courant maximal $I_{\\max} = U/R$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd1744eb0-020b-4691-9dc4-8382cc5a711f', 'question', 9, '{"questionType":"true_false","question":"À la résonance série, l''impédance totale vaut R (si R est la résistance série). Vrai ou faux ?","explanation":"Vrai : les réactances s''annulent, reste $R$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd1744eb0-020b-4691-9dc4-8382cc5a711f', 'common_mistakes', 10, '{"mistakes":["Confondre résonance série et parallèle.","Oublier la surtension aux bornes de L ou C.","Utiliser $f_0$ du LC pour un montage très amorti sans pic net."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd1744eb0-020b-4691-9dc4-8382cc5a711f', 'recognition_guide', 11, '{"recognition":"Pic de courant ou d''impédance, fréquence de résonance, surtension.","bacApplication":"Filtres sélectifs, récepteurs radio, mesure de $f_0$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd1744eb0-020b-4691-9dc4-8382cc5a711f', 'summary', 12, '{"points":["$f_0 = 1/(2\\pi\\sqrt{LC})$.","Série : I max, Z min = R.","Parallèle : Z max."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd1744eb0-020b-4691-9dc4-8382cc5a711f', 'checkpoint', 13, '{"questionType":"true_false","question":"La résonance correspond à l''annulation de la réactance totale.","explanation":"Vrai : $X_L = X_C$ à $f_0$.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'fb153fac-3b04-4fcd-a5cd-3eb9a979ebe5', 'b785fd1f-110a-473c-903b-bb173c3be873', 'bande-passante-selectivite', 'Bande passante et selectivité', 'Largeur de la résonance et facteur Q.', 2, false,
          'Courbe de résonance, -3 dB, selectivité d''un filtre ou récepteur.', 'Réglage de récepteurs, filtres passe-bande, analyse de Bode.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '7246d97e-784f-440e-43af-5cd05df142b9', 'fb153fac-3b04-4fcd-a5cd-3eb9a979ebe5', 'calculer-bande-passante', 'Calculer la bande passante à -3 dB', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '27f67093-4356-48c9-57af-09b3b909e0e5', 'fb153fac-3b04-4fcd-a5cd-3eb9a979ebe5', 'relier-Q-selectivite', 'Relier Q et selectivité du circuit', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '4cbf7e29-50a6-46a5-879e-24a39343f58e', 'fb153fac-3b04-4fcd-a5cd-3eb9a979ebe5', 'cours-principal', 'Bande passante et selectivité', 'Largeur de la résonance et facteur Q.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '4cbf7e29-50a6-46a5-879e-24a39343f58e';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4cbf7e29-50a6-46a5-879e-24a39343f58e', 'heading', 1, '{"text":"Bande passante et selectivité"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4cbf7e29-50a6-46a5-879e-24a39343f58e', 'explanation', 2, '{"text":"**Chapitre : OSCILLATIONS FORCÉES EN RÉGIME SINUSOÏDAL**\n\nLa **bande passante** $\\Delta f$ mesure l''étendue en fréquence autour de $f_0$ où le circuit répond significativement. Elle est liée au facteur $Q$.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4cbf7e29-50a6-46a5-879e-24a39343f58e', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nCircuit très sélectif (grand $Q$) : pic étroit. Faible $Q$ : résonance large, peu sélective."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4cbf7e29-50a6-46a5-879e-24a39343f58e', 'explanation', 4, '{"text":"### Traitement formel\n\nRLC série (amortissement faible) : $\\Delta f \\approx f_0 / Q$ à -3 dB. Plus $Q$ est grand, plus $\\Delta f$ est petite."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4cbf7e29-50a6-46a5-879e-24a39343f58e', 'formula', 5, '{"text":"\\Delta f \\approx \\frac{f_0}{Q}","meaning":"Bande passante en fonction de Q.","variables":"$\\Delta f$ (Hz) ; $f_0$ (Hz) ; $Q$ sans dimension.","conditions":"$Q \\gg 1$, définition à -3 dB (gain $\\times 1/\\sqrt{2}$).","manipulation":"Calculer $Q$ connaissant $\\Delta f$ et $f_0$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4cbf7e29-50a6-46a5-879e-24a39343f58e', 'interactive_simulation', 6, '{"title":"Bande passante et facteur Q","config":{"simType":"forced_oscillation","controls":[{"key":"Q","label":"Q","min":2,"max":100,"step":2,"default":10},{"key":"f0","label":"f₀ (kHz)","min":1,"max":100,"step":1,"default":10}]},"annotations":["Grand Q : pic étroit.","Repère Δf à -3 dB."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4cbf7e29-50a6-46a5-879e-24a39343f58e', 'prediction', 7, '{"question":"Si $Q$ double, que devient $\\Delta f$ (approximativement) ?","hint":"$\\Delta f \\propto 1/Q$.","explanation":"$\\Delta f$ est divisée par 2 : résonance plus sélective."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4cbf7e29-50a6-46a5-879e-24a39343f58e', 'worked_example', 8, '{"title":"Bande passante d''un circuit Q = 40, f₀ = 100 kHz","steps":["$\\Delta f \\approx 100000 / 40 = 2500\\,\\text{Hz} = 2{,}5\\,\\text{kHz}$.","Les fréquences entre $f_0 \\pm \\Delta f/2$ sont transmises efficacement."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4cbf7e29-50a6-46a5-879e-24a39343f58e', 'question', 9, '{"questionType":"true_false","question":"Un circuit très sélectif possède un Q élevé. Vrai ou faux ?","explanation":"Vrai : grand Q → bande passante étroite.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4cbf7e29-50a6-46a5-879e-24a39343f58e', 'common_mistakes', 10, '{"mistakes":["Confondre bande passante et fréquence centrale.","Oublier la condition $Q \\gg 1$ pour $\\Delta f \\approx f_0/Q$.","Utiliser $\\Delta f = f_0 \\cdot Q$ au lieu de $f_0/Q$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4cbf7e29-50a6-46a5-879e-24a39343f58e', 'recognition_guide', 11, '{"recognition":"Courbe de résonance, -3 dB, selectivité d''un filtre ou récepteur.","bacApplication":"Réglage de récepteurs, filtres passe-bande, analyse de Bode."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4cbf7e29-50a6-46a5-879e-24a39343f58e', 'summary', 12, '{"points":["$\\Delta f \\approx f_0/Q$.","Grand Q → sélectivité élevée.","-3 dB : gain / √2."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4cbf7e29-50a6-46a5-879e-24a39343f58e', 'checkpoint', 13, '{"questionType":"true_false","question":"La bande passante diminue quand Q augmente.","explanation":"Vrai : $\\Delta f \\propto 1/Q$.","answer":true}', false, 'approved'
            );
INSERT INTO chapters (id, subject_id, slug, name, description, sort_order, is_demo) VALUES (
      '3e702953-f7c9-4bd1-03ac-066a51a98b7f', 'e5320f5e-2c82-41f0-9e9f-212a24eeb121', 'generalites-filtres', 'GÉNÉRALITÉS SUR LES FILTRES', 'Principes des filtres fréquentiels : types, gain et diagramme de Bode.', 6, false
    ) ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false;
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        'e90a8306-bbb8-4178-d377-5ec2b6f31339', '3e702953-f7c9-4bd1-03ac-066a51a98b7f', 'principe-filtres', 'Principe des filtres', 'Filtrage sélectif en fréquence.', 1, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '20099b9f-21c4-4c87-22e8-f348eb25dfd3', 'e90a8306-bbb8-4178-d377-5ec2b6f31339', 'types-filtres', 'Filtre passe-bas, passe-haut, passe-bande et coupe-bande', 'Classification selon les fréquences transmises.', 1, false,
          'Montage RC/RL/RLC, courbe de gain vs fréquence, type de filtre demandé.', 'Choix de filtre pour un signal, anti-parasite, séparation de voies.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'eb40e64c-6277-4532-202e-ba6c142f61c6', '20099b9f-21c4-4c87-22e8-f348eb25dfd3', 'identifier-type-filtre', 'Identifier le type d''un filtre', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '50d9f882-c4aa-49e0-4ad1-0a220ffb365d', '20099b9f-21c4-4c87-22e8-f348eb25dfd3', 'interpreter-reponse-frequence', 'Interpréter une réponse en fréquence', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '87586964-821f-4596-3262-9fcf2722f228', '20099b9f-21c4-4c87-22e8-f348eb25dfd3', 'cours-principal', 'Filtre passe-bas, passe-haut, passe-bande et coupe-bande', 'Classification selon les fréquences transmises.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '87586964-821f-4596-3262-9fcf2722f228';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87586964-821f-4596-3262-9fcf2722f228', 'heading', 1, '{"text":"Filtre passe-bas, passe-haut, passe-bande et coupe-bande"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87586964-821f-4596-3262-9fcf2722f228', 'explanation', 2, '{"text":"**Chapitre : GÉNÉRALITÉS SUR LES FILTRES**\n\nUn **filtre** laisse passer certaines fréquences et en atténue d''autres. On distingue passe-bas, passe-haut, passe-bande et coupe-bande.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87586964-821f-4596-3262-9fcf2722f228', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nPasse-bas : favorise les basses fréquences (ex. filtre RC). Passe-haut : favorise les hautes (ex. filtre CR). Passe-bande : une bande autour de $f_0$. Coupe-bande : rejette une bande."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87586964-821f-4596-3262-9fcf2722f228', 'explanation', 4, '{"text":"### Traitement formel\n\nCaractérisé par sa **fonction de transfert** $H(j\\omega) = \\underline{u}_{\\text{sortie}} / \\underline{u}_{\\text{entrée}}$, module $|H|$ et phase $\\arg(H)$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87586964-821f-4596-3262-9fcf2722f228', 'formula', 5, '{"text":"H(j\\omega) = \\frac{U_{\\text{sortie}}}{U_{\\text{entrée}}}","meaning":"Fonction de transfert du filtre.","variables":"$|H|$ sans dimension (gain) ; $\\omega = 2\\pi f$.","conditions":"Régime sinusoïdal permanent, linéarité.","manipulation":"Identifier les fréquences où $|H| \\approx 1$ (transmission) ou $\\ll 1$ (atténuation)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87586964-821f-4596-3262-9fcf2722f228', 'interactive_simulation', 6, '{"title":"Réponses des filtres types","config":{"simType":"filter_response","controls":[{"key":"filterType","label":"Type","min":0,"max":3,"step":1,"default":0},{"key":"fc","label":"fc (Hz)","min":10,"max":10000,"step":10,"default":1000}]},"annotations":["Passe-bas : |H| → 1 en basse fréquence.","Compare les quatre types."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87586964-821f-4596-3262-9fcf2722f228', 'prediction', 7, '{"question":"Un filtre RC (sortie aux bornes de C) est-il passe-bas ?","hint":"Condensateur : court-circuit en HF.","explanation":"Oui : en HF, C se comporte comme un court-circuit, la sortie est atténuée."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87586964-821f-4596-3262-9fcf2722f228', 'worked_example', 8, '{"title":"Filtre RC passe-bas — fréquence de coupure","steps":["$H(j\\omega) = 1/(1 + jRC\\omega)$.","Fréquence de coupure : $f_c = 1/(2\\pi RC)$.","Au-delà de $f_c$, $|H|$ décroît."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87586964-821f-4596-3262-9fcf2722f228', 'question', 9, '{"questionType":"true_false","question":"Un filtre passe-haut transmet mieux les hautes fréquences. Vrai ou faux ?","explanation":"Vrai : c''est la définition d''un passe-haut.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87586964-821f-4596-3262-9fcf2722f228', 'common_mistakes', 10, '{"mistakes":["Confondre passe-bas et passe-haut.","Oublier que la coupure est progressive (pas brutale).","Confondre fréquence de coupure et fréquence de résonance."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87586964-821f-4596-3262-9fcf2722f228', 'recognition_guide', 11, '{"recognition":"Montage RC/RL/RLC, courbe de gain vs fréquence, type de filtre demandé.","bacApplication":"Choix de filtre pour un signal, anti-parasite, séparation de voies."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87586964-821f-4596-3262-9fcf2722f228', 'summary', 12, '{"points":["Passe-bas : LF OK.","Passe-haut : HF OK.","Passe-bande / coupe-bande : bande sélective."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '87586964-821f-4596-3262-9fcf2722f228', 'checkpoint', 13, '{"questionType":"true_false","question":"La fonction de transfert H relie la sortie à l''entrée en régime sinusoïdal.","explanation":"Vrai : $H = U_s / U_e$.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '0cc4e028-08b5-42ff-dcf9-ead4688484b7', 'e90a8306-bbb8-4178-d377-5ec2b6f31339', 'gain-decibel', 'Gain en décibels', 'Expression logarithmique du gain |H|.', 2, false,
          'Diagramme de Bode en dB, bande passante à -3 dB.', 'Lecture de courbes de Bode, spécifications de filtres.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '3ded41f9-7b95-4a67-9e01-d64d80e1f6fc', '0cc4e028-08b5-42ff-dcf9-ead4688484b7', 'convertir-dB', 'Convertir un gain en décibels', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '766096a5-8bc8-42da-c527-33bf23f9d237', '0cc4e028-08b5-42ff-dcf9-ead4688484b7', 'interpreter-attenuation-dB', 'Interpréter une atténuation en dB', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '77057c50-514a-4fcd-e34b-85ae8340cc99', '0cc4e028-08b5-42ff-dcf9-ead4688484b7', 'cours-principal', 'Gain en décibels', 'Expression logarithmique du gain |H|.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '77057c50-514a-4fcd-e34b-85ae8340cc99';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '77057c50-514a-4fcd-e34b-85ae8340cc99', 'heading', 1, '{"text":"Gain en décibels"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '77057c50-514a-4fcd-e34b-85ae8340cc99', 'explanation', 2, '{"text":"**Chapitre : GÉNÉRALITÉS SUR LES FILTRES**\n\nLe **gain en décibels** exprime le rapport de amplitudes (ou de puissances) de façon logarithmique, pratique pour les grandes plages de fréquence.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '77057c50-514a-4fcd-e34b-85ae8340cc99', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nGain positif en dB : amplification. Gain négatif : atténuation. -3 dB correspond à $|H| = 1/\\sqrt{2}$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '77057c50-514a-4fcd-e34b-85ae8340cc99', 'explanation', 4, '{"text":"### Traitement formel\n\nGain en tension : $G_{\\text{dB}} = 20 \\log_{10}|H|$. En puissance : $G_{\\text{dB}} = 10 \\log_{10}(P_s/P_e)$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '77057c50-514a-4fcd-e34b-85ae8340cc99', 'formula', 5, '{"text":"G_{\\text{dB}} = 20 \\log_{10}|H|","meaning":"Gain en décibels (tension).","variables":"$|H|$ : module de la fonction de transfert.","conditions":"$|H| > 0$.","manipulation":"$|H| = 10^{G/20}$. À -3 dB : $|H| = 1/\\sqrt{2} \\approx 0{,}707$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '77057c50-514a-4fcd-e34b-85ae8340cc99', 'prediction', 6, '{"question":"Un gain de -20 dB correspond-il à une forte atténuation ?","hint":"$|H| = 10^{-20/20} = 0{,}1$.","explanation":"Oui : $|H| = 0{,}1$, la sortie vaut 10 % de l''entrée."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '77057c50-514a-4fcd-e34b-85ae8340cc99', 'worked_example', 7, '{"title":"Conversion en dB","steps":["$|H| = 2$ → $G = 20 \\log_{10}(2) \\approx 6\\,\\text{dB}$.","$|H| = 0{,}5$ → $G = 20 \\log_{10}(0{,}5) \\approx -6\\,\\text{dB}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '77057c50-514a-4fcd-e34b-85ae8340cc99', 'question', 8, '{"questionType":"true_false","question":"Un gain de 0 dB signifie |H| = 1. Vrai ou faux ?","explanation":"Vrai : $20 \\log_{10}(1) = 0$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '77057c50-514a-4fcd-e34b-85ae8340cc99', 'common_mistakes', 9, '{"mistakes":["Utiliser 10 log au lieu de 20 log pour une tension.","Confondre -3 dB et -6 dB.","Oublier que dB négatif = atténuation."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '77057c50-514a-4fcd-e34b-85ae8340cc99', 'recognition_guide', 10, '{"recognition":"Diagramme de Bode en dB, bande passante à -3 dB.","bacApplication":"Lecture de courbes de Bode, spécifications de filtres."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '77057c50-514a-4fcd-e34b-85ae8340cc99', 'summary', 11, '{"points":["$G = 20 \\log |H|$.","-3 dB → $|H| = 1/\\sqrt{2}$.","dB négatif = atténuation."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '77057c50-514a-4fcd-e34b-85ae8340cc99', 'checkpoint', 12, '{"questionType":"true_false","question":"Le gain en dB est une échelle logarithmique.","explanation":"Vrai : compression des grandes plages.","answer":true}', false, 'approved'
            );
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        'e34e92d7-1f62-4ad1-0635-ea78b402cd44', '3e702953-f7c9-4bd1-03ac-066a51a98b7f', 'diagramme-bode', 'Diagramme de Bode', 'Représentation du gain et de la phase en fonction de la fréquence.', 2, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'f3ea1c7c-02cb-4fdc-0e19-f3dda2aff31b', 'e34e92d7-1f62-4ad1-0635-ea78b402cd44', 'bode-gain', 'Diagramme de Bode — gain', 'Courbe G_dB = f(log f).', 1, false,
          'Graphique Bode fourni, détermination de fc, pente asymptotique.', 'Analyse de filtres, spécifications fréquentielles.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '1a135de1-3d4c-443f-eaa5-729ab84171a2', 'f3ea1c7c-02cb-4fdc-0e19-f3dda2aff31b', 'lire-diagramme-bode', 'Lire un diagramme de Bode', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'a6ffd339-f70f-4f7e-dd84-6c341efd1c47', 'f3ea1c7c-02cb-4fdc-0e19-f3dda2aff31b', 'determiner-fc-bode', 'Déterminer fc à partir du diagramme de Bode', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '43250ced-9bf4-466b-a047-d40607555ff4', 'f3ea1c7c-02cb-4fdc-0e19-f3dda2aff31b', 'cours-principal', 'Diagramme de Bode — gain', 'Courbe G_dB = f(log f).', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '43250ced-9bf4-466b-a047-d40607555ff4';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '43250ced-9bf4-466b-a047-d40607555ff4', 'heading', 1, '{"text":"Diagramme de Bode — gain"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '43250ced-9bf4-466b-a047-d40607555ff4', 'explanation', 2, '{"text":"**Chapitre : GÉNÉRALITÉS SUR LES FILTRES**\n\nLe **diagramme de Bode** représente le gain (en dB) et la phase en fonction de la fréquence sur une échelle **logarithmique** en $f$.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '43250ced-9bf4-466b-a047-d40607555ff4', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nL''échelle log compresse les grandes plages de fréquence. La pente d''une asymptote (ex. -20 dB/décade pour un passe-bas du 1er ordre) caractérise l''ordre du filtre."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '43250ced-9bf4-466b-a047-d40607555ff4', 'explanation', 4, '{"text":"### Traitement formel\n\nPasse-bas 1er ordre : pente -20 dB/décade au-delà de $f_c$. Fréquence de coupure à -3 dB : $|H(f_c)| = 1/\\sqrt{2}$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '43250ced-9bf4-466b-a047-d40607555ff4', 'interactive_simulation', 5, '{"title":"Diagramme de Bode d''un filtre passe-bas","config":{"simType":"filter_response","controls":[{"key":"order","label":"Ordre","min":1,"max":2,"step":1,"default":1},{"key":"fc","label":"fc (Hz)","min":100,"max":10000,"step":100,"default":1000}]},"annotations":["Repère -3 dB à fc.","Observe la pente en HF."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '43250ced-9bf4-466b-a047-d40607555ff4', 'prediction', 6, '{"question":"Un filtre du 1er ordre a une pente de -20 dB/décade en haute fréquence (passe-bas). Vrai ou faux ?","hint":"Ordre du filtre et pente asymptotique.","explanation":"Vrai : caractéristique d''un passe-bas RC du 1er ordre."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '43250ced-9bf4-466b-a047-d40607555ff4', 'worked_example', 7, '{"title":"Lecture de fc sur un Bode","steps":["Repérer le point où le gain chute de 3 dB par rapport au plateau basse fréquence.","Lire la fréquence correspondante : c''est $f_c$.","Ex. : plateau 0 dB, passage à -3 dB à 1 kHz → $f_c = 1\\,\\text{kHz}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '43250ced-9bf4-466b-a047-d40607555ff4', 'question', 8, '{"questionType":"true_false","question":"Sur un diagramme de Bode, l''axe des fréquences est en échelle logarithmique. Vrai ou faux ?","explanation":"Vrai : convention standard du diagramme de Bode.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '43250ced-9bf4-466b-a047-d40607555ff4', 'common_mistakes', 9, '{"mistakes":["Lire fc au point -6 dB au lieu de -3 dB.","Confondre pente en dB/décade et en dB/octave.","Oublier le plateau de gain en basse fréquence."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '43250ced-9bf4-466b-a047-d40607555ff4', 'recognition_guide', 10, '{"recognition":"Graphique Bode fourni, détermination de fc, pente asymptotique.","bacApplication":"Analyse de filtres, spécifications fréquentielles."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '43250ced-9bf4-466b-a047-d40607555ff4', 'summary', 11, '{"points":["Axe f logarithmique.","fc à -3 dB.","Pente -20 dB/décade (1er ordre)."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '43250ced-9bf4-466b-a047-d40607555ff4', 'checkpoint', 12, '{"questionType":"true_false","question":"Le diagramme de Bode du gain utilise une échelle en dB.","explanation":"Vrai : $G = 20 \\log |H|$.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '03e8ae24-1e63-4300-45e5-0ef34e294fb4', 'e34e92d7-1f62-4ad1-0635-ea78b402cd44', 'bande-passante-3db', 'Bande passante à -3 dB', 'Définition et mesure sur un filtre passe-bande.', 2, false,
          'Filtre passe-bande, mesure de $\Delta f$, selectivité.', 'Récepteurs radio, filtres intermédiaires, analyse fréquentielle.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '76bc1402-638e-40b2-3c6a-10d87eb04ce7', '03e8ae24-1e63-4300-45e5-0ef34e294fb4', 'mesurer-bande-3db', 'Mesurer la bande passante à -3 dB', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '519ec41f-3d2f-448e-c8c3-ba70389d968e', '03e8ae24-1e63-4300-45e5-0ef34e294fb4', 'relier-bande-filtre', 'Relier bande passante et selectivité du filtre', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '4e2e5f39-ab82-461f-1e29-c7d58ac5ab68', '03e8ae24-1e63-4300-45e5-0ef34e294fb4', 'cours-principal', 'Bande passante à -3 dB', 'Définition et mesure sur un filtre passe-bande.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '4e2e5f39-ab82-461f-1e29-c7d58ac5ab68';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4e2e5f39-ab82-461f-1e29-c7d58ac5ab68', 'heading', 1, '{"text":"Bande passante à -3 dB"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4e2e5f39-ab82-461f-1e29-c7d58ac5ab68', 'explanation', 2, '{"text":"**Chapitre : GÉNÉRALITÉS SUR LES FILTRES**\n\nPour un filtre **passe-bande**, la **bande passante à -3 dB** est l''intervalle de fréquences où $|H| \\geq |H|_{\\max}/\\sqrt{2}$.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4e2e5f39-ab82-461f-1e29-c7d58ac5ab68', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nFréquences $f_1$ et $f_2$ aux limites : $|H(f_1)| = |H(f_2)| = H_{\\max}/\\sqrt{2}$. Bande passante $\\Delta f = f_2 - f_1$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4e2e5f39-ab82-461f-1e29-c7d58ac5ab68', 'explanation', 4, '{"text":"### Traitement formel\n\nFiltre passe-bande : $\\Delta f = f_2 - f_1$ à -3 dB. Lien avec $Q$ : $\\Delta f \\approx f_0 / Q$ (résonance)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4e2e5f39-ab82-461f-1e29-c7d58ac5ab68', 'formula', 5, '{"text":"\\Delta f = f_2 - f_1 \\quad \\text{(à -3 dB)}","meaning":"Bande passante entre les fréquences de coupure.","variables":"$f_1, f_2$ (Hz) : fréquences de coupure ; $f_0$ : fréquence centrale.","conditions":"Filtre passe-bande, définition standard -3 dB.","manipulation":"Calculer $Q = f_0 / \\Delta f$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4e2e5f39-ab82-461f-1e29-c7d58ac5ab68', 'interactive_simulation', 6, '{"title":"Bande passante à -3 dB","config":{"simType":"filter_response","controls":[{"key":"f0","label":"f₀ (Hz)","min":100,"max":5000,"step":100,"default":1000},{"key":"Q","label":"Q","min":2,"max":30,"step":1,"default":10}]},"annotations":["Repère f₁ et f₂ à -3 dB.","Δf = f₂ - f₁."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4e2e5f39-ab82-461f-1e29-c7d58ac5ab68', 'prediction', 7, '{"question":"Si le pic du filtre est à 0 dB, les fréquences de coupure sont à -3 dB. Vrai ou faux ?","hint":"Définition standard.","explanation":"Vrai : coupure à $|H| = H_{\\max}/\\sqrt{2}$, soit -3 dB si $H_{\\max} = 1$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4e2e5f39-ab82-461f-1e29-c7d58ac5ab68', 'worked_example', 8, '{"title":"Bande passante d''un filtre","steps":["$f_0 = 455\\,\\text{kHz}$, $Q = 45$.","$\\Delta f \\approx 455000/45 \\approx 10\\,\\text{kHz}$.","Fréquences transmises : environ $450$–$460\\,\\text{kHz}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4e2e5f39-ab82-461f-1e29-c7d58ac5ab68', 'question', 9, '{"questionType":"true_false","question":"La bande passante à -3 dB est plus étroite pour un Q plus grand. Vrai ou faux ?","explanation":"Vrai : $\\Delta f \\approx f_0/Q$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4e2e5f39-ab82-461f-1e29-c7d58ac5ab68', 'common_mistakes', 10, '{"mistakes":["Mesurer entre -6 dB au lieu de -3 dB.","Confondre $f_0$ et $\\Delta f$.","Oublier que la bande passante dépend de la définition (-3 dB)."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4e2e5f39-ab82-461f-1e29-c7d58ac5ab68', 'recognition_guide', 11, '{"recognition":"Filtre passe-bande, mesure de $\\Delta f$, selectivité.","bacApplication":"Récepteurs radio, filtres intermédiaires, analyse fréquentielle."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4e2e5f39-ab82-461f-1e29-c7d58ac5ab68', 'summary', 12, '{"points":["-3 dB : $|H| = H_{\\max}/\\sqrt{2}$.","$\\Delta f = f_2 - f_1$.","$Q = f_0/\\Delta f$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '4e2e5f39-ab82-461f-1e29-c7d58ac5ab68', 'checkpoint', 13, '{"questionType":"true_false","question":"La bande passante à -3 dB est une mesure standard de la selectivité.","explanation":"Vrai : convention universelle en électronique.","answer":true}', false, 'approved'
            );
INSERT INTO chapters (id, subject_id, slug, name, description, sort_order, is_demo) VALUES (
      'be104b40-5078-43af-e514-950060e6465b', 'e5320f5e-2c82-41f0-9e9f-212a24eeb121', 'exemples-filtres', 'EXEMPLES DE FILTRES', 'Filtres passifs RC, RL, RLC et applications pratiques.', 7, false
    ) ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false;
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        '9ecce5f1-351b-48ac-0288-0ba01b53a50a', 'be104b40-5078-43af-e514-950060e6465b', 'filtres-passifs', 'Filtres passifs', 'Montages RC, RL et RLC.', 1, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '162442cd-f359-42c6-1bc8-7c7bd5068d58', '9ecce5f1-351b-48ac-0288-0ba01b53a50a', 'filtres-rc-rl', 'Filtres RC et RL', 'Filtres du premier ordre passifs.', 1, false,
          'Montage RC ou RL, calcul de $f_c$, type de filtre.', 'Filtrage de signaux, lissage, élimination de bruit HF ou LF.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '89670666-ab1d-422b-257f-29994ca95dba', '162442cd-f359-42c6-1bc8-7c7bd5068d58', 'montage-filtre-rc', 'Analyser un filtre RC passe-bas ou CR passe-haut', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '6d28b977-7642-4276-5c88-95a78b7321dd', '162442cd-f359-42c6-1bc8-7c7bd5068d58', 'calculer-fc-rc', 'Calculer la fréquence de coupure fc = 1/(2πRC)', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '105d4f91-57ef-41d8-c087-f4ab167fc3a4', '162442cd-f359-42c6-1bc8-7c7bd5068d58', 'cours-principal', 'Filtres RC et RL', 'Filtres du premier ordre passifs.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '105d4f91-57ef-41d8-c087-f4ab167fc3a4';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '105d4f91-57ef-41d8-c087-f4ab167fc3a4', 'heading', 1, '{"text":"Filtres RC et RL"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '105d4f91-57ef-41d8-c087-f4ab167fc3a4', 'explanation', 2, '{"text":"**Chapitre : EXEMPLES DE FILTRES**\n\nLes filtres **RC** et **RL** du 1er ordre sont les exemples les plus simples : un dipôle R associé à C ou L.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '105d4f91-57ef-41d8-c087-f4ab167fc3a4', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nRC (sortie sur C) : passe-bas — le condensateur lisse les variations rapides. CR (sortie sur R) : passe-haut."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '105d4f91-57ef-41d8-c087-f4ab167fc3a4', 'explanation', 4, '{"text":"### Traitement formel\n\nPasse-bas RC : $f_c = 1/(2\\pi RC)$, $|H| = 1/\\sqrt{1 + (f/f_c)^2}$. Passe-haut CR : même $f_c$, comportement inverse."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '105d4f91-57ef-41d8-c087-f4ab167fc3a4', 'formula', 5, '{"text":"f_c = \\frac{1}{2\\pi RC}","meaning":"Fréquence de coupure d''un filtre RC du 1er ordre.","variables":"$f_c$ (Hz) ; $R$ ($\\Omega$) ; $C$ (F).","conditions":"Filtre idéal du 1er ordre, charge non influente.","manipulation":"Dimensionner $R$ et $C$ pour une $f_c$ imposée."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '105d4f91-57ef-41d8-c087-f4ab167fc3a4', 'interactive_simulation', 6, '{"title":"Filtres RC passe-bas et CR passe-haut","config":{"simType":"filter_response","controls":[{"key":"R","label":"R (kΩ)","min":1,"max":100,"step":1,"default":10},{"key":"C","label":"C (nF)","min":1,"max":100,"step":1,"default":16}]},"annotations":["Calcule fc = 1/(2πRC).","Compare passe-bas et passe-haut."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '105d4f91-57ef-41d8-c087-f4ab167fc3a4', 'prediction', 7, '{"question":"Pour $R = 1\\,\\text{k}\\Omega$ et $C = 159\\,\\text{nF}$, quelle est $f_c$ (en Hz) ?","hint":"$RC = 1/(2\\pi f_c)$.","explanation":"$RC = 10^3 \\times 159 \\times 10^{-9} \\approx 1{,}59 \\times 10^{-4}$, $f_c \\approx 1000\\,\\text{Hz}$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '105d4f91-57ef-41d8-c087-f4ab167fc3a4', 'worked_example', 8, '{"title":"Dimensionnement d''un filtre passe-bas","steps":["Objectif : $f_c = 500\\,\\text{Hz}$.","Choisir $C = 100\\,\\text{nF}$.","$R = 1/(2\\pi f_c C) = 1/(2\\pi \\times 500 \\times 10^{-7}) \\approx 3{,}2\\,\\text{k}\\Omega$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '105d4f91-57ef-41d8-c087-f4ab167fc3a4', 'question', 9, '{"questionType":"true_false","question":"Un filtre CR (condensateur en entrée) est un passe-haut. Vrai ou faux ?","explanation":"Vrai : les basses fréquences sont atténuées.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '105d4f91-57ef-41d8-c087-f4ab167fc3a4', 'common_mistakes', 10, '{"mistakes":["Inverser montage passe-bas et passe-haut.","Oublier le $2\\pi$ dans $f_c$.","Confondre fréquence de coupure et constante de temps $\\tau = RC$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '105d4f91-57ef-41d8-c087-f4ab167fc3a4', 'recognition_guide', 11, '{"recognition":"Montage RC ou RL, calcul de $f_c$, type de filtre.","bacApplication":"Filtrage de signaux, lissage, élimination de bruit HF ou LF."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '105d4f91-57ef-41d8-c087-f4ab167fc3a4', 'summary', 12, '{"points":["RC sur C : passe-bas.","CR sur R : passe-haut.","$f_c = 1/(2\\pi RC)$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '105d4f91-57ef-41d8-c087-f4ab167fc3a4', 'checkpoint', 13, '{"questionType":"true_false","question":"La fréquence de coupure fc et la constante de temps τ = RC sont liées par fc = 1/(2πτ).","explanation":"Vrai : $f_c = 1/(2\\pi RC) = 1/(2\\pi\\tau)$.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '95f99772-0119-46f4-68bf-d54e15508e79', '9ecce5f1-351b-48ac-0288-0ba01b53a50a', 'filtre-rlc', 'Filtre RLC', 'Filtre passe-bande ou réjecteur à résonance.', 2, false,
          'Montage RLC, courbe passe-bande, réglage de selectivité.', 'Filtres intermédiaires radio, sélectivité de réception.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '079b2e17-fe00-4680-9ad5-3eb325a766f0', '95f99772-0119-46f4-68bf-d54e15508e79', 'analyser-filtre-rlc', 'Analyser un filtre RLC passe-bande', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '1a219775-bac0-41b7-40a8-b11bf247431e', '95f99772-0119-46f4-68bf-d54e15508e79', 'dimensionner-rlc', 'Dimensionner L, C et R pour une bande donnée', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '0f7ca88f-245a-43b8-4f72-bc809a0b82c9', '95f99772-0119-46f4-68bf-d54e15508e79', 'cours-principal', 'Filtre RLC', 'Filtre passe-bande ou réjecteur à résonance.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '0f7ca88f-245a-43b8-4f72-bc809a0b82c9';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0f7ca88f-245a-43b8-4f72-bc809a0b82c9', 'heading', 1, '{"text":"Filtre RLC"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0f7ca88f-245a-43b8-4f72-bc809a0b82c9', 'explanation', 2, '{"text":"**Chapitre : EXEMPLES DE FILTRES**\n\nUn circuit **RLC** peut servir de filtre **passe-bande** (série ou parallèle) grâce à la **résonance** à $f_0 = 1/(2\\pi\\sqrt{LC})$.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0f7ca88f-245a-43b8-4f72-bc809a0b82c9', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nPrès de $f_0$, le circuit transmet efficacement ; loin de $f_0$, il atténue. Le facteur $Q$ contrôle la largeur de bande."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0f7ca88f-245a-43b8-4f72-bc809a0b82c9', 'explanation', 4, '{"text":"### Traitement formel\n\nPasse-bande RLC série : courant maximal à $f_0$. $\\Delta f \\approx f_0/Q$. Filtre coupe-bande : réjecte une bande autour de $f_0$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0f7ca88f-245a-43b8-4f72-bc809a0b82c9', 'formula', 5, '{"text":"f_0 = \\frac{1}{2\\pi\\sqrt{LC}} \\quad ; \\quad \\Delta f \\approx \\frac{f_0}{Q}","meaning":"Fréquence centrale et bande passante du filtre RLC.","variables":"$f_0$ (Hz) ; $\\Delta f$ (Hz) ; $Q$ sans dimension.","conditions":"Amortissement faible, résonance nette.","manipulation":"Choisir $L$, $C$ pour $f_0$, puis $R$ pour $Q$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0f7ca88f-245a-43b8-4f72-bc809a0b82c9', 'interactive_simulation', 6, '{"title":"Réponse d''un filtre RLC passe-bande","config":{"simType":"filter_response","controls":[{"key":"L","label":"L (mH)","min":1,"max":100,"step":1,"default":10},{"key":"C","label":"C (nF)","min":10,"max":1000,"step":10,"default":100},{"key":"R","label":"R (Ω)","min":1,"max":50,"step":1,"default":10}]},"annotations":["Pic à f₀.","Régler Q via R."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0f7ca88f-245a-43b8-4f72-bc809a0b82c9', 'prediction', 7, '{"question":"Pour augmenter la selectivité d''un filtre RLC passe-bande, faut-il augmenter ou diminuer R ?","hint":"$Q = (1/R)\\sqrt{L/C}$.","explanation":"Diminuer $R$ : $Q$ augmente, bande passante plus étroite."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0f7ca88f-245a-43b8-4f72-bc809a0b82c9', 'worked_example', 8, '{"title":"Filtre passe-bande pour f₀ = 1 MHz","steps":["Choisir $C = 100\\,\\text{pF}$.","$L = 1/((2\\pi f_0)^2 C) \\approx 253\\,\\mu\\text{H}$.","Ajuster $R$ pour obtenir le $Q$ souhaité."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0f7ca88f-245a-43b8-4f72-bc809a0b82c9', 'question', 9, '{"questionType":"true_false","question":"Un filtre RLC peut être passe-bande grâce à la résonance. Vrai ou faux ?","explanation":"Vrai : transmission maximale à $f_0$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0f7ca88f-245a-43b8-4f72-bc809a0b82c9', 'common_mistakes', 10, '{"mistakes":["Confondre filtre passe-bande et coupe-bande.","Oublier le rôle de $R$ sur $Q$.","Utiliser des formules de 1er ordre pour un RLC."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0f7ca88f-245a-43b8-4f72-bc809a0b82c9', 'recognition_guide', 11, '{"recognition":"Montage RLC, courbe passe-bande, réglage de selectivité.","bacApplication":"Filtres intermédiaires radio, sélectivité de réception."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0f7ca88f-245a-43b8-4f72-bc809a0b82c9', 'summary', 12, '{"points":["$f_0 = 1/(2\\pi\\sqrt{LC})$.","Passe-bande : pic à $f_0$.","$\\Delta f \\approx f_0/Q$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0f7ca88f-245a-43b8-4f72-bc809a0b82c9', 'checkpoint', 13, '{"questionType":"true_false","question":"La selectivité d''un filtre RLC passe-bande augmente quand Q augmente.","explanation":"Vrai : bande passante plus étroite.","answer":true}', false, 'approved'
            );
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        'b241f82b-0ad2-4dec-30ab-3a19e9f7a3e7', 'be104b40-5078-43af-e514-950060e6465b', 'applications-filtres', 'Applications des filtres', 'Séparation de fréquences et anti-repliement.', 2, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '48314eb5-da0a-4bda-f590-294c96e6915a', 'b241f82b-0ad2-4dec-30ab-3a19e9f7a3e7', 'separation-frequences', 'Séparation de fréquences', 'Multiplexage fréquentiel et chaînes de filtrage.', 1, false,
          'Chaîne de réception, extraction de voie, filtre en cascade.', 'Récepteurs radio, égaliseurs, traitement du signal.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '27dda066-d07e-4ceb-b426-12782ca24f61', '48314eb5-da0a-4bda-f590-294c96e6915a', 'appliquer-filtre-separation', 'Appliquer un filtre pour séparer des composantes', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '4de1e8a0-7bf1-4720-f3d3-72ff3c82eda5', '48314eb5-da0a-4bda-f590-294c96e6915a', 'chaine-filtrage', 'Comprendre une chaîne de filtrage en cascade', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '616eb8dd-bbc4-4542-4b36-8b39713d93f2', '48314eb5-da0a-4bda-f590-294c96e6915a', 'cours-principal', 'Séparation de fréquences', 'Multiplexage fréquentiel et chaînes de filtrage.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '616eb8dd-bbc4-4542-4b36-8b39713d93f2';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '616eb8dd-bbc4-4542-4b36-8b39713d93f2', 'heading', 1, '{"text":"Séparation de fréquences"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '616eb8dd-bbc4-4542-4b36-8b39713d93f2', 'explanation', 2, '{"text":"**Chapitre : EXEMPLES DE FILTRES**\n\nLes filtres permettent de **séparer** des signaux ou composantes de fréquences différentes : voies audio, canaux radio, voies de communication.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '616eb8dd-bbc4-4542-4b36-8b39713d93f2', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nUn signal composite peut être décomposé par filtrage : passe-bas pour les basses, passe-haut pour les aigus, passe-bande pour une voie spécifique."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '616eb8dd-bbc4-4542-4b36-8b39713d93f2', 'explanation', 4, '{"text":"### Traitement formel\n\nFiltrage idéal : séparation nette des bandes. En pratique : transition progressive, atténuation finie dans les bandes rejetées."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '616eb8dd-bbc4-4542-4b36-8b39713d93f2', 'prediction', 5, '{"question":"Pour extraire une voix (300 Hz – 3 kHz) d''un signal large bande, quel filtre utiliser ?","hint":"Bande de fréquences à conserver.","explanation":"Un filtre passe-bande (ou passe-bas + passe-haut en cascade) centré sur la bande vocale."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '616eb8dd-bbc4-4542-4b36-8b39713d93f2', 'worked_example', 6, '{"title":"Séparation LF / HF","steps":["Signal : basses fréquences (LF) + hautes fréquences (HF).","Filtre passe-bas → récupère LF.","Filtre passe-haut → récupère HF."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '616eb8dd-bbc4-4542-4b36-8b39713d93f2', 'question', 7, '{"questionType":"true_false","question":"Un filtre passe-bande peut isoler une station radio. Vrai ou faux ?","explanation":"Vrai : selectivité autour de la fréquence porteuse.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '616eb8dd-bbc4-4542-4b36-8b39713d93f2', 'common_mistakes', 8, '{"mistakes":["Penser qu''un filtre réel a une coupure infiniment abrupte.","Oublier les fuites entre bandes (bande de transition).","Confondre séparation fréquentielle et amplification."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '616eb8dd-bbc4-4542-4b36-8b39713d93f2', 'recognition_guide', 9, '{"recognition":"Chaîne de réception, extraction de voie, filtre en cascade.","bacApplication":"Récepteurs radio, égaliseurs, traitement du signal."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '616eb8dd-bbc4-4542-4b36-8b39713d93f2', 'summary', 10, '{"points":["Filtres séparent les bandes.","Passe-bande : voie unique.","Transition progressive en pratique."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '616eb8dd-bbc4-4542-4b36-8b39713d93f2', 'checkpoint', 11, '{"questionType":"true_false","question":"La séparation fréquentielle utilise la selectivité des filtres.","explanation":"Vrai : chaque filtre transmet sa bande.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'a7cb6011-20d6-4711-5ca7-7fe8a191240f', 'b241f82b-0ad2-4dec-30ab-3a19e9f7a3e7', 'filtrage-anti-repliement', 'Filtrage anti-repliement', 'Filtre avant échantillonnage numérique.', 2, false,
          'Chaîne CAN, Shannon, repliement spectral.', 'Numérisation audio, conversion analogique-numérique.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '16885cc7-eebc-4943-b92b-09150f443ae1', 'a7cb6011-20d6-4711-5ca7-7fe8a191240f', 'comprendre-anti-repliement', 'Comprendre le rôle du filtre anti-repliement', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '6372eb83-9378-466c-cbb1-ecc968d23a34', 'a7cb6011-20d6-4711-5ca7-7fe8a191240f', 'relier-fc-fe', 'Relier fréquence de coupure et fréquence d''échantillonnage', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'bdd03e25-171e-43cc-2902-9a45d7fd935e', 'a7cb6011-20d6-4711-5ca7-7fe8a191240f', 'cours-principal', 'Filtrage anti-repliement', 'Filtre avant échantillonnage numérique.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'bdd03e25-171e-43cc-2902-9a45d7fd935e';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'bdd03e25-171e-43cc-2902-9a45d7fd935e', 'heading', 1, '{"text":"Filtrage anti-repliement"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'bdd03e25-171e-43cc-2902-9a45d7fd935e', 'explanation', 2, '{"text":"**Chapitre : EXEMPLES DE FILTRES**\n\nAvant l''**échantillonnage** numérique, un filtre **anti-repliement** (passe-bas) limite la bande du signal pour éviter le **repliement spectral** (aliasing).\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'bdd03e25-171e-43cc-2902-9a45d7fd935e', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nSi le signal contient des fréquences > $f_e/2$ (fréquence de Nyquist), elles se replient dans la bande utile et dégradent le signal reconstitué."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'bdd03e25-171e-43cc-2902-9a45d7fd935e', 'explanation', 4, '{"text":"### Traitement formel\n\nCondition de Shannon : $f_{\\max} < f_e/2$. Filtre anti-repliement : coupure $< f_e/2$, atténuation forte au-delà."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'bdd03e25-171e-43cc-2902-9a45d7fd935e', 'formula', 5, '{"text":"f_{\\text{Nyquist}} = \\frac{f_e}{2}","meaning":"Fréquence maximale sans repliement.","variables":"$f_e$ (Hz) : fréquence d''échantillonnage ; $f_{\\max}$ : fréquence max du signal.","conditions":"Échantillonnage uniforme, filtrage préalable idéal.","manipulation":"Choisir $f_e \\geq 2 f_{\\max}$ (théorème de Shannon)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'bdd03e25-171e-43cc-2902-9a45d7fd935e', 'prediction', 6, '{"question":"Signal bande limitée à 4 kHz. Quelle fréquence d''échantillonnage minimale ?","hint":"$f_e > 2 f_{\\max}$.","explanation":"$f_e > 8\\,\\text{kHz}$, typiquement $f_e = 8\\,\\text{kHz}$ ou plus (ex. 8 kHz téléphonie)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'bdd03e25-171e-43cc-2902-9a45d7fd935e', 'worked_example', 7, '{"title":"Anti-repliement audio","steps":["Signal audio : bande 20 Hz – 20 kHz.","Échantillonnage CD : $f_e = 44{,}1\\,\\text{kHz}$.","Filtre passe-bas avant CAN : coupure ≈ 20 kHz, atténuation > 20 kHz."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'bdd03e25-171e-43cc-2902-9a45d7fd935e', 'question', 8, '{"questionType":"true_false","question":"Le filtre anti-repliement est un passe-bas placé avant l''échantillonnage. Vrai ou faux ?","explanation":"Vrai : limite la bande avant le CAN.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'bdd03e25-171e-43cc-2902-9a45d7fd935e', 'common_mistakes', 9, '{"mistakes":["Oublier le filtre avant échantillonnage.","Confondre $f_e$ et $f_e/2$.","Penser que l''échantillonnage suffit sans condition sur $f_{\\max}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'bdd03e25-171e-43cc-2902-9a45d7fd935e', 'recognition_guide', 10, '{"recognition":"Chaîne CAN, Shannon, repliement spectral.","bacApplication":"Numérisation audio, conversion analogique-numérique."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'bdd03e25-171e-43cc-2902-9a45d7fd935e', 'summary', 11, '{"points":["Filtre passe-bas avant CAN.","$f_e \\geq 2 f_{\\max}$.","Évite l''aliasing."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'bdd03e25-171e-43cc-2902-9a45d7fd935e', 'checkpoint', 12, '{"questionType":"true_false","question":"Sans filtre anti-repliement, des fréquences > fe/2 se replient dans la bande utile.","explanation":"Vrai : phénomène d''aliasing.","answer":true}', false, 'approved'
            );
INSERT INTO chapters (id, subject_id, slug, name, description, sort_order, is_demo) VALUES (
      '741ad29f-942a-4c89-9a88-fa61861115cf', 'e5320f5e-2c82-41f0-9e9f-212a24eeb121', 'production-signaux-non-sinusoidaux', 'PRODUCTION DE SIGNAUX NON SINUSOÏDAUX', 'Signaux périodiques non sinusoïdaux : décomposition harmonique, distorsion et générateurs.', 8, false
    ) ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false;
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        'bacf11e2-b2d7-47b5-b1a7-1c49c8a5ff5c', '741ad29f-942a-4c89-9a88-fa61861115cf', 'signaux-periodiques', 'Signaux périodiques', 'Décomposition en harmoniques et distorsion.', 1, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '2fa7be20-50bf-4064-9693-9cc17c1951da', 'bacf11e2-b2d7-47b5-b1a7-1c49c8a5ff5c', 'decomposition-harmonique', 'Décomposition harmonique', 'Série de Fourier et contenu fréquentiel.', 1, false,
          'Spectre d''un signal, harmoniques, forme carrée/triangulaire.', 'Analyse spectrale, qualité de signal, filtrage sélectif.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '4faf606c-a809-435c-d59b-84015fd32c4a', '2fa7be20-50bf-4064-9693-9cc17c1951da', 'identifier-harmoniques', 'Identifier les harmoniques d''un signal périodique', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '5f1fbaa0-08b8-404d-dd2a-3b20ab7e47b4', '2fa7be20-50bf-4064-9693-9cc17c1951da', 'interpreter-spectre', 'Interpréter le spectre d''un signal non sinusoïdal', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '76c42df4-1e3a-445a-782a-75f850177c15', '2fa7be20-50bf-4064-9693-9cc17c1951da', 'cours-principal', 'Décomposition harmonique', 'Série de Fourier et contenu fréquentiel.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '76c42df4-1e3a-445a-782a-75f850177c15';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '76c42df4-1e3a-445a-782a-75f850177c15', 'heading', 1, '{"text":"Décomposition harmonique"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '76c42df4-1e3a-445a-782a-75f850177c15', 'explanation', 2, '{"text":"**Chapitre : PRODUCTION DE SIGNAUX NON SINUSOÏDAUX**\n\nTout signal **périodique** peut se décomposer en somme de **sinusoïdes** de fréquences multiples de la fondamentale $f_0$ : c''est la décomposition en harmoniques.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '76c42df4-1e3a-445a-782a-75f850177c15', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nUn signal carré contient la fondamentale et des harmoniques impaires (3f₀, 5f₀…). Plus on ajoute d''harmoniques, plus la forme se rapproche du signal réel."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '76c42df4-1e3a-445a-782a-75f850177c15', 'explanation', 4, '{"text":"### Traitement formel\n\n$s(t) = a_0 + \\sum_{n=1}^{\\infty} \\left(a_n \\cos(2\\pi n f_0 t) + b_n \\sin(2\\pi n f_0 t)\\right)$. Symétries → simplification (ex. carré : impaires seulement)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '76c42df4-1e3a-445a-782a-75f850177c15', 'formula', 5, '{"text":"f_n = n \\cdot f_0 \\quad (n \\in \\mathbb{N}^*)","meaning":"Fréquences des harmoniques.","variables":"$f_0$ : fondamentale ; $f_n$ : n-ième harmonique.","conditions":"Signal périodique de période $T = 1/f_0$, décomposition convergente.","manipulation":"Identifier quelles harmoniques sont présentes selon la symétrie du signal."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '76c42df4-1e3a-445a-782a-75f850177c15', 'prediction', 6, '{"question":"Un signal carré possède-t-il des harmoniques paires ?","hint":"Symétrie demi-période.","explanation":"Non : seules les harmoniques impaires (symétrie d''alternance)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '76c42df4-1e3a-445a-782a-75f850177c15', 'worked_example', 7, '{"title":"Signal carré de fréquence f₀ = 1 kHz","steps":["Fondamentale : 1 kHz.","Harmoniques impaires : 3 kHz, 5 kHz, 7 kHz…","Amplitudes décroissantes en $1/n$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '76c42df4-1e3a-445a-782a-75f850177c15', 'question', 8, '{"questionType":"true_false","question":"La fondamentale d''un signal périodique a la même fréquence que le signal. Vrai ou faux ?","explanation":"Vrai : $f_0 = 1/T$ est la fréquence du signal.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '76c42df4-1e3a-445a-782a-75f850177c15', 'common_mistakes', 9, '{"mistakes":["Confondre fondamentale et harmonique.","Penser qu''un signal non sinusoïdal n''a qu''une fréquence.","Oublier l''effet des symétries sur les harmoniques."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '76c42df4-1e3a-445a-782a-75f850177c15', 'recognition_guide', 10, '{"recognition":"Spectre d''un signal, harmoniques, forme carrée/triangulaire.","bacApplication":"Analyse spectrale, qualité de signal, filtrage sélectif."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '76c42df4-1e3a-445a-782a-75f850177c15', 'summary', 11, '{"points":["Signal périodique = somme de sinusoïdes.","Harmoniques : $nf_0$.","Symétries simplifient le spectre."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '76c42df4-1e3a-445a-782a-75f850177c15', 'checkpoint', 12, '{"questionType":"true_false","question":"Un signal carré contient des harmoniques impaires.","explanation":"Vrai : propriété classique du signal carré.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'd8c7f3f1-4bd0-41b7-7dc0-a3f2e7f666ce', 'bacf11e2-b2d7-47b5-b1a7-1c49c8a5ff5c', 'distorsion-non-linearite', 'Distorsion et non-linéarité', 'Déformation d''un signal par un composant non linéaire.', 2, false,
          'Amplificateur saturé, diode, comparateur, harmoniques indésirables.', 'Qualité audio, choix de point de fonctionnement, générateurs.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'ea0e4818-6df8-4da6-c1d6-64e08fdac202', 'd8c7f3f1-4bd0-41b7-7dc0-a3f2e7f666ce', 'distinguer-lineaire-non-lineaire', 'Distinguer comportement linéaire et non linéaire', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '49bbfccc-22dd-4152-5612-60cdf3921f41', 'd8c7f3f1-4bd0-41b7-7dc0-a3f2e7f666ce', 'interpreter-distorsion', 'Interpréter la distorsion harmonique', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'ba56214c-6632-489d-7b4c-56aed655dd7b', 'd8c7f3f1-4bd0-41b7-7dc0-a3f2e7f666ce', 'cours-principal', 'Distorsion et non-linéarité', 'Déformation d''un signal par un composant non linéaire.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'ba56214c-6632-489d-7b4c-56aed655dd7b';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ba56214c-6632-489d-7b4c-56aed655dd7b', 'heading', 1, '{"text":"Distorsion et non-linéarité"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ba56214c-6632-489d-7b4c-56aed655dd7b', 'explanation', 2, '{"text":"**Chapitre : PRODUCTION DE SIGNAUX NON SINUSOÏDAUX**\n\nUn système **linéaire** ne crée pas de nouvelles fréquences. Un composant **non linéaire** (saturation, diode) **déforme** le signal et crée des harmoniques : c''est la **distorsion**.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ba56214c-6632-489d-7b4c-56aed655dd7b', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nAmplificateur saturé : le sommet du signal est « aplati ». Cette déformation ajoute des composantes fréquentielles absentes à l''entrée."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ba56214c-6632-489d-7b4c-56aed655dd7b', 'explanation', 4, '{"text":"### Traitement formel\n\nSortie non linéaire : $s_{\\text{sortie}} = f(s_{\\text{entrée}})$ avec $f$ non linéaire. Ex. saturation : $f(x) = \\text{sat}(G \\cdot x)$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ba56214c-6632-489d-7b4c-56aed655dd7b', 'prediction', 5, '{"question":"Un filtre linéaire peut-il créer une harmonique à 2f₀ à partir d''une entrée pure à f₀ ?","hint":"Propriété de linéarité.","explanation":"Non : un système linéaire conserve une sinusoïde pure (même fréquence, amplitude/phase modifiées)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ba56214c-6632-489d-7b4c-56aed655dd7b', 'worked_example', 6, '{"title":"Saturation d''un amplificateur","steps":["Entrée : sinusoïde pure 1 kHz.","Amplificateur saturé : sortie déformée.","Spectre de sortie : 1 kHz + harmoniques 3 kHz, 5 kHz…"]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ba56214c-6632-489d-7b4c-56aed655dd7b', 'question', 7, '{"questionType":"true_false","question":"La distorsion harmonique apparaît dans un système non linéaire. Vrai ou faux ?","explanation":"Vrai : la non-linéarité génère de nouvelles fréquences.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ba56214c-6632-489d-7b4c-56aed655dd7b', 'common_mistakes', 8, '{"mistakes":["Attribuer la distorsion à un filtre linéaire.","Confondre distorsion et bruit.","Oublier que la saturation est non linéaire."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ba56214c-6632-489d-7b4c-56aed655dd7b', 'recognition_guide', 9, '{"recognition":"Amplificateur saturé, diode, comparateur, harmoniques indésirables.","bacApplication":"Qualité audio, choix de point de fonctionnement, générateurs."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ba56214c-6632-489d-7b4c-56aed655dd7b', 'summary', 10, '{"points":["Linéaire : pas de nouvelles fréquences.","Non linéaire → distorsion.","Saturation = source courante."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'ba56214c-6632-489d-7b4c-56aed655dd7b', 'checkpoint', 11, '{"questionType":"true_false","question":"Un amplificateur idéalement linéaire ne distord pas une sinusoïde.","explanation":"Vrai : sortie sinusoïdale de même fréquence.","answer":true}', false, 'approved'
            );
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        '57de47ca-8027-462e-fc9d-0251fc7762c7', '741ad29f-942a-4c89-9a88-fa61861115cf', 'generation-non-sinusoidale', 'Génération non sinusoïdale', 'Comparateurs, multivibrateurs et rampes.', 2, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '4d70f5dd-ac18-4edf-b2d2-af7977302843', '57de47ca-8027-462e-fc9d-0251fc7762c7', 'comparateur-generateur-carre', 'Comparateur et générateur carré', 'Production d''un signal à deux niveaux.', 1, false,
          'Montage comparateur, AOP en saturation, signal carré.', 'Générateurs de clock, conversion forme d''onde, trigger.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '8997504f-8df5-4b6f-5c1e-57b32d2d4ec4', '4d70f5dd-ac18-4edf-b2d2-af7977302843', 'analyser-comparateur', 'Analyser le fonctionnement d''un comparateur', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '61763c36-d20b-47bb-c077-5036ff27fa99', '4d70f5dd-ac18-4edf-b2d2-af7977302843', 'generer-signal-carre', 'Comprendre la génération d''un signal carré', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'aea73549-3260-4efd-8af7-d4176bc8c2aa', '4d70f5dd-ac18-4edf-b2d2-af7977302843', 'cours-principal', 'Comparateur et générateur carré', 'Production d''un signal à deux niveaux.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'aea73549-3260-4efd-8af7-d4176bc8c2aa';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aea73549-3260-4efd-8af7-d4176bc8c2aa', 'heading', 1, '{"text":"Comparateur et générateur carré"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aea73549-3260-4efd-8af7-d4176bc8c2aa', 'explanation', 2, '{"text":"**Chapitre : PRODUCTION DE SIGNAUX NON SINUSOÏDAUX**\n\nUn **comparateur** compare une tension d''entrée à une référence et produit une sortie à **deux niveaux** (haut/bas). C''est la base des signaux **carrés**.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aea73549-3260-4efd-8af7-d4176bc8c2aa', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nSi $u_e > u_{\\text{ref}}$ → sortie haute ; sinon → sortie basse. Avec une entrée sinusoïdale, la sortie est un signal carré de même fréquence."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aea73549-3260-4efd-8af7-d4176bc8c2aa', 'explanation', 4, '{"text":"### Traitement formel\n\nComparateur idéal : $u_s = V_H$ si $u_e > u_{\\text{ref}}$, $u_s = V_B$ sinon. Hystérésis (Schmitt) : deux seuils pour éviter les oscillations."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aea73549-3260-4efd-8af7-d4176bc8c2aa', 'prediction', 5, '{"question":"Un comparateur alimenté par une sinusoïde produit-il un signal carré ?","hint":"Deux niveaux de sortie.","explanation":"Oui : alternance entre $V_H$ et $V_B$ à chaque passage par le seuil."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aea73549-3260-4efd-8af7-d4176bc8c2aa', 'worked_example', 6, '{"title":"Comparateur + sinusoïde → carré","steps":["Entrée : $u_e = 5\\sin(2\\pi f t)$ V.","Seuil : $u_{\\text{ref}} = 0$ V.","Sortie : carré ±V_sat de fréquence $f$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aea73549-3260-4efd-8af7-d4176bc8c2aa', 'question', 7, '{"questionType":"true_false","question":"Un comparateur à hystérésis (Schmitt) possède deux seuils. Vrai ou faux ?","explanation":"Vrai : seuil haut et seuil bas pour la bascule.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aea73549-3260-4efd-8af7-d4176bc8c2aa', 'common_mistakes', 8, '{"mistakes":["Confondre comparateur et amplificateur linéaire.","Oublier le rôle de l''hystérésis contre le bruit.","Penser que la sortie est analogique continue."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aea73549-3260-4efd-8af7-d4176bc8c2aa', 'recognition_guide', 9, '{"recognition":"Montage comparateur, AOP en saturation, signal carré.","bacApplication":"Générateurs de clock, conversion forme d''onde, trigger."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aea73549-3260-4efd-8af7-d4176bc8c2aa', 'summary', 10, '{"points":["Comparateur → deux niveaux.","Entrée sinusoïdale → sortie carrée.","Schmitt : hystérésis."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'aea73549-3260-4efd-8af7-d4176bc8c2aa', 'checkpoint', 11, '{"questionType":"true_false","question":"Un signal carré est périodique et ne prend que deux valeurs.","explanation":"Vrai : définition d''un signal binaire alterné.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '56160227-5981-43a0-09b7-12d1b233e363', '57de47ca-8027-462e-fc9d-0251fc7762c7', 'multivibrateur-rampe', 'Multivibrateurs et signaux triangulaires', 'Génération de rampes et de triangles.', 2, false,
          'Générateur de rampes, oscilloscope en dents de scie/triangle.', 'Générateurs de formes d''onde, bases des convertisseurs.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '7217b0e2-f0d6-43b0-afcb-b044034898ab', '56160227-5981-43a0-09b7-12d1b233e363', 'comprendre-rampes', 'Comprendre la production de rampes par charge/décharge de C', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'fa22ab13-d0f8-4a16-6d41-c5b15066f180', '56160227-5981-43a0-09b7-12d1b233e363', 'generer-triangle', 'Relier comparateur et intégrateur pour un signal triangulaire', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'd0c4de26-4f42-4ed7-59d3-e287f0cf9467', '56160227-5981-43a0-09b7-12d1b233e363', 'cours-principal', 'Multivibrateurs et signaux triangulaires', 'Génération de rampes et de triangles.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'd0c4de26-4f42-4ed7-59d3-e287f0cf9467';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd0c4de26-4f42-4ed7-59d3-e287f0cf9467', 'heading', 1, '{"text":"Multivibrateurs et signaux triangulaires"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd0c4de26-4f42-4ed7-59d3-e287f0cf9467', 'explanation', 2, '{"text":"**Chapitre : PRODUCTION DE SIGNAUX NON SINUSOÏDAUX**\n\nUne **rampe** s''obtient en chargeant ou déchargeant un condensateur à ** courant constant** (ou via une source de courant). Un **multivibrateur** peut piloter cette charge pour produire des signaux triangulaires ou en dents de scie.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd0c4de26-4f42-4ed7-59d3-e287f0cf9467', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nCharge linéaire de C : $u_C(t) = (I/C) \\cdot t$ (rampe). Alternance charge/décharge → signal triangulaire."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd0c4de26-4f42-4ed7-59d3-e287f0cf9467', 'explanation', 4, '{"text":"### Traitement formel\n\nIntégrateur : sortie proportionnelle à $\\int u_e \\, dt$. Multivibrateur astable + intégrateur → triangle."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd0c4de26-4f42-4ed7-59d3-e287f0cf9467', 'prediction', 5, '{"question":"La tension aux bornes d''un condensateur chargé par un courant constant varie-t-elle linéairement ?","hint":"$i = C \\, du/dt$ constant.","explanation":"Oui : $u_C = (i/C) \\cdot t$, rampe linéaire."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd0c4de26-4f42-4ed7-59d3-e287f0cf9467', 'worked_example', 6, '{"title":"Rampe sur condensateur","steps":["Courant de charge $I = 1\\,\\text{mA}$, $C = 10\\,\\mu\\text{F}$.","$du/dt = I/C = 100\\,\\text{V/s}$.","En 10 ms : $\\Delta u = 1\\,\\text{V}$ (rampe linéaire)."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd0c4de26-4f42-4ed7-59d3-e287f0cf9467', 'question', 7, '{"questionType":"true_false","question":"Un signal triangulaire alterne rampe montante et rampe descendante. Vrai ou faux ?","explanation":"Vrai : forme caractéristique du triangle.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd0c4de26-4f42-4ed7-59d3-e287f0cf9467', 'common_mistakes', 8, '{"mistakes":["Confondre rampe et exponentielle (charge via R).","Oublier que le triangle nécessite charge ET décharge linéaires.","Utiliser $\\tau = RC$ pour une rampe à courant constant."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd0c4de26-4f42-4ed7-59d3-e287f0cf9467', 'recognition_guide', 9, '{"recognition":"Générateur de rampes, oscilloscope en dents de scie/triangle.","bacApplication":"Générateurs de formes d''onde, bases des convertisseurs."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd0c4de26-4f42-4ed7-59d3-e287f0cf9467', 'summary', 10, '{"points":["Courant constant + C → rampe.","Alternance → triangle.","Multivibrateur pilote la période."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd0c4de26-4f42-4ed7-59d3-e287f0cf9467', 'checkpoint', 11, '{"questionType":"true_false","question":"Une rampe linéaire correspond à une variation constante de u_C dans le temps.","explanation":"Vrai : $du/dt = \\text{cte}$.","answer":true}', false, 'approved'
            );
INSERT INTO chapters (id, subject_id, slug, name, description, sort_order, is_demo) VALUES (
      'a18401a8-4ab4-44e9-2ed8-5ae9c37bbdab', 'e5320f5e-2c82-41f0-9e9f-212a24eeb121', 'conversion-signaux', 'CONVERSION DE SIGNAUX', 'Conversion analogique-numérique et numérique-analogique : échantillonnage, quantification, CAN et CNA.', 9, false
    ) ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false;
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        'e254eb19-acec-4e64-87cd-e07496298fc7', 'a18401a8-4ab4-44e9-2ed8-5ae9c37bbdab', 'can-echantillonnage', 'CAN et échantillonnage', 'Numérisation d''un signal analogique.', 1, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'fb04c21a-d541-4d5c-8b39-006916c2b2f4', 'e254eb19-acec-4e64-87cd-e07496298fc7', 'echantillonnage-numerique', 'Échantillonnage numérique', 'Discrétisation temporelle du signal.', 1, false,
          'CAN, fréquence d''échantillonnage, aliasing, Shannon.', 'Numérisation audio, choix de $f_e$, chaîne de conversion.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '1bea939a-97d6-4ad1-374c-e0e243b1ab28', 'fb04c21a-d541-4d5c-8b39-006916c2b2f4', 'comprendre-echantillonnage', 'Comprendre l''échantillonnage périodique', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '2dda4df6-c7a1-42a6-f540-36b46c1f42b5', 'fb04c21a-d541-4d5c-8b39-006916c2b2f4', 'appliquer-shannon', 'Appliquer le théorème de Shannon', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'fa1c8876-6eee-446a-2b0b-1ec09798bd24', 'fb04c21a-d541-4d5c-8b39-006916c2b2f4', 'cours-principal', 'Échantillonnage numérique', 'Discrétisation temporelle du signal.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'fa1c8876-6eee-446a-2b0b-1ec09798bd24';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'fa1c8876-6eee-446a-2b0b-1ec09798bd24', 'heading', 1, '{"text":"Échantillonnage numérique"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'fa1c8876-6eee-446a-2b0b-1ec09798bd24', 'explanation', 2, '{"text":"**Chapitre : CONVERSION DE SIGNAUX**\n\nL''**échantillonnage** consiste à mesurer la valeur d''un signal analogique à intervalles réguliers $T_e = 1/f_e$, produisant une suite de valeurs discrètes.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'fa1c8876-6eee-446a-2b0b-1ec09798bd24', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nPlus $f_e$ est grande, plus la reproduction est fidèle. Si $f_e$ est trop faible, le signal reconstitué est déformé (repliement spectral)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'fa1c8876-6eee-446a-2b0b-1ec09798bd24', 'explanation', 4, '{"text":"### Traitement formel\n\nÉchantillons : $s(nT_e)$ avec $n \\in \\mathbb{N}$. Théorème de Shannon : $f_e > 2 f_{\\max}$ pour reconstruire sans perte (signal bande limitée)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'fa1c8876-6eee-446a-2b0b-1ec09798bd24', 'formula', 5, '{"text":"f_e > 2 f_{\\max} \\quad \\text{(Shannon)}","meaning":"Condition minimale d''échantillonnage.","variables":"$f_e$ (Hz) : fréquence d''échantillonnage ; $f_{\\max}$ : fréquence maximale du signal.","conditions":"Signal préalablement filtré (bande limitée).","manipulation":"Calculer $f_e$ minimale connaissant $f_{\\max}$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'fa1c8876-6eee-446a-2b0b-1ec09798bd24', 'prediction', 6, '{"question":"Signal audio limité à 20 kHz. Fréquence d''échantillonnage minimale théorique ?","hint":"$f_e > 2 \\times 20\\,\\text{kHz}$.","explanation":"$f_e > 40\\,\\text{kHz}$ ; en pratique 44,1 kHz (CD)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'fa1c8876-6eee-446a-2b0b-1ec09798bd24', 'worked_example', 7, '{"title":"Échantillonnage d''un signal 5 kHz","steps":["$f_{\\max} = 5\\,\\text{kHz}$.","Shannon : $f_e > 10\\,\\text{kHz}$.","Choisir $f_e = 12\\,\\text{kHz}$ ou plus en pratique."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'fa1c8876-6eee-446a-2b0b-1ec09798bd24', 'question', 8, '{"questionType":"true_false","question":"Le théorème de Shannon impose fe > 2 fmax. Vrai ou faux ?","explanation":"Vrai : condition de Nyquist-Shannon.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'fa1c8876-6eee-446a-2b0b-1ec09798bd24', 'common_mistakes', 9, '{"mistakes":["Confondre $f_e$ et $f_e/2$ (fréquence de Nyquist).","Oublier le filtre anti-repliement avant échantillonnage.","Penser que $f_e = 2 f_{\\max}$ suffit toujours en pratique."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'fa1c8876-6eee-446a-2b0b-1ec09798bd24', 'recognition_guide', 10, '{"recognition":"CAN, fréquence d''échantillonnage, aliasing, Shannon.","bacApplication":"Numérisation audio, choix de $f_e$, chaîne de conversion."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'fa1c8876-6eee-446a-2b0b-1ec09798bd24', 'summary', 11, '{"points":["Échantillons : $s(nT_e)$.","Shannon : $f_e > 2 f_{\\max}$.","Filtre anti-repliement nécessaire."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'fa1c8876-6eee-446a-2b0b-1ec09798bd24', 'checkpoint', 12, '{"questionType":"true_false","question":"L''échantillonnage transforme un signal continu en suite de valeurs discrètes.","explanation":"Vrai : discrétisation temporelle.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'b588d6cf-ff68-4b90-76bb-147f4a45f603', 'e254eb19-acec-4e64-87cd-e07496298fc7', 'quantification-resolution', 'Quantification et résolution', 'Discrétisation en amplitude et nombre de bits.', 2, false,
          'CAN n bits, résolution, pleine échelle, erreur de quantification.', 'Choix du CAN, qualité numérique, acquisition de données.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '678a0ed0-a486-40f4-2865-6033e34a984d', 'b588d6cf-ff68-4b90-76bb-147f4a45f603', 'calculer-resolution-can', 'Calculer la résolution d''un CAN', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'b9719c7f-9129-4562-b440-cb1ebc1e0170', 'b588d6cf-ff68-4b90-76bb-147f4a45f603', 'estimer-erreur-quantification', 'Estimer l''erreur de quantification', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '413f8c62-7ccd-4094-6d4a-65f77f7ff2a0', 'b588d6cf-ff68-4b90-76bb-147f4a45f603', 'cours-principal', 'Quantification et résolution', 'Discrétisation en amplitude et nombre de bits.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '413f8c62-7ccd-4094-6d4a-65f77f7ff2a0';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '413f8c62-7ccd-4094-6d4a-65f77f7ff2a0', 'heading', 1, '{"text":"Quantification et résolution"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '413f8c62-7ccd-4094-6d4a-65f77f7ff2a0', 'explanation', 2, '{"text":"**Chapitre : CONVERSION DE SIGNAUX**\n\nAprès échantillonnage, la **quantification** assigne à chaque échantillon la valeur discrète la plus proche. La **résolution** dépend du nombre de **bits** $n$ du CAN.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '413f8c62-7ccd-4094-6d4a-65f77f7ff2a0', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nPlus de bits → niveaux plus fins → meilleure fidélité. Erreur de quantification : écart entre valeur réelle et valeur codée."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '413f8c62-7ccd-4094-6d4a-65f77f7ff2a0', 'explanation', 4, '{"text":"### Traitement formel\n\nCAN $n$ bits : $2^n$ niveaux. Résolution : $\\Delta = V_{\\text{ref}} / 2^n$ (piste uniforme). Erreur max : $\\pm \\Delta/2$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '413f8c62-7ccd-4094-6d4a-65f77f7ff2a0', 'formula', 5, '{"text":"\\Delta = \\frac{V_{\\text{ref}}}{2^n}","meaning":"Pas de quantification (résolution).","variables":"$\\Delta$ (V) : pas ; $V_{\\text{ref}}$ : pleine échelle ; $n$ : nombre de bits.","conditions":"Quantification uniforme, CAN mid-tread ou mid-rise.","manipulation":"Calculer $n$ pour une précision donnée."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '413f8c62-7ccd-4094-6d4a-65f77f7ff2a0', 'prediction', 6, '{"question":"CAN 8 bits, $V_{\\text{ref}} = 5\\,\\text{V}$. Quel est le pas $\\Delta$ ?","hint":"$\\Delta = V_{\\text{ref}} / 256$.","explanation":"$\\Delta = 5/256 \\approx 19{,}5\\,\\text{mV}$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '413f8c62-7ccd-4094-6d4a-65f77f7ff2a0', 'worked_example', 7, '{"title":"CAN 12 bits, pleine échelle 3,3 V","steps":["$2^{12} = 4096$ niveaux.","$\\Delta = 3{,}3 / 4096 \\approx 0{,}806\\,\\text{mV}$.","Chaque bit supplémentaire divise $\\Delta$ par 2."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '413f8c62-7ccd-4094-6d4a-65f77f7ff2a0', 'question', 8, '{"questionType":"true_false","question":"Doubler le nombre de bits divise le pas de quantification par 2. Vrai ou faux ?","explanation":"Vrai : $\\Delta \\propto 1/2^n$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '413f8c62-7ccd-4094-6d4a-65f77f7ff2a0', 'common_mistakes', 9, '{"mistakes":["Confondre échantillonnage (temps) et quantification (amplitude).","Utiliser $2n$ au lieu de $2^n$.","Oublier que l''erreur max est $\\Delta/2$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '413f8c62-7ccd-4094-6d4a-65f77f7ff2a0', 'recognition_guide', 10, '{"recognition":"CAN n bits, résolution, pleine échelle, erreur de quantification.","bacApplication":"Choix du CAN, qualité numérique, acquisition de données."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '413f8c62-7ccd-4094-6d4a-65f77f7ff2a0', 'summary', 11, '{"points":["$n$ bits → $2^n$ niveaux.","$\\Delta = V_{\\text{ref}}/2^n$.","Erreur max ≈ $\\Delta/2$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '413f8c62-7ccd-4094-6d4a-65f77f7ff2a0', 'checkpoint', 12, '{"questionType":"true_false","question":"Un CAN 10 bits possède 1024 niveaux de quantification.","explanation":"Vrai : $2^{10} = 1024$.","answer":true}', false, 'approved'
            );
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        '3d94fc2a-4834-44dd-0108-ffc830205176', 'a18401a8-4ab4-44e9-2ed8-5ae9c37bbdab', 'cna-reconstitution', 'CNA et reconstitution', 'Conversion numérique vers analogique.', 2, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'd5884e59-4fd5-4f7f-b4d7-6f2815929a50', '3d94fc2a-4834-44dd-0108-ffc830205176', 'conversion-numerique-analogique', 'Conversion numérique → analogique (CNA)', 'Principe du convertisseur numérique-analogique.', 1, false,
          'CNA, mot binaire, tension de sortie, échelle.', 'Sortie analogique d''un microcontrôleur, synthèse de signaux.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'c109f505-d42d-46fc-73f7-57dae3328655', 'd5884e59-4fd5-4f7f-b4d7-6f2815929a50', 'comprendre-cna', 'Comprendre le fonctionnement d''un CNA', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '2d5fb531-ee34-47cb-f597-eb8c185a5918', 'd5884e59-4fd5-4f7f-b4d7-6f2815929a50', 'calculer-tension-cna', 'Calculer la tension de sortie d''un CNA', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'cc0ddeb0-aff4-4b47-7cf4-8be539f6e726', 'd5884e59-4fd5-4f7f-b4d7-6f2815929a50', 'cours-principal', 'Conversion numérique → analogique (CNA)', 'Principe du convertisseur numérique-analogique.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'cc0ddeb0-aff4-4b47-7cf4-8be539f6e726';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'cc0ddeb0-aff4-4b47-7cf4-8be539f6e726', 'heading', 1, '{"text":"Conversion numérique → analogique (CNA)"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'cc0ddeb0-aff4-4b47-7cf4-8be539f6e726', 'explanation', 2, '{"text":"**Chapitre : CONVERSION DE SIGNAUX**\n\nLe **CNA** transforme un **mot binaire** (code numérique) en une **tension ou courant analogique** proportionnel à la valeur du code.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'cc0ddeb0-aff4-4b47-7cf4-8be539f6e726', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nChaque bit contribue à une fraction de la tension de référence (échelle binaire). Somme pondérée → tension de sortie."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'cc0ddeb0-aff4-4b47-7cf4-8be539f6e726', 'explanation', 4, '{"text":"### Traitement formel\n\nCNA $n$ bits : $u_s = V_{\\text{ref}} \\times \\dfrac{N}{2^n}$ où $N$ est la valeur décimale du code ($0 \\leq N < 2^n$)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'cc0ddeb0-aff4-4b47-7cf4-8be539f6e726', 'formula', 5, '{"text":"u_s = V_{\\text{ref}} \\cdot \\frac{N}{2^n}","meaning":"Tension de sortie du CNA.","variables":"$N$ : code entier ; $n$ : résolution en bits.","conditions":"CNA idéal linéaire, $N$ sur $n$ bits.","manipulation":"Convertir un code binaire en tension."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'cc0ddeb0-aff4-4b47-7cf4-8be539f6e726', 'prediction', 6, '{"question":"CNA 8 bits, $V_{\\text{ref}} = 10\\,\\text{V}$, code $N = 128$. Quelle est $u_s$ ?","hint":"$u_s = V_{\\text{ref}} \\times N / 256$.","explanation":"$u_s = 10 \\times 128/256 = 5\\,\\text{V}$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'cc0ddeb0-aff4-4b47-7cf4-8be539f6e726', 'worked_example', 7, '{"title":"Code binaire → tension","steps":["Code : 1100₂ = 12₁₀, CNA 4 bits, $V_{\\text{ref}} = 5\\,\\text{V}$.","$u_s = 5 \\times 12/16 = 3{,}75\\,\\text{V}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'cc0ddeb0-aff4-4b47-7cf4-8be539f6e726', 'question', 8, '{"questionType":"true_false","question":"Le code numérique maximal d''un CNA n bits correspond à la pleine échelle. Vrai ou faux ?","explanation":"Vrai : $N = 2^n - 1$ → $u_s \\approx V_{\\text{ref}}$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'cc0ddeb0-aff4-4b47-7cf4-8be539f6e726', 'common_mistakes', 9, '{"mistakes":["Confondre CAN (A→N) et CNA (N→A).","Utiliser $N/2n$ au lieu de $N/2^n$.","Oublier que le code max est $2^n - 1$, pas $2^n$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'cc0ddeb0-aff4-4b47-7cf4-8be539f6e726', 'recognition_guide', 10, '{"recognition":"CNA, mot binaire, tension de sortie, échelle.","bacApplication":"Sortie analogique d''un microcontrôleur, synthèse de signaux."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'cc0ddeb0-aff4-4b47-7cf4-8be539f6e726', 'summary', 11, '{"points":["CNA : code → tension.","$u_s = V_{\\text{ref}} \\cdot N/2^n$.","Inverse du CAN."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'cc0ddeb0-aff4-4b47-7cf4-8be539f6e726', 'checkpoint', 12, '{"questionType":"true_false","question":"Un CNA produit une tension proportionnelle au code numérique d''entrée.","explanation":"Vrai : principe fondamental du CNA.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '4d104644-e701-4370-d9bb-1a6e1a145eb1', '3d94fc2a-4834-44dd-0108-ffc830205176', 'reconstitution-filtre', 'Reconstitution et filtre de lissage', 'Retour au signal analogique continu.', 2, false,
          'Chaîne complète A/N/D/A, filtre de lissage, paliers CNA.', 'Lecture audio numérique, sortie DAC, qualité de reconstitution.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'c720b1f6-9d94-41e1-430d-e3735685539d', '4d104644-e701-4370-d9bb-1a6e1a145eb1', 'comprendre-reconstitution', 'Comprendre la reconstitution par filtrage', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '144fc886-5345-4439-e957-832f2dafa97a', '4d104644-e701-4370-d9bb-1a6e1a145eb1', 'role-filtre-lissage', 'Expliquer le rôle du filtre de lissage après CNA', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'e62dcd1d-a97f-489c-fb96-96550cb611cd', '4d104644-e701-4370-d9bb-1a6e1a145eb1', 'cours-principal', 'Reconstitution et filtre de lissage', 'Retour au signal analogique continu.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'e62dcd1d-a97f-489c-fb96-96550cb611cd';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e62dcd1d-a97f-489c-fb96-96550cb611cd', 'heading', 1, '{"text":"Reconstitution et filtre de lissage"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e62dcd1d-a97f-489c-fb96-96550cb611cd', 'explanation', 2, '{"text":"**Chapitre : CONVERSION DE SIGNAUX**\n\nLa sortie d''un CNA est une suite de **paliers** (maintien entre échantillons). Un **filtre passe-bas de lissage** supprime les composantes d''échantillonnage pour retrouver un signal analogique lisse.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e62dcd1d-a97f-489c-fb96-96550cb611cd', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nSans filtre, le signal contient des « marches d''escalier ». Le filtre atténue les fréquences > $f_{\\max}$ et lisse la forme d''onde."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e62dcd1d-a97f-489c-fb96-96550cb611cd', 'explanation', 4, '{"text":"### Traitement formel\n\nReconstruction idéale : interpolation sinc. En pratique : filtre passe-bas de coupure légèrement au-dessus de $f_{\\max}$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e62dcd1d-a97f-489c-fb96-96550cb611cd', 'prediction', 5, '{"question":"Pourquoi place-t-on un filtre passe-bas après un CNA ?","hint":"Forme en escalier de la sortie.","explanation":"Pour lisser les paliers et éliminer les composantes haute fréquence liées à $f_e$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e62dcd1d-a97f-489c-fb96-96550cb611cd', 'worked_example', 6, '{"title":"Chaîne CAN → CNA","steps":["Signal analogique → CAN ($f_e$, $n$ bits) → traitement numérique.","CNA → signal en escalier.","Filtre passe-bas → signal analogique reconstitué."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e62dcd1d-a97f-489c-fb96-96550cb611cd', 'question', 7, '{"questionType":"true_false","question":"La reconstitution parfaite nécessite un filtre idéal passe-bas. Vrai ou faux ?","explanation":"Vrai : théoriquement, filtre sinc ; en pratique, filtre réel approché.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e62dcd1d-a97f-489c-fb96-96550cb611cd', 'common_mistakes', 8, '{"mistakes":["Penser que la sortie CNA est directement analogique lisse.","Oublier le filtre de lissage.","Confondre filtre anti-repliement (entrée CAN) et filtre de lissage (sortie CNA)."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e62dcd1d-a97f-489c-fb96-96550cb611cd', 'recognition_guide', 9, '{"recognition":"Chaîne complète A/N/D/A, filtre de lissage, paliers CNA.","bacApplication":"Lecture audio numérique, sortie DAC, qualité de reconstitution."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e62dcd1d-a97f-489c-fb96-96550cb611cd', 'summary', 10, '{"points":["CNA → paliers.","Filtre passe-bas → lissage.","Anti-repliement en entrée, lissage en sortie."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'e62dcd1d-a97f-489c-fb96-96550cb611cd', 'checkpoint', 11, '{"questionType":"true_false","question":"Le filtre de lissage est un passe-bas placé après le CNA.","explanation":"Vrai : atténue les composantes d''échantillonnage.","answer":true}', false, 'approved'
            );
INSERT INTO chapters (id, subject_id, slug, name, description, sort_order, is_demo) VALUES (
      '76ee6b40-a03d-463b-221f-cd7127649dff', 'e5320f5e-2c82-41f0-9e9f-212a24eeb121', 'ondes-mecaniques-progressives', 'ONDES MÉCANIQUES PROGRESSIVES', 'Ondes mécaniques progressives : célérité, longueur d''onde, ondes sonores et intensité.', 10, false
    ) ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false;
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        '04b9a99c-56b0-4266-d2ac-86b03e071a4b', '76ee6b40-a03d-463b-221f-cd7127649dff', 'caracteristiques-onde', 'Caractéristiques d''une onde', 'Longueur d''onde, période et célérité.', 1, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'd4287df2-4680-46db-e70e-8f22a2bb0ceb', '04b9a99c-56b0-4266-d2ac-86b03e071a4b', 'longueur-onde-celerite', 'Longueur d''onde, période et célérité', 'Relation fondamentale c = λf = λ/T.', 1, false,
          'Calcul de λ, f, c ; relation d''onde ; milieu de propagation.', 'Acoustique, ultrasons, mesure de distance par écho.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'baa73776-f544-4299-1179-0800660b903b', 'd4287df2-4680-46db-e70e-8f22a2bb0ceb', 'relier-lambda-f-c', 'Relier λ, f, T et c', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '03f2b1f2-6e42-4f37-de88-0a875965441e', 'd4287df2-4680-46db-e70e-8f22a2bb0ceb', 'calculer-celerite-onde', 'Calculer la célérité d''une onde', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '92f7e153-5d67-4c27-0400-648eb02c4a66', 'd4287df2-4680-46db-e70e-8f22a2bb0ceb', 'cours-principal', 'Longueur d''onde, période et célérité', 'Relation fondamentale c = λf = λ/T.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '92f7e153-5d67-4c27-0400-648eb02c4a66';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '92f7e153-5d67-4c27-0400-648eb02c4a66', 'heading', 1, '{"text":"Longueur d''onde, période et célérité"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '92f7e153-5d67-4c27-0400-648eb02c4a66', 'explanation', 2, '{"text":"**Chapitre : ONDES MÉCANIQUES PROGRESSIVES**\n\nUne **onde progressive** transporte une perturbation sans transport de matière. Elle se caractérise par sa **célérité** $c$, sa **longueur d''onde** $\\lambda$ et sa **période** $T$ (ou fréquence $f$).\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '92f7e153-5d67-4c27-0400-648eb02c4a66', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nPendant une période $T$, l''onde avance d''une longueur $\\lambda$. La célérité mesure la vitesse de propagation de la perturbation."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '92f7e153-5d67-4c27-0400-648eb02c4a66', 'explanation', 4, '{"text":"### Traitement formel\n\n$c = \\dfrac{\\lambda}{T} = \\lambda f$. Onde sinusoïdale : $y(x,t) = A \\cos(2\\pi(t/T - x/\\lambda))$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '92f7e153-5d67-4c27-0400-648eb02c4a66', 'formula', 5, '{"text":"c = \\lambda f = \\frac{\\lambda}{T}","meaning":"Relation fondamentale des ondes.","variables":"$c$ (m/s) ; $\\lambda$ (m) ; $f$ (Hz) ; $T$ (s).","conditions":"Milieu homogène, régime permanent.","manipulation":"Calculer $\\lambda$ connaissant $c$ et $f$, ou inversement."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '92f7e153-5d67-4c27-0400-648eb02c4a66', 'interactive_simulation', 6, '{"title":"Propagation d''une onde — λ, T et c","config":{"simType":"wave_propagation","controls":[{"key":"f","label":"f (Hz)","min":1,"max":1000,"step":1,"default":100},{"key":"c","label":"c (m/s)","min":100,"max":1500,"step":50,"default":340}]},"annotations":["Observe λ = c/f.","La perturbation se propage à la vitesse c."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '92f7e153-5d67-4c27-0400-648eb02c4a66', 'prediction', 7, '{"question":"Dans l''air, $c \\approx 340\\,\\text{m/s}$, $f = 170\\,\\text{Hz}$. Quelle est $\\lambda$ ?","hint":"$\\lambda = c/f$.","explanation":"$\\lambda = 340/170 = 2\\,\\text{m}$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '92f7e153-5d67-4c27-0400-648eb02c4a66', 'worked_example', 8, '{"title":"Onde sonore à 1 kHz dans l''air","steps":["$c = 340\\,\\text{m/s}$, $f = 1000\\,\\text{Hz}$.","$\\lambda = 340/1000 = 0{,}34\\,\\text{m} = 34\\,\\text{cm}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '92f7e153-5d67-4c27-0400-648eb02c4a66', 'question', 9, '{"questionType":"true_false","question":"Si f double à c constante, λ est divisée par 2. Vrai ou faux ?","explanation":"Vrai : $\\lambda = c/f$, inversement proportionnel à $f$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '92f7e153-5d67-4c27-0400-648eb02c4a66', 'common_mistakes', 10, '{"mistakes":["Confondre célérité de l''onde et vitesse des particules du milieu.","Utiliser $c = \\lambda T$ au lieu de $c = \\lambda/T$.","Oublier les unités SI."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '92f7e153-5d67-4c27-0400-648eb02c4a66', 'recognition_guide', 11, '{"recognition":"Calcul de λ, f, c ; relation d''onde ; milieu de propagation.","bacApplication":"Acoustique, ultrasons, mesure de distance par écho."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '92f7e153-5d67-4c27-0400-648eb02c4a66', 'summary', 12, '{"points":["$c = \\lambda f$.","Onde : transport d''énergie, pas de matière.","λ dépend du milieu et de f."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '92f7e153-5d67-4c27-0400-648eb02c4a66', 'checkpoint', 13, '{"questionType":"true_false","question":"La célérité d''une onde sonore dans l''air est d''environ 340 m/s.","explanation":"Vrai : ordre de grandeur à température ambiante.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'b4b4ca05-3c76-4105-3338-395465f55963', '04b9a99c-56b0-4266-d2ac-86b03e071a4b', 'onde-sinusoidale-progressive', 'Onde progressive sinusoïdale', 'Équation d''onde et double périodicité.', 2, false,
          'Équation d''onde, nombre d''onde, sens de propagation.', 'Modélisation d''ondes sonores et élastiques.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'bc325cda-ab15-456f-9123-9efa17699f83', 'b4b4ca05-3c76-4105-3338-395465f55963', 'ecrire-equation-onde', 'Écrire l''équation d''une onde progressive sinusoïdale', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '75fe7405-6f36-415b-89ed-aff60fc9be61', 'b4b4ca05-3c76-4105-3338-395465f55963', 'retard-spatial-temporel', 'Interpréter le retard spatial et temporel', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'd8ad722f-348c-4700-aa46-ce00754b6db2', 'b4b4ca05-3c76-4105-3338-395465f55963', 'cours-principal', 'Onde progressive sinusoïdale', 'Équation d''onde et double périodicité.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'd8ad722f-348c-4700-aa46-ce00754b6db2';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8ad722f-348c-4700-aa46-ce00754b6db2', 'heading', 1, '{"text":"Onde progressive sinusoïdale"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8ad722f-348c-4700-aa46-ce00754b6db2', 'explanation', 2, '{"text":"**Chapitre : ONDES MÉCANIQUES PROGRESSIVES**\n\nUne **onde sinusoïdale progressive** est périodique en **temps** (période $T$) et en **espace** (longueur d''onde $\\lambda$). Elle modélise une perturbation harmonique se propageant dans une direction.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8ad722f-348c-4700-aa46-ce00754b6db2', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nFixer $x$ : on observe une oscillation temporelle de période $T$. Fixer $t$ : on observe une variation spatiale de période $\\lambda$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8ad722f-348c-4700-aa46-ce00754b6db2', 'explanation', 4, '{"text":"### Traitement formel\n\n$y(x,t) = A \\cos(\\omega t - kx + \\varphi)$ avec $\\omega = 2\\pi f$, $k = 2\\pi/\\lambda$, $c = \\omega/k$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8ad722f-348c-4700-aa46-ce00754b6db2', 'formula', 5, '{"text":"y(x,t) = A \\cos(\\omega t - kx + \\varphi)","meaning":"Équation d''une onde progressive harmonique.","variables":"$A$ : amplitude ; $\\omega$ (rad/s) ; $k$ (rad/m) : nombre d''onde.","conditions":"Onde plane, milieu non dispersif.","manipulation":"Identifier $A$, $\\lambda$, $f$ à partir de l''équation."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8ad722f-348c-4700-aa46-ce00754b6db2', 'interactive_simulation', 6, '{"title":"Onde sinusoïdale — évolution spatiale et temporelle","config":{"simType":"wave_propagation","controls":[{"key":"A","label":"A (cm)","min":1,"max":10,"step":1,"default":5},{"key":"lambda","label":"λ (m)","min":0.5,"max":5,"step":0.5,"default":2}]},"annotations":["Fixe x : oscillation temporelle.","Fixe t : profil spatial."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8ad722f-348c-4700-aa46-ce00754b6db2', 'prediction', 7, '{"question":"Le signe « − » devant $kx$ dans $\\cos(\\omega t - kx)$ indique-t-il une propagation vers les x croissants ?","hint":"Phase constante qui avance.","explanation":"Oui : pour maintenir la phase, $x$ doit augmenter quand $t$ augmente."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8ad722f-348c-4700-aa46-ce00754b6db2', 'worked_example', 8, '{"title":"Équation $y = 0{,}02 \\cos(100\\pi t - 20\\pi x)$ (SI)","steps":["$\\omega = 100\\pi$ → $f = 50\\,\\text{Hz}$.","$k = 20\\pi$ → $\\lambda = 2\\pi/k = 0{,}1\\,\\text{m}$.","$c = \\omega/k = 5\\,\\text{m/s}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8ad722f-348c-4700-aa46-ce00754b6db2', 'question', 9, '{"questionType":"true_false","question":"Une onde progressive est périodique en espace et en temps. Vrai ou faux ?","explanation":"Vrai : double périodicité caractéristique.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8ad722f-348c-4700-aa46-ce00754b6db2', 'common_mistakes', 10, '{"mistakes":["Confondre $\\omega$ et $f$ (radian vs Hz).","Inverser le sens de propagation (signe de $kx$).","Oublier que $k = 2\\pi/\\lambda$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8ad722f-348c-4700-aa46-ce00754b6db2', 'recognition_guide', 11, '{"recognition":"Équation d''onde, nombre d''onde, sens de propagation.","bacApplication":"Modélisation d''ondes sonores et élastiques."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8ad722f-348c-4700-aa46-ce00754b6db2', 'summary', 12, '{"points":["$y = A\\cos(\\omega t - kx)$.","$c = \\omega/k = \\lambda f$.","Double périodicité T et λ."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd8ad722f-348c-4700-aa46-ce00754b6db2', 'checkpoint', 13, '{"questionType":"true_false","question":"Le nombre d''onde k vaut 2π/λ.","explanation":"Vrai : $k = 2\\pi/\\lambda$ (rad/m).","answer":true}', false, 'approved'
            );
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        'b2dd67d4-b84e-4cf1-5623-b51e59d7d110', '76ee6b40-a03d-463b-221f-cd7127649dff', 'ondes-sonores', 'Ondes sonores', 'Ondes longitudinales, intensité et niveau sonore.', 2, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'b2e407fb-b969-48e4-0a51-115929d0c772', 'b2dd67d4-b84e-4cf1-5623-b51e59d7d110', 'onde-longitudinale', 'Onde sonore longitudinale', 'Compression et dilatation du milieu.', 1, false,
          'Propagation du son, milieu nécessaire, type d''onde.', 'Acoustique, ultrasons, échographie.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '1324b487-4ebc-4330-bfb8-c6c4cbeaac8b', 'b2e407fb-b969-48e4-0a51-115929d0c772', 'distinguer-longitudinale-transversale', 'Distinguer onde longitudinale et transversale', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'b63be935-a491-4ffe-4978-ac5802e12b82', 'b2e407fb-b969-48e4-0a51-115929d0c772', 'decrire-propagation-son', 'Décrire la propagation du son dans un milieu', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '3eceaf8e-9126-46b6-33c4-7d6f142ff55e', 'b2e407fb-b969-48e4-0a51-115929d0c772', 'cours-principal', 'Onde sonore longitudinale', 'Compression et dilatation du milieu.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '3eceaf8e-9126-46b6-33c4-7d6f142ff55e';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3eceaf8e-9126-46b6-33c4-7d6f142ff55e', 'heading', 1, '{"text":"Onde sonore longitudinale"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3eceaf8e-9126-46b6-33c4-7d6f142ff55e', 'explanation', 2, '{"text":"**Chapitre : ONDES MÉCANIQUES PROGRESSIVES**\n\nLe **son** est une **onde mécanique longitudinale** : les particules du milieu oscillent **parallèlement** à la direction de propagation (zones de compression et de dilatation).\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3eceaf8e-9126-46b6-33c4-7d6f142ff55e', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nContrairement aux ondes transversales (corde, eau en surface), le son ne se propage pas dans le vide : il nécessite un milieu matériel (air, eau, solide)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3eceaf8e-9126-46b6-33c4-7d6f142ff55e', 'explanation', 4, '{"text":"### Traitement formel\n\nDans l''air : $c \\approx 340\\,\\text{m/s}$ à 20 °C. $c_{\\text{solide}} > c_{\\text{liquide}} > c_{\\text{gaz}}$ en général."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3eceaf8e-9126-46b6-33c4-7d6f142ff55e', 'prediction', 5, '{"question":"Le son peut-il se propager dans le vide ?","hint":"Onde mécanique.","explanation":"Non : il faut un milieu élastique pour transmettre la perturbation."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3eceaf8e-9126-46b6-33c4-7d6f142ff55e', 'worked_example', 6, '{"title":"Temps de parcours du son","steps":["Éclair puis tonnerre : $\\Delta t$ mesuré.","Distance $d = c \\cdot \\Delta t$ avec $c \\approx 340\\,\\text{m/s}$.","Ex. : $\\Delta t = 3\\,\\text{s}$ → $d \\approx 1\\,\\text{km}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3eceaf8e-9126-46b6-33c4-7d6f142ff55e', 'question', 7, '{"questionType":"true_false","question":"Une onde sonore est longitudinale. Vrai ou faux ?","explanation":"Vrai : vibrations parallèles à la propagation.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3eceaf8e-9126-46b6-33c4-7d6f142ff55e', 'common_mistakes', 8, '{"mistakes":["Penser que le son se propage dans le vide.","Confondre onde longitudinale et transversale.","Croire que les particules se déplacent sur de longues distances."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3eceaf8e-9126-46b6-33c4-7d6f142ff55e', 'recognition_guide', 9, '{"recognition":"Propagation du son, milieu nécessaire, type d''onde.","bacApplication":"Acoustique, ultrasons, échographie."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3eceaf8e-9126-46b6-33c4-7d6f142ff55e', 'summary', 10, '{"points":["Son = onde longitudinale.","Nécessite un milieu.","$c \\approx 340\\,\\text{m/s}$ dans l''air."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '3eceaf8e-9126-46b6-33c4-7d6f142ff55e', 'checkpoint', 11, '{"questionType":"true_false","question":"Dans une onde longitudinale, la vibration est parallèle à la direction de propagation.","explanation":"Vrai : définition de l''onde longitudinale.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '829b1686-4932-4d99-00eb-08b1b5fffe93', 'b2dd67d4-b84e-4cf1-5623-b51e59d7d110', 'intensite-niveau-sonore', 'Intensité sonore et niveau en dB', 'Puissance par unité de surface et échelle logarithmique.', 2, false,
          'Niveau sonore, dB, intensité, seuil d''audibilité.', 'Acoustique, protection auditive, mesure de bruit.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '64ecf727-b4a8-40be-b84d-7ea42644831a', '829b1686-4932-4d99-00eb-08b1b5fffe93', 'calculer-intensite', 'Calculer l''intensité sonore I = P/S', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '2e3aa874-9716-4390-ae0f-0e64e67eb560', '829b1686-4932-4d99-00eb-08b1b5fffe93', 'convertir-dB-sonore', 'Convertir entre intensité et niveau sonore L en dB', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'c8827af1-a67e-491f-01b2-8f5f08fbe8f5', '829b1686-4932-4d99-00eb-08b1b5fffe93', 'cours-principal', 'Intensité sonore et niveau en dB', 'Puissance par unité de surface et échelle logarithmique.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'c8827af1-a67e-491f-01b2-8f5f08fbe8f5';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8827af1-a67e-491f-01b2-8f5f08fbe8f5', 'heading', 1, '{"text":"Intensité sonore et niveau en dB"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8827af1-a67e-491f-01b2-8f5f08fbe8f5', 'explanation', 2, '{"text":"**Chapitre : ONDES MÉCANIQUES PROGRESSIVES**\n\nL''**intensité sonore** $I$ est la puissance acoustique par unité de surface ($\\text{W/m}^2$). Le **niveau sonore** $L$ en **décibels** compresse la large plage d''intensités perceptibles.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8827af1-a67e-491f-01b2-8f5f08fbe8f5', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nLe seuil d''audibilité $I_0 = 10^{-12}\\,\\text{W/m}^2$. Chaque augmentation de 10 dB correspond à une intensité multipliée par 10."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8827af1-a67e-491f-01b2-8f5f08fbe8f5', 'explanation', 4, '{"text":"### Traitement formel\n\n$I = P/S$. Niveau sonore : $L = 10 \\log_{10}(I/I_0)$ (dB)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8827af1-a67e-491f-01b2-8f5f08fbe8f5', 'formula', 5, '{"text":"L = 10 \\log_{10}\\left(\\frac{I}{I_0}\\right) \\quad ; \\quad I_0 = 10^{-12}\\,\\text{W/m}^2","meaning":"Niveau sonore en décibels.","variables":"$L$ (dB) ; $I$ ($\\text{W/m}^2$) ; $I_0$ : seuil d''audibilité.","conditions":"$I > 0$, champ acoustique.","manipulation":"$I = I_0 \\times 10^{L/10}$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8827af1-a67e-491f-01b2-8f5f08fbe8f5', 'interactive_simulation', 6, '{"title":"Atténuation de l''intensité sonore avec la distance","config":{"simType":"wave_propagation","controls":[{"key":"power","label":"P (W)","min":0.01,"max":10,"step":0.01,"default":1},{"key":"distance","label":"r (m)","min":1,"max":100,"step":1,"default":10}]},"annotations":["I diminue avec la distance (géométrie).","Compare les niveaux en dB."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8827af1-a67e-491f-01b2-8f5f08fbe8f5', 'prediction', 7, '{"question":"Si l''intensité est multipliée par 10, de combien de dB augmente le niveau sonore ?","hint":"$L = 10 \\log(I/I_0)$.","explanation":"De 10 dB : $\\Delta L = 10 \\log(10) = 10\\,\\text{dB}$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8827af1-a67e-491f-01b2-8f5f08fbe8f5', 'worked_example', 8, '{"title":"Niveau sonore d''une source","steps":["$I = 10^{-6}\\,\\text{W/m}^2$.","$L = 10 \\log(10^{-6}/10^{-12}) = 10 \\log(10^6) = 60\\,\\text{dB}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8827af1-a67e-491f-01b2-8f5f08fbe8f5', 'question', 9, '{"questionType":"true_false","question":"Le seuil d''audibilité correspond à I₀ = 10⁻¹² W/m². Vrai ou faux ?","explanation":"Vrai : référence standard en acoustique.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8827af1-a67e-491f-01b2-8f5f08fbe8f5', 'common_mistakes', 10, '{"mistakes":["Confondre L (dB) et I (W/m²).","Utiliser 20 log au lieu de 10 log pour l''intensité.","Oublier que +10 dB = intensité ×10."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8827af1-a67e-491f-01b2-8f5f08fbe8f5', 'recognition_guide', 11, '{"recognition":"Niveau sonore, dB, intensité, seuil d''audibilité.","bacApplication":"Acoustique, protection auditive, mesure de bruit."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8827af1-a67e-491f-01b2-8f5f08fbe8f5', 'summary', 12, '{"points":["$I = P/S$.","$L = 10 \\log(I/I_0)$.","+10 dB → I × 10."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c8827af1-a67e-491f-01b2-8f5f08fbe8f5', 'checkpoint', 13, '{"questionType":"true_false","question":"Le niveau sonore utilise une échelle logarithmique.","explanation":"Vrai : compression de la plage d''intensités.","answer":true}', false, 'approved'
            );
INSERT INTO chapters (id, subject_id, slug, name, description, sort_order, is_demo) VALUES (
      '046965d5-139d-4796-ef34-707ba5a1d115', 'e5320f5e-2c82-41f0-9e9f-212a24eeb121', 'interactions-onde-matiere', 'INTERACTIONS ONDE-MATIÈRE', 'Diffraction, effet Doppler et interférences : interactions entre ondes et matière.', 11, false
    ) ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false;
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        '6a0e2250-3dba-455a-e7cd-5c6e028e0621', '046965d5-139d-4796-ef34-707ba5a1d115', 'diffraction', 'Diffraction', 'Déviation d''une onde par une ouverture ou un obstacle.', 1, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '3d121493-02be-4861-3b09-174e2b6613a6', '6a0e2250-3dba-455a-e7cd-5c6e028e0621', 'ouverture-figure-diffraction', 'Ouverture et figure de diffraction', 'Diffraction par une fente ou un obstacle.', 1, false,
          'Fente, figure de diffraction, tache centrale, franges.', 'Diffraction laser, mesure de $\lambda$, résolution d''instruments.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'f6aa9dbc-d311-4296-8631-7f39e0b41967', '3d121493-02be-4861-3b09-174e2b6613a6', 'comprendre-diffraction', 'Comprendre le phénomène de diffraction', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '6510ae20-f485-4e1d-7e51-07d3989448e2', '3d121493-02be-4861-3b09-174e2b6613a6', 'condition-diffraction', 'Appliquer la condition de diffraction a ≈ λ', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '0269d9ea-fb97-4071-b563-534d471c39ce', '3d121493-02be-4861-3b09-174e2b6613a6', 'cours-principal', 'Ouverture et figure de diffraction', 'Diffraction par une fente ou un obstacle.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '0269d9ea-fb97-4071-b563-534d471c39ce';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0269d9ea-fb97-4071-b563-534d471c39ce', 'heading', 1, '{"text":"Ouverture et figure de diffraction"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0269d9ea-fb97-4071-b563-534d471c39ce', 'explanation', 2, '{"text":"**Chapitre : INTERACTIONS ONDE-MATIÈRE**\n\nLa **diffraction** se produit quand une onde rencontre une **ouverture** ou un **obstacle** de dimension comparable à la **longueur d''onde** $\\lambda$. L''onde se **déverse** au-delà de l''ouverture.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0269d9ea-fb97-4071-b563-534d471c39ce', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nSans diffraction (ouverture >> λ), l''onde se propage en ligne droite (optique géométrique). Avec diffraction (a ≈ λ), l''onde s''étale et forme une figure caractéristique."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0269d9ea-fb97-4071-b563-534d471c39ce', 'explanation', 4, '{"text":"### Traitement formel\n\nCondition de diffraction notable : $a \\lesssim \\lambda$ ou $a \\approx \\lambda$, où $a$ est la largeur de la fente."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0269d9ea-fb97-4071-b563-534d471c39ce', 'formula', 5, '{"text":"a \\approx \\lambda \\Rightarrow \\text{diffraction notable}","meaning":"Condition d''apparition significative de la diffraction.","variables":"$a$ (m) : largeur de l''ouverture ; $\\lambda$ (m) : longueur d''onde.","conditions":"Onde monochromatique, ouverture unique.","manipulation":"Prévoir si la diffraction est observable connaissant $a$ et $\\lambda$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0269d9ea-fb97-4071-b563-534d471c39ce', 'interactive_simulation', 6, '{"title":"Figure de diffraction par une fente","config":{"simType":"wave_propagation","controls":[{"key":"a","label":"a (mm)","min":0.1,"max":10,"step":0.1,"default":1},{"key":"lambda","label":"λ (nm)","min":400,"max":700,"step":10,"default":550}]},"annotations":["a ≈ λ : diffraction marquée.","Observe l''étalement du faisceau."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0269d9ea-fb97-4071-b563-534d471c39ce', 'prediction', 7, '{"question":"Fente de 0,5 mm, onde $\\lambda = 500\\,\\text{nm}$. La diffraction est-elle significative ?","hint":"Compare $a$ et $\\lambda$ (convertis en m).","explanation":"Oui : $a = 5 \\times 10^{-4}\\,\\text{m} \\gg \\lambda = 5 \\times 10^{-7}\\,\\text{m}$ mais pour la lumière, $a$ reste de l''ordre de quelques centaines de $\\lambda$ → diffraction observable."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0269d9ea-fb97-4071-b563-534d471c39ce', 'worked_example', 8, '{"title":"Diffraction de la lumière par une fente","steps":["Fente $a = 0{,}1\\,\\text{mm}$, $\\lambda = 600\\,\\text{nm}$.","$a \\approx 167 \\lambda$ : diffraction faible mais observable.","Figure : tache centrale brillante entourée de franges."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0269d9ea-fb97-4071-b563-534d471c39ce', 'question', 9, '{"questionType":"true_false","question":"La diffraction apparaît surtout quand la taille de l''ouverture est comparable à λ. Vrai ou faux ?","explanation":"Vrai : condition $a \\approx \\lambda$ ou $a < \\lambda$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0269d9ea-fb97-4071-b563-534d471c39ce', 'common_mistakes', 10, '{"mistakes":["Penser que la diffraction n''existe que pour la lumière.","Confondre diffraction et réflexion.","Oublier de comparer $a$ et $\\lambda$ dans les mêmes unités."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0269d9ea-fb97-4071-b563-534d471c39ce', 'recognition_guide', 11, '{"recognition":"Fente, figure de diffraction, tache centrale, franges.","bacApplication":"Diffraction laser, mesure de $\\lambda$, résolution d''instruments."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0269d9ea-fb97-4071-b563-534d471c39ce', 'summary', 12, '{"points":["Diffraction : ouverture ≈ λ.","Onde se déverse.","Figure de franges."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '0269d9ea-fb97-4071-b563-534d471c39ce', 'checkpoint', 13, '{"questionType":"true_false","question":"La diffraction est un phénomène ondulatoire général.","explanation":"Vrai : son, lumière, ondes à la surface de l''eau.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'ddc8f45c-c224-4d4e-0864-b009ea4756e2', '6a0e2250-3dba-455a-e7cd-5c6e028e0621', 'critere-resolution', 'Critère de résolution', 'Limite de résolution d''un instrument optique.', 2, false,
          'Pouvoir de résolution, Rayleigh, télescope, microscope.', 'Instruments optiques, limite de diffraction.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'e6796f46-6295-4f9d-cedc-fdbb268d29e9', 'ddc8f45c-c224-4d4e-0864-b009ea4756e2', 'appliquer-critere-rayleigh', 'Appliquer le critère de Rayleigh', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '629f14f1-098e-4495-2455-c16f66c16cce', 'ddc8f45c-c224-4d4e-0864-b009ea4756e2', 'relier-resolution-diametre', 'Relier pouvoir de résolution et diamètre d''ouverture', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '864e54c1-be1f-49dd-1c19-1d914ec7df0f', 'ddc8f45c-c224-4d4e-0864-b009ea4756e2', 'cours-principal', 'Critère de résolution', 'Limite de résolution d''un instrument optique.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '864e54c1-be1f-49dd-1c19-1d914ec7df0f';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '864e54c1-be1f-49dd-1c19-1d914ec7df0f', 'heading', 1, '{"text":"Critère de résolution"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '864e54c1-be1f-49dd-1c19-1d914ec7df0f', 'explanation', 2, '{"text":"**Chapitre : INTERACTIONS ONDE-MATIÈRE**\n\nLa diffraction **limite la résolution** d''un instrument : deux sources ponctuelles proches produisent des figures de diffraction qui se chevauchent. Le **critère de Rayleigh** définit la limite de séparation.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '864e54c1-be1f-49dd-1c19-1d914ec7df0f', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nPlus l''ouverture est grande, plus la diffraction est faible et meilleure est la résolution. Télescope : grand diamètre → meilleure résolution."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '864e54c1-be1f-49dd-1c19-1d914ec7df0f', 'explanation', 4, '{"text":"### Traitement formel\n\nCritère de Rayleigh : $\\theta_{\\min} \\approx 1{,}22 \\, \\lambda / D$, où $D$ est le diamètre de l''ouverture et $\\theta_{\\min}$ l''angle minimal résolvable."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '864e54c1-be1f-49dd-1c19-1d914ec7df0f', 'formula', 5, '{"text":"\\theta_{\\min} \\approx 1{,}22 \\frac{\\lambda}{D}","meaning":"Angle minimal de résolution (Rayleigh).","variables":"$\\theta_{\\min}$ (rad) ; $\\lambda$ (m) ; $D$ (m).","conditions":"Ouverture circulaire, lumière monochromatique.","manipulation":"Calculer la distance minimale de résolution $d = L \\theta_{\\min}$ à distance $L$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '864e54c1-be1f-49dd-1c19-1d914ec7df0f', 'prediction', 6, '{"question":"Doubler le diamètre D d''un télescope divise-t-il $\\theta_{\\min}$ par 2 ?","hint":"$\\theta_{\\min} \\propto 1/D$.","explanation":"Oui : meilleure résolution angulaire."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '864e54c1-be1f-49dd-1c19-1d914ec7df0f', 'worked_example', 7, '{"title":"Résolution d''un télescope","steps":["$D = 2\\,\\text{m}$, $\\lambda = 550\\,\\text{nm}$.","$\\theta_{\\min} \\approx 1{,}22 \\times 550 \\times 10^{-9} / 2 \\approx 3{,}4 \\times 10^{-7}\\,\\text{rad}$.","Environ 0,07 seconde d''arc."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '864e54c1-be1f-49dd-1c19-1d914ec7df0f', 'question', 8, '{"questionType":"true_false","question":"Un instrument avec une plus grande ouverture a une meilleure résolution. Vrai ou faux ?","explanation":"Vrai : $\\theta_{\\min} \\propto 1/D$.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '864e54c1-be1f-49dd-1c19-1d914ec7df0f', 'common_mistakes', 9, '{"mistakes":["Confondre grossissement et résolution.","Oublier le facteur 1,22 (ou 1,22 λ/D).","Penser que la résolution est illimitée."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '864e54c1-be1f-49dd-1c19-1d914ec7df0f', 'recognition_guide', 10, '{"recognition":"Pouvoir de résolution, Rayleigh, télescope, microscope.","bacApplication":"Instruments optiques, limite de diffraction."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '864e54c1-be1f-49dd-1c19-1d914ec7df0f', 'summary', 11, '{"points":["$\\theta_{\\min} \\approx 1{,}22 \\lambda/D$.","Grand D → bonne résolution.","Limite physique de l''instrument."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '864e54c1-be1f-49dd-1c19-1d914ec7df0f', 'checkpoint', 12, '{"questionType":"true_false","question":"Le critère de Rayleigh définit la limite de résolution due à la diffraction.","explanation":"Vrai : convention standard en optique.","answer":true}', false, 'approved'
            );
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        'd4b4ba5f-2799-466b-7449-5cbb6da3e238', '046965d5-139d-4796-ef34-707ba5a1d115', 'doppler-interferences', 'Effet Doppler et interférences', 'Décalage fréquentiel et superposition d''ondes.', 2, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '42ba4bc2-97c7-494b-e38b-2a15b798b477', 'd4b4ba5f-2799-466b-7449-5cbb6da3e238', 'effet-doppler', 'Effet Doppler', 'Changement de fréquence perçue en cas de mouvement relatif.', 1, false,
          'Sirène d''ambulance, radar, décalage de fréquence, mouvement relatif.', 'Radars, échographie Doppler, astronomie (redshift).', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '09b36bc7-013e-44e4-f302-be5519368d45', '42ba4bc2-97c7-494b-e38b-2a15b798b477', 'appliquer-doppler', 'Appliquer la formule de l''effet Doppler', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '25e61578-c2ce-42c8-0d53-9d7a5be97ce5', '42ba4bc2-97c7-494b-e38b-2a15b798b477', 'interpreter-decalage-f', 'Interpréter l''augmentation ou la diminution de la fréquence perçue', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '124d0288-7803-45a9-4995-4f3354dad74e', '42ba4bc2-97c7-494b-e38b-2a15b798b477', 'cours-principal', 'Effet Doppler', 'Changement de fréquence perçue en cas de mouvement relatif.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '124d0288-7803-45a9-4995-4f3354dad74e';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '124d0288-7803-45a9-4995-4f3354dad74e', 'heading', 1, '{"text":"Effet Doppler"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '124d0288-7803-45a9-4995-4f3354dad74e', 'explanation', 2, '{"text":"**Chapitre : INTERACTIONS ONDE-MATIÈRE**\n\nL''**effet Doppler** modifie la **fréquence perçue** d''une onde quand la source et/ou le récepteur sont en **mouvement relatif** l''un par rapport à l''autre.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '124d0288-7803-45a9-4995-4f3354dad74e', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nSource qui s''approche : fréquence perçue **plus haute** (son plus aigu). Source qui s''éloigne : fréquence **plus basse** (son plus grave)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '124d0288-7803-45a9-4995-4f3354dad74e', 'explanation', 4, '{"text":"### Traitement formel\n\nSource mobile, récepteur fixe (milieu immobile) : $f'' = f \\, c / (c \\mp v_s)$ (+ si éloignement, − si rapprochement). $v_s$ : vitesse de la source, $c$ : célérité."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '124d0288-7803-45a9-4995-4f3354dad74e', 'formula', 5, '{"text":"f'' = f \\frac{c}{c \\mp v_s}","meaning":"Fréquence perçue (source en mouvement).","variables":"$f''$ : fréquence perçue ; $f$ : fréquence émise ; $v_s$ : vitesse source.","conditions":"$v_s \\ll c$, mouvement radial.","manipulation":"Signe : rapprochement → dénominateur $c - v_s$ → $f'' > f$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '124d0288-7803-45a9-4995-4f3354dad74e', 'interactive_simulation', 6, '{"title":"Effet Doppler — source en mouvement","config":{"simType":"wave_propagation","controls":[{"key":"vs","label":"vₛ (m/s)","min":-50,"max":50,"step":5,"default":20},{"key":"f","label":"f (Hz)","min":100,"max":2000,"step":100,"default":500}]},"annotations":["Source qui approche : fréquence plus haute.","Observe le resserrement des fronts."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '124d0288-7803-45a9-4995-4f3354dad74e', 'prediction', 7, '{"question":"Une ambulance s''éloigne : la sirène semble-t-elle plus grave ou plus aiguë ?","hint":"Éloignement → $f'' < f$.","explanation":"Plus grave : la fréquence perçue diminue."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '124d0288-7803-45a9-4995-4f3354dad74e', 'worked_example', 8, '{"title":"Doppler : source à 30 m/s vers le récepteur","steps":["$f = 1000\\,\\text{Hz}$, $c = 340\\,\\text{m/s}$, $v_s = 30\\,\\text{m/s}$ (approche).","$f'' = 1000 \\times 340 / (340 - 30) \\approx 1097\\,\\text{Hz}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '124d0288-7803-45a9-4995-4f3354dad74e', 'question', 9, '{"questionType":"true_false","question":"L''effet Doppler concerne les ondes en général (son, lumière, radar). Vrai ou faux ?","explanation":"Vrai : phénomène universel des ondes.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '124d0288-7803-45a9-4995-4f3354dad74e', 'common_mistakes', 10, '{"mistakes":["Inverser le sens (approche vs éloignement).","Utiliser $v_s$ au lieu de $c$ dans la formule.","Oublier que le mouvement doit être radial pour la formule simple."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '124d0288-7803-45a9-4995-4f3354dad74e', 'recognition_guide', 11, '{"recognition":"Sirène d''ambulance, radar, décalage de fréquence, mouvement relatif.","bacApplication":"Radars, échographie Doppler, astronomie (redshift)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '124d0288-7803-45a9-4995-4f3354dad74e', 'summary', 12, '{"points":["Approche → $f'' > f$.","Éloignement → $f'' < f$.","Formule : $f'' = f \\, c/(c \\mp v_s)$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '124d0288-7803-45a9-4995-4f3354dad74e', 'checkpoint', 13, '{"questionType":"true_false","question":"Une source qui s''approche du récepteur produit une fréquence perçue plus élevée.","explanation":"Vrai : effet Doppler classique.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'c6bae3cd-8c79-4001-ca63-b9f8d4932eeb', 'd4b4ba5f-2799-466b-7449-5cbb6da3e238', 'interferences', 'Interférences constructives et destructives', 'Superposition de deux ondes cohérentes.', 2, false,
          'Fentes de Young, franges, figures d''interférences.', 'Mesure de $\lambda$, interférométrie, holographie.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '00ba633a-7723-4985-d37d-161ea3a360f0', 'c6bae3cd-8c79-4001-ca63-b9f8d4932eeb', 'condition-interference', 'Appliquer les conditions de path difference', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'cf717829-acda-4fbb-4712-ee28bf989186', 'c6bae3cd-8c79-4001-ca63-b9f8d4932eeb', 'distinguer-constructive-destructive', 'Distinguer interférence constructive et destructive', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '01da93a5-d2fe-4bdc-b493-08fa98c4ba0c', 'c6bae3cd-8c79-4001-ca63-b9f8d4932eeb', 'cours-principal', 'Interférences constructives et destructives', 'Superposition de deux ondes cohérentes.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '01da93a5-d2fe-4bdc-b493-08fa98c4ba0c';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '01da93a5-d2fe-4bdc-b493-08fa98c4ba0c', 'heading', 1, '{"text":"Interférences constructives et destructives"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '01da93a5-d2fe-4bdc-b493-08fa98c4ba0c', 'explanation', 2, '{"text":"**Chapitre : INTERACTIONS ONDE-MATIÈRE**\n\nQuand deux ondes **cohérentes** se **superposent**, elles **interfèrent** : l''amplitude résultante dépend de la **différence de marche** $\\delta$ entre les deux ondes.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '01da93a5-d2fe-4bdc-b493-08fa98c4ba0c', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nConstructive ($\\delta = k\\lambda$) : amplitudes s''additionnent → maximum. Destructive ($\\delta = (k + 1/2)\\lambda$) : amplitudes s''annulent → minimum."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '01da93a5-d2fe-4bdc-b493-08fa98c4ba0c', 'explanation', 4, '{"text":"### Traitement formel\n\nDifférence de marche : $\\delta = d_2 - d_1$. Constructive : $\\delta = k\\lambda$ ($k \\in \\mathbb{Z}$). Destructive : $\\delta = (k + 1/2)\\lambda$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '01da93a5-d2fe-4bdc-b493-08fa98c4ba0c', 'formula', 5, '{"text":"\\delta = k\\lambda \\Rightarrow \\text{constructive} \\quad ; \\quad \\delta = \\left(k+\\tfrac{1}{2}\\right)\\lambda \\Rightarrow \\text{destructive}","meaning":"Conditions d''interférences.","variables":"$\\delta$ (m) : différence de marche ; $\\lambda$ (m).","conditions":"Ondes cohérentes, même fréquence, superposition.","manipulation":"Calculer $\\delta$ à partir de la géométrie (fentes de Young, miroirs)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '01da93a5-d2fe-4bdc-b493-08fa98c4ba0c', 'interactive_simulation', 6, '{"title":"Interférences — franges claires et sombres","config":{"simType":"wave_propagation","controls":[{"key":"lambda","label":"λ (nm)","min":400,"max":700,"step":10,"default":550},{"key":"d","label":"d (mm)","min":0.1,"max":1,"step":0.1,"default":0.5}]},"annotations":["Franges claires : δ = kλ.","Franges sombres : δ = (k+½)λ."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '01da93a5-d2fe-4bdc-b493-08fa98c4ba0c', 'prediction', 7, '{"question":"Deux ondes de même fréquence arrivent en phase ($\\delta = 0$). L''interférence est-elle constructive ?","hint":"$\\delta = 0 = 0 \\cdot \\lambda$.","explanation":"Oui : amplitude maximale (constructive)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '01da93a5-d2fe-4bdc-b493-08fa98c4ba0c', 'worked_example', 8, '{"title":"Fentes de Young — frange centrale","steps":["Deux fentes cohérentes, $\\delta = 0$ au centre de l''écran.","Interférence **constructive** : frange **brillante** centrale.","Franges suivantes : $\\delta = \\lambda, 2\\lambda…$ → constructives."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '01da93a5-d2fe-4bdc-b493-08fa98c4ba0c', 'question', 9, '{"questionType":"true_false","question":"Une différence de marche δ = λ/2 produit une interférence destructive. Vrai ou faux ?","explanation":"Vrai : déphasage de $\\pi$, annulation.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '01da93a5-d2fe-4bdc-b493-08fa98c4ba0c', 'common_mistakes', 10, '{"mistakes":["Confondre constructive et destructive.","Oublier la cohérence (même fréquence, phase stable).","Utiliser $\\delta = k\\lambda/2$ sans distinguer pairs/impairs."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '01da93a5-d2fe-4bdc-b493-08fa98c4ba0c', 'recognition_guide', 11, '{"recognition":"Fentes de Young, franges, figures d''interférences.","bacApplication":"Mesure de $\\lambda$, interférométrie, holographie."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '01da93a5-d2fe-4bdc-b493-08fa98c4ba0c', 'summary', 12, '{"points":["$\\delta = k\\lambda$ → constructive.","$\\delta = (k+1/2)\\lambda$ → destructive.","Cohérence nécessaire."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '01da93a5-d2fe-4bdc-b493-08fa98c4ba0c', 'checkpoint', 13, '{"questionType":"true_false","question":"Les interférences résultent de la superposition de deux ondes.","explanation":"Vrai : principe de superposition.","answer":true}', false, 'approved'
            );
INSERT INTO chapters (id, subject_id, slug, name, description, sort_order, is_demo) VALUES (
      '25631889-e836-46a8-42ab-7c8a753baee1', 'e5320f5e-2c82-41f0-9e9f-212a24eeb121', 'transmission-signaux', 'GÉNÉRALITÉS SUR LA TRANSMISSION DES SIGNAUX', 'Transmission des signaux : atténuation, distorsion, lignes de transmission et débit.', 12, false
    ) ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false;
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        '3df969fb-e84b-452a-4b83-f44cd81896d5', '25631889-e836-46a8-42ab-7c8a753baee1', 'caracteristiques-ligne', 'Caractéristiques d''une ligne', 'Atténuation, distorsion et impédance caractéristique.', 1, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'b801327e-a884-488f-4883-8f180fbee91c', '3df969fb-e84b-452a-4b83-f44cd81896d5', 'attenuation-distorsion', 'Atténuation et distorsion', 'Affaiblissement et déformation du signal en transmission.', 1, false,
          'Pertes sur ligne, affaiblissement, déformation du signal.', 'Choix de câble, répéteurs, qualité de transmission.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'e19db187-dd02-4d26-b857-04ea58fc52a4', 'b801327e-a884-488f-4883-8f180fbee91c', 'comprendre-attenuation', 'Comprendre l''atténuation d''un signal sur une ligne', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'ae59a1dc-74e7-4702-7432-69e7374f2df0', 'b801327e-a884-488f-4883-8f180fbee91c', 'distinguer-attenuation-distorsion', 'Distinguer atténuation et distorsion', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '5c1f5dfb-fa37-48ef-d258-367061895b2d', 'b801327e-a884-488f-4883-8f180fbee91c', 'cours-principal', 'Atténuation et distorsion', 'Affaiblissement et déformation du signal en transmission.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '5c1f5dfb-fa37-48ef-d258-367061895b2d';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5c1f5dfb-fa37-48ef-d258-367061895b2d', 'heading', 1, '{"text":"Atténuation et distorsion"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5c1f5dfb-fa37-48ef-d258-367061895b2d', 'explanation', 2, '{"text":"**Chapitre : GÉNÉRALITÉS SUR LA TRANSMISSION DES SIGNAUX**\n\nLors de la **transmission** d''un signal sur une ligne ou un canal, le signal subit une **atténuation** (diminution d''amplitude) et éventuellement une **distorsion** (déformation de la forme d''onde).\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5c1f5dfb-fa37-48ef-d258-367061895b2d', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nAtténuation : pertes dans le milieu (résistance, radiation). Distorsion : différentes fréquences propagées différemment (dispersion, filtrage involontaire)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5c1f5dfb-fa37-48ef-d258-367061895b2d', 'explanation', 4, '{"text":"### Traitement formel\n\nAtténuation en dB : $A_{\\text{dB}} = 20 \\log(U_{\\text{sortie}}/U_{\\text{entrée}})$. Ligne sans distorsion : $v(t)_{\\text{sortie}} = k \\, v(t - \\tau)$ (retard pur)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5c1f5dfb-fa37-48ef-d258-367061895b2d', 'formula', 5, '{"text":"A_{\\text{dB}} = 20 \\log_{10}\\left(\\frac{U_s}{U_e}\\right)","meaning":"Atténuation en décibels.","variables":"$U_e$, $U_s$ : tensions entrée/sortie.","conditions":"Atténuation linéaire, mesure en tension.","manipulation":"Calculer $U_s$ connaissant l''atténuation en dB."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5c1f5dfb-fa37-48ef-d258-367061895b2d', 'prediction', 6, '{"question":"Une atténuation de -6 dB correspond-elle à une division de l''amplitude par 2 ?","hint":"$20 \\log(1/2) \\approx -6$ dB.","explanation":"Oui : $|U_s/U_e| = 1/2$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5c1f5dfb-fa37-48ef-d258-367061895b2d', 'worked_example', 7, '{"title":"Atténuation sur une ligne","steps":["$U_e = 1\\,\\text{V}$, atténuation $-20\\,\\text{dB}$.","$U_s/U_e = 10^{-20/20} = 0{,}1$.","$U_s = 0{,}1\\,\\text{V}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5c1f5dfb-fa37-48ef-d258-367061895b2d', 'question', 8, '{"questionType":"true_false","question":"La distorsion modifie la forme du signal, pas seulement son amplitude. Vrai ou faux ?","explanation":"Vrai : distorsion = déformation temporelle.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5c1f5dfb-fa37-48ef-d258-367061895b2d', 'common_mistakes', 9, '{"mistakes":["Confondre atténuation et distorsion.","Utiliser 10 log au lieu de 20 log pour une tension.","Penser qu''un câble idéal distord toujours."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5c1f5dfb-fa37-48ef-d258-367061895b2d', 'recognition_guide', 10, '{"recognition":"Pertes sur ligne, affaiblissement, déformation du signal.","bacApplication":"Choix de câble, répéteurs, qualité de transmission."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5c1f5dfb-fa37-48ef-d258-367061895b2d', 'summary', 11, '{"points":["Atténuation : amplitude ↓.","Distorsion : forme modifiée.","Ligne idéale : retard pur."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '5c1f5dfb-fa37-48ef-d258-367061895b2d', 'checkpoint', 12, '{"questionType":"true_false","question":"L''atténuation s''exprime souvent en décibels.","explanation":"Vrai : échelle logarithmique pratique.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'bce76bda-b016-4592-48ce-f6e9bd98d05c', '3df969fb-e84b-452a-4b83-f44cd81896d5', 'ligne-sans-distorsion', 'Ligne sans distorsion et impédance caractéristique', 'Conditions de transmission fidèle et Zc.', 2, false,
          'Câble coaxial, adaptation 50/75 Ω, réflexions.', 'Liaisons HF, réseaux, antennes.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'a7d993a3-f51d-4509-c209-22016d899a73', 'bce76bda-b016-4592-48ce-f6e9bd98d05c', 'definir-impedance-caracteristique', 'Définir l''impédance caractéristique Zc d''une ligne', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '4fedcd25-0043-477a-f3cb-e7012412d0f0', 'bce76bda-b016-4592-48ce-f6e9bd98d05c', 'comprendre-adaptation', 'Comprendre l''adaptation d''impédance', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '68b70fd0-dca0-415c-0a82-c892501cc0b6', 'bce76bda-b016-4592-48ce-f6e9bd98d05c', 'cours-principal', 'Ligne sans distorsion et impédance caractéristique', 'Conditions de transmission fidèle et Zc.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '68b70fd0-dca0-415c-0a82-c892501cc0b6';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '68b70fd0-dca0-415c-0a82-c892501cc0b6', 'heading', 1, '{"text":"Ligne sans distorsion et impédance caractéristique"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '68b70fd0-dca0-415c-0a82-c892501cc0b6', 'explanation', 2, '{"text":"**Chapitre : GÉNÉRALITÉS SUR LA TRANSMISSION DES SIGNAUX**\n\nUne **ligne de transmission** (câble coaxial, paire torsadée) possède une **impédance caractéristique** $Z_c$. Une **adaptation** ($Z_{\\text{charge}} = Z_c$) évite les réflexions.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '68b70fd0-dca0-415c-0a82-c892501cc0b6', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nSans adaptation, une partie du signal est réfléchie à l''extrémité de la ligne → écho, perte. Ligne adaptée : toute la puissance est transmise à la charge."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '68b70fd0-dca0-415c-0a82-c892501cc0b6', 'explanation', 4, '{"text":"### Traitement formel\n\nCoaxial typique : $Z_c = 50\\,\\Omega$ ou $75\\,\\Omega$. Condition de non-réflexion : $Z_L = Z_c$. Coefficient de réflexion $\\Gamma = (Z_L - Z_c)/(Z_L + Z_c)$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '68b70fd0-dca0-415c-0a82-c892501cc0b6', 'formula', 5, '{"text":"Z_L = Z_c \\Rightarrow \\Gamma = 0","meaning":"Adaptation d''impédance : pas de réflexion.","variables":"$Z_c$ : impédance caractéristique ; $Z_L$ : impédance de charge.","conditions":"Ligne uniforme, régime permanent.","manipulation":"Calculer $\\Gamma$ si $Z_L \\neq Z_c$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '68b70fd0-dca0-415c-0a82-c892501cc0b6', 'prediction', 6, '{"question":"Si $Z_L = Z_c$, le coefficient de réflexion vaut-il zéro ?","hint":"$\\Gamma = (Z_L - Z_c)/(Z_L + Z_c)$.","explanation":"Oui : pas de réflexion, transmission optimale."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '68b70fd0-dca0-415c-0a82-c892501cc0b6', 'worked_example', 7, '{"title":"Adaptation d''un câble 50 Ω","steps":["Câble coaxial $Z_c = 50\\,\\Omega$.","Charge $Z_L = 50\\,\\Omega$ → adapté.","Pas de réflexion, signal transmis intégralement (hors atténuation)."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '68b70fd0-dca0-415c-0a82-c892501cc0b6', 'question', 8, '{"questionType":"true_false","question":"L''impédance caractéristique d''un câble coaxial vidéo est souvent 75 Ω. Vrai ou faux ?","explanation":"Vrai : standard RF vidéo ; 50 Ω pour radio/TV numérique.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '68b70fd0-dca0-415c-0a82-c892501cc0b6', 'common_mistakes', 9, '{"mistakes":["Confondre $Z_c$ et la résistance du conducteur.","Oublier l''adaptation en bout de ligne.","Penser que toute ligne a $Z_c = 50\\,\\Omega$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '68b70fd0-dca0-415c-0a82-c892501cc0b6', 'recognition_guide', 10, '{"recognition":"Câble coaxial, adaptation 50/75 Ω, réflexions.","bacApplication":"Liaisons HF, réseaux, antennes."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '68b70fd0-dca0-415c-0a82-c892501cc0b6', 'summary', 11, '{"points":["$Z_c$ : propriété de la ligne.","$Z_L = Z_c$ → pas de réflexion.","Adaptation = transmission optimale."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '68b70fd0-dca0-415c-0a82-c892501cc0b6', 'checkpoint', 12, '{"questionType":"true_false","question":"Une mauvaise adaptation d''impédance provoque des réflexions du signal.","explanation":"Vrai : $\\Gamma \\neq 0$ si $Z_L \\neq Z_c$.","answer":true}', false, 'approved'
            );
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        'acf1ba1c-4f6a-4148-f782-ac26debde78d', '25631889-e836-46a8-42ab-7c8a753baee1', 'transmission-numerique', 'Transmission numérique', 'Débit, bande passante et fiabilité.', 2, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '531b9d67-0fc3-41a9-a9cf-78159187a645', 'acf1ba1c-4f6a-4148-f782-ac26debde78d', 'debit-bande-passante', 'Débit et bande passante', 'Relation entre débit de transmission et bande passante du canal.', 1, false,
          'Débit ADSL, modem, bande passante, capacité de canal.', 'Réseaux, télécommunications, choix de liaison.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '1077f6c9-8ef5-4539-f93b-14ada2f065db', '531b9d67-0fc3-41a9-a9cf-78159187a645', 'definir-debit', 'Définir le débit binaire et le débit utile', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'ebd30578-a32e-49f1-2023-723a9ba71ec6', '531b9d67-0fc3-41a9-a9cf-78159187a645', 'relier-debit-bande', 'Relier débit et bande passante du canal', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'd4c0f884-05a5-426d-56f0-6934cb14ddcc', '531b9d67-0fc3-41a9-a9cf-78159187a645', 'cours-principal', 'Débit et bande passante', 'Relation entre débit de transmission et bande passante du canal.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'd4c0f884-05a5-426d-56f0-6934cb14ddcc';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd4c0f884-05a5-426d-56f0-6934cb14ddcc', 'heading', 1, '{"text":"Débit et bande passante"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd4c0f884-05a5-426d-56f0-6934cb14ddcc', 'explanation', 2, '{"text":"**Chapitre : GÉNÉRALITÉS SUR LA TRANSMISSION DES SIGNAUX**\n\nLe **débit** (bit/s ou baud) mesure la quantité d''information transmise par unité de temps. La **bande passante** du canal limite le débit maximal utilisable.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd4c0f884-05a5-426d-56f0-6934cb14ddcc', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nCanal étroit (faible bande passante) → débit limité. Numérisation et codage permettent d''optimiser l''utilisation de la bande."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd4c0f884-05a5-426d-56f0-6934cb14ddcc', 'explanation', 4, '{"text":"### Traitement formel\n\nDébit binaire $D$ (bit/s). Théorème de Shannon (canal bruité) : $C_{\\max} = B \\log_2(1 + S/N)$ où $B$ est la bande passante et $S/N$ le rapport signal/bruit."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd4c0f884-05a5-426d-56f0-6934cb14ddcc', 'formula', 5, '{"text":"D \\leq B \\log_2(1 + S/N)","meaning":"Capacité maximale du canal (Shannon).","variables":"$D$ ou $C$ (bit/s) ; $B$ (Hz) ; $S/N$ sans dimension.","conditions":"Canal linéaire avec bruit additif gaussien (modèle simplifié).","manipulation":"Estimer le débit max connaissant $B$ et $S/N$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd4c0f884-05a5-426d-56f0-6934cb14ddcc', 'prediction', 6, '{"question":"Doubler la bande passante B double-t-il la capacité (à S/N fixe) ?","hint":"Relation linéaire simplifiée.","explanation":"Approximativement oui dans la formule de Shannon (proportionnel à B)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd4c0f884-05a5-426d-56f0-6934cb14ddcc', 'worked_example', 7, '{"title":"Débit et bande passante","steps":["Ligne téléphonique : $B \\approx 3{,}4\\,\\text{kHz}$.","Modem classique : débit limité par $B$ et le codage.","ADSL : séparation fréquences voix/données sur la bande."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd4c0f884-05a5-426d-56f0-6934cb14ddcc', 'question', 8, '{"questionType":"true_false","question":"Le débit binaire s''exprime en bit/s. Vrai ou faux ?","explanation":"Vrai : bits transmis par seconde.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd4c0f884-05a5-426d-56f0-6934cb14ddcc', 'common_mistakes', 9, '{"mistakes":["Confondre débit (bit/s) et bande passante (Hz).","Confondre bit et baud (symbole).","Penser que le débit est illimité."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd4c0f884-05a5-426d-56f0-6934cb14ddcc', 'recognition_guide', 10, '{"recognition":"Débit ADSL, modem, bande passante, capacité de canal.","bacApplication":"Réseaux, télécommunications, choix de liaison."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd4c0f884-05a5-426d-56f0-6934cb14ddcc', 'summary', 11, '{"points":["Débit en bit/s.","Bande passante limite D.","Shannon : capacité du canal."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'd4c0f884-05a5-426d-56f0-6934cb14ddcc', 'checkpoint', 12, '{"questionType":"true_false","question":"La bande passante d''un canal limite le débit de transmission.","explanation":"Vrai : contrainte fondamentale.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '08e78caa-8fc5-4e46-d7f7-9ae3933a98bb', 'acf1ba1c-4f6a-4148-f782-ac26debde78d', 'codes-detection-erreurs', 'Codes et détection d''erreurs', 'Fiabilisation de la transmission numérique.', 2, false,
          'Bit de parité, CRC, retransmission, redondance.', 'Protocoles réseau, mémoires, stockage.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'cee80f35-cdab-430f-58ce-9bb14677400b', '08e78caa-8fc5-4e46-d7f7-9ae3933a98bb', 'comprendre-parite', 'Comprendre le principe de la parité', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '73882c39-e6cc-41ac-a5d6-cb1194c59545', '08e78caa-8fc5-4e46-d7f7-9ae3933a98bb', 'role-codage', 'Expliquer le rôle du codage pour la fiabilité', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'dacb9a41-d272-4d96-cbcb-bfc61a68d830', '08e78caa-8fc5-4e46-d7f7-9ae3933a98bb', 'cours-principal', 'Codes et détection d''erreurs', 'Fiabilisation de la transmission numérique.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'dacb9a41-d272-4d96-cbcb-bfc61a68d830';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dacb9a41-d272-4d96-cbcb-bfc61a68d830', 'heading', 1, '{"text":"Codes et détection d''erreurs"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dacb9a41-d272-4d96-cbcb-bfc61a68d830', 'explanation', 2, '{"text":"**Chapitre : GÉNÉRALITÉS SUR LA TRANSMISSION DES SIGNAUX**\n\nLa transmission numérique est sensible au **bruit** et aux **erreurs**. Des **codes** (parité, CRC, codes correcteurs) permettent de **détecter** ou **corriger** les erreurs.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dacb9a41-d272-4d96-cbcb-bfc61a68d830', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nBit de parité : ajout d''un bit pour que le nombre de 1 soit pair (ou impair). Si une erreur survient, la parité est violée → erreur détectée."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dacb9a41-d272-4d96-cbcb-bfc61a68d830', 'explanation', 4, '{"text":"### Traitement formel\n\nParité paire : $\\sum b_i \\equiv 0 \\pmod{2}$. CRC : reste de division polynomiale, détection d''erreurs multiples."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dacb9a41-d272-4d96-cbcb-bfc61a68d830', 'prediction', 5, '{"question":"Un bit de parité peut-il corriger une erreur simple ?","hint":"Parité = détection.","explanation":"Non : il détecte une erreur impaire, mais ne localise ni ne corrige sans code supplémentaire."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dacb9a41-d272-4d96-cbcb-bfc61a68d830', 'worked_example', 6, '{"title":"Parité paire","steps":["Données : 1011 (trois 1, impair).","Bit de parité : 1 → 10111 (quatre 1, pair).","Erreur sur un bit → parité violée → retransmission."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dacb9a41-d272-4d96-cbcb-bfc61a68d830', 'question', 7, '{"questionType":"true_false","question":"Le codage de canal améliore la fiabilité de la transmission. Vrai ou faux ?","explanation":"Vrai : détection/correction d''erreurs.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dacb9a41-d272-4d96-cbcb-bfc61a68d830', 'common_mistakes', 8, '{"mistakes":["Confondre détection et correction.","Penser que la parité corrige toutes les erreurs.","Oublier le surcoût en bits (redondance)."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dacb9a41-d272-4d96-cbcb-bfc61a68d830', 'recognition_guide', 9, '{"recognition":"Bit de parité, CRC, retransmission, redondance.","bacApplication":"Protocoles réseau, mémoires, stockage."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dacb9a41-d272-4d96-cbcb-bfc61a68d830', 'summary', 10, '{"points":["Bruit → erreurs de bits.","Parité : détection simple.","Codes correcteurs : redondance."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'dacb9a41-d272-4d96-cbcb-bfc61a68d830', 'checkpoint', 11, '{"questionType":"true_false","question":"La redondance dans le codage permet de détecter ou corriger des erreurs.","explanation":"Vrai : principe de la théorie du codage.","answer":true}', false, 'approved'
            );
INSERT INTO chapters (id, subject_id, slug, name, description, sort_order, is_demo) VALUES (
      '328337d9-a154-4d55-c9e8-649c1ea29617', 'e5320f5e-2c82-41f0-9e9f-212a24eeb121', 'modulation-demodulation', 'MODULATION ET DÉMODULATION DES SIGNAUX', 'Modulation d''amplitude, spectre, détecteur d''enveloppe et démodulation synchrone.', 13, false
    ) ON CONFLICT (subject_id, slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, is_demo = false;
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        '3a98857e-fa6d-4d03-8511-acb8b76801a6', '328337d9-a154-4d55-c9e8-649c1ea29617', 'modulation-amplitude', 'Modulation d''amplitude', 'Porteuse, signal modulant et spectre AM.', 1, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'f968c59a-caa9-4843-93ff-dce670dca9dc', '3a98857e-fa6d-4d03-8511-acb8b76801a6', 'am-spectre', 'Modulation d''amplitude et spectre', 'Principe AM et bandes latérales.', 1, false,
          'Signal AM, porteuse, enveloppe, bandes latérales.', 'Radio AM, transmission longue distance.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'fe15f000-3d2b-4848-d24e-1bbd4c14f140', 'f968c59a-caa9-4843-93ff-dce670dca9dc', 'ecrire-signal-am', 'Écrire le signal modulé en amplitude', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '3da5de06-2fdd-48fc-64a7-3701ee913e6c', 'f968c59a-caa9-4843-93ff-dce670dca9dc', 'interpreter-spectre-am', 'Interpréter le spectre d''un signal AM', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '48f83c7b-c197-4d52-64cf-91f7462add58', 'f968c59a-caa9-4843-93ff-dce670dca9dc', 'cours-principal', 'Modulation d''amplitude et spectre', 'Principe AM et bandes latérales.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '48f83c7b-c197-4d52-64cf-91f7462add58';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '48f83c7b-c197-4d52-64cf-91f7462add58', 'heading', 1, '{"text":"Modulation d''amplitude et spectre"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '48f83c7b-c197-4d52-64cf-91f7462add58', 'explanation', 2, '{"text":"**Chapitre : MODULATION ET DÉMODULATION DES SIGNAUX**\n\nLa **modulation d''amplitude (AM)** fait varier l''**amplitude** d''une **porteuse** haute fréquence $f_p$ selon le **signal modulant** (information) basse fréquence.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '48f83c7b-c197-4d52-64cf-91f7462add58', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nLa porteuse « transporte » l''information sur une fréquence adaptée à la transmission (radio). Le signal modulant est encodé dans l''enveloppe de la porteuse."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '48f83c7b-c197-4d52-64cf-91f7462add58', 'explanation', 4, '{"text":"### Traitement formel\n\nAM : $s(t) = A_p [1 + m \\cos(2\\pi f_m t)] \\cos(2\\pi f_p t)$, avec $m$ indice de modulation ($0 < m \\leq 1$), $f_m$ fréquence modulante, $f_p$ porteuse."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '48f83c7b-c197-4d52-64cf-91f7462add58', 'formula', 5, '{"text":"s(t) = A_p [1 + m \\cos(2\\pi f_m t)] \\cos(2\\pi f_p t)","meaning":"Signal modulé en amplitude.","variables":"$m$ : indice de modulation ; $f_p$, $f_m$ (Hz).","conditions":"$m \\leq 1$ pour éviter la surmodulation.","manipulation":"Identifier $f_p$, $f_m$, $m$ dans un signal ou un spectre."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '48f83c7b-c197-4d52-64cf-91f7462add58', 'interactive_simulation', 6, '{"title":"Modulation d''amplitude — porteuse et enveloppe","config":{"simType":"modulation","controls":[{"key":"fp","label":"fp (kHz)","min":100,"max":1000,"step":50,"default":455},{"key":"fm","label":"fm (Hz)","min":100,"max":5000,"step":100,"default":1000},{"key":"m","label":"m","min":0.1,"max":1,"step":0.1,"default":0.8}]},"annotations":["Observe l''enveloppe = signal modulant.","Porteuse fp >> fm."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '48f83c7b-c197-4d52-64cf-91f7462add58', 'prediction', 7, '{"question":"Si $m > 1$, que se produit-il (surmodulation) ?","hint":"Enveloppe négative.","explanation":"L''enveloppe passe par zéro → distorsion, information perdue."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '48f83c7b-c197-4d52-64cf-91f7462add58', 'worked_example', 8, '{"title":"AM : fp = 500 kHz, fm = 5 kHz, m = 0,5","steps":["Spectre : composante porteuse à 500 kHz.","Bandes latérales à $f_p \\pm f_m$ : 495 kHz et 505 kHz.","Largeur de bande ≈ $2 f_m = 10\\,\\text{kHz}$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '48f83c7b-c197-4d52-64cf-91f7462add58', 'question', 9, '{"questionType":"true_false","question":"En AM, l''information est portée par l''enveloppe du signal. Vrai ou faux ?","explanation":"Vrai : principe de la modulation d''amplitude.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '48f83c7b-c197-4d52-64cf-91f7462add58', 'common_mistakes', 10, '{"mistakes":["Confondre AM et FM (fréquence).","Dépasser $m = 1$ (surmodulation).","Oublier les bandes latérales dans le spectre."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '48f83c7b-c197-4d52-64cf-91f7462add58', 'recognition_guide', 11, '{"recognition":"Signal AM, porteuse, enveloppe, bandes latérales.","bacApplication":"Radio AM, transmission longue distance."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '48f83c7b-c197-4d52-64cf-91f7462add58', 'summary', 12, '{"points":["AM : amplitude variable.","$s = A_p[1 + m\\cos(2\\pi f_m t)]\\cos(2\\pi f_p t)$.","Spectre : $f_p$, $f_p \\pm f_m$."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '48f83c7b-c197-4d52-64cf-91f7462add58', 'checkpoint', 13, '{"questionType":"true_false","question":"L''indice de modulation m doit rester ≤ 1 en AM.","explanation":"Vrai : éviter la surmodulation.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          'e5891499-4b77-479a-61de-e9bfcdda9c4e', '3a98857e-fa6d-4d03-8511-acb8b76801a6', 'modulation-double-bande', 'Modulation à double bande latérale', 'DSB et suppression de porteuse.', 2, false,
          'Spectre sans raie centrale, DSB, SSB.', 'Communications, économie de spectre et de puissance.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            'a0cee713-e5dd-4318-65f9-a67a049ec3fc', 'e5891499-4b77-479a-61de-e9bfcdda9c4e', 'distinguer-am-dsb', 'Distinguer AM et DSB-SC', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '5e24804b-869d-4309-243d-9483f062d607', 'e5891499-4b77-479a-61de-e9bfcdda9c4e', 'comprendre-economie-puissance', 'Comprendre l''intérêt de supprimer la porteuse', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '84c7595a-9550-4c61-81cc-320a49c6f048', 'e5891499-4b77-479a-61de-e9bfcdda9c4e', 'cours-principal', 'Modulation à double bande latérale', 'DSB et suppression de porteuse.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '84c7595a-9550-4c61-81cc-320a49c6f048';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '84c7595a-9550-4c61-81cc-320a49c6f048', 'heading', 1, '{"text":"Modulation à double bande latérale"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '84c7595a-9550-4c61-81cc-320a49c6f048', 'explanation', 2, '{"text":"**Chapitre : MODULATION ET DÉMODULATION DES SIGNAUX**\n\nEn **modulation à double bande latérale** (DSB), le signal s''écrit $s(t) = k \\, m(t) \\cos(2\\pi f_p t)$ : la **porteuse pure est supprimée**, seules les bandes latérales restent.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '84c7595a-9550-4c61-81cc-320a49c6f048', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nLa porteuse ne porte pas d''information mais consomme de la puissance. DSB-SC économise la puissance et nécessite une démodulation **synchrone**."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '84c7595a-9550-4c61-81cc-320a49c6f048', 'explanation', 4, '{"text":"### Traitement formel\n\nDSB-SC : $s(t) = A_m \\cos(2\\pi f_m t) \\cos(2\\pi f_p t)$. Spectre : $f_p - f_m$ et $f_p + f_m$ uniquement (pas de raie à $f_p$)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '84c7595a-9550-4c61-81cc-320a49c6f048', 'formula', 5, '{"text":"s(t) = m(t) \\cos(2\\pi f_p t)","meaning":"Modulation DSB avec signal modulant m(t).","variables":"$m(t)$ : signal modulant ; $f_p$ : fréquence porteuse.","conditions":"DSB-SC (suppression de porteuse).","manipulation":"Identifier les fréquences $f_p \\pm f_m$ dans le spectre."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '84c7595a-9550-4c61-81cc-320a49c6f048', 'interactive_simulation', 6, '{"title":"Spectre AM vs DSB-SC","config":{"simType":"modulation","controls":[{"key":"mode","label":"Mode (0=AM, 1=DSB)","min":0,"max":1,"step":1,"default":1},{"key":"fm","label":"fm (kHz)","min":1,"max":10,"step":1,"default":3}]},"annotations":["DSB : pas de raie à fp.","Deux bandes latérales seulement."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '84c7595a-9550-4c61-81cc-320a49c6f048', 'prediction', 7, '{"question":"En DSB-SC, la raie à la fréquence porteuse fp disparaît-elle ?","hint":"Suppression de porteuse.","explanation":"Oui : seules les bandes $f_p \\pm f_m$ subsistent."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '84c7595a-9550-4c61-81cc-320a49c6f048', 'worked_example', 8, '{"title":"DSB-SC : fm = 3 kHz, fp = 100 kHz","steps":["Spectre : raies à 97 kHz et 103 kHz.","Pas de composante à 100 kHz.","Démodulation : multiplication par $\\cos(2\\pi f_p t)$ + filtre passe-bas."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '84c7595a-9550-4c61-81cc-320a49c6f048', 'question', 9, '{"questionType":"true_false","question":"La DSB-SC nécessite une démodulation synchrone. Vrai ou faux ?","explanation":"Vrai : il faut recréer la porteuse en phase.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '84c7595a-9550-4c61-81cc-320a49c6f048', 'common_mistakes', 10, '{"mistakes":["Confondre AM avec porteuse et DSB-SC.","Penser qu''un détecteur d''enveloppe suffit pour DSB.","Oublier que DSB contient deux bandes latérales."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '84c7595a-9550-4c61-81cc-320a49c6f048', 'recognition_guide', 11, '{"recognition":"Spectre sans raie centrale, DSB, SSB.","bacApplication":"Communications, économie de spectre et de puissance."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '84c7595a-9550-4c61-81cc-320a49c6f048', 'summary', 12, '{"points":["DSB : $s = m(t)\\cos(2\\pi f_p t)$.","Pas de porteuse.","Démodulation synchrone."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '84c7595a-9550-4c61-81cc-320a49c6f048', 'checkpoint', 13, '{"questionType":"true_false","question":"La suppression de porteuse réduit la puissance transmise inutilement.","explanation":"Vrai : la porteuse ne porte pas d''information.","answer":true}', false, 'approved'
            );
INSERT INTO topics (id, chapter_id, slug, name, description, sort_order, is_demo) VALUES (
        '66af4adb-8d13-431c-3aa5-0cb9889f9d44', '328337d9-a154-4d55-c9e8-649c1ea29617', 'demodulation', 'Démodulation', 'Récupération du signal modulant.', 2, false
      ) ON CONFLICT (chapter_id, slug) DO UPDATE SET name = EXCLUDED.name, is_demo = false;
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '1f8e5fdb-a8e6-4476-75af-cd7c0d86e486', '66af4adb-8d13-431c-3aa5-0cb9889f9d44', 'detecteur-enveloppe', 'Détecteur d''enveloppe', 'Démodulation AM par redressement et filtrage.', 1, false,
          'Montage diode + RC, récepteur AM, redressement.', 'Récepteur radio AM, récupération audio.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '97a23901-0f3c-4217-9a0b-083418af7d0a', '1f8e5fdb-a8e6-4476-75af-cd7c0d86e486', 'analyser-detecteur-enveloppe', 'Analyser un détecteur d''enveloppe', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '1cf20237-b3eb-464b-9e4d-799e679203a6', '1f8e5fdb-a8e6-4476-75af-cd7c0d86e486', 'conditions-detecteur', 'Connaître les conditions de fonctionnement du détecteur', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            '984f21a2-02de-42f5-9ab1-27f3242a477e', '1f8e5fdb-a8e6-4476-75af-cd7c0d86e486', 'cours-principal', 'Détecteur d''enveloppe', 'Démodulation AM par redressement et filtrage.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = '984f21a2-02de-42f5-9ab1-27f3242a477e';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '984f21a2-02de-42f5-9ab1-27f3242a477e', 'heading', 1, '{"text":"Détecteur d''enveloppe"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '984f21a2-02de-42f5-9ab1-27f3242a477e', 'explanation', 2, '{"text":"**Chapitre : MODULATION ET DÉMODULATION DES SIGNAUX**\n\nLe **détecteur d''enveloppe** extrait le signal modulant d''un signal **AM** en **redressant** (diode) puis en **filtrant** (condensateur) pour suivre l''enveloppe.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '984f21a2-02de-42f5-9ab1-27f3242a477e', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nDiode : ne laisse passer qu''une demi-alternance. Condensateur : lisse les creux de la porteuse → récupère l''enveloppe $1 + m(t)$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '984f21a2-02de-42f5-9ab1-27f3242a477e', 'explanation', 4, '{"text":"### Traitement formel\n\nChaîne : signal AM → diode (redressement) → filtre RC passe-bas → signal $m(t)$ (après suppression du offset DC)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '984f21a2-02de-42f5-9ab1-27f3242a477e', 'interactive_simulation', 5, '{"title":"Détecteur d''enveloppe AM","config":{"simType":"modulation","controls":[{"key":"RC","label":"Constante RC (μs)","min":1,"max":100,"step":1,"default":10},{"key":"fp","label":"fp (kHz)","min":100,"max":1000,"step":50,"default":455}]},"annotations":["Redressement puis lissage.","RC adapté : fm << 1/(2πRC) << fp."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '984f21a2-02de-42f5-9ab1-27f3242a477e', 'prediction', 6, '{"question":"Le détecteur d''enveloppe fonctionne-t-il pour un signal DSB-SC ?","hint":"Enveloppe de DSB.","explanation":"Non : l''enveloppe de DSB ne reproduit pas correctement $m(t)$ sans porteuse."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '984f21a2-02de-42f5-9ab1-27f3242a477e', 'worked_example', 7, '{"title":"Détecteur d''enveloppe","steps":["Entrée : signal AM modulé.","Diode : demi-alternances de la porteuse.","C + R : filtre passe-bas → enveloppe → audio."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '984f21a2-02de-42f5-9ab1-27f3242a477e', 'question', 8, '{"questionType":"true_false","question":"Un détecteur d''enveloppe utilise une diode et un filtre RC. Vrai ou faux ?","explanation":"Vrai : redressement + lissage.","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '984f21a2-02de-42f5-9ab1-27f3242a477e', 'common_mistakes', 9, '{"mistakes":["Utiliser un détecteur d''enveloppe pour DSB-SC.","Constante RC trop grande (distorsion) ou trop petite (ripple).","Oublier le blocage DC du signal récupéré."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '984f21a2-02de-42f5-9ab1-27f3242a477e', 'recognition_guide', 10, '{"recognition":"Montage diode + RC, récepteur AM, redressement.","bacApplication":"Récepteur radio AM, récupération audio."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '984f21a2-02de-42f5-9ab1-27f3242a477e', 'summary', 11, '{"points":["Diode → redressement.","RC → enveloppe.","Valable pour AM avec porteuse."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              '984f21a2-02de-42f5-9ab1-27f3242a477e', 'checkpoint', 12, '{"questionType":"true_false","question":"Le détecteur d''enveloppe est adapté à la modulation AM.","explanation":"Vrai : récupère l''enveloppe du signal AM.","answer":true}', false, 'approved'
            );
INSERT INTO concepts (id, topic_id, slug, name, description, sort_order, is_demo, recognition_guide, bac_application, source_document, source_pages) VALUES (
          '202ff4ca-b064-4f3c-bbbd-9a3163231180', '66af4adb-8d13-431c-3aa5-0cb9889f9d44', 'demodulation-synchrone', 'Démodulation synchrone', 'Multiplication par la porteure reconstituée.', 2, false,
          'Multiplicateur, PLL, démodulateur cohérent, DSB-SC.', 'Récepteurs DSB, communications numériques, radiodiffusion.', NULL, NULL
        ) ON CONFLICT (topic_id, slug) DO UPDATE SET name = EXCLUDED.name, recognition_guide = EXCLUDED.recognition_guide, source_document = EXCLUDED.source_document, source_pages = EXCLUDED.source_pages, is_demo = false;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '46abf402-b069-4089-fbdc-036e2aebd393', '202ff4ca-b064-4f3c-bbbd-9a3163231180', 'comprendre-demod-synchrone', 'Comprendre la démodulation synchrone', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO skills (id, concept_id, slug, name, description, sort_order, is_demo) VALUES (
            '20b7956e-695a-49ba-426a-d69a6fe45223', '202ff4ca-b064-4f3c-bbbd-9a3163231180', 'multiplication-filtre-pb', 'Appliquer multiplication + filtre passe-bas', NULL, 0, false
          ) ON CONFLICT (concept_id, slug) DO NOTHING;
INSERT INTO lessons (id, concept_id, slug, title, summary, sort_order, estimated_minutes, is_demo, content_status, source_document, source_pages) VALUES (
            'c1d8ec5e-fd7f-46bf-d9f6-a62518877be9', '202ff4ca-b064-4f3c-bbbd-9a3163231180', 'cours-principal', 'Démodulation synchrone', 'Multiplication par la porteure reconstituée.', 1, 20, false, 'approved',
            NULL, NULL
          ) ON CONFLICT (concept_id, slug) DO UPDATE SET title = EXCLUDED.title, content_status = 'approved', is_demo = false;
DELETE FROM lesson_blocks WHERE lesson_id = 'c1d8ec5e-fd7f-46bf-d9f6-a62518877be9';
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c1d8ec5e-fd7f-46bf-d9f6-a62518877be9', 'heading', 1, '{"text":"Démodulation synchrone"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c1d8ec5e-fd7f-46bf-d9f6-a62518877be9', 'explanation', 2, '{"text":"**Chapitre : MODULATION ET DÉMODULATION DES SIGNAUX**\n\nLa **démodulation synchrone** (cohérente) multiplie le signal modulé par une **porteuse reconstituée** (même fréquence et phase), puis filtre passe-bas pour récupérer $m(t)$.\n\n*Explication BAC Master — contenu pédagogique de la plateforme.*"}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c1d8ec5e-fd7f-46bf-d9f6-a62518877be9', 'explanation', 3, '{"text":"### Comprendre l''idée\n\nProduit $\\cos(2\\pi f_p t) \\times m(t)\\cos(2\\pi f_p t) = m(t)\\cos^2(2\\pi f_p t) = \\frac{m(t)}{2}[1 + \\cos(4\\pi f_p t)]$. Filtre PB → $\\frac{m(t)}{2}$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c1d8ec5e-fd7f-46bf-d9f6-a62518877be9', 'explanation', 4, '{"text":"### Traitement formel\n\nDSB-SC : $s(t) \\times \\cos(2\\pi f_p t) \\xrightarrow{\\text{PB}} k \\, m(t)$. Nécessite synchronisation de phase (PLL)."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c1d8ec5e-fd7f-46bf-d9f6-a62518877be9', 'formula', 5, '{"text":"s(t) \\cdot \\cos(2\\pi f_p t) \\xrightarrow{\\text{filtre PB}} \\frac{m(t)}{2}","meaning":"Principe de la démodulation synchrone.","variables":"Filtre PB : coupure > $f_m$, << $f_p$.","conditions":"Porteure locale synchronisée en fréquence et phase.","manipulation":"Chaîne : modulateur → canal → démodulateur synchrone."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c1d8ec5e-fd7f-46bf-d9f6-a62518877be9', 'interactive_simulation', 6, '{"title":"Démodulation synchrone DSB-SC","config":{"simType":"modulation","controls":[{"key":"phase","label":"Déphasage (°)","min":0,"max":90,"step":5,"default":0},{"key":"fm","label":"fm (Hz)","min":300,"max":3400,"step":100,"default":1000}]},"annotations":["Phase = 0 : récupération optimale.","Déphasage → atténuation du signal."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c1d8ec5e-fd7f-46bf-d9f6-a62518877be9', 'prediction', 7, '{"question":"Un déphasage de 90° entre porteuses annule-t-il le signal démodulé ?","hint":"$\\cos(2\\pi f_p t + \\pi/2)$ orthogonale.","explanation":"Oui : produit nul en moyenne → pas de récupération de $m(t)$."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c1d8ec5e-fd7f-46bf-d9f6-a62518877be9', 'worked_example', 8, '{"title":"Démodulation DSB-SC","steps":["$s(t) = m(t)\\cos(2\\pi f_p t)$.","Multiplier par $\\cos(2\\pi f_p t)$ → terme $m(t)/2$ + terme HF.","Filtre PB (fc ≈ 4 kHz) → $m(t)/2$ récupéré."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c1d8ec5e-fd7f-46bf-d9f6-a62518877be9', 'question', 9, '{"questionType":"true_false","question":"La démodulation synchrone exige une porteuse locale en phase avec la porteuse reçue. Vrai ou faux ?","explanation":"Vrai : sensibilité à la phase (sinon atténuation).","answer":true}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c1d8ec5e-fd7f-46bf-d9f6-a62518877be9', 'common_mistakes', 10, '{"mistakes":["Oublier le filtre passe-bas après multiplication.","Penser que le détecteur d''enveloppe suffit pour DSB.","Négliger la synchronisation de phase."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c1d8ec5e-fd7f-46bf-d9f6-a62518877be9', 'recognition_guide', 11, '{"recognition":"Multiplicateur, PLL, démodulateur cohérent, DSB-SC.","bacApplication":"Récepteurs DSB, communications numériques, radiodiffusion."}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c1d8ec5e-fd7f-46bf-d9f6-a62518877be9', 'summary', 12, '{"points":["Multiplier par $\\cos(2\\pi f_p t)$.","Filtre PB → $m(t)$.","Synchronisation requise."]}', false, 'approved'
            );
INSERT INTO lesson_blocks (lesson_id, block_type, sort_order, data, is_demo, content_status) VALUES (
              'c1d8ec5e-fd7f-46bf-d9f6-a62518877be9', 'checkpoint', 13, '{"questionType":"true_false","question":"La démodulation synchrone convient à la DSB-SC.","explanation":"Vrai : méthode standard pour DSB sans porteuse.","answer":true}', false, 'approved'
            );
COMMIT;