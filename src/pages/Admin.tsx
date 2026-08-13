import { useEffect, useState } from 'react';
import { Shield, Users, BookOpen, FileText, BarChart3, Database, Upload, List } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import { supabase } from '@/lib/supabase';
import { parseAndImport, importBuiltInCurriculum } from '@/lib/import';
import { fetchSubjects, fetchChapters } from '@/lib/data';
import type { Subject, Chapter } from '@/types';
import { PageHeader, LoadingState, ErrorState, EmptyState } from '@/components/ui/Feedback';

type Tab = 'overview' | 'content' | 'import';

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
  const { t } = useI18n();
  const [tab, setTab] = useState<Tab>('overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [recentUsers, setRecentUsers] = useState<Array<{ id: string; display_name: string; created_at: string; role: string }>>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [importText, setImportText] = useState('');
  const [importResult, setImportResult] = useState<string | null>(null);
  const [importing, setImporting] = useState(false);
  const [curriculumImporting, setCurriculumImporting] = useState(false);

  const loadOverview = async () => {
    const [
      { count: users },
      { count: subjectsCount },
      { count: chaptersCount },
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
      subjects: subjectsCount ?? 0,
      chapters: chaptersCount ?? 0,
      lessons: lessons ?? 0,
      exercises: exercises ?? 0,
      exams: exams ?? 0,
      attempts: attempts ?? 0,
      lessonsCompleted: lessonsCompleted ?? 0,
    });

    const { data: recent } = await supabase
      .from('profiles')
      .select('id, display_name, created_at, role')
      .order('created_at', { ascending: false })
      .limit(10);
    setRecentUsers(recent ?? []);
  };

  const loadContent = async () => {
    const subs = await fetchSubjects();
    setSubjects(subs);
    if (subs[0]) {
      setChapters(await fetchChapters(subs[0].id));
    }
  };

  useEffect(() => {
    if (profile?.role !== 'admin') {
      setLoading(false);
      return;
    }
    (async () => {
      try {
        await loadOverview();
        await loadContent();
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Erreur');
      } finally {
        setLoading(false);
      }
    })();
  }, [profile?.role]);

  const handleImportCurriculum = async () => {
    setCurriculumImporting(true);
    setImportResult(null);
    setError(null);
    try {
      const result = await importBuiltInCurriculum();
      setImportResult(
        `Curriculum officiel importé : ${result.subjects} matière(s), ${result.exercises} exercice(s). Les leçons sont approuvées ; importez des exercices authentiques séparément.`,
      );
      await loadOverview();
      await loadContent();
    } catch (e) {
      setError(e instanceof Error ? e.message : t('admin.importError'));
    } finally {
      setCurriculumImporting(false);
    }
  };

  const handleImport = async () => {
    setImporting(true);
    setImportResult(null);
    setError(null);
    try {
      const result = await parseAndImport(importText);
      setImportResult(`${t('admin.importSuccess')}: ${result.subjects} matière(s), ${result.exercises} exercice(s).`);
      await loadOverview();
      await loadContent();
    } catch (e) {
      setError(e instanceof Error ? e.message : t('admin.importError'));
    } finally {
      setImporting(false);
    }
  };

  if (loading) return <LoadingState label={t('admin.title')} />;
  if (profile?.role !== 'admin') {
    return <EmptyState title={t('admin.accessDenied')} description={t('admin.accessDeniedDesc')} icon={<Shield className="w-6 h-6" />} />;
  }
  if (error && tab !== 'import') return <ErrorState message={error} />;
  if (!stats) return null;

  const statCards = [
    { label: t('admin.users'), value: stats.users, icon: Users },
    { label: t('admin.subjects'), value: stats.subjects, icon: BookOpen },
    { label: t('admin.lessons'), value: stats.lessons, icon: BookOpen },
    { label: t('admin.exercises'), value: stats.exercises, icon: FileText },
    { label: t('admin.exams'), value: stats.exams, icon: FileText },
    { label: 'Tentatives', value: stats.attempts, icon: BarChart3 },
  ];

  const tabs: { id: Tab; label: string; icon: typeof Shield }[] = [
    { id: 'overview', label: t('admin.overview'), icon: BarChart3 },
    { id: 'content', label: t('admin.content'), icon: List },
    { id: 'import', label: t('admin.import'), icon: Upload },
  ];

  return (
    <div className="animate-fade-in space-y-6">
      <PageHeader title={t('admin.title')} subtitle={t('admin.subtitle')} />

      <div className="flex gap-2 flex-wrap">
        {tabs.map((tb) => {
          const Icon = tb.icon;
          return (
            <button
              key={tb.id}
              onClick={() => setTab(tb.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${tab === tb.id ? 'bg-primary-600 text-white' : 'bg-surface border border-border text-content-muted hover:bg-surface-hover'}`}
            >
              <Icon className="w-4 h-4" /> {tb.label}
            </button>
          );
        })}
      </div>

      {tab === 'overview' && (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {statCards.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="card p-4">
                  <Icon className="w-4 h-4 text-primary-500 mb-2" />
                  <p className="text-2xl font-bold text-content">{stat.value}</p>
                  <p className="text-xs text-content-muted">{stat.label}</p>
                </div>
              );
            })}
          </div>
          {recentUsers.length > 0 && (
            <div className="card p-5">
              <h2 className="font-semibold text-content mb-4">{t('admin.recentUsers')}</h2>
              <div className="space-y-2">
                {recentUsers.map((u) => (
                  <div key={u.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <div>
                      <p className="text-sm font-medium text-content">{u.display_name}</p>
                      <p className="text-xs text-content-subtle">{new Date(u.created_at).toLocaleDateString('fr-FR')}</p>
                    </div>
                    <span className="badge">{u.role}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {tab === 'content' && (
        <div className="card p-5 space-y-4">
          <p className="text-sm text-content-muted">
            Aperçu du contenu en base. Utilise l&apos;import JSON pour ajouter des chapitres, leçons et exercices sans modifier le code.
          </p>
          {subjects.length === 0 ? (
            <EmptyState title="Aucune matière" description={t('admin.noContentHint')} icon={<Database className="w-6 h-6" />} />
          ) : (
            subjects.map((sub) => (
              <div key={sub.id}>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-semibold text-content">{sub.name}</h3>
                </div>
                <ul className="text-sm text-content-muted space-y-1 ml-4">
                  {chapters.filter((c) => c.subject_id === sub.id).map((ch) => (
                    <li key={ch.id}>· {ch.name}</li>
                  ))}
                </ul>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'import' && (
        <div className="card p-5 space-y-4">
          <div className="rounded-xl border border-primary-200 dark:border-primary-500/30 bg-primary-50/50 dark:bg-primary-500/5 p-4 space-y-3">
            <h3 className="font-semibold text-content">{t('admin.curriculumImportTitle')}</h3>
            <p className="text-sm text-content-muted">{t('admin.curriculumImportHelp')}</p>
            <button
              onClick={handleImportCurriculum}
              disabled={curriculumImporting}
              className="btn-primary"
            >
              <Database className="w-4 h-4" />
              {curriculumImporting ? t('common.loading') : t('admin.curriculumImportButton')}
            </button>
          </div>
          <p className="text-sm text-content-muted">{t('admin.importHelp')}</p>
          <textarea
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder='{"version": 1, "subjects": [...]}'
            className="input min-h-[240px] font-mono text-xs"
          />
          {importResult && <p className="text-sm text-success-600 dark:text-success-400">{importResult}</p>}
          {error && <p className="text-sm text-error-600">{error}</p>}
          <button onClick={handleImport} disabled={importing || !importText.trim()} className="btn-primary">
            <Upload className="w-4 h-4" /> {importing ? t('common.loading') : t('common.import')}
          </button>
        </div>
      )}
    </div>
  );
}
