import { useEffect, useState } from 'react';
import { ChevronRight, BookOpen, Clock, CheckCircle2, Circle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import {
  fetchSubjects, fetchChapters, fetchTopics, fetchConcepts, fetchLessonsByConcept,
  fetchLessonProgress, fetchLessonById, fetchLessonBlocks, fetchConceptById, upsertLessonProgress,
} from '@/lib/data';
import type { Subject, Chapter, Topic, Concept, Lesson, LessonProgress, LessonBlock } from '@/types';
import { LoadingState, ErrorState, EmptyState, PageHeader } from '@/components/ui/Feedback';
import { LessonRenderer } from '@/components/LessonRenderer';

export function LearnPage({ onNavigate, subjectId }: { onNavigate: (p: string) => void; subjectId?: string }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(subjectId ?? null);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [expandedChapter, setExpandedChapter] = useState<string | null>(null);
  const [topics, setTopics] = useState<Record<string, Topic[]>>({});
  const [expandedTopic, setExpandedTopic] = useState<string | null>(null);
  const [concepts, setConcepts] = useState<Record<string, Concept[]>>({});
  const [lessons, setLessons] = useState<Record<string, Lesson[]>>({});
  const [progress, setProgress] = useState<LessonProgress[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const subs = await fetchSubjects();
        setSubjects(subs);
        if (!selectedSubject && subs.length > 0) {
          setSelectedSubject(subs[0].id);
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load content');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  useEffect(() => {
    if (!user) return;
    fetchLessonProgress(user.id).then(setProgress).catch(() => {});
  }, [user]);

  useEffect(() => {
    if (!selectedSubject) return;
    (async () => {
      try {
        const chaps = await fetchChapters(selectedSubject);
        setChapters(chaps);
        // Load topics for all chapters
        const topicMap: Record<string, Topic[]> = {};
        for (const ch of chaps) {
          topicMap[ch.id] = await fetchTopics(ch.id);
        }
        setTopics(topicMap);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load chapters');
      }
    })();
  }, [selectedSubject]);

  const loadConcepts = async (topicId: string) => {
    if (concepts[topicId]) return;
    const cons = await fetchConcepts(topicId);
    setConcepts((prev) => ({ ...prev, [topicId]: cons }));
    // Load lessons for each concept
    const lessonMap: Record<string, Lesson[]> = {};
    for (const con of cons) {
      lessonMap[con.id] = await fetchLessonsByConcept(con.id);
    }
    setLessons((prev) => ({ ...prev, ...lessonMap }));
  };

  if (loading) return <LoadingState label="Loading courses..." />;
  if (error) return <ErrorState message={error} />;

  const getLessonProgress = (lessonId: string): LessonProgress | undefined =>
    progress.find((p) => p.lesson_id === lessonId);

  return (
    <div className="animate-fade-in">
      <PageHeader title="Learn" subtitle="Browse the course tree and start any lesson." />

      {/* Subject tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {subjects.map((sub) => (
          <button
            key={sub.id}
            onClick={() => setSelectedSubject(sub.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
              selectedSubject === sub.id
                ? 'bg-primary-600 text-white'
                : 'bg-surface text-content-muted hover:bg-surface-hover border border-border'
            }`}
          >
            {sub.name}
          </button>
        ))}
      </div>

      {chapters.length === 0 ? (
        <EmptyState title="No chapters yet" description="Content for this subject will appear here." />
      ) : (
        <div className="space-y-3">
          {chapters.map((chapter) => (
            <div key={chapter.id} className="card overflow-hidden">
              <button
                onClick={() => setExpandedChapter(expandedChapter === chapter.id ? null : chapter.id)}
                className="w-full flex items-center gap-3 p-4 text-left hover:bg-surface-hover transition-colors"
              >
                <ChevronRight className={`w-5 h-5 text-content-subtle transition-transform ${expandedChapter === chapter.id ? 'rotate-90' : ''}`} />
                <div className="flex-1">
                  <p className="font-semibold text-content">{chapter.name}</p>
                  {chapter.description && <p className="text-xs text-content-muted mt-0.5">{chapter.description}</p>}
                </div>
                {chapter.is_demo && <span className="badge-demo">Demo</span>}
              </button>

              {expandedChapter === chapter.id && (
                <div className="border-t border-border">
                  {(topics[chapter.id] ?? []).map((topic) => (
                    <div key={topic.id}>
                      <button
                        onClick={() => {
                          setExpandedTopic(expandedTopic === topic.id ? null : topic.id);
                          loadConcepts(topic.id);
                        }}
                        className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-surface-hover transition-colors border-b border-border"
                      >
                        <ChevronRight className={`w-4 h-4 text-content-subtle transition-transform ml-2 ${expandedTopic === topic.id ? 'rotate-90' : ''}`} />
                        <span className="text-sm font-medium text-content flex-1">{topic.name}</span>
                        {topic.is_demo && <span className="badge-demo text-[10px]">Demo</span>}
                      </button>

                      {expandedTopic === topic.id && (concepts[topic.id] ?? []).map((concept) => (
                        <div key={concept.id} className="pl-10 pr-4 py-2 border-b border-border last:border-0">
                          <p className="text-xs font-semibold text-content-muted uppercase tracking-wide mb-2">{concept.name}</p>
                          {(lessons[concept.id] ?? []).map((lesson) => {
                            const prog = getLessonProgress(lesson.id);
                            return (
                              <button
                                key={lesson.id}
                                onClick={() => onNavigate(`/learn/lesson/${lesson.id}`)}
                                className="w-full flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-surface-hover transition-colors text-left group"
                              >
                                {prog?.status === 'completed' ? (
                                  <CheckCircle2 className="w-4 h-4 text-success-500 flex-shrink-0" />
                                ) : prog?.status === 'in_progress' ? (
                                  <Clock className="w-4 h-4 text-accent-500 flex-shrink-0" />
                                ) : (
                                  <Circle className="w-4 h-4 text-content-subtle flex-shrink-0" />
                                )}
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm text-content group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{lesson.title}</p>
                                  <p className="text-xs text-content-subtle">{lesson.estimated_minutes} min</p>
                                </div>
                                {lesson.is_demo && <span className="badge-demo text-[10px]">Demo</span>}
                              </button>
                            );
                          })}
                          {(lessons[concept.id] ?? []).length === 0 && (
                            <p className="text-xs text-content-subtle px-3 py-1">No lessons yet.</p>
                          )}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function LessonPage({ lessonId, onNavigate }: { lessonId: string; onNavigate: (p: string) => void }) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [blocks, setBlocks] = useState<LessonBlock[]>([]);
  const [concept, setConcept] = useState<Concept | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const les = await fetchLessonById(lessonId);
        if (!les) {
          setError('Lesson not found.');
          return;
        }
        setLesson(les);
        const bls = await fetchLessonBlocks(lessonId);
        setBlocks(bls);
        const con = await fetchConceptById(les.concept_id);
        setConcept(con);

        // Update progress
        if (user) {
          await upsertLessonProgress(user.id, lessonId, {
            status: 'in_progress',
            completion_pct: 0,
            last_block_index: 0,
          });
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load lesson');
      } finally {
        setLoading(false);
      }
    })();
  }, [lessonId, user]);

  const handleComplete = async () => {
    if (!user) return;
    await upsertLessonProgress(user.id, lessonId, {
      status: 'completed',
      completion_pct: 100,
      completed_at: new Date().toISOString(),
    });
    onNavigate('/learn');
  };

  if (loading) return <LoadingState label="Loading lesson..." />;
  if (error) return <ErrorState message={error} onRetry={() => onNavigate('/learn')} />;
  if (!lesson) return <ErrorState message="Lesson not found." onRetry={() => onNavigate('/learn')} />;

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      <button onClick={() => onNavigate('/learn')} className="btn-ghost mb-4 text-sm">
        <ChevronRight className="w-4 h-4 rotate-180" /> Back to courses
      </button>

      <div className="mb-6">
        <p className="text-xs text-content-subtle mb-1">{concept?.name ?? ''}</p>
        <h1 className="text-2xl font-bold text-content">{lesson.title}</h1>
        {lesson.summary && <p className="text-content-muted mt-2">{lesson.summary}</p>}
        {lesson.is_demo && <span className="badge-demo mt-2 inline-flex">Demo content</span>}
      </div>

      <LessonRenderer blocks={blocks} />

      <div className="mt-8 flex gap-3">
        <button onClick={handleComplete} className="btn-primary">
          <CheckCircle2 className="w-4 h-4" /> Mark as complete
        </button>
        <button onClick={() => onNavigate('/practice')} className="btn-secondary">
          Practice exercises
        </button>
      </div>
    </div>
  );
}

