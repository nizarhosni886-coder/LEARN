import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Award, Target, RefreshCw, Pencil, CheckCircle2, X, GitBranch, Play, RotateCcw, AlertTriangle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import {
  fetchSubjects, fetchLessonProgress, fetchConceptMastery,
  fetchMistakes, fetchRecentAttempts, fetchAchievements, fetchStudyLog, computeStreak,
  fetchLessonById, fetchReviewItems, fetchExamSets, fetchConceptPrerequisites,
} from '@/lib/data';
import { fetchConceptTree, buildConceptMaps, subjectMasteryStats } from '@/lib/conceptTree';
import { generateTodayPlan, generateNextBestAction } from '@/lib/recommendations';
import type { Subject, LessonProgress, ConceptMastery, Mistake, ExerciseAttempt, Achievement, Lesson, Concept } from '@/types';
import { ProgressRing, StatPill, masteryLabel } from '@/components/ui/Mastery';
import { EmptyState, LoadingState, ErrorState } from '@/components/ui/Feedback';

export function DashboardPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const { user, profile } = useAuth();
  const { t } = useI18n();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [streak, setStreak] = useState({ current: 0, longest: 0, totalQuestions: 0, totalTime: 0 });
  const [mastery, setMastery] = useState<ConceptMastery[]>([]);
  const [mistakes, setMistakes] = useState<Mistake[]>([]);
  const [recentAttempts, setRecentAttempts] = useState<ExerciseAttempt[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [lastLesson, setLastLesson] = useState<Lesson | null>(null);
  const [lastLessonConcept, setLastLessonConcept] = useState<Concept | null>(null);
  const [lastLessonBlock, setLastLessonBlock] = useState(0);
  const [lessonProgress, setLessonProgress] = useState<LessonProgress[]>([]);
  const [conceptNames, setConceptNames] = useState<Record<string, string>>({});
  const [conceptSubjects, setConceptSubjects] = useState<Record<string, string>>({});
  const [subjectConcepts, setSubjectConcepts] = useState<Record<string, string[]>>({});
  const [subjectNames, setSubjectNames] = useState<Record<string, string>>({});
  const [reviewItems, setReviewItems] = useState<Awaited<ReturnType<typeof fetchReviewItems>>>([]);
  const [exams, setExams] = useState<Awaited<ReturnType<typeof fetchExamSets>>>([]);
  const [conceptPrerequisites, setConceptPrerequisites] = useState<Awaited<ReturnType<typeof fetchConceptPrerequisites>>>([]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const tree = await fetchConceptTree();
        const maps = buildConceptMaps(tree);
        setConceptNames(maps.conceptNames);
        setConceptSubjects(maps.conceptSubjects);
        setSubjectConcepts(maps.subjectConcepts);

        const [subs, progress, mast, mists, attempts, achs, logs, reviews, examList, prereqEdges] = await Promise.all([
          fetchSubjects(),
          fetchLessonProgress(user.id),
          fetchConceptMastery(user.id),
          fetchMistakes(user.id),
          fetchRecentAttempts(user.id, 10),
          fetchAchievements(user.id),
          fetchStudyLog(user.id, 60),
          fetchReviewItems(user.id),
          fetchExamSets(),
          fetchConceptPrerequisites(),
        ]);
        setSubjects(subs);
        setSubjectNames(Object.fromEntries(subs.map((s) => [s.id, s.name])));
        setLessonProgress(progress);
        setMastery(mast);
        setMistakes(mists);
        setRecentAttempts(attempts);
        setAchievements(achs);
        setStreak(computeStreak(logs));
        setReviewItems(reviews);
        setExams(examList);
        setConceptPrerequisites(prereqEdges);

        const inProgress = progress
          .filter((p) => p.status === 'in_progress' || p.status === 'completed')
          .sort((a, b) => new Date(b.last_accessed_at ?? 0).getTime() - new Date(a.last_accessed_at ?? 0).getTime());
        if (inProgress.length > 0) {
          const prog = inProgress[0];
          const lesson = await fetchLessonById(prog.lesson_id);
          if (lesson) {
            setLastLesson(lesson);
            setLastLessonBlock(prog.last_block_index ?? 0);
            setLastLessonConcept(maps.conceptNames[lesson.concept_id]
              ? { id: lesson.concept_id, name: maps.conceptNames[lesson.concept_id] } as Concept
              : null);
          }
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Erreur');
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  if (loading) return <LoadingState label={t('common.loading')} />;
  if (error) return <ErrorState message={error} />;

  const h = new Date().getHours();
  const greeting = h < 12 ? t('dashboard.greetingMorning') : h < 18 ? t('dashboard.greetingAfternoon') : t('dashboard.greetingEvening');

  const weakMastery = mastery.filter((m) => m.mastery_score < 60).sort((a, b) => a.mastery_score - b.mastery_score);
  const planInput = {
    mastery,
    mistakes,
    reviewItems,
    lessonProgress,
    lastLesson,
    lastLessonConcept,
    conceptNames,
    subjectNames,
    conceptSubjects,
    demoExams: exams,
    conceptPrerequisites: conceptPrerequisites.map((e) => ({
      concept_id: e.concept_id,
      prerequisite_concept_id: e.prerequisite_concept_id,
      strength: e.strength,
    })),
  };
  const todayTasks = generateTodayPlan(planInput);
  const nextAction = generateNextBestAction(planInput);

  const taskIcons = {
    review: RefreshCw,
    learn: BookOpen,
    practice: Pencil,
    challenge: Target,
    prerequisite: GitBranch,
    recovery: RotateCcw,
    mistake: AlertTriangle,
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-content">
          {greeting}, {profile?.display_name ?? t('dashboard.student')}.
        </h1>
        <p className="text-content-muted mt-1">
          {streak.current > 0
            ? t('dashboard.streakActive', { n: streak.current })
            : t('dashboard.streakStart')}
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-4"><StatPill icon="trending" label={t('dashboard.currentStreak')} value={`${streak.current} ${t('common.days')}`} color="accent" /></div>
        <div className="card p-4"><StatPill icon="award" label={t('dashboard.longestStreak')} value={`${streak.longest} ${t('common.days')}`} color="secondary" /></div>
        <div className="card p-4"><StatPill icon="check" label={t('dashboard.questionsSolved')} value={streak.totalQuestions} color="primary" /></div>
        <div className="card p-4"><StatPill icon="trending" label={t('dashboard.studyTime')} value={`${Math.round(streak.totalTime / 60)}m`} color="success" /></div>
      </div>

      {nextAction && (
        <button
          onClick={() => onNavigate(nextAction.action)}
          className="card p-5 w-full text-left hover:border-primary-300 dark:hover:border-primary-500/30 hover:shadow-md transition-all group border-2 border-primary-200 dark:border-primary-500/20"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary-600 flex items-center justify-center text-white flex-shrink-0">
              <Play className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary-600 dark:text-primary-400">{t('diagnostics.nextAction')}</p>
              <p className="font-semibold text-content mt-0.5">{nextAction.title}</p>
              <p className="text-sm text-content-muted mt-1">{nextAction.reason}</p>
            </div>
            <ArrowRight className="w-5 h-5 text-content-subtle group-hover:translate-x-0.5 transition-transform flex-shrink-0" />
          </div>
        </button>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-5">
            <h2 className="font-semibold text-content mb-4">{t('dashboard.todayPlan')}</h2>
            <div className="space-y-3">
              {todayTasks.map((task, i) => {
                const Icon = taskIcons[task.type];
                return (
                  <button key={i} onClick={() => onNavigate(task.action)} className="w-full flex items-center gap-4 rounded-xl border border-border p-4 text-left hover:bg-surface-hover transition-colors group">
                    <div className="w-10 h-10 rounded-xl bg-surface-muted flex items-center justify-center text-primary-600 dark:text-primary-400 flex-shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-content text-sm">{task.title}</p>
                      <p className="text-xs text-content-muted mt-0.5">{task.reason}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-xs text-content-subtle">{task.estimatedTime}</p>
                      <ArrowRight className="w-4 h-4 text-content-subtle mt-1 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {lastLesson && (
            <div className="card p-5">
              <h2 className="font-semibold text-content mb-4">{t('dashboard.continueLearning')}</h2>
              <button onClick={() => onNavigate(`/learn/lesson/${lastLesson.id}?block=${lastLessonBlock}`)} className="w-full flex items-center gap-4 rounded-xl bg-surface-muted p-4 text-left hover:bg-surface-hover transition-colors">
                <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-500/15 flex items-center justify-center text-primary-600 dark:text-primary-400 flex-shrink-0">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-content">{lastLesson.title}</p>
                  <p className="text-xs text-content-muted mt-0.5">{lastLessonConcept?.name ?? ''} · {lastLesson.estimated_minutes} {t('common.minutes')}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-content-subtle flex-shrink-0" />
              </button>
            </div>
          )}

          <div className="card p-5">
            <h2 className="font-semibold text-content mb-4">{t('dashboard.recentActivity')}</h2>
            {recentAttempts.length === 0 ? (
              <EmptyState title={t('dashboard.noActivity')} description={t('dashboard.noActivityDesc')} icon={<CheckCircle2 className="w-6 h-6" />} />
            ) : (
              <div className="space-y-2">
                {recentAttempts.slice(0, 8).map((attempt) => (
                  <div key={attempt.id} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${attempt.is_correct ? 'bg-success-50 dark:bg-success-500/10 text-success-600' : 'bg-error-50 dark:bg-error-500/10 text-error-600'}`}>
                      {attempt.is_correct ? <CheckCircle2 className="w-4 h-4" /> : <X className="w-4 h-4" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-content">{attempt.is_correct ? t('dashboard.correctAnswer') : t('dashboard.incorrectAnswer')}</p>
                      <p className="text-xs text-content-subtle">{new Date(attempt.created_at).toLocaleDateString('fr-FR')} · {Math.round(attempt.time_spent_seconds)}s</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="card p-5">
            <h2 className="font-semibold text-content mb-4">{t('dashboard.subjectProgress')}</h2>
            <div className="space-y-4">
              {subjects.map((sub) => {
                const stats = subjectMasteryStats(sub.id, subjectConcepts, mastery);
                return (
                  <div key={sub.id} className="flex items-center gap-4">
                    <ProgressRing value={stats.avg} size={56} />
                    <div className="flex-1">
                      <p className="font-medium text-content text-sm">{sub.name}</p>
                      <p className="text-xs text-content-muted mt-0.5">{stats.mastered} {t('dashboard.mastered')} · {stats.needsReview} {t('dashboard.toReview')}</p>
                    </div>
                    <button onClick={() => onNavigate(`/learn?subject=${sub.id}`)} className="btn-ghost text-xs">{t('common.study')}</button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card p-5">
            <h2 className="font-semibold text-content mb-4">{t('dashboard.weakAreas')}</h2>
            {weakMastery.length === 0 ? (
              <EmptyState title={t('dashboard.noWeakAreas')} description={t('dashboard.noWeakAreasDesc')} />
            ) : (
              <div className="space-y-2">
                {weakMastery.slice(0, 5).map((m) => (
                  <button key={m.id} onClick={() => onNavigate(`/practice?mode=focus&concept=${m.concept_id}`)} className="w-full flex items-center justify-between py-2 hover:bg-surface-hover rounded-lg px-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`w-2 h-2 rounded-full flex-shrink-0 ${m.mastery_score < 40 ? 'bg-error-500' : 'bg-accent-500'}`} />
                      <span className="text-sm text-content truncate">{conceptNames[m.concept_id] ?? masteryLabel(m.mastery_score)}</span>
                    </div>
                    <span className="text-sm font-semibold text-content">{m.mastery_score}%</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {achievements.length > 0 && (
            <div className="card p-5">
              <h2 className="font-semibold text-content mb-4">{t('dashboard.achievements')}</h2>
              <div className="flex flex-wrap gap-2">
                {achievements.map((a) => (
                  <div key={a.id} className="flex items-center gap-2 rounded-xl bg-surface-muted px-3 py-2" title={a.description ?? ''}>
                    <Award className="w-4 h-4 text-accent-500" />
                    <span className="text-xs font-medium text-content">{a.title}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
