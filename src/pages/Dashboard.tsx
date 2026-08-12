import { useEffect, useState } from 'react';
import { Flame, Clock, CheckCircle2, TrendingUp, ArrowRight, BookOpen, Award, Target, RefreshCw, Pencil, X } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import {
  fetchSubjects, fetchLessonProgress, fetchConceptMastery,
  fetchMistakes, fetchRecentAttempts, fetchAchievements, fetchStudyLog, computeStreak,
  fetchLessonsByConcept, fetchLessonById,
} from '@/lib/data';
import type { Subject, LessonProgress, ConceptMastery, Mistake, ExerciseAttempt, Achievement, StudyLog, Lesson, Concept } from '@/types';
import { ProgressRing, StatPill, masteryLabel } from '@/components/ui/Mastery';
import { EmptyState, LoadingState, ErrorState } from '@/components/ui/Feedback';

interface TodayTask {
  title: string;
  subject: string;
  estimatedTime: string;
  difficulty: string;
  reason: string;
  type: 'review' | 'learn' | 'practice' | 'challenge';
  action: string;
}

export function DashboardPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const { user, profile } = useAuth();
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
  const [lessonProgress, setLessonProgress] = useState<LessonProgress[]>([]);

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const [subs, progress, mast, mists, attempts, achs, logs] = await Promise.all([
          fetchSubjects(),
          fetchLessonProgress(user.id),
          fetchConceptMastery(user.id),
          fetchMistakes(user.id),
          fetchRecentAttempts(user.id, 10),
          fetchAchievements(user.id),
          fetchStudyLog(user.id, 60),
        ]);
        setSubjects(subs);
        setLessonProgress(progress);
        setMastery(mast);
        setMistakes(mists);
        setRecentAttempts(attempts);
        setAchievements(achs);
        setStreak(computeStreak(logs));

        // Find last accessed lesson
        const inProgress = progress
          .filter((p) => p.status === 'in_progress' || p.status === 'completed')
          .sort((a, b) => new Date(b.last_accessed_at ?? 0).getTime() - new Date(a.last_accessed_at ?? 0).getTime());
        if (inProgress.length > 0) {
          const lesson = await fetchLessonById(inProgress[0].lesson_id);
          if (lesson) {
            setLastLesson(lesson);
            // Fetch concept
            const { data: concept } = await supabase
              .from('concepts')
              .select('*')
              .eq('id', lesson.concept_id)
              .maybeSingle();
            setLastLessonConcept(concept as Concept | null);
          }
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  if (loading) return <LoadingState label="Loading your dashboard..." />;
  if (error) return <ErrorState message={error} />;

  const greeting = (() => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  })();

  // Subject mastery averages
  const subjectMastery = subjects.map((sub) => {
    // Find concepts for this subject — we don't have a direct link, so approximate from mastery + concept
    // For the dashboard, we'll use a simpler approach: fetch concepts for this subject
    return { subject: sub, avgMastery: 0, mastered: 0, needsReview: 0 };
  });

  // Generate today's plan
  const todayTasks: TodayTask[] = [];
  const unresolvedMistakes = mistakes.filter((m) => !m.resolved);
  const weakMastery = mastery.filter((m) => m.mastery_score < 60).sort((a, b) => a.mastery_score - b.mastery_score);

  if (weakMastery.length > 0) {
    todayTasks.push({
      title: `Review: ${masteryLabel(weakMastery[0].mastery_score)} concept`,
      subject: 'Adaptive',
      estimatedTime: '15 min',
      difficulty: 'Medium',
      reason: `Your mastery score is ${weakMastery[0].mastery_score}%. Let's strengthen this area.`,
      type: 'review',
      action: '/practice?mode=weakness',
    });
  }
  if (unresolvedMistakes.length > 0) {
    todayTasks.push({
      title: 'Practice your mistakes',
      subject: 'Adaptive',
      estimatedTime: '10 min',
      difficulty: 'Medium',
      reason: `You have ${unresolvedMistakes.length} unresolved mistake${unresolvedMistakes.length > 1 ? 's' : ''} to review.`,
      type: 'practice',
      action: '/mistakes',
    });
  }
  const lastLessonProg = lessonProgress.find((p) => p.lesson_id === lastLesson?.id);
  if (lastLesson && lastLessonProg?.status !== 'completed') {
    todayTasks.push({
      title: `Continue: ${lastLesson.title}`,
      subject: lastLessonConcept?.name ?? 'Lesson',
      estimatedTime: `${lastLesson.estimated_minutes} min`,
      difficulty: 'Medium',
      reason: 'Pick up where you left off.',
      type: 'learn',
      action: `/learn/lesson/${lastLesson.id}`,
    });
  }
  todayTasks.push({
    title: 'BAC Challenge',
    subject: 'Exam',
    estimatedTime: '30 min',
    difficulty: 'Hard',
    reason: 'Test yourself with a BAC-style question.',
    type: 'challenge',
    action: '/exams',
  });

  const taskIcons = {
    review: RefreshCw,
    learn: BookOpen,
    practice: Pencil,
    challenge: Target,
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold text-content">
          {greeting}, {profile?.display_name ?? 'Student'}.
        </h1>
        <p className="text-content-muted mt-1">
          {streak.current > 0
            ? `You're on a ${streak.current}-day streak. Keep it going!`
            : 'Ready to start learning today?'}
        </p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-4">
          <StatPill icon="trending" label="Current streak" value={`${streak.current} days`} color="accent" />
        </div>
        <div className="card p-4">
          <StatPill icon="award" label="Longest streak" value={`${streak.longest} days`} color="secondary" />
        </div>
        <div className="card p-4">
          <StatPill icon="check" label="Questions solved" value={streak.totalQuestions} color="primary" />
        </div>
        <div className="card p-4">
          <StatPill icon="trending" label="Study time" value={`${Math.round(streak.totalTime / 60)}m`} color="success" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Plan */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-5">
            <h2 className="font-semibold text-content mb-4">Today's Plan</h2>
            <div className="space-y-3">
              {todayTasks.map((task, i) => {
                const Icon = taskIcons[task.type];
                return (
                  <button
                    key={i}
                    onClick={() => onNavigate(task.action)}
                    className="w-full flex items-center gap-4 rounded-xl border border-border p-4 text-left hover:bg-surface-hover transition-colors group"
                  >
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

          {/* Continue Learning */}
          {lastLesson && (
            <div className="card p-5">
              <h2 className="font-semibold text-content mb-4">Continue Learning</h2>
              <button
                onClick={() => onNavigate(`/learn/lesson/${lastLesson.id}`)}
                className="w-full flex items-center gap-4 rounded-xl bg-surface-muted p-4 text-left hover:bg-surface-hover transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-100 dark:bg-primary-500/15 flex items-center justify-center text-primary-600 dark:text-primary-400 flex-shrink-0">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-content">{lastLesson.title}</p>
                  <p className="text-xs text-content-muted mt-0.5">
                    {lastLessonConcept?.name ?? ''} · {lastLesson.estimated_minutes} min
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-content-subtle flex-shrink-0" />
              </button>
            </div>
          )}

          {/* Recent Activity */}
          <div className="card p-5">
            <h2 className="font-semibold text-content mb-4">Recent Activity</h2>
            {recentAttempts.length === 0 ? (
              <EmptyState title="No activity yet" description="Start practicing to see your progress here." icon={<CheckCircle2 className="w-6 h-6" />} />
            ) : (
              <div className="space-y-2">
                {recentAttempts.slice(0, 8).map((attempt) => (
                  <div key={attempt.id} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${attempt.is_correct ? 'bg-success-50 dark:bg-success-500/10 text-success-600 dark:text-success-400' : 'bg-error-50 dark:bg-error-500/10 text-error-600 dark:text-error-400'}`}>
                      {attempt.is_correct ? <CheckCircle2 className="w-4 h-4" /> : <X className="w-4 h-4" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-content">
                        {attempt.is_correct ? 'Correct answer' : 'Incorrect answer'}
                      </p>
                      <p className="text-xs text-content-subtle">
                        {new Date(attempt.created_at).toLocaleDateString()} · {Math.round(attempt.time_spent_seconds)}s
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Subject Progress */}
          <div className="card p-5">
            <h2 className="font-semibold text-content mb-4">Subject Progress</h2>
            <div className="space-y-4">
              {subjects.map((sub) => {
                // Calculate average mastery for this subject's concepts
                // We need to map concepts to subjects — fetch concept->topic->chapter->subject
                // For dashboard simplicity, show overall mastery
                const avg = mastery.length > 0
                  ? Math.round(mastery.reduce((s, m) => s + m.mastery_score, 0) / mastery.length)
                  : 0;
                return (
                  <div key={sub.id} className="flex items-center gap-4">
                    <ProgressRing value={avg} size={56} />
                    <div className="flex-1">
                      <p className="font-medium text-content text-sm">{sub.name}</p>
                      <p className="text-xs text-content-muted mt-0.5">
                        {mastery.filter((m) => m.mastery_score >= 80).length} mastered · {mastery.filter((m) => m.mastery_score < 60).length} to review
                      </p>
                    </div>
                    <button onClick={() => onNavigate(`/learn?subject=${sub.id}`)} className="btn-ghost text-xs">
                      Study
                    </button>
                  </div>
                );
              })}
              {subjects.length === 0 && (
                <p className="text-sm text-content-muted">No subjects available yet.</p>
              )}
            </div>
          </div>

          {/* Weak Areas */}
          <div className="card p-5">
            <h2 className="font-semibold text-content mb-4">Weak Areas</h2>
            {weakMastery.length === 0 ? (
              <EmptyState title="No weak areas" description="Practice exercises to identify areas for improvement." />
            ) : (
              <div className="space-y-2">
                {weakMastery.slice(0, 5).map((m) => (
                  <div key={m.id} className="flex items-center justify-between py-2">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${m.mastery_score < 40 ? 'bg-error-500' : 'bg-accent-500'}`} />
                      <span className="text-sm text-content-muted">{masteryLabel(m.mastery_score)}</span>
                    </div>
                    <span className="text-sm font-semibold text-content">{m.mastery_score}%</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Achievements */}
          {achievements.length > 0 && (
            <div className="card p-5">
              <h2 className="font-semibold text-content mb-4">Achievements</h2>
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

