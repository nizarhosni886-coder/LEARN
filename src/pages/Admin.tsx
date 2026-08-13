import { useEffect, useState } from 'react';
import { Shield, Users, BookOpen, FileText, BarChart3, Database, Upload, List, Layers, ClipboardCheck, Terminal, FlaskConical } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import { supabase } from '@/lib/supabase';
import { importBuiltInCurriculum, importBuiltInExercises, importBuiltInBacExams, importTicPracticalLabExercises, importChimieLabExercises, stageLegacyImportFromJson } from '@/lib/import';
import { TextbookUploadWizard } from '@/components/admin/TextbookUploadWizard';
import { fetchSubjects, fetchChapters, fetchExerciseCollections, fetchImportItems } from '@/lib/data';
import { AdminContentReview } from '@/components/admin/ContentReview';
import type { Subject, Chapter } from '@/types';
import { getSubjectMeta } from '@/lib/subject-behavior';
import { PageHeader, LoadingState, ErrorState, EmptyState } from '@/components/ui/Feedback';

type Tab = 'overview' | 'content' | 'import' | 'review';

interface AdminStats {
  users: number;
  subjects: number;
  chapters: number;
  lessons: number;
  exercises: number;
  collections: number;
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
  const [exerciseImporting, setExerciseImporting] = useState(false);
  const [bacImporting, setBacImporting] = useState(false);
  const [labImporting, setLabImporting] = useState(false);
  const [chimieImporting, setChimieImporting] = useState(false);
  const [pendingReviewCount, setPendingReviewCount] = useState(0);
  const [collections, setCollections] = useState<Awaited<ReturnType<typeof fetchExerciseCollections>>>([]);

  const refreshPendingCount = async () => {
    const pending = await fetchImportItems(['unreviewed', 'reviewed']);
    setPendingReviewCount(pending.length);
  };

  const loadOverview = async () => {
    const [
      { count: users },
      { count: subjectsCount },
      { count: chaptersCount },
      { count: lessons },
      { count: exercises },
      { count: collectionsCount },
      { count: exams },
      { count: attempts },
      { count: lessonsCompleted },
    ] = await Promise.all([
      supabase.from('profiles').select('*', { count: 'exact', head: true }),
      supabase.from('subjects').select('*', { count: 'exact', head: true }),
      supabase.from('chapters').select('*', { count: 'exact', head: true }),
      supabase.from('lessons').select('*', { count: 'exact', head: true }),
      supabase.from('exercises').select('*', { count: 'exact', head: true }),
      supabase.from('exercise_collections').select('*', { count: 'exact', head: true }),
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
      collections: collectionsCount ?? 0,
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
    const [subs, cols] = await Promise.all([fetchSubjects(), fetchExerciseCollections()]);
    setSubjects(subs);
    setCollections(cols);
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
        await refreshPendingCount();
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

  const handleImportExercises = async () => {
    setExerciseImporting(true);
    setImportResult(null);
    setError(null);
    try {
      const result = await importBuiltInExercises();
      setImportResult(`Exercices importés : ${result.exercises} exercice(s), ${result.collections} collection(s).`);
      await loadOverview();
      await loadContent();
    } catch (e) {
      setError(e instanceof Error ? e.message : t('admin.importError'));
    } finally {
      setExerciseImporting(false);
    }
  };

  const handleImportBacExams = async () => {
    setBacImporting(true);
    setImportResult(null);
    setError(null);
    try {
      const result = await importBuiltInBacExams();
      setImportResult(`Examens BAC importés : ${result.exams} examen(s), ${result.exercises} exercice(s) extraits.`);
      await loadOverview();
      await loadContent();
    } catch (e) {
      setError(e instanceof Error ? e.message : t('admin.importError'));
    } finally {
      setBacImporting(false);
    }
  };

  const handleImportLabExercises = async () => {
    setLabImporting(true);
    setImportResult(null);
    setError(null);
    try {
      const result = await importTicPracticalLabExercises();
      setImportResult(`${t('admin.labImportTitle')} : ${result.exercises} exercice(s) importé(s).`);
      await loadOverview();
      await loadContent();
    } catch (e) {
      setError(e instanceof Error ? e.message : t('admin.importError'));
    } finally {
      setLabImporting(false);
    }
  };

  const handleImportChimieExercises = async () => {
    setChimieImporting(true);
    setImportResult(null);
    setError(null);
    try {
      const result = await importChimieLabExercises();
      setImportResult(`${t('admin.chimieImportTitle')} : ${result.exercises} exercice(s) importé(s).`);
      await loadOverview();
      await loadContent();
    } catch (e) {
      setError(e instanceof Error ? e.message : t('admin.importError'));
    } finally {
      setChimieImporting(false);
    }
  };

  const handleImport = async () => {
    setImporting(true);
    setImportResult(null);
    setError(null);
    try {
      const result = await stageLegacyImportFromJson(importText, profile?.id);
      setImportResult(
        `${t('admin.stageSuccess')}: ${result.itemCount} élément(s) en file de révision. Voir l'onglet Révision.`,
      );
      await loadOverview();
      await loadContent();
      await refreshPendingCount();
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
  if (error && tab !== 'import' && tab !== 'review') return <ErrorState message={error} />;
  if (!stats) return null;

  const statCards = [
    { label: t('admin.users'), value: stats.users, icon: Users },
    { label: t('admin.subjects'), value: stats.subjects, icon: BookOpen },
    { label: t('admin.lessons'), value: stats.lessons, icon: BookOpen },
    { label: t('admin.exercises'), value: stats.exercises, icon: FileText },
    { label: 'Collections', value: stats.collections, icon: Layers },
    { label: t('admin.exams'), value: stats.exams, icon: FileText },
    { label: 'Tentatives', value: stats.attempts, icon: BarChart3 },
  ];

  const tabs: { id: Tab; label: string; icon: typeof Shield }[] = [
    { id: 'overview', label: t('admin.overview'), icon: BarChart3 },
    { id: 'content', label: t('admin.content'), icon: List },
    { id: 'review', label: t('admin.review'), icon: ClipboardCheck },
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
              {tb.id === 'review' && pendingReviewCount > 0 && (
                <span className="ml-1 px-1.5 py-0.5 rounded-full bg-accent-500 text-white text-[10px]">{pendingReviewCount}</span>
              )}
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
            <>
              {subjects.map((sub) => {
                const meta = getSubjectMeta(sub);
                return (
                <div key={sub.id}>
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <h3 className="font-semibold text-content">{sub.name}</h3>
                    {meta && (
                      <>
                        <span className="badge text-[10px]">{meta.family.toUpperCase()}</span>
                        <span className="badge text-[10px]">{meta.contentLocale.toUpperCase()}</span>
                        {meta.practicalEnvironment && (
                          <span className="badge text-[10px]">{meta.practicalEnvironment}</span>
                        )}
                      </>
                    )}
                  </div>
                  <ul className="text-sm text-content-muted space-y-1 ml-4">
                    {chapters.filter((c) => c.subject_id === sub.id).map((ch) => (
                      <li key={ch.id}>· {ch.name}</li>
                    ))}
                  </ul>
                </div>
              );})}
              {collections.length > 0 && (
                <div className="mt-6 pt-4 border-t border-border">
                  <h3 className="font-semibold text-content mb-2">Collections d&apos;exercices</h3>
                  <ul className="text-sm text-content-muted space-y-1">
                    {collections.map((c) => (
                      <li key={c.id}>· {c.title} <span className="text-content-subtle">({c.source_type})</span></li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {tab === 'review' && <AdminContentReview />}

      {tab === 'import' && (
        <div className="card p-5 space-y-4">
          <TextbookUploadWizard onStaged={() => void refreshPendingCount()} />
          <div className="rounded-xl border border-primary-200 dark:border-primary-500/30 bg-primary-50/50 dark:bg-primary-500/5 p-4 space-y-3">
            <h3 className="font-semibold text-content">{t('admin.curriculumImportTitle')}</h3>
            <p className="text-sm text-content-muted">{t('admin.curriculumImportHelp')}</p>
            <p className="text-sm text-content-muted">{t('admin.languageCurriculumNote')}</p>
            <button
              onClick={handleImportCurriculum}
              disabled={curriculumImporting}
              className="btn-primary"
            >
              <Database className="w-4 h-4" />
              {curriculumImporting ? t('common.loading') : t('admin.curriculumImportButton')}
            </button>
          </div>
          <div className="rounded-xl border border-secondary-200 dark:border-secondary-500/30 bg-secondary-50/50 dark:bg-secondary-500/5 p-4 space-y-3">
            <h3 className="font-semibold text-content">Exercices & séries BAC Master</h3>
            <p className="text-sm text-content-muted">
              Importe les séries de démonstration (Suites réelles, Limites) avec exercices atomiques et multi-parties.
            </p>
            <button onClick={handleImportExercises} disabled={exerciseImporting} className="btn-secondary">
              <Layers className="w-4 h-4" />
              {exerciseImporting ? t('common.loading') : 'Importer exercices & collections'}
            </button>
          </div>
          <div className="rounded-xl border border-accent-200 dark:border-accent-500/30 bg-accent-50/50 dark:bg-accent-500/5 p-4 space-y-3">
            <h3 className="font-semibold text-content">Archives examens type BAC</h3>
            <p className="text-sm text-content-muted">
              Importe un examen d&apos;entraînement complet avec exercices extraits individuellement (Suites, Limites).
            </p>
            <button onClick={handleImportBacExams} disabled={bacImporting} className="btn-secondary">
              <FileText className="w-4 h-4" />
              {bacImporting ? t('common.loading') : 'Importer examen type BAC'}
            </button>
          </div>
          <div className="rounded-xl border border-teal-200 dark:border-teal-500/30 bg-teal-50/50 dark:bg-teal-500/5 p-4 space-y-3">
            <h3 className="font-semibold text-content">{t('admin.labImportTitle')}</h3>
            <p className="text-sm text-content-muted">{t('admin.labImportHelp')}</p>
            <button onClick={handleImportLabExercises} disabled={labImporting} className="btn-secondary">
              <Terminal className="w-4 h-4" />
              {labImporting ? t('common.loading') : t('admin.labImportButton')}
            </button>
          </div>
          <div className="rounded-xl border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-500/5 p-4 space-y-3">
            <h3 className="font-semibold text-content">{t('admin.chimieImportTitle')}</h3>
            <p className="text-sm text-content-muted">{t('admin.chimieImportHelp')}</p>
            <button onClick={handleImportChimieExercises} disabled={chimieImporting} className="btn-secondary">
              <FlaskConical className="w-4 h-4" />
              {chimieImporting ? t('common.loading') : t('admin.chimieImportButton')}
            </button>
          </div>
          <p className="text-sm text-content-muted">{t('admin.importHelp')}</p>
          <p className="text-xs text-accent-600 dark:text-accent-400">{t('admin.importStageNote')}</p>
          <textarea
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder='{"version": 1, "subjects": [...]}'
            className="input min-h-[240px] font-mono text-xs"
          />
          {importResult && <p className="text-sm text-success-600 dark:text-success-400">{importResult}</p>}
          {error && <p className="text-sm text-error-600">{error}</p>}
          <button onClick={handleImport} disabled={importing || !importText.trim()} className="btn-primary">
            <Upload className="w-4 h-4" /> {importing ? t('common.loading') : t('admin.submitForReview')}
          </button>
        </div>
      )}
    </div>
  );
}
