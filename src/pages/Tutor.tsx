import { useState, useRef, useEffect } from 'react';
import { Send, MessageSquareText, Sparkles, Bot, User } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import { PageHeader, EmptyState } from '@/components/ui/Feedback';
import { createAIProvider } from '@/lib/ai/provider';
import { MathText } from '@/components/MathText';
import {
  fetchConceptById, fetchConceptMastery, fetchMistakeById, fetchExerciseById,
} from '@/lib/data';
import { formatUserAnswer } from '@/lib/format-answer';
import type { TutorMessage, TutorContext } from '@/lib/ai/types';

const SUGGESTED_PROMPTS = [
  'Explique la règle de la chaîne',
  'Comment calculer une limite ?',
  'Différence entre vitesse et vitesse scalaire ?',
  'Aide-moi sur le mouvement parabolique',
  'Qu\'est-ce que la loi d\'Ohm ?',
];

export function TutorPage({
  onNavigate,
  conceptId,
  mistakeId,
}: {
  onNavigate: (p: string) => void;
  conceptId?: string;
  mistakeId?: string;
}) {
  const { user } = useAuth();
  const { t } = useI18n();
  const provider = createAIProvider();
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [context, setContext] = useState<TutorContext>({});
  const scrollRef = useRef<HTMLDivElement>(null);
  const booted = useRef(false);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, thinking]);

  useEffect(() => {
    if (!user || booted.current) return;
    booted.current = true;
    (async () => {
      const ctx: TutorContext = {};
      if (conceptId) {
        const [con, mastery] = await Promise.all([
          fetchConceptById(conceptId),
          fetchConceptMastery(user.id),
        ]);
        if (con) ctx.conceptName = con.name;
        const m = mastery.find((row) => row.concept_id === conceptId);
        if (m) ctx.masteryScore = m.mastery_score;
      }
      if (mistakeId) {
        const mistake = await fetchMistakeById(mistakeId);
        if (mistake) {
          const ex = await fetchExerciseById(mistake.exercise_id);
          ctx.recentMistake = `${ex?.body?.slice(0, 200) ?? 'Erreur'} — ${formatUserAnswer(mistake.user_answer)}`;
          if (ex) ctx.exerciseBody = ex.body;
        }
      }
      setContext(ctx);
      if (ctx.conceptName || ctx.recentMistake) {
        const intro = ctx.recentMistake
          ? `Je vois une erreur récente${ctx.conceptName ? ` sur « ${ctx.conceptName} »` : ''}. Décris ce que tu as essayé et où tu bloques.`
          : `Tu travailles sur « ${ctx.conceptName} »${ctx.masteryScore != null ? ` (maîtrise ${ctx.masteryScore}%)` : ''}. Quelle est ta question ?`;
        setMessages([{ role: 'assistant', content: intro }]);
      }
    })();
  }, [user, conceptId, mistakeId]);

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;
    const userMsg: TutorMessage = { role: 'user', content: text };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setThinking(true);
    try {
      const response = await provider.chat(nextMessages, context);
      setMessages((prev) => [...prev, { role: 'assistant', content: response }]);
    } catch {
      setMessages((prev) => [...prev, { role: 'assistant', content: 'Erreur de connexion au tuteur. Réessaie plus tard.' }]);
    } finally {
      setThinking(false);
    }
  };

  return (
    <div className="animate-fade-in flex flex-col h-[calc(100vh-8rem)] max-w-3xl mx-auto">
      <PageHeader title={t('tutor.title')} subtitle={t('tutor.subtitle')} />

      {(context.conceptName || context.recentMistake) && (
        <div className="rounded-xl bg-surface-muted border border-border px-4 py-2 mb-4 text-xs text-content-muted">
          {context.conceptName && <span className="font-medium text-content">{context.conceptName}</span>}
          {context.masteryScore != null && <span className="ml-2">· {context.masteryScore}%</span>}
          {context.recentMistake && (
            <p className="mt-1 line-clamp-2">{context.recentMistake}</p>
          )}
        </div>
      )}

      {!provider.isConfigured() && (
        <div className="rounded-xl bg-accent-50 dark:bg-accent-500/10 border border-accent-200 dark:border-accent-500/20 px-4 py-3 mb-4 text-sm text-content-muted">
          {t('tutor.notConfigured')}
        </div>
      )}

      <div ref={scrollRef} className="flex-1 overflow-y-auto card p-4 mb-4 space-y-4">
        {messages.length === 0 ? (
          <EmptyState
            icon={<MessageSquareText className="w-6 h-6" />}
            title={t('tutor.title')}
            description={t('tutor.whatDidYouTry')}
          />
        ) : (
          messages.map((msg, i) => (
            <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === 'user' ? 'bg-primary-100 dark:bg-primary-500/15 text-primary-600' : 'bg-secondary-100 dark:bg-secondary-500/15 text-secondary-600'}`}>
                {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className={`rounded-2xl px-4 py-3 max-w-[85%] text-sm ${msg.role === 'user' ? 'bg-primary-600 text-white' : 'bg-surface-muted text-content'}`}>
                <MathText className={msg.role === 'user' ? 'text-white [&_.katex]:text-white' : ''}>
                  {msg.content}
                </MathText>
              </div>
            </div>
          ))
        )}
        {thinking && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-secondary-100 flex items-center justify-center"><Sparkles className="w-4 h-4 animate-pulse" /></div>
            <div className="rounded-2xl px-4 py-3 bg-surface-muted text-sm text-content-muted">{t('tutor.thinking')}</div>
          </div>
        )}
      </div>

      {messages.length === 0 && (
        <div className="mb-4">
          <p className="text-xs text-content-subtle mb-2">{t('tutor.suggested')}</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_PROMPTS.map((p) => (
              <button key={p} onClick={() => sendMessage(p)} className="text-xs rounded-full border border-border px-3 py-1.5 hover:bg-surface-hover text-content-muted">{p}</button>
            ))}
          </div>
        </div>
      )}

      <form
        onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}
        className="flex gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t('tutor.placeholder')}
          className="input flex-1"
          disabled={thinking}
        />
        <button type="submit" disabled={thinking || !input.trim()} className="btn-primary px-4">
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
