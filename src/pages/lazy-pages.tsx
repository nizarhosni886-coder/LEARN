import { lazy, Suspense, type ReactNode } from 'react';
import { LoadingState } from '@/components/ui/Feedback';

export const DashboardPage = lazy(() => import('@/pages/Dashboard').then((m) => ({ default: m.DashboardPage })));
export const LearnPage = lazy(() => import('@/pages/Learn').then((m) => ({ default: m.LearnPage })));
export const LessonPage = lazy(() => import('@/pages/Learn').then((m) => ({ default: m.LessonPage })));
export const PracticePage = lazy(() => import('@/pages/Practice').then((m) => ({ default: m.PracticePage })));
export const PracticeSessionPage = lazy(() => import('@/pages/Practice').then((m) => ({ default: m.PracticeSessionPage })));
export const ExamsPage = lazy(() => import('@/pages/Exams').then((m) => ({ default: m.ExamsPage })));
export const ExamRunnerPage = lazy(() => import('@/pages/Exams').then((m) => ({ default: m.ExamRunnerPage })));
export const ExamResultsPage = lazy(() => import('@/pages/Exams').then((m) => ({ default: m.ExamResultsPage })));
export const ReviewPage = lazy(() => import('@/pages/Review').then((m) => ({ default: m.ReviewPage })));
export const ProgressPage = lazy(() => import('@/pages/Progress').then((m) => ({ default: m.ProgressPage })));
export const MistakesPage = lazy(() => import('@/pages/Mistakes').then((m) => ({ default: m.MistakesPage })));
export const PlannerPage = lazy(() => import('@/pages/Planner').then((m) => ({ default: m.PlannerPage })));
export const TutorPage = lazy(() => import('@/pages/Tutor').then((m) => ({ default: m.TutorPage })));
export const SettingsPage = lazy(() => import('@/pages/Settings').then((m) => ({ default: m.SettingsPage })));
export const LabPage = lazy(() => import('@/pages/Lab').then((m) => ({ default: m.LabPage })));
export const ChemLabPage = lazy(() => import('@/pages/ChemLab').then((m) => ({ default: m.ChemLabPage })));
export const AdminPage = lazy(() => import('@/pages/Admin').then((m) => ({ default: m.AdminPage })));

export function PageSuspense({ children }: { children: ReactNode }) {
  return <Suspense fallback={<LoadingState />}>{children}</Suspense>;
}
