import { useEffect } from 'react';
import { AuthProvider, useAuth } from '@/context/AuthContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { useRouter } from '@/lib/router';
import { AppShell } from '@/components/AppShell';
import { AuthScreen } from '@/pages/AuthScreen';
import { DashboardPage } from '@/pages/Dashboard';
import { LearnPage, LessonPage } from '@/pages/Learn';
import { PracticePage, PracticeSessionPage } from '@/pages/Practice';
import { ExamsPage, ExamRunnerPage, ExamResultsPage } from '@/pages/Exams';
import { ReviewPage } from '@/pages/Review';
import { ProgressPage } from '@/pages/Progress';
import { MistakesPage } from '@/pages/Mistakes';
import { PlannerPage } from '@/pages/Planner';
import { TutorPage } from '@/pages/Tutor';
import { SettingsPage } from '@/pages/Settings';
import { AdminPage } from '@/pages/Admin';
import { LoadingState } from '@/components/ui/Feedback';
import { useI18n } from '@/context/I18nContext';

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

    // /dashboard
    if (segs[0] === 'dashboard') return <DashboardPage onNavigate={navigate} />;

    // /learn
    if (segs[0] === 'learn') {
      if (segs[1] === 'lesson' && segs[2]) return <LessonPage lessonId={segs[2]} onNavigate={navigate} />;
      return <LearnPage onNavigate={navigate} subjectId={params.subject} />;
    }

    // /practice
    if (segs[0] === 'practice') {
      if (segs[1] === 'session') return <PracticeSessionPage onNavigate={navigate} mode={params.mode ?? 'quick'} conceptId={params.concept} />;
      return <PracticePage onNavigate={navigate} mode={params.mode} />;
    }

    // /exams
    if (segs[0] === 'exams') {
      if (segs[1] && segs[2] === 'study') return <ExamRunnerPage examId={segs[1]} mode="study" onNavigate={navigate} />;
      if (segs[1] && segs[2] === 'exam') return <ExamRunnerPage examId={segs[1]} mode="exam" onNavigate={navigate} />;
      if (segs[1] && segs[2] === 'results') return <ExamResultsPage examId={segs[1]} attemptId={params.attempt} onNavigate={navigate} />;
      return <ExamsPage onNavigate={navigate} />;
    }

    // /review
    if (segs[0] === 'review') return <ReviewPage onNavigate={navigate} />;

    // /progress
    if (segs[0] === 'progress') return <ProgressPage onNavigate={navigate} />;

    // /mistakes
    if (segs[0] === 'mistakes') return <MistakesPage onNavigate={navigate} />;

    // /planner
    if (segs[0] === 'planner') return <PlannerPage onNavigate={navigate} />;

    // /tutor
    if (segs[0] === 'tutor') return <TutorPage onNavigate={navigate} />;

    // /settings
    if (segs[0] === 'settings') return <SettingsPage onNavigate={navigate} />;

    // /admin
    if (segs[0] === 'admin' && profile?.role === 'admin') return <AdminPage onNavigate={navigate} />;

    // /profile -> settings
    if (segs[0] === 'profile') return <SettingsPage onNavigate={navigate} />;

    // Default: dashboard
    return <DashboardPage onNavigate={navigate} />;
  };

  return (
    <AppShell currentPath={route.path} onNavigate={navigate}>
      {renderPage()}
    </AppShell>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
