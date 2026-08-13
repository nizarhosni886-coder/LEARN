import { TrendingUp, TrendingDown, Minus, Circle } from 'lucide-react';
import type { KnowledgeGraphEntry } from '@/lib/diagnostics';
import { useI18n } from '@/context/I18nContext';

const bucketStyle: Record<string, { icon: typeof TrendingUp; color: string; label: string }> = {
  strong: { icon: TrendingUp, color: 'text-success-600 dark:text-success-400', label: 'strong' },
  developing: { icon: Minus, color: 'text-primary-600 dark:text-primary-400', label: 'developing' },
  weak: { icon: TrendingDown, color: 'text-warning-600 dark:text-warning-400', label: 'weak' },
  unstarted: { icon: Circle, color: 'text-content-subtle', label: 'unstarted' },
};

export function KnowledgeGraph({
  entries,
  onConceptClick,
}: {
  entries: KnowledgeGraphEntry[];
  onConceptClick?: (conceptId: string) => void;
}) {
  const { t } = useI18n();
  const buckets = ['strong', 'developing', 'weak', 'unstarted'] as const;

  return (
    <div className="space-y-4">
      {buckets.map((bucket) => {
        const items = entries.filter((e) => e.bucket === bucket);
        if (items.length === 0) return null;
        const style = bucketStyle[bucket];
        const Icon = style.icon;
        return (
          <div key={bucket}>
            <div className="flex items-center gap-2 mb-2">
              <Icon className={`w-4 h-4 ${style.color}`} />
              <p className="text-xs font-semibold uppercase tracking-wide text-content-muted">
                {t(`diagnostics.bucket.${bucket}`)} ({items.length})
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <button
                  key={item.conceptId}
                  type="button"
                  onClick={() => onConceptClick?.(item.conceptId)}
                  className="px-3 py-1.5 rounded-lg text-xs border border-border bg-surface hover:bg-surface-hover transition-colors text-left"
                >
                  <span className="text-content font-medium">{item.conceptName}</span>
                  {item.masteryScore != null && (
                    <span className="text-content-subtle ml-2">{item.masteryScore} %</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        );
      })}
      {entries.every((e) => e.bucket === 'unstarted') && (
        <p className="text-sm text-content-muted">{t('diagnostics.noGraphData')}</p>
      )}
    </div>
  );
}
