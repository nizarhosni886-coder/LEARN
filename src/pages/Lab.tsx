import { useEffect, useState } from 'react';
import { Terminal, Globe, Code2, ArrowRight, LayoutTemplate } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import { fetchLabExercises } from '@/lib/data';
import { parseCodeExerciseConfig } from '@/lib/sandbox/types';
import type { Exercise } from '@/types';
import { LoadingState, ErrorState, EmptyState, PageHeader } from '@/components/ui/Feedback';
import { DifficultyDots } from '@/components/ui/Mastery';
import { MathText } from '@/components/MathText';

const ENV_ICONS = { python: Terminal, web: Globe, php: Code2, qt: LayoutTemplate };

export function LabPage({ onNavigate, conceptId }: { onNavigate: (p: string) => void; conceptId?: string }) {
  const { user } = useAuth();
  const { t } = useI18n();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [filter, setFilter] = useState<'all' | 'python' | 'web' | 'php' | 'qt'>('all');

  useEffect(() => {
    if (!user) return;
    fetchLabExercises(conceptId)
      .then(setExercises)
      .catch((e) => setError(e instanceof Error ? e.message : 'Erreur'))
      .finally(() => setLoading(false));
  }, [user, conceptId]);

  if (loading) return <LoadingState label={t('common.loading')} />;
  if (error) return <ErrorState message={error} />;

  const filtered = exercises.filter((ex) => {
    if (filter === 'all') return true;
    const cfg = parseCodeExerciseConfig(ex.config as Record<string, unknown>);
    return cfg.environment === filter;
  });

  const byEnv = filtered.reduce<Record<string, Exercise[]>>((acc, ex) => {
    const env = parseCodeExerciseConfig(ex.config as Record<string, unknown>).environment;
    if (!acc[env]) acc[env] = [];
    acc[env].push(ex);
    return acc;
  }, {});

  return (
    <div className="animate-fade-in">
      <PageHeader title={t('lab.title')} subtitle={t('lab.subtitle')} />

      {conceptId && (
        <div className="rounded-xl border border-primary-200 dark:border-primary-500/20 bg-primary-50/50 dark:bg-primary-500/10 px-4 py-3 mb-4 text-sm text-content-muted">
          {t('practice.focusConcept')} — {exercises.length} {t('lab.title').toLowerCase()}
          <button type="button" onClick={() => onNavigate('/lab')} className="ml-3 text-primary-600 underline text-xs">
            {t('common.exit')}
          </button>
        </div>
      )}

      <div className="rounded-xl border border-border bg-surface-muted/40 px-4 py-3 mb-6 text-sm text-content-muted">
        {t('lab.safetyNote')}
      </div>

      <div className="flex gap-2 mb-6 flex-wrap">
        {(['all', 'python', 'web', 'php', 'qt'] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium ${filter === f ? 'bg-primary-600 text-white' : 'bg-surface border border-border text-content-muted'}`}
          >
            {f === 'all' ? t('lab.filterAll') : f.toUpperCase()}
          </button>
        ))}
      </div>

      {exercises.length === 0 ? (
        <EmptyState
          title={t('lab.noExercises')}
          description={t('lab.noExercisesDesc')}
        />
      ) : (
        <div className="space-y-8">
          {Object.entries(byEnv).map(([env, items]) => {
            const Icon = ENV_ICONS[env as keyof typeof ENV_ICONS] ?? Terminal;
            return (
              <div key={env}>
                <div className="flex items-center gap-2 mb-3">
                  <Icon className="w-5 h-5 text-primary-500" />
                  <h2 className="font-semibold text-content">{env.toUpperCase()}</h2>
                  <span className="text-xs text-content-subtle">({items.length})</span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {items.map((ex) => (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => onNavigate(`/practice/session?mode=lab&exercise=${ex.id}`)}
                      className="card p-4 text-left hover:border-primary-300 dark:hover:border-primary-500/30 hover:shadow-md transition-all group"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="badge text-[10px]">{ex.question_type.replace(/_/g, ' ')}</span>
                        <DifficultyDots level={ex.difficulty} />
                      </div>
                      <p className="text-sm text-content line-clamp-2"><MathText>{ex.body}</MathText></p>
                      <ArrowRight className="w-4 h-4 text-content-subtle mt-3 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
