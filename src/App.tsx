import { useEffect, Suspense, lazy } from 'react';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { useRouter } from '@/lib/router';
import { AppShell } from '@/components/AppShell';
import { AuthScreen } from '@/pages/AuthScreen';
import { LoadingState } from '@/components/ui/Feedback';
import { useI18n } from '@/context/I18nContext';
import { I18nProvider } from '@/context/I18nContext';
import { StudyToolsProvider } from '@/context/StudyToolsContext';
import { validateClientEnv } from '@/lib/env';
import {
  DashboardPage,
  LearnPage,
  LessonPage,
  PracticePage,
  PracticeSessionPage,
  ExamsPage,
  ExamRunnerPage,
  ExamResultsPage,
  ReviewPage,
  ProgressPage,
  MistakesPage,
  PlannerPage,
  TutorPage,
  SettingsPage,
  LabPage,
  ChemLabPage,
  AdminPage,
  PageSuspense,
} from '@/pages/lazy-pages';

const StudyToolsDock = lazy(() =>
  import('@/components/tools/StudyToolsDock').then((m) => ({ default: m.StudyToolsDock })),
);

validateClientEnv();

function AppContent() {
  const { user, profile, loading } = useAuth();
  const { route, navigate } = useRouter();
  const { t } = useI18n();

  useEffect(() => {
    if (!loading && !user && route.path !== '/' && route.path !== '') {
      navigate('/');
    }
    if (!loading && user && (route.path === '/' || route.path === '')) {
      navigate('/dashboard');
    }
  }, [user, loading, route.path, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-surface-subtle flex items-center justify-center">
        <LoadingState label={t('app.loading')} />
      </div>
    );
  }

  if (!user) {
    return <AuthScreen />;
  }

  const renderPage = () => {
    const segs = route.segments;
    const params = route.params;

    if (segs[0] === 'dashboard') return <DashboardPage onNavigate={navigate} />;
    if (segs[0] === 'learn') {
      if (segs[1] === 'lesson' && segs[2]) {
        const blockIdx = params.block ? Number(params.block) : undefined;
        return (
          <LessonPage
            lessonId={segs[2]}
            onNavigate={navigate}
            initialBlockIndex={Number.isFinite(blockIdx) ? blockIdx : undefined}
          />
        );
      }
      return <LearnPage onNavigate={navigate} subjectId={params.subject} />;
    }
    if (segs[0] === 'practice') {
      if (segs[1] === 'session') {
        return (
          <PracticeSessionPage
            onNavigate={navigate}
            mode={params.mode ?? 'quick'}
            conceptId={params.concept}
            collectionId={params.collection}
            exerciseId={params.exercise}
            mistakeId={params.mistake}
          />
        );
      }
      return <PracticePage onNavigate={navigate} mode={params.mode} conceptId={params.concept} />;
    }
    if (segs[0] === 'exams') {
      if (segs[1] && segs[2] === 'study') return <ExamRunnerPage examId={segs[1]} mode="study" onNavigate={navigate} />;
      if (segs[1] && segs[2] === 'exam') return <ExamRunnerPage examId={segs[1]} mode="exam" onNavigate={navigate} />;
      if (segs[1] && segs[2] === 'results') return <ExamResultsPage examId={segs[1]} attemptId={params.attempt} onNavigate={navigate} />;
      return <ExamsPage onNavigate={navigate} />;
    }
    if (segs[0] === 'review') return <ReviewPage onNavigate={navigate} />;
    if (segs[0] === 'progress') return <ProgressPage onNavigate={navigate} />;
    if (segs[0] === 'mistakes') return <MistakesPage onNavigate={navigate} />;
    if (segs[0] === 'planner') return <PlannerPage onNavigate={navigate} />;
    if (segs[0] === 'tutor') return <TutorPage onNavigate={navigate} conceptId={params.concept} mistakeId={params.mistake} />;
    if (segs[0] === 'settings') return <SettingsPage onNavigate={navigate} />;
    if (segs[0] === 'lab') return <LabPage onNavigate={navigate} conceptId={params.concept} />;
    if (segs[0] === 'chem-lab') return <ChemLabPage onNavigate={navigate} />;
    if (segs[0] === 'admin' && profile?.role === 'admin') return <AdminPage onNavigate={navigate} />;
    if (segs[0] === 'profile') return <SettingsPage onNavigate={navigate} />;
    return <DashboardPage onNavigate={navigate} />;
  };

  return (
    <AppShell currentPath={route.path} onNavigate={navigate}>
      <PageSuspense>{renderPage()}</PageSuspense>
      <Suspense fallback={null}>
        <StudyToolsDock />
      </Suspense>
    </AppShell>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <I18nProvider>
          <StudyToolsProvider>
            <AppContent />
          </StudyToolsProvider>
        </I18nProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
