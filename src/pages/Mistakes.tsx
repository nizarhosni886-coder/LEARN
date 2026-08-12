import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, RefreshCw, ArrowRight, Clock } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { fetchMistakes, fetchExerciseById, fetchConceptById } from '@/lib/data';
import type { Mistake, Exercise, Concept } from '@/types';
import { LoadingState, ErrorState, EmptyState, PageHeader } from '@/components/ui/Feedback';

export function MistakesPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const { user } = useAuth();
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
        setError(e instanceof Error ? e.message : 'Failed to load mistakes');
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  if (loading) return <LoadingState label="Loading your mistakes..." />;
  if (error) return <ErrorState message={error} />;

  const filtered = mistakes.filter((m) => {
    if (filter === 'unresolved') return !m.resolved;
    if (filter === 'resolved') return m.resolved;
    return true;
  });

  // Group by category
  const categories = new Map<string, Mistake[]>();
  filtered.forEach((m) => {
    const cat = m.category;
    if (!categories.has(cat)) categories.set(cat, []);
    categories.get(cat)!.push(m);
  });

  const unresolvedCount = mistakes.filter((m) => !m.resolved).length;

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="My Mistakes"
        subtitle="Track and learn from your errors."
        action={
          unresolvedCount > 0 ? (
            <button onClick={() => onNavigate('/practice?mode=weakness')} className="btn-primary">
              <RefreshCw className="w-4 h-4" /> Practice my mistakes
            </button>
          ) : undefined
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="card p-4">
          <p className="text-2xl font-bold text-error-600 dark:text-error-400">{unresolvedCount}</p>
          <p className="text-xs text-content-muted">Unresolved</p>
        </div>
        <div className="card p-4">
          <p className="text-2xl font-bold text-success-600 dark:text-success-400">{mistakes.filter((m) => m.resolved).length}</p>
          <p className="text-xs text-content-muted">Resolved</p>
        </div>
        <div className="card p-4">
          <p className="text-2xl font-bold text-content">{categories.size}</p>
          <p className="text-xs text-content-muted">Categories</p>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-4">
        {(['unresolved', 'resolved', 'all'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              filter === f ? 'bg-primary-600 text-white' : 'bg-surface text-content-muted hover:bg-surface-hover border border-border'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<CheckCircle2 className="w-6 h-6" />}
          title={filter === 'unresolved' ? 'No unresolved mistakes!' : 'No mistakes found'}
          description={filter === 'unresolved' ? 'Great work. Keep practicing to stay sharp.' : 'Mistakes will appear here when you answer incorrectly.'}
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
                          <p className="text-sm text-content">{ex?.body ?? 'Exercise not found'}</p>
                          <div className="flex items-center gap-3 mt-2 text-xs text-content-subtle">
                            {con && <span>{con.name}</span>}
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {new Date(m.last_made_at).toLocaleDateString()}</span>
                            {m.attempt_count > 1 && <span>{m.attempt_count} attempts</span>}
                          </div>
                        </div>
                        {!m.resolved && ex && (
                          <button onClick={() => onNavigate(`/practice?mode=focus&concept=${m.concept_id}`)} className="btn-ghost text-xs flex-shrink-0">
                            Practice <ArrowRight className="w-3.5 h-3.5" />
                          </button>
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
