import type { BacReadinessDimension } from '@/lib/diagnostics';
import { useI18n } from '@/context/I18nContext';

export function BacReadinessPanel({ dimensions }: { dimensions: BacReadinessDimension[] }) {
  const { t } = useI18n();
  const withData = dimensions.filter((d) => d.score != null);

  if (withData.length === 0) {
    return (
      <p className="text-sm text-content-muted">{t('diagnostics.noReadinessData')}</p>
    );
  }

  return (
    <div className="space-y-4">
      {dimensions.map((dim) => (
        <div key={dim.key}>
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm font-medium text-content">{dim.label}</span>
            <span className="text-sm font-semibold text-content">
              {dim.score != null ? `${dim.score} %` : '—'}
            </span>
          </div>
          {dim.score != null ? (
            <div className="h-2 rounded-full bg-surface-muted overflow-hidden">
              <div
                className="h-full rounded-full bg-primary-500 transition-all"
                style={{ width: `${Math.min(100, dim.score)}%` }}
              />
            </div>
          ) : (
            <div className="h-2 rounded-full bg-surface-muted" />
          )}
          <p className="text-xs text-content-subtle mt-1">{dim.evidence}</p>
        </div>
      ))}
    </div>
  );
}
