import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, RefreshCw, ArrowRight, Clock, RotateCcw, BookOpen, GitBranch } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import {
  fetchMistakes, fetchExerciseById, fetchConceptById, fetchSubjects,
  fetchLatestAttemptForExercise, fetchLessonsByConcept, fetchLessonBlocks,
  fetchPrerequisiteConcepts, fetchConceptMastery,
} from '@/lib/data';
import { classifyAttempt } from '@/lib/diagnostics';
import { redirectToWeakestPrerequisite } from '@/lib/prerequisiteGraph';
import { formatUserAnswer } from '@/lib/format-answer';
import { sortInformatiqueTracks, getSubjectFamily } from '@/lib/subject-behavior';
import type { Mistake, Exercise, Concept, Subject } from '@/types';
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
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [lessonMistakes, setLessonMistakes] = useState<Record<string, string[]>>({});
  const [attemptLabels, setAttemptLabels] = useState<Record<string, string>>({});
  const [prereqTargets, setPrereqTargets] = useState<Record<string, string>>({});
  const [lessonLinks, setLessonLinks] = useState<Record<string, string>>({});
  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [filter, setFilter] = useState<'unresolved' | 'resolved' | 'all'>('unresolved');

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const [mists, subs, mastery] = await Promise.all([
          fetchMistakes(user.id, {
            subjectId: subjectFilter === 'all' ? undefined : subjectFilter,
          }),
          fetchSubjects(),
          fetchConceptMastery(user.id),
        ]);
        setSubjects(subs);
        setMistakes(mists);

        const exMap: Record<string, Exercise> = {};
        const conMap: Record<string, Concept> = {};
        const lblMap: Record<string, string> = {};
        const prereqMap: Record<string, string> = {};
        const lessonMap: Record<string, string> = {};
        const cmMap: Record<string, string[]> = {};

        for (const m of mists) {
          if (!exMap[m.exercise_id]) {
            const ex = await fetchExerciseById(m.exercise_id);
            if (ex) exMap[m.exercise_id] = ex;
          }
          if (m.concept_id && !conMap[m.concept_id]) {
            const con = await fetchConceptById(m.concept_id);
            if (con) conMap[m.concept_id] = con;
          }
          const attempt = await fetchLatestAttemptForExercise(user.id, m.exercise_id);
          if (attempt) {
            const label = classifyAttempt(attempt);
            lblMap[m.id] = t(`diagnostics.attemptLabel.${label}` as 'diagnostics.attemptLabel.careless_error');
          }
          if (m.concept_id && !prereqMap[m.id]) {
            const prereqs = await fetchPrerequisiteConcepts(m.concept_id);
            const target = redirectToWeakestPrerequisite(
              m.concept_id,
              prereqs.map((p) => p.id),
              mastery,
            );
            if (target !== m.concept_id) prereqMap[m.id] = target;
          }
          if (m.concept_id && !lessonMap[m.concept_id]) {
            const lessons = await fetchLessonsByConcept(m.concept_id);
            if (lessons[0]) lessonMap[m.concept_id] = lessons[0].id;
          }
          if (m.concept_id && !cmMap[m.concept_id]) {
            const lessons = await fetchLessonsByConcept(m.concept_id);
            if (lessons[0]) {
              const blocks = await fetchLessonBlocks(lessons[0].id);
              const cm = blocks.find((b) => b.block_type === 'common_mistakes');
              const list = (cm?.data?.mistakes as string[]) ?? [];
              if (list.length) cmMap[m.concept_id] = list;
            }
          }
        }
        setExercises(exMap);
        setConcepts(conMap);
        setAttemptLabels(lblMap);
        setPrereqTargets(prereqMap);
        setLessonLinks(lessonMap);
        setLessonMistakes(cmMap);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Erreur');
      } finally {
        setLoading(false);
      }
    })();
  }, [user, subjectFilter, t]);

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

  const subjectOptions = (() => {
    const stem = subjects.filter((s) => getSubjectFamily(s) === 'stem');
    const info = sortInformatiqueTracks(subjects.filter((s) => getSubjectFamily(s) === 'tic'));
    const lang = subjects.filter((s) => getSubjectFamily(s) === 'language');
    return [...stem, ...info, ...lang];
  })();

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

      {subjects.length > 0 && (
        <div className="mb-4">
          <label className="text-xs font-medium text-content-muted block mb-1.5">{t('exams.filterSubject')}</label>
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            className="input max-w-xs text-sm"
          >
            <option value="all">{t('exams.filterAll')}</option>
            {subjectOptions.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>
      )}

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
                  const lessonCm = m.concept_id ? lessonMistakes[m.concept_id]?.[0] : null;
                  const diagnosis = attemptLabels[m.id];
                  const prereqId = prereqTargets[m.id];
                  const lessonId = m.concept_id ? lessonLinks[m.concept_id] : null;
                  return (
                    <div key={m.id} className={`card p-4 ${m.resolved ? 'opacity-60' : ''}`}>
                      <div className="flex items-start gap-3">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${m.resolved ? 'bg-success-50 dark:bg-success-500/10 text-success-600 dark:text-success-400' : 'bg-error-50 dark:bg-error-500/10 text-error-600 dark:text-error-400'}`}>
                          {m.resolved ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-content"><MathText>{ex?.body ?? 'Exercice introuvable'}</MathText></p>
                          <div className="mt-2 rounded-lg bg-surface-muted px-3 py-2 text-xs">
                            <span className="font-medium text-content">{t('mistakes.yourAnswer')} : </span>
                            <span className="text-content-muted font-mono">{formatUserAnswer(m.user_answer)}</span>
                          </div>
                          {diagnosis && (
                            <p className="text-xs text-accent-600 dark:text-accent-400 mt-2">{t('mistakes.diagnosis')} : {diagnosis}</p>
                          )}
                          {lessonCm && (
                            <p className="text-xs text-content-muted mt-2">
                              <span className="font-medium">{t('mistakes.commonMistakeFromLesson')} : </span>
                              {lessonCm}
                            </p>
                          )}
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
                            {prereqId && (
                              <button
                                onClick={() => onNavigate(`/practice/session?mode=focus&concept=${prereqId}`)}
                                className="btn-secondary text-xs"
                              >
                                <GitBranch className="w-3.5 h-3.5" /> {t('mistakes.easierPrerequisite')}
                              </button>
                            )}
                            {lessonId && (
                              <button
                                onClick={() => onNavigate(`/learn/lesson/${lessonId}`)}
                                className="btn-ghost text-xs"
                              >
                                <BookOpen className="w-3.5 h-3.5" /> {t('mistakes.openLesson')}
                              </button>
                            )}
                            {ex && m.concept_id && (
                              <button onClick={() => onNavigate(`/practice/session?mode=focus&concept=${m.concept_id}`)} className="btn-ghost text-xs">
                                {t('learn.practiceExercises')} <ArrowRight className="w-3.5 h-3.5" />
                              </button>
                            )}
                            <button
                              onClick={() => onNavigate(`/tutor?concept=${m.concept_id ?? ''}&mistake=${m.id}`)}
                              className="btn-ghost text-xs"
                            >
                              {t('nav.tutor')}
                            </button>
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
