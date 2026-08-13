import { useEffect, useState } from 'react';
import { Award } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import {
  fetchConceptMastery,
  fetchStudyLog,
  fetchAttemptsForDiagnostics,
  fetchAchievements,
  computeStreak,
  fetchSubjects,
  fetchMistakes,
  fetchReviewItems,
  fetchExamAttempts,
  fetchConceptPrerequisites,
} from '@/lib/data';
import { fetchConceptTree, buildConceptMaps } from '@/lib/conceptTree';
import { buildKnowledgeGraph, computeBacReadiness, generateTeacherInsights } from '@/lib/diagnostics';
import { buildStudentDiagnosticSummary } from '@/lib/teacherReport';
import type { ConceptMastery, StudyLog, ExerciseAttempt, Achievement, Subject, Mistake, ReviewItem, ExamAttempt } from '@/types';
import type { ConceptPrerequisite } from '@/types';
import { LoadingState, ErrorState, EmptyState, PageHeader } from '@/components/ui/Feedback';
import { StatPill } from '@/components/ui/Mastery';
import { masteryBg, masteryColor } from '@/components/ui/Mastery';
import { KnowledgeGraph } from '@/components/ui/KnowledgeGraph';
import { BacReadinessPanel } from '@/components/ui/BacReadiness';
import { TeacherInsightsList } from '@/components/ui/TeacherReport';

export function ProgressPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const { user } = useAuth();
  const { t } = useI18n();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mastery, setMastery] = useState<ConceptMastery[]>([]);
  const [logs, setLogs] = useState<StudyLog[]>([]);
  const [attempts, setAttempts] = useState<ExerciseAttempt[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [mistakes, setMistakes] = useState<Mistake[]>([]);
  const [reviewItems, setReviewItems] = useState<ReviewItem[]>([]);
  const [examAttempts, setExamAttempts] = useState<ExamAttempt[]>([]);
  const [conceptPrerequisites, setConceptPrerequisites] = useState<ConceptPrerequisite[]>([]);
  const [conceptNames, setConceptNames] = useState<Record<string, string>>({});
  const [subjectConcepts, setSubjectConcepts] = useState<Record<string, string[]>>({});
  const [selectedSubject, setSelectedSubject] = useState<string>('');

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const tree = await fetchConceptTree();
        const maps = buildConceptMaps(tree);
        setConceptNames(maps.conceptNames);
        setSubjectConcepts(maps.subjectConcepts);

        const [mast, studyLogs, diagAttempts, achs, subs, mists, reviews, exams, prereqs] = await Promise.all([
          fetchConceptMastery(user.id),
          fetchStudyLog(user.id, 90),
          fetchAttemptsForDiagnostics(user.id, 100),
          fetchAchievements(user.id),
          fetchSubjects(),
          fetchMistakes(user.id),
          fetchReviewItems(user.id),
          fetchExamAttempts(user.id),
          fetchConceptPrerequisites(),
        ]);
        setMastery(mast);
        setLogs(studyLogs);
        setAttempts(diagAttempts);
        setAchievements(achs);
        setSubjects(subs);
        setMistakes(mists);
        setReviewItems(reviews);
        setExamAttempts(exams);
        setConceptPrerequisites(prereqs);
        if (subs.length > 0) setSelectedSubject(subs[0].id);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Erreur');
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  if (loading) return <LoadingState label={t('common.loading')} />;
  if (error) return <ErrorState message={error} />;

  const practicedMastery = mastery.filter((m) => m.attempts > 0);
  const avgMastery =
    practicedMastery.length > 0
      ? Math.round(practicedMastery.reduce((s, m) => s + m.mastery_score, 0) / practicedMastery.length)
      : null;
  const masteredCount = mastery.filter((m) => m.mastery_score >= 80 && m.attempts > 0).length;
  const needsReviewCount = mastery.filter((m) => m.mastery_score < 60 && m.attempts > 0).length;
  const accuracy =
    attempts.length >= 3
      ? Math.round((attempts.filter((a) => a.is_correct).length / attempts.length) * 100)
      : null;

  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return d.toISOString().split('T')[0];
  });
  const weeklyData = last7Days.map((date) => {
    const log = logs.find((l) => l.study_date === date);
    return { date, questions: log?.questions_answered ?? 0 };
  });
  const maxQuestions = Math.max(...weeklyData.map((d) => d.questions), 1);

  const subjectId = selectedSubject || subjects[0]?.id;
  const graphEntries = subjectId
    ? buildKnowledgeGraph(subjectConcepts[subjectId] ?? [], conceptNames, mastery)
    : [];

  const readinessDims = subjectId
    ? computeBacReadiness(subjectConcepts[subjectId] ?? [], mastery, attempts, examAttempts)
    : [];

  const insights = generateTeacherInsights({
    mastery,
    mistakes,
    attempts,
    reviewItems,
    examAttempts,
    conceptNames,
    conceptPrerequisites: conceptPrerequisites.map((e) => ({
      concept_id: e.concept_id,
      prerequisite_concept_id: e.prerequisite_concept_id,
      strength: e.strength,
    })),
  });

  const summaryLines = buildStudentDiagnosticSummary({
    mastery,
    attempts,
    examAttempts,
    conceptNames,
  });

  return (
    <div className="animate-fade-in space-y-6">
      <PageHeader title={t('progress.title')} subtitle={t('progress.subtitle')} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-4">
          <StatPill icon="trending" label={t('progress.avgMastery')} value={avgMastery != null ? `${avgMastery}%` : '—'} color="primary" />
        </div>
        <div className="card p-4">
          <StatPill icon="check" label={t('progress.accuracy')} value={accuracy != null ? `${accuracy}%` : '—'} color={accuracy != null && accuracy >= 70 ? 'success' : 'accent'} />
        </div>
        <div className="card p-4">
          <StatPill icon="award" label={t('progress.mastered')} value={masteredCount} color="secondary" />
        </div>
        <div className="card p-4">
          <StatPill icon="alert" label={t('progress.needReview')} value={needsReviewCount} color="error" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h2 className="font-semibold text-content mb-4">{t('progress.questionsWeek')}</h2>
          {weeklyData.every((d) => d.questions === 0) ? (
            <EmptyState title={t('progress.noActivityWeek')} description={t('dashboard.noActivityDesc')} />
          ) : (
            <div className="flex items-end justify-between gap-2 h-40">
              {weeklyData.map((d) => (
                <div key={d.date} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full flex-1 flex items-end">
                    <div
                      className="w-full rounded-t-lg bg-primary-500 transition-all"
                      style={{ height: `${(d.questions / maxQuestions) * 100}%`, minHeight: d.questions > 0 ? '8px' : '0' }}
                    />
                  </div>
                  <span className="text-[10px] text-content-subtle">
                    {new Date(d.date).toLocaleDateString('fr-FR', { weekday: 'short' })}
                  </span>
                  <span className="text-[10px] font-semibold text-content">{d.questions}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card p-5">
          <h2 className="font-semibold text-content mb-2">{t('progress.teacherReport')}</h2>
          <p className="text-xs text-content-muted mb-4">{t('progress.teacherReportDesc')}</p>
          {insights.length > 0 ? (
            <TeacherInsightsList insights={insights} />
          ) : summaryLines.length > 0 ? (
            <ul className="space-y-2">
              {summaryLines.map((line, i) => (
                <li key={i} className="text-sm text-content-muted">{line}</li>
              ))}
            </ul>
          ) : (
            <EmptyState title={t('diagnostics.noInsights')} description={t('dashboard.noActivityDesc')} />
          )}
        </div>
      </div>

      {subjects.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          {subjects.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelectedSubject(s.id)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                subjectId === s.id ? 'bg-primary-600 text-white' : 'bg-surface border border-border text-content-muted'
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-5">
          <h2 className="font-semibold text-content mb-1">{t('progress.knowledgeGraph')}</h2>
          <p className="text-xs text-content-muted mb-4">{t('progress.knowledgeGraphDesc')}</p>
          <KnowledgeGraph
            entries={graphEntries}
            onConceptClick={(id) => onNavigate(`/practice?mode=focus&concept=${id}`)}
          />
        </div>

        <div className="card p-5">
          <h2 className="font-semibold text-content mb-1">{t('progress.bacReadiness')}</h2>
          <p className="text-xs text-content-muted mb-4">{t('progress.bacReadinessDesc')}</p>
          <BacReadinessPanel dimensions={readinessDims} />
        </div>
      </div>

      <div className="card p-5">
        <h2 className="font-semibold text-content mb-4">{t('progress.conceptBreakdown')}</h2>
        {practicedMastery.length === 0 ? (
          <EmptyState title={t('progress.noMastery')} description={t('dashboard.noActivityDesc')} />
        ) : (
          <div className="space-y-2">
            {[...practicedMastery].sort((a, b) => b.mastery_score - a.mastery_score).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => onNavigate(`/practice?mode=focus&concept=${m.concept_id}`)}
                className="w-full flex items-center gap-3 py-2 border-b border-border last:border-0 hover:bg-surface-hover rounded-lg px-2 -mx-2 transition-colors text-left"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-content">{conceptNames[m.concept_id] ?? 'Concept'}</p>
                  <p className="text-xs text-content-subtle">{m.attempts} tentatives · {m.correct} correctes</p>
                </div>
                <div className="w-32 h-2 rounded-full bg-surface-muted overflow-hidden hidden sm:block">
                  <div className={`h-full ${masteryBg(m.mastery_score)} rounded-full`} style={{ width: `${m.mastery_score}%` }} />
                </div>
                <span className={`text-sm font-semibold ${masteryColor(m.mastery_score)} w-12 text-right`}>{m.mastery_score}%</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {achievements.length > 0 && (
        <div className="card p-5">
          <h2 className="font-semibold text-content mb-4">{t('dashboard.achievements')}</h2>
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
