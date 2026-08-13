import type { AIProvider, TutorContext, TutorMessage } from '@/lib/ai/types';

const TUTOR_SYSTEM = `Tu es un tuteur pédagogique pour le Baccalauréat Informatique en Tunisie.
Règles strictes:
- Ne prétends jamais citer des sujets officiels du BAC, des années d'examen ou des barèmes réels.
- Ne donne pas la réponse complète immédiatement.
- Commence par demander ce que l'élève a déjà essayé.
- Donne le plus petit indice utile, puis augmente l'aide progressivement.
- Explique les concepts clairement en français.
- Utilise des exemples génériques marqués comme exercices d'entraînement, pas comme sujets officiels.`;

function pickTopic(text: string): string | null {
  const q = text.toLowerCase();
  if (q.includes('dériv') || q.includes('deriv')) return 'derivatives';
  if (q.includes('limite') || q.includes('limit')) return 'limits';
  if (q.includes('projectile') || q.includes('trajectoire')) return 'projectile';
  if (q.includes('circuit') || q.includes('électri') || q.includes('ohm')) return 'circuits';
  if (q.includes('intégr') || q.includes('integr')) return 'integrals';
  if (q.includes('trig') || q.includes('sin') || q.includes('cos')) return 'trig';
  return null;
}

const RESPONSES: Record<string, (ctx?: TutorContext) => string> = {
  derivatives: () =>
    `Commençons par ta démarche : quelle règle as-tu appliquée (somme, produit, quotient, chaîne) ?\n\nRappel général : la dérivée mesure la variation instantanée. Pour une composée f(g(x)), on utilise la règle de la chaîne : (f∘g)'(x) = f'(g(x))·g'(x).\n\nEssaie d'identifier la fonction « intérieure » et « extérieure » dans ton exercice, puis réécris ta tentative.`,
  limits: () =>
    `Avant de calculer, dis-moi : as-tu substitué directement x ? Obtiens-tu une forme indéterminée (0/0, ∞/∞) ?\n\nIndice : factorise, rationalise, ou compare les termes dominants selon le cas. Montre-moi ta substitution initiale et on corrige ensemble.`,
  projectile: () =>
    `Quelles grandeurs connais-tu (vitesse initiale, angle, hauteur) ? As-tu séparé le mouvement horizontal et vertical ?\n\nIndice : v_x reste constant, v_y évolue avec g. La trajectoire est parabolique en l'absence de frottement. Écris tes équations horaires et indique ce que tu cherches (portée, hauteur max, temps de vol).`,
  circuits: () =>
    `Décris le circuit : série, parallèle, ou mixte ? Quelles valeurs de R, U, I sont données ?\n\nIndice : loi d'Ohm U = R·I. En série, les intensités s'additionnent aux bornes ; en parallèle, les tensions sont identiques. Quelle loi veux-tu appliquer en premier ?`,
  integrals: () =>
    `Quelle forme as-tu (polynôme, exponentielle, trigonométrique) ? As-tu une primitive immédiate ou un changement de variable ?\n\nMontre ta primitive proposée — on vérifiera en dérivant.`,
  trig: () =>
    `Quelle identité trigonométrique pourrais-tu utiliser ? As-tu essayé de tout exprimer en sin et cos ?\n\nIndice : sin²+cos²=1 et les formules d'addition sont souvent utiles au BAC. Quelle expression veux-tu simplifier ?`,
};

export class MockAIProvider implements AIProvider {
  isConfigured() {
    return false;
  }

  async chat(messages: TutorMessage[], context?: TutorContext): Promise<string> {
    const last = [...messages].reverse().find((m) => m.role === 'user');
    if (!last) return 'Pose-moi une question sur le programme (Math, Physique, TIC ou langues).';

    const topic = pickTopic(last.content);
    if (topic && RESPONSES[topic]) {
      let reply = RESPONSES[topic](context);
      if (context?.masteryScore != null && context.masteryScore < 50) {
        reply += `\n\n(Ta maîtrise sur ce concept est encore en construction — prends le temps de bien poser les étapes.)`;
      }
      return reply;
    }

    if (messages.filter((m) => m.role === 'user').length === 1) {
      return `${TUTOR_SYSTEM.split('\n')[0]}\n\nQu'as-tu déjà essayé pour résoudre : « ${last.content.slice(0, 120)} » ? Décris ta démarche, même incomplète.`;
    }

    return `Merci pour ta tentative. Peux-tu préciser quelle étape te bloque exactement ? Essaie de reformuler le problème avec tes propres mots ou indique le calcul intermédiaire qui te semble faux.`;
  }

  async generateHint(question: string): Promise<string> {
    const topic = pickTopic(question);
    if (topic && RESPONSES[topic]) return RESPONSES[topic]();
    return 'Identifie les données, ce qu\'on te demande, puis choisis la méthode adaptée (dérivation, factorisation, séparation des composantes…).';
  }

  async explainMistake(mistake: string, userAnswer: string, context?: TutorContext): Promise<string> {
    return `Erreur probable : ${mistake}.\n\nTa réponse : ${userAnswer}\n\n${context?.conceptName ? `Concept : ${context.conceptName}. ` : ''}Reprends depuis le début en vérifiant chaque règle appliquée. Quelle étape t'a mené à ce résultat ?`;
  }

  async generatePractice(conceptName: string, difficulty: number): Promise<string> {
    return `[Exercice d'entraînement démo — non officiel]\nConcept : ${conceptName}\nDifficulté : ${difficulty}/5\n\nPropose un exercice type sur ce concept et essaie de le résoudre. Je t'aiderai étape par étape.`;
  }
}

export class HttpAIProvider implements AIProvider {
  private url: string;
  private key: string;
  private model: string;

  constructor(url: string, key: string, model: string) {
    this.url = url;
    this.key = key;
    this.model = model;
  }

  isConfigured() {
    return Boolean(this.url && this.key);
  }

  async chat(messages: TutorMessage[], context?: TutorContext): Promise<string> {
    const systemContext = context
      ? `\nContexte élève: concept=${context.conceptName ?? '—'}, maîtrise=${context.masteryScore ?? '—'}%, erreur récente=${context.recentMistake ?? '—'}`
      : '';
    const res = await fetch(this.url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.key}`,
      },
      body: JSON.stringify({
        model: this.model,
        messages: [
          { role: 'system', content: TUTOR_SYSTEM + systemContext },
          ...messages.map((m) => ({ role: m.role, content: m.content })),
        ],
        temperature: 0.4,
      }),
    });
    if (!res.ok) throw new Error('AI API request failed');
    const data = (await res.json()) as { choices?: Array<{ message?: { content?: string } }> };
    return data.choices?.[0]?.message?.content ?? 'Je n\'ai pas pu générer de réponse.';
  }

  async generateHint(question: string, context?: TutorContext): Promise<string> {
    return this.chat(
      [{ role: 'user', content: `Donne un seul petit indice pour : ${question}` }],
      context,
    );
  }

  async explainMistake(mistake: string, userAnswer: string, context?: TutorContext): Promise<string> {
    return this.chat(
      [{ role: 'user', content: `Explique mon erreur "${mistake}" avec ma réponse "${userAnswer}" sans donner la solution complète.` }],
      context,
    );
  }

  async generatePractice(conceptName: string, difficulty: number): Promise<string> {
    return this.chat([
      { role: 'user', content: `Propose un exercice d'entraînement démo (non officiel) sur ${conceptName}, difficulté ${difficulty}/5.` },
    ]);
  }
}

export function createAIProvider(): AIProvider {
  const url = import.meta.env.VITE_AI_API_URL as string | undefined;
  const key = import.meta.env.VITE_AI_API_KEY as string | undefined;
  const model = (import.meta.env.VITE_AI_MODEL as string | undefined) ?? 'gpt-4o-mini';
  if (url && key) return new HttpAIProvider(url, key, model);
  return new MockAIProvider();
}
