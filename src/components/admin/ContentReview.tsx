import { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, Tag, FileText, Layers, AlertCircle, BookOpen } from 'lucide-react';
import { useI18n } from '@/context/I18nContext';
import {
  fetchImportJobs, fetchImportItems, publishImportItem, rejectImportItem, updateImportItemTags,
} from '@/lib/data';
import type { ContentImportItem, TagSuggestion } from '@/types';
import { MathText } from '@/components/MathText';
import { LoadingState, EmptyState } from '@/components/ui/Feedback';

export function AdminContentReview() {
  const { t } = useI18n();
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<ContentImportItem[]>([]);
  const [acting, setActing] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const pending = await fetchImportItems(['unreviewed', 'reviewed']);
      setItems(pending);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erreur');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  const handleApprove = async (item: ContentImportItem) => {
    setActing(item.id);
    setError(null);
    try {
      const conceptSlug = item.concept_slugs[0];
      if (item.item_type === 'exercise' && conceptSlug) {
        await updateImportItemTags(item.id, item.concept_slugs, item.chapter_slugs);
      }
      await publishImportItem(item.id);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erreur');
    } finally {
      setActing(null);
    }
  };

  const handleReject = async (item: ContentImportItem) => {
    setActing(item.id);
    setError(null);
    try {
      await rejectImportItem(item.id);
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erreur');
    } finally {
      setActing(null);
    }
  };

  const applySuggestion = async (item: ContentImportItem, suggestion: TagSuggestion) => {
    const concepts = [...new Set([suggestion.concept_slug, ...item.concept_slugs])];
    const chapters = [...new Set([suggestion.chapter_slug, ...item.chapter_slugs])];
    await updateImportItemTags(item.id, concepts, chapters);
    setItems((prev) =>
      prev.map((i) => (i.id === item.id ? { ...i, concept_slugs: concepts, chapter_slugs: chapters } : i)),
    );
  };

  if (loading) return <LoadingState label={t('admin.reviewLoading')} />;

  if (items.length === 0) {
    return (
      <EmptyState
        icon={<AlertCircle className="w-6 h-6" />}
        title={t('admin.reviewEmpty')}
        description={t('admin.reviewEmptyDesc')}
      />
    );
  }

  const typeIcon = (type: string) => {
    if (type === 'collection') return <Layers className="w-4 h-4" />;
    if (type === 'exam') return <FileText className="w-4 h-4" />;
    if (type === 'curriculum_draft') return <BookOpen className="w-4 h-4" />;
    return <FileText className="w-4 h-4" />;
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-content-muted">{t('admin.reviewHelp')}</p>
      <div className="rounded-lg border border-warning-200 dark:border-warning-500/30 bg-warning-50/50 dark:bg-warning-500/5 px-4 py-3 text-sm text-content-muted">
        <p className="font-medium text-content mb-1">{t('admin.reviewOcrTitle')}</p>
        <p>{t('admin.reviewOcrHelp')}</p>
      </div>
      {error && <p className="text-sm text-error-600">{error}</p>}

      {items.map((item) => {
        const body =
          item.item_type === 'exercise'
            ? String((item.payload as { body?: string }).body ?? '')
            : item.item_type === 'curriculum_draft'
              ? `${(item.payload as { subjects?: Array<{ chapters?: unknown[] }> }).subjects?.[0]?.chapters?.length ?? 0} chapitre(s) proposé(s)`
              : item.title ?? '';
        const suggestions = item.suggested_tags as TagSuggestion[];

        return (
          <div key={item.id} className="card p-5 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                {typeIcon(item.item_type)}
                <div className="min-w-0">
                  <h3 className="font-semibold text-content truncate">{item.title ?? item.item_type}</h3>
                  <p className="text-xs text-content-muted">
                    {item.subject_slug} · {item.item_type} · {item.status}
                  </p>
                </div>
              </div>
              <span className="badge shrink-0">{t('admin.reviewPending')}</span>
            </div>

            {body && (
              <div className="text-sm text-content bg-surface-muted rounded-lg p-3 max-h-32 overflow-y-auto">
                <MathText>{body.length > 500 ? `${body.slice(0, 500)}…` : body}</MathText>
              </div>
            )}

            {(item.concept_slugs.length > 0 || suggestions.length > 0) && (
              <div>
                <p className="text-xs font-semibold text-content-muted mb-2 flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5" /> {t('admin.suggestedTags')}
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.concept_slugs.map((slug) => (
                    <span key={slug} className="badge bg-primary-50 text-primary-700 dark:bg-primary-500/10 dark:text-primary-400">
                      {slug}
                    </span>
                  ))}
                  {suggestions.map((s) => (
                    <button
                      key={`${s.concept_slug}-${s.confidence}`}
                      type="button"
                      onClick={() => void applySuggestion(item, s)}
                      className="badge hover:bg-accent-100 dark:hover:bg-accent-500/10 cursor-pointer"
                      title={s.reason}
                    >
                      {s.concept_slug} ({Math.round(s.confidence * 100)}%)
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-2 pt-1">
              <button
                onClick={() => void handleApprove(item)}
                disabled={acting === item.id}
                className="btn-primary text-sm"
              >
                <CheckCircle2 className="w-4 h-4" /> {t('admin.approvePublish')}
              </button>
              <button
                onClick={() => void handleReject(item)}
                disabled={acting === item.id}
                className="btn-secondary text-sm"
              >
                <XCircle className="w-4 h-4" /> {t('admin.reject')}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
