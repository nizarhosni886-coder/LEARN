import { useEffect, useState } from 'react';
import { TrendingUp, Clock, Target, Award } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { fetchConceptMastery, fetchStudyLog, fetchRecentAttempts, fetchAchievements, computeStreak, fetchConceptById } from '@/lib/data';
import type { ConceptMastery, StudyLog, ExerciseAttempt, Achievement, Concept } from '@/types';
import { LoadingState, ErrorState, EmptyState, PageHeader } from '@/components/ui/Feedback';
import { StatPill } from '@/components/ui/Mastery';
import { masteryLabel, masteryBg, masteryColor } from '@/components/ui/Mastery';

export function ProgressPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mastery, setMastery] = useState<ConceptMastery[]>([]);
  const [logs, setLogs] = useState<StudyLog[]>([]);
  const [attempts, setAttempts] = useState<ExerciseAttempt[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [concepts, setConcepts] = useState<Record<string, Concept>>({});
  const [streak, setStreak] = useState({ current: 0, longest: 0, totalQuestions: 0, totalTime: 0 });

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const [mast, studyLogs, recentAttempts, achs] = await Promise.all([
          fetchConceptMastery(user.id),
          fetchStudyLog(user.id, 90),
          fetchRecentAttempts(user.id, 100),
          fetchAchievements(user.id),
        ]);
        setMastery(mast);
        setLogs(studyLogs);
        setAttempts(recentAttempts);
        setAchievements(achs);
        setStreak(computeStreak(studyLogs));

        const map: Record<string, Concept> = {};
        for (const m of mast) {
          if (!map[m.concept_id]) {
            const c = await fetchConceptById(m.concept_id);
            if (c) map[m.concept_id] = c;
          }
        }
        setConcepts(map);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load progress');
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  if (loading) return <LoadingState label="Loading your progress..." />;
  if (error) return <ErrorState message={error} />;

  const avgMastery = mastery.length > 0 ? Math.round(mastery.reduce((s, m) => s + m.mastery_score, 0) / mastery.length) : 0;
  const masteredCount = mastery.filter((m) => m.mastery_score >= 80).length;
  const needsReviewCount = mastery.filter((m) => m.mastery_score < 60).length;
  const accuracy = attempts.length > 0 ? Math.round((attempts.filter((a) => a.is_correct).length / attempts.length) * 100) : 0;

  // Weekly questions chart data
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toISOString().split('T')[0];
  });
  const weeklyData = last7Days.map((date) => {
    const log = logs.find((l) => l.study_date === date);
    return { date, questions: log?.questions_answered ?? 0, time: log?.study_time_seconds ?? 0 };
  });
  const maxQuestions = Math.max(...weeklyData.map((d) => d.questions), 1);

  // Mastery distribution
  const masteryBuckets = [
    { label: '0-39', range: [0, 39], count: 0, color: 'bg-error-500' },
    { label: '40-59', range: [40, 59], count: 0, color: 'bg-accent-500' },
    { label: '60-79', range: [60, 79], count: 0, color: 'bg-primary-500' },
    { label: '80-94', range: [80, 94], count: 0, color: 'bg-secondary-500' },
    { label: '95-100', range: [95, 100], count: 0, color: 'bg-success-500' },
  ];
  mastery.forEach((m) => {
    const bucket = masteryBuckets.find((b) => m.mastery_score >= b.range[0] && m.mastery_score <= b.range[1]);
    if (bucket) bucket.count++;
  });
  const maxBucket = Math.max(...masteryBuckets.map((b) => b.count), 1);

  return (
    <div className="animate-fade-in space-y-6">
      <PageHeader title="Progress" subtitle="Track your improvement over time." />

      {/* Overview stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-4"><StatPill icon="trending" label="Avg mastery" value={`${avgMastery}%`} color="primary" /></div>
        <div className="card p-4"><StatPill icon="check" label="Accuracy" value={`${accuracy}%`} color={accuracy >= 70 ? 'success' : 'accent'} /></div>
        <div className="card p-4"><StatPill icon="award" label="Mastered" value={masteredCount} color="secondary" /></div>
        <div className="card p-4"><StatPill icon="alert" label="Need review" value={needsReviewCount} color="error" /></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly activity chart */}
        <div className="card p-5">
          <h2 className="font-semibold text-content mb-4">Questions This Week</h2>
          {weeklyData.every((d) => d.questions === 0) ? (
            <EmptyState title="No activity this week" description="Start practicing to see your activity here." />
          ) : (
            <div className="flex items-end justify-between gap-2 h-40">
              {weeklyData.map((d) => (
                <div key={d.date} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex-1 flex items-end">
                    <div
                      className="w-full rounded-t-lg bg-primary-500 transition-all"
                      style={{ height: `${(d.questions / maxQuestions) * 100}%`, minHeight: d.questions > 0 ? '8px' : '0' }}
                      title={`${d.questions} questions`}
                    />
                  </div>
                  <span className="text-[10px] text-content-subtle">{new Date(d.date).toLocaleDateString('en', { weekday: 'short' })}</span>
                  <span className="text-[10px] font-semibold text-content">{d.questions}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Mastery distribution */}
        <div className="card p-5">
          <h2 className="font-semibold text-content mb-4">Mastery Distribution</h2>
          {mastery.length === 0 ? (
            <EmptyState title="No mastery data" description="Practice exercises to build your mastery scores." />
          ) : (
            <div className="space-y-3">
              {masteryBuckets.map((bucket) => (
                <div key={bucket.label} className="flex items-center gap-3">
                  <span className="text-xs text-content-muted w-16">{bucket.label}</span>
                  <div className="flex-1 h-6 rounded-lg bg-surface-muted overflow-hidden">
                    <div className={`h-full ${bucket.color} rounded-lg transition-all`} style={{ width: `${(bucket.count / maxBucket) * 100}%` }} />
                  </div>
                  <span className="text-xs font-semibold text-content w-8 text-right">{bucket.count}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Concept mastery breakdown */}
      <div className="card p-5">
        <h2 className="font-semibold text-content mb-4">Concept Mastery Breakdown</h2>
        {mastery.length === 0 ? (
          <EmptyState title="No concepts practiced" description="Your concept mastery will appear here as you practice." />
        ) : (
          <div className="space-y-2">
            {mastery.sort((a, b) => b.mastery_score - a.mastery_score).map((m) => {
              const concept = concepts[m.concept_id];
              return (
                <div key={m.id} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-content">{concept?.name ?? 'Unknown'}</p>
                    <p className="text-xs text-content-subtle">{m.attempts} attempts · {m.correct} correct</p>
                  </div>
                  <div className="w-32 h-2 rounded-full bg-surface-muted overflow-hidden hidden sm:block">
                    <div className={`h-full ${masteryBg(m.mastery_score)} rounded-full transition-all`} style={{ width: `${m.mastery_score}%` }} />
                  </div>
                  <span className={`text-sm font-semibold ${masteryColor(m.mastery_score)} w-12 text-right`}>{m.mastery_score}%</span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Achievements */}
      {achievements.length > 0 && (
        <div className="card p-5">
          <h2 className="font-semibold text-content mb-4">Achievements</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {achievements.map((a) => (
              <div key={a.id} className="rounded-xl bg-surface-muted p-4 text-center">
                <Award className="w-6 h-6 text-accent-500 mx-auto mb-2" />
                <p className="text-sm font-semibold text-content">{a.title}</p>
                {a.description && <p className="text-xs text-content-muted mt-1">{a.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
