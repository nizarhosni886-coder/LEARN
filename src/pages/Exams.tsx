import { useEffect, useState, useRef } from 'react';
import { FileText, Clock, Award, ChevronRight, ArrowLeft, CheckCircle2, XCircle, AlertCircle, Play, BookOpen, Timer } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import {
  fetchExamSets, fetchExamById, fetchExamSections, fetchExamQuestions, fetchExamSubquestions,
  fetchExamAttempts, createExamAttempt, saveExamAnswer, completeExamAttempt, fetchExamAnswers, fetchSubjects,
  fetchExamQuestionConceptMap, fetchConceptMastery,
} from '@/lib/data';
import { buildExamTeacherReport } from '@/lib/teacherReport';
import { fetchConceptTree, buildConceptMaps } from '@/lib/conceptTree';
import { ExamReportPanel } from '@/components/ui/TeacherReport';
import type { ExamSet, ExamSection, ExamQuestion, ExamSubquestion, ExamAttempt, ExamAnswer } from '@/types';
import { LoadingState, ErrorState, EmptyState, PageHeader } from '@/components/ui/Feedback';
import { MathText } from '@/components/MathText';

// ─── Exam List ──────────────────────────────────────────────────

export function ExamsPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const { user } = useAuth();
  const { t } = useI18n();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [exams, setExams] = useState<ExamSet[]>([]);
  const [attempts, setAttempts] = useState<ExamAttempt[]>([]);
  const [subjects, setSubjects] = useState<Awaited<ReturnType<typeof fetchSubjects>>>([]);
  const [filterSubject, setFilterSubject] = useState<string>('all');
  const [filterYear, setFilterYear] = useState<string>('all');
  const [filterDemo, setFilterDemo] = useState<string>('all');

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const [ex, att, subs] = await Promise.all([
          fetchExamSets(),
          fetchExamAttempts(user.id),
          fetchSubjects(),
        ]);
        setExams(ex);
        setAttempts(att);
        setSubjects(subs);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Erreur');
      } finally {
        setLoading(false);
      }
    })();
  }, [user]);

  if (loading) return <LoadingState label={t('common.loading')} />;
  if (error) return <ErrorState message={error} />;

  const filtered = exams.filter((exam) => {
    if (filterSubject !== 'all' && exam.subject_id !== filterSubject) return false;
    if (filterYear !== 'all' && String(exam.year ?? '') !== filterYear) return false;
    if (filterDemo === 'demo' && !exam.is_demo) return false;
    if (filterDemo === 'official' && exam.is_demo) return false;
    return true;
  });

  const years = [...new Set(exams.map((e) => e.year).filter(Boolean))].sort((a, b) => (b ?? 0) - (a ?? 0));

  return (
    <div className="animate-fade-in">
      <PageHeader title={t('exams.title')} subtitle={t('exams.archiveDesc')} />

      <div className="flex flex-wrap gap-3 mb-6">
        <select value={filterSubject} onChange={(e) => setFilterSubject(e.target.value)} className="input max-w-xs text-sm">
          <option value="all">{t('exams.filterAll')} — {t('exams.filterSubject')}</option>
          {subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
        <select value={filterYear} onChange={(e) => setFilterYear(e.target.value)} className="input max-w-xs text-sm">
          <option value="all">{t('exams.filterAll')} — {t('exams.filterYear')}</option>
          {years.map((y) => <option key={y} value={String(y)}>{y}</option>)}
        </select>
        <select value={filterDemo} onChange={(e) => setFilterDemo(e.target.value)} className="input max-w-xs text-sm">
          <option value="all">{t('exams.filterAll')}</option>
          <option value="official">{t('exams.trainingLabel')}</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={<FileText className="w-6 h-6" />} title={t('exams.noExams')} description={t('exams.noExamsDesc')} />
      ) : (
        <div className="space-y-4">
          {filtered.map((exam) => {
            const examAttempts = attempts.filter((a) => a.exam_id === exam.id);
            const bestScore = examAttempts.filter((a) => a.percentage != null).sort((a, b) => (b.percentage ?? 0) - (a.percentage ?? 0))[0];
            return (
              <div key={exam.id} className="card p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-content">{exam.title}</h3>
                      {exam.is_demo && <span className="badge-demo">{t('common.demo')}</span>}
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-content-muted mt-2">
                      {exam.year && <span>{exam.year}</span>}
                      {exam.session && <span>· {exam.session}</span>}
                      {exam.section && <span>· {exam.section}</span>}
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {exam.time_limit_minutes ?? 120} min</span>
                      <span className="flex items-center gap-1"><Award className="w-3.5 h-3.5" /> {exam.total_marks} {t('exams.marks')}</span>
                      <span className="badge text-[10px]">{t('exams.trainingLabel')}</span>
                    </div>
                    {bestScore && (
                      <p className="text-xs text-content-subtle mt-2">
                        {t('exams.bestScore')}: {bestScore.percentage?.toFixed(0)}% · {examAttempts.length} {t('exams.attempts')}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <button onClick={() => onNavigate(`/exams/${exam.id}/study`)} className="btn-secondary text-sm">
                    <BookOpen className="w-4 h-4" /> {t('exams.studyMode')}
                  </button>
                  <button onClick={() => onNavigate(`/exams/${exam.id}/exam`)} className="btn-primary text-sm">
                    <Play className="w-4 h-4" /> {t('exams.examMode')}
                  </button>
                </div>
                {examAttempts.length > 0 && (
                  <button onClick={() => onNavigate(`/exams/${exam.id}/results`)} className="btn-ghost text-xs mt-2">
                    {t('exams.viewResults')} <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── Exam Runner (Study + Exam modes) ────────────────────────────

export function ExamRunnerPage({ examId, mode, onNavigate }: { examId: string; mode: 'study' | 'exam'; onNavigate: (p: string) => void }) {
  const { user } = useAuth();
  const { t } = useI18n();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [exam, setExam] = useState<ExamSet | null>(null);
  const [sections, setSections] = useState<ExamSection[]>([]);
  const [questions, setQuestions] = useState<Record<string, ExamQuestion[]>>({});
  const [subquestions, setSubquestions] = useState<Record<string, ExamSubquestion[]>>({});
  const [attemptId, setAttemptId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, unknown>>({});
  const [startTime] = useState(Date.now());
  const [elapsed, setElapsed] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const ex = await fetchExamById(examId);
        if (!ex) { setError('Exam not found.'); return; }
        setExam(ex);
        const secs = await fetchExamSections(examId);
        setSections(secs);

        const qMap: Record<string, ExamQuestion[]> = {};
        const sqMap: Record<string, ExamSubquestion[]> = {};
        for (const sec of secs) {
          const qs = await fetchExamQuestions(sec.id);
          qMap[sec.id] = qs;
          for (const q of qs) {
            const sqs = await fetchExamSubquestions(q.id);
            sqMap[q.id] = sqs;
          }
        }
        setQuestions(qMap);
        setSubquestions(sqMap);

        if (user) {
          const aid = await createExamAttempt(user.id, examId, mode);
          setAttemptId(aid);
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load exam');
      } finally {
        setLoading(false);
      }
    })();
  }, [examId, mode, user]);

  // Timer for exam mode
  useEffect(() => {
    if (mode !== 'exam' || submitted) return;
    timerRef.current = setInterval(() => {
      const e = Math.round((Date.now() - startTime) / 1000);
      setElapsed(e);
      if (exam?.time_limit_minutes && e >= exam.time_limit_minutes * 60) {
        handleSubmit();
      }
    }, 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [startTime, mode, exam, submitted]);

  if (loading) return <LoadingState label={t('common.loading')} />;
  if (error) return <ErrorState message={error} onRetry={() => onNavigate('/exams')} />;
  if (!exam) return <ErrorState message={t('exams.noExams')} onRetry={() => onNavigate('/exams')} />;

  const allSubquestions = sections.flatMap((s) =>
    (questions[s.id] ?? []).flatMap((q) => subquestions[q.id] ?? []),
  );
  const totalAnswerable = allSubquestions.length;

  const setAnswer = (key: string, value: unknown) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const requestSubmit = () => {
    if (mode === 'exam') setConfirmSubmit(true);
    else void handleSubmit();
  };

  const handleSubmit = async () => {
    if (!user || !attemptId || !exam) return;
    setSubmitted(true);
    setConfirmSubmit(false);
    if (timerRef.current) clearInterval(timerRef.current);

    let totalScore = 0;
    let totalMarks = 0;

    for (const sec of sections) {
      const qs = questions[sec.id] ?? [];
      for (const q of qs) {
        const sqs = subquestions[q.id] ?? [];
        for (const sq of sqs) {
          const key = sq.id;
          const userAnswer = answers[key];
          totalMarks += sq.marks;
          // Simple grading: check if answer matches
          let isCorrect = false;
          let marksAwarded = 0;
          if (userAnswer !== undefined) {
            const sqConfig = sq.config as { answer?: string | number | boolean; tolerance?: number };
            if (sq.question_type === 'numeric' && sqConfig.answer !== undefined) {
              const user = parseFloat(String(userAnswer));
              const correct = parseFloat(String(sqConfig.answer));
              if (!isNaN(user) && Math.abs(user - correct) <= (sqConfig.tolerance ?? 0.01)) {
                isCorrect = true;
                marksAwarded = sq.marks;
              }
            } else if (sq.question_type === 'true_false') {
              isCorrect = userAnswer === sqConfig.answer;
              marksAwarded = isCorrect ? sq.marks : 0;
            } else if (sq.question_type === 'text') {
              // For text, give benefit of the doubt in study mode; in exam mode, require non-empty
              marksAwarded = userAnswer ? sq.marks * 0.7 : 0;
            }
          }
          totalScore += marksAwarded;
          await saveExamAnswer(user.id, attemptId, {
            questionId: q.id,
            subquestionId: sq.id,
            answer: userAnswer,
            isCorrect: sq.question_type === 'text' ? null : isCorrect,
            marksAwarded,
            timeSpentSeconds: 0,
          });
        }
      }
    }

    const percentage = totalMarks > 0 ? (totalScore / totalMarks) * 100 : 0;
    const timeUsed = Math.round((Date.now() - startTime) / 1000);

    await completeExamAttempt(attemptId, user.id, {
      status: 'completed',
      score: totalScore,
      percentage,
      timeUsedSeconds: timeUsed,
      completedAt: new Date().toISOString(),
    });

    onNavigate(`/exams/${examId}/results?attempt=${attemptId}`);
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  const timeLimit = exam.time_limit_minutes ? exam.time_limit_minutes * 60 : 7200;
  const remaining = timeLimit - elapsed;

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button onClick={() => onNavigate('/exams')} className="btn-ghost text-sm">
          <ArrowLeft className="w-4 h-4" /> {t('exams.exit')}
        </button>
        <div className="flex items-center gap-3">
          <span className={`badge ${mode === 'exam' ? 'bg-error-100 text-error-700 dark:bg-error-500/15 dark:text-error-400' : 'bg-secondary-100 text-secondary-700 dark:bg-secondary-500/15 dark:text-secondary-400'}`}>
            {mode === 'exam' ? t('exams.modeExam') : t('exams.modeStudy')}
          </span>
          {mode === 'exam' && (
            <span className={`flex items-center gap-1.5 text-sm font-mono font-semibold ${remaining < 300 ? 'text-error-600 dark:text-error-400' : 'text-content'}`}>
              <Timer className="w-4 h-4" /> {formatTime(Math.max(0, remaining))}
            </span>
          )}
        </div>
      </div>

      <div className="mb-4">
        <h1 className="text-xl font-bold text-content">{exam.title}</h1>
        {exam.instructions && <p className="text-sm text-content-muted mt-1">{exam.instructions}</p>}
      </div>

      {/* Questions */}
      <div className="space-y-6">
        {sections.map((section, si) => (
          <div key={section.id}>
            <div className="rounded-xl bg-surface-muted px-4 py-3 mb-3">
              <h2 className="font-semibold text-content text-sm">{section.title}</h2>
              <p className="text-xs text-content-muted">{section.marks} marks</p>
            </div>
            {(questions[section.id] ?? []).map((question) => {
              const sqs = subquestions[question.id] ?? [];
              return (
                <div key={question.id} className="card p-5 mb-3">
                  {question.label && (
                    <p className="text-xs font-semibold text-primary-600 dark:text-primary-400 mb-1">{question.label}{question.title ? ` — ${question.title}` : ''}</p>
                  )}
                  <p className="font-medium text-content mb-3"><MathText>{question.body}</MathText></p>
                  {mode === 'study' && question.explanation_text && (
                    <details className="mb-3 rounded-lg bg-accent-50/50 dark:bg-accent-500/5 px-3 py-2">
                      <summary className="text-xs font-medium text-accent-700 dark:text-accent-400 cursor-pointer">{t('exams.showExplanation')}</summary>
                      <p className="text-sm text-content-muted mt-2"><MathText>{question.explanation_text}</MathText></p>
                    </details>
                  )}
                  <div className="space-y-4">
                    {sqs.map((sq) => {
                      const key = sq.id;
                      const sqConfig = sq.config as { answer?: string | number | boolean; options?: string[] };
                      return (
                        <div key={sq.id} className="border-l-2 border-border pl-4">
                          <div className="flex items-start gap-2 mb-2">
                            <span className="text-xs font-semibold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-500/10 px-2 py-0.5 rounded">{sq.label}</span>
                            <span className="text-xs text-content-subtle">{sq.marks} {t('exams.marks')}</span>
                          </div>
                          {sq.body && <p className="text-sm text-content mb-2"><MathText>{sq.body}</MathText></p>}

                          {sq.question_type === 'numeric' && (
                            <input
                              type="number"
                              value={String(answers[key] ?? '')}
                              onChange={(e) => setAnswer(key, e.target.value)}
                              disabled={submitted}
                              placeholder="Enter number"
                              className="input max-w-xs"
                            />
                          )}
                          {sq.question_type === 'true_false' && (
                            <div className="flex gap-2">
                              <button onClick={() => setAnswer(key, true)} disabled={submitted} className={`btn ${answers[key] === true ? 'bg-primary-600 text-white' : 'btn-secondary'}`}>True</button>
                              <button onClick={() => setAnswer(key, false)} disabled={submitted} className={`btn ${answers[key] === false ? 'bg-primary-600 text-white' : 'btn-secondary'}`}>False</button>
                            </div>
                          )}
                          {sq.question_type === 'text' && (
                            <textarea
                              value={String(answers[key] ?? '')}
                              onChange={(e) => setAnswer(key, e.target.value)}
                              disabled={submitted}
                              placeholder="Write your answer..."
                              className="input min-h-[80px]"
                            />
                          )}

                          {/* Study mode: show solution */}
                          {mode === 'study' && sq.solution && (
                            <div className="mt-2 rounded-lg bg-secondary-50 dark:bg-secondary-500/10 px-3 py-2">
                              <p className="text-xs text-content-muted"><span className="font-semibold text-secondary-600 dark:text-secondary-400">Solution :</span> <MathText as="span">{sq.solution}</MathText></p>
                            </div>
                          )}
                          {mode === 'study' && sq.hints.length > 0 && (
                            <details className="mt-2">
                              <summary className="text-xs text-content-subtle cursor-pointer hover:text-content">Indices</summary>
                              <ul className="mt-1 space-y-1">
                                {sq.hints.map((h, i) => (
                                  <li key={i} className="text-xs text-content-muted italic">
                                    Indice {i + 1}: <MathText as="span">{h}</MathText>
                                  </li>
                                ))}
                              </ul>
                            </details>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Submit */}
      <div className="mt-6 flex gap-3 flex-wrap items-center">
        <button onClick={requestSubmit} disabled={submitted} className="btn-primary">
          <CheckCircle2 className="w-4 h-4" /> {t('exams.submitExam')}
        </button>
        <span className="text-sm text-content-muted">
          {Object.keys(answers).length} / {totalAnswerable} {t('exams.answered')}
        </span>
      </div>

      {confirmSubmit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="card p-6 max-w-sm w-full space-y-4">
            <h3 className="font-semibold text-content">{t('exams.confirmSubmit')}</h3>
            <p className="text-sm text-content-muted">{t('exams.confirmSubmitDesc')}</p>
            <div className="flex gap-2">
              <button onClick={() => setConfirmSubmit(false)} className="btn-secondary flex-1">{t('exams.cancel')}</button>
              <button onClick={() => void handleSubmit()} className="btn-primary flex-1">{t('exams.submitExam')}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Exam Results ────────────────────────────────────────────────

export function ExamResultsPage({ examId, attemptId, onNavigate }: { examId: string; attemptId?: string; onNavigate: (p: string) => void }) {
  const { user } = useAuth();
  const { t } = useI18n();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [exam, setExam] = useState<ExamSet | null>(null);
  const [attempt, setAttempt] = useState<ExamAttempt | null>(null);
  const [answers, setAnswers] = useState<ExamAnswer[]>([]);
  const [allAttempts, setAllAttempts] = useState<ExamAttempt[]>([]);
  const [teacherReport, setTeacherReport] = useState<ReturnType<typeof buildExamTeacherReport> | null>(null);

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const ex = await fetchExamById(examId);
        setExam(ex);
        const atts = await fetchExamAttempts(user.id, examId);
        setAllAttempts(atts);
        const target = attemptId ? atts.find((a) => a.id === attemptId) : atts[0];
        setAttempt(target ?? null);
        if (target && ex) {
          const ans = await fetchExamAnswers(target.id);
          setAnswers(ans);

          if (target.mode === 'exam' && target.status === 'completed') {
            const [conceptMap, mastery, tree] = await Promise.all([
              fetchExamQuestionConceptMap(examId),
              fetchConceptMastery(user.id),
              fetchConceptTree(),
            ]);
            const maps = buildConceptMaps(tree);
            const weakIds = mastery
              .filter((m) => m.mastery_score < 60)
              .sort((a, b) => a.mastery_score - b.mastery_score)
              .map((m) => m.concept_id);
            setTeacherReport(
              buildExamTeacherReport({
                exam: ex,
                attempt: target,
                answers: ans,
                conceptNames: maps.conceptNames,
                questionConceptMap: conceptMap,
                mastery,
                weakConceptIds: weakIds,
              }),
            );
          }
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load results');
      } finally {
        setLoading(false);
      }
    })();
  }, [examId, attemptId, user]);

  if (loading) return <LoadingState label={t('common.loading')} />;
  if (error) return <ErrorState message={error} onRetry={() => onNavigate('/exams')} />;
  if (!exam || !attempt) return <EmptyState title={t('exams.noExams')} description={t('exams.noExamsDesc')} />;

  const correctCount = answers.filter((a) => a.is_correct === true).length;
  const incorrectCount = answers.filter((a) => a.is_correct === false).length;
  const unansweredCount = answers.filter((a) => a.answer === undefined || a.answer === null).length;
  const timeUsed = Math.round(attempt.time_used_seconds / 60);

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <button onClick={() => onNavigate('/exams')} className="btn-ghost mb-4 text-sm">
        <ArrowLeft className="w-4 h-4" /> {t('exams.title')}
      </button>

      <div className="card p-6 mb-6">
        <h1 className="text-xl font-bold text-content mb-1">{exam.title}</h1>
        <p className="text-sm text-content-muted mb-6">{attempt.mode === 'exam' ? t('exams.modeExam') : t('exams.modeStudy')} · {new Date(attempt.started_at).toLocaleDateString('fr-FR')}</p>

        {/* Score */}
        <div className="text-center py-6">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary-50 dark:bg-primary-500/10 mb-3">
            <span className="text-3xl font-bold text-primary-600 dark:text-primary-400">{attempt.percentage?.toFixed(0)}%</span>
          </div>
          <p className="text-lg font-semibold text-content">{attempt.score?.toFixed(1)} / {exam.total_marks} {t('exams.marks')}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl bg-surface-muted p-3 text-center">
            <CheckCircle2 className="w-5 h-5 text-success-500 mx-auto mb-1" />
            <p className="text-sm font-semibold text-content">{correctCount}</p>
            <p className="text-xs text-content-muted">{t('exams.correct')}</p>
          </div>
          <div className="rounded-xl bg-surface-muted p-3 text-center">
            <XCircle className="w-5 h-5 text-error-500 mx-auto mb-1" />
            <p className="text-sm font-semibold text-content">{incorrectCount}</p>
            <p className="text-xs text-content-muted">{t('exams.incorrect')}</p>
          </div>
          <div className="rounded-xl bg-surface-muted p-3 text-center">
            <AlertCircle className="w-5 h-5 text-accent-500 mx-auto mb-1" />
            <p className="text-sm font-semibold text-content">{unansweredCount}</p>
            <p className="text-xs text-content-muted">{t('exams.unanswered')}</p>
          </div>
          <div className="rounded-xl bg-surface-muted p-3 text-center">
            <Clock className="w-5 h-5 text-content-subtle mx-auto mb-1" />
            <p className="text-sm font-semibold text-content">{timeUsed}m</p>
            <p className="text-xs text-content-muted">{t('exams.timeUsed')}</p>
          </div>
        </div>
      </div>

      {/* Previous attempts comparison */}
      {allAttempts.length > 1 && (
        <div className="card p-5 mb-6">
          <h2 className="font-semibold text-content mb-3">{t('exams.attemptHistory')}</h2>
          <div className="space-y-2">
            {allAttempts.map((a, i) => (
              <div key={a.id} className={`flex items-center justify-between py-2 px-3 rounded-lg ${a.id === attempt.id ? 'bg-primary-50 dark:bg-primary-500/10' : ''}`}>
                <span className="text-sm text-content">Attempt {allAttempts.length - i}</span>
                <span className="text-sm font-semibold text-content">{a.percentage?.toFixed(0)}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {teacherReport && attempt.mode === 'exam' && (
        <div className="card p-6 mb-6">
          <h2 className="font-semibold text-content mb-4">{t('progress.teacherReport')}</h2>
          <ExamReportPanel
            diagnosis={teacherReport.diagnosis}
            recoveryPlan={teacherReport.recoveryPlan}
            conceptScores={teacherReport.conceptScores}
            onNavigate={onNavigate}
          />
        </div>
      )}

      <div className="flex gap-3">
        <button onClick={() => onNavigate(`/exams/${examId}/study`)} className="btn-secondary">{t('exams.reviewAnswers')}</button>
        <button onClick={() => onNavigate(`/exams/${examId}/exam`)} className="btn-primary">{t('exams.retake')}</button>
      </div>
    </div>
  );
}
