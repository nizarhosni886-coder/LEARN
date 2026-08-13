import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, RefreshCw, ArrowRight, Clock, RotateCcw } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import { fetchMistakes, fetchExerciseById, fetchConceptById } from '@/lib/data';
import type { Mistake, Exercise, Concept } from '@/types';
import { LoadingState, ErrorState, EmptyState, PageHeader } from '@/components/ui/Feedback';
import { MathText } from '@/components/MathText';

export function MistakesPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const { user } = useAuth();
  const { t } = useI18n();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState<Mistake[]>([]);
  const [exercises, setExercises] = useState<Record<string, Exercise>>({});
  const [concepts, setConcepts] = useState<Record<string, Concept>>({});
  const [filter, setFilter] = useState<'unresolved' | 'resolved' | 'all'>('unresolved');

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const mists = await fetchMistakes(user.id);
        setMistakes(mists);

        const exMap: Record<string, Exercise> = {};
        const conMap: Record<string, Concept> = {};
        for (const m of mists) {
          if (!exMap[m.exercise_id]) {
            const ex = await fetchExerciseById(m.exercise_id);
            if (ex) exMap[m.exercise_id] = ex;
          }
          if (m.concept_id && !conMap[m.concept_id]) {
            const con = await fetchConceptById(m.concept_id);
            if (con) conMap[m.concept_id] = con;
          }
        }
        setExercises(exMap);
        setConcepts(conMap);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Erreur');
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  if (loading) return <LoadingState label={t('common.loading')} />;
  if (error) return <ErrorState message={error} />;

  const filtered = mistakes.filter((m) => {
    if (filter === 'unresolved') return !m.resolved;
    if (filter === 'resolved') return m.resolved;
    return true;
  });

  const categories = new Map<string, Mistake[]>();
  filtered.forEach((m) => {
    const cat = m.category;
    if (!categories.has(cat)) categories.set(cat, []);
    categories.get(cat)!.push(m);
  });

  const unresolvedCount = mistakes.filter((m) => !m.resolved).length;

  const filterLabels = {
    unresolved: t('mistakes.unresolved'),
    resolved: t('mistakes.resolved'),
    all: t('mistakes.all'),
  };

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={t('mistakes.title')}
        subtitle={t('mistakes.subtitle')}
        action={
          unresolvedCount > 0 ? (
            <button onClick={() => onNavigate('/practice?mode=weakness')} className="btn-primary">
              <RefreshCw className="w-4 h-4" /> {t('mistakes.practiceMistakes')}
            </button>
          ) : undefined
        }
      />

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="card p-4">
          <p className="text-2xl font-bold text-error-600 dark:text-error-400">{unresolvedCount}</p>
          <p className="text-xs text-content-muted">{t('mistakes.unresolved')}</p>
        </div>
        <div className="card p-4">
          <p className="text-2xl font-bold text-success-600 dark:text-success-400">{mistakes.filter((m) => m.resolved).length}</p>
          <p className="text-xs text-content-muted">{t('mistakes.resolved')}</p>
        </div>
        <div className="card p-4">
          <p className="text-2xl font-bold text-content">{categories.size}</p>
          <p className="text-xs text-content-muted">{t('mistakes.categories')}</p>
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        {(['unresolved', 'resolved', 'all'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              filter === f ? 'bg-primary-600 text-white' : 'bg-surface text-content-muted hover:bg-surface-hover border border-border'
            }`}
          >
            {filterLabels[f]}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<CheckCircle2 className="w-6 h-6" />}
          title={filter === 'unresolved' ? t('mistakes.noUnresolved') : t('mistakes.noMistakes')}
          description={filter === 'unresolved' ? t('mistakes.noUnresolvedDesc') : t('mistakes.noMistakesDesc')}
        />
      ) : (
        <div className="space-y-6">
          {Array.from(categories.entries()).map(([category, items]) => (
            <div key={category}>
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle className="w-4 h-4 text-error-500" />
                <h3 className="font-semibold text-content text-sm">{category}</h3>
                <span className="text-xs text-content-subtle">({items.length})</span>
              </div>
              <div className="space-y-2">
                {items.map((m) => {
                  const ex = exercises[m.exercise_id];
                  const con = m.concept_id ? concepts[m.concept_id] : null;
                  return (
                    <div key={m.id} className={`card p-4 ${m.resolved ? 'opacity-60' : ''}`}>
                      <div className="flex items-start gap-3">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${m.resolved ? 'bg-success-50 dark:bg-success-500/10 text-success-600 dark:text-success-400' : 'bg-error-50 dark:bg-error-500/10 text-error-600 dark:text-error-400'}`}>
                          {m.resolved ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-content"><MathText>{ex?.body ?? 'Exercice introuvable'}</MathText></p>
                          <div className="flex items-center gap-3 mt-2 text-xs text-content-subtle">
                            {con && <span>{con.name}</span>}
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {new Date(m.last_made_at).toLocaleDateString('fr-FR')}</span>
                            {m.attempt_count > 1 && <span>{m.attempt_count} tentatives</span>}
                          </div>
                        </div>
                        {!m.resolved && (
                          <div className="flex flex-col gap-1 flex-shrink-0">
                            <button
                              onClick={() => onNavigate(`/practice/session?mode=mistake-replay&mistake=${m.id}`)}
                              className="btn-primary text-xs"
                            >
                              <RotateCcw className="w-3.5 h-3.5" /> {t('mistakes.replay')}
                            </button>
                            {ex && m.concept_id && (
                              <button onClick={() => onNavigate(`/practice?mode=focus&concept=${m.concept_id}`)} className="btn-ghost text-xs">
                                {t('learn.practiceExercises')} <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
