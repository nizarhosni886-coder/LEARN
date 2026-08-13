import { useEffect, useState } from 'react';
import { RefreshCw, Clock, ArrowRight, Calendar } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import { fetchReviewItems, fetchConceptById } from '@/lib/data';
import { isDueForReview } from '@/lib/review';
import type { ReviewItem, Concept } from '@/types';
import { LoadingState, ErrorState, EmptyState, PageHeader } from '@/components/ui/Feedback';

export function ReviewPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const { user } = useAuth();
  const { t } = useI18n();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [items, setItems] = useState<ReviewItem[]>([]);
  const [concepts, setConcepts] = useState<Record<string, Concept>>({});

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const reviews = await fetchReviewItems(user.id);
        setItems(reviews);
        const map: Record<string, Concept> = {};
        for (const r of reviews) {
          if (!map[r.concept_id]) {
            const c = await fetchConceptById(r.concept_id);
            if (c) map[r.concept_id] = c;
          }
        }
        setConcepts(map);
      } catch (e) {
        setError(e instanceof Error ? e.message : t('common.somethingWrong'));
      } finally {
        setLoading(false);
      }
    })();
  }, [user, t]);

  if (loading) return <LoadingState label={t('review.loading')} />;
  if (error) return <ErrorState message={error} />;

  const due = items.filter((i) => isDueForReview(i.next_review_at));
  const upcoming = items.filter((i) => !isDueForReview(i.next_review_at)).sort((a, b) => new Date(a.next_review_at).getTime() - new Date(b.next_review_at).getTime());

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={t('review.title')}
        subtitle={t('review.subtitle')}
        action={
          due.length > 0 ? (
            <button onClick={() => onNavigate('/practice/session?mode=review')} className="btn-primary">
              <RefreshCw className="w-4 h-4" /> {t('review.reviewDue', { n: String(due.length) })}
            </button>
          ) : undefined
        }
      />

      {items.length === 0 ? (
        <EmptyState
          icon={<Calendar className="w-6 h-6" />}
          title={t('review.noItems')}
          description={t('review.noItemsDesc')}
        />
      ) : (
        <div className="space-y-6">
          {due.length > 0 && (
            <div>
              <h2 className="font-semibold text-content mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-error-500" /> {t('review.dueNow')} ({due.length})
              </h2>
              <div className="space-y-2">
                {due.map((item) => {
                  const concept = concepts[item.concept_id];
                  return (
                    <div key={item.id} className="card p-4 flex items-center gap-3">
                      <div className="flex-1">
                        <p className="font-medium text-content text-sm">{concept?.name ?? t('review.unknownConcept')}</p>
                        <div className="flex items-center gap-3 mt-1 text-xs text-content-subtle">
                          <span>{t('review.mastery')}: {item.mastery}%</span>
                          <span>{t('review.reviews')}: {item.review_count}</span>
                          <span>{t('review.confidence')}: {item.confidence}/5</span>
                        </div>
                      </div>
                      <button onClick={() => onNavigate(`/practice/session?mode=review&concept=${item.concept_id}`)} className="btn-secondary text-sm">
                        {t('review.reviewItem')} <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {upcoming.length > 0 && (
            <div>
              <h2 className="font-semibold text-content mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-secondary-500" /> {t('review.upcoming')} ({upcoming.length})
              </h2>
              <div className="space-y-2">
                {upcoming.slice(0, 10).map((item) => {
                  const concept = concepts[item.concept_id];
                  const dueDate = new Date(item.next_review_at);
                  return (
                    <div key={item.id} className="card p-4 flex items-center gap-3 opacity-75">
                      <div className="flex-1">
                        <p className="font-medium text-content text-sm">{concept?.name ?? t('review.unknownConcept')}</p>
                        <div className="flex items-center gap-3 mt-1 text-xs text-content-subtle">
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {dueDate.toLocaleDateString()}</span>
                          <span>{t('review.mastery')}: {item.mastery}%</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
