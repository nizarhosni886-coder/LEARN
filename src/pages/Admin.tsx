import { useEffect, useState } from 'react';
import { Shield, Users, BookOpen, FileText, BarChart3, Database } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import { PageHeader, LoadingState, ErrorState, EmptyState } from '@/components/ui/Feedback';

interface AdminStats {
  users: number;
  subjects: number;
  chapters: number;
  lessons: number;
  exercises: number;
  exams: number;
  attempts: number;
  lessonsCompleted: number;
}

export function AdminPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const { profile } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [recentUsers, setRecentUsers] = useState<Array<{ id: string; display_name: string; created_at: string }>>([]);

  useEffect(() => {
    (async () => {
      try {
        const [
          { count: users },
          { count: subjects },
          { count: chapters },
          { count: lessons },
          { count: exercises },
          { count: exams },
          { count: attempts },
          { count: lessonsCompleted },
        ] = await Promise.all([
          supabase.from('profiles').select('*', { count: 'exact', head: true }),
          supabase.from('subjects').select('*', { count: 'exact', head: true }),
          supabase.from('chapters').select('*', { count: 'exact', head: true }),
          supabase.from('lessons').select('*', { count: 'exact', head: true }),
          supabase.from('exercises').select('*', { count: 'exact', head: true }),
          supabase.from('exam_sets').select('*', { count: 'exact', head: true }),
          supabase.from('exercise_attempts').select('*', { count: 'exact', head: true }),
          supabase.from('lesson_progress').select('*', { count: 'exact', head: true }).eq('status', 'completed'),
        ]);

        setStats({
          users: users ?? 0,
          subjects: subjects ?? 0,
          chapters: chapters ?? 0,
          lessons: lessons ?? 0,
          exercises: exercises ?? 0,
          exams: exams ?? 0,
          attempts: attempts ?? 0,
          lessonsCompleted: lessonsCompleted ?? 0,
        });

        const { data: recent } = await supabase
          .from('profiles')
          .select('id, display_name, created_at')
          .order('created_at', { ascending: false })
          .limit(10);
        setRecentUsers(recent ?? []);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load admin data');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <LoadingState label="Loading admin dashboard..." />;
  if (error) return <ErrorState message={error} />;
  if (profile?.role !== 'admin') {
    return <EmptyState title="Access denied" description="You need administrator privileges to view this page." icon={<Shield className="w-6 h-6" />} />;
  }

  if (!stats) return null;

  const statCards = [
    { label: 'Users', value: stats.users, icon: Users, color: 'text-primary-600 dark:text-primary-400' },
    { label: 'Subjects', value: stats.subjects, icon: BookOpen, color: 'text-secondary-600 dark:text-secondary-400' },
    { label: 'Lessons', value: stats.lessons, icon: BookOpen, color: 'text-accent-600 dark:text-accent-400' },
    { label: 'Exercises', value: stats.exercises, icon: FileText, color: 'text-success-600 dark:text-success-400' },
    { label: 'Exams', value: stats.exams, icon: FileText, color: 'text-error-600 dark:text-error-400' },
    { label: 'Attempts', value: stats.attempts, icon: BarChart3, color: 'text-primary-600 dark:text-primary-400' },
    { label: 'Lessons Completed', value: stats.lessonsCompleted, icon: BookOpen, color: 'text-secondary-600 dark:text-secondary-400' },
    { label: 'Chapters', value: stats.chapters, icon: Database, color: 'text-accent-600 dark:text-accent-400' },
  ];

  return (
    <div className="animate-fade-in space-y-6">
      <PageHeader title="Admin" subtitle="Platform overview and content statistics." />

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="card p-4">
              <div className={`w-9 h-9 rounded-xl bg-surface-muted flex items-center justify-center mb-2 ${stat.color}`}>
                <Icon className="w-4 h-4" />
              </div>
              <p className="text-2xl font-bold text-content">{stat.value}</p>
              <p className="text-xs text-content-muted">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {recentUsers.length > 0 && (
        <div className="card p-5">
          <h2 className="font-semibold text-content mb-4">Recent Users</h2>
          <div className="space-y-2">
            {recentUsers.map((u) => (
              <div key={u.id} className="flex items-center gap-3 py-2 border-b border-border last:border-0">
                <div className="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-500/15 flex items-center justify-center text-primary-700 dark:text-primary-400 font-semibold text-sm">
                  {u.display_name?.[0]?.toUpperCase() ?? '?'}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-content">{u.display_name}</p>
                  <p className="text-xs text-content-subtle">{new Date(u.created_at).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
