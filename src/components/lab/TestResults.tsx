import { CheckCircle2, XCircle } from 'lucide-react';
import type { CodeTestResult } from '@/lib/sandbox/types';

export function TestResults({ results, showHidden }: { results: CodeTestResult[]; showHidden?: boolean }) {
  const visible = showHidden ? results : results.filter((r) => !r.hidden);

  if (visible.length === 0) return null;

  return (
    <div className="space-y-2 mt-4">
      <p className="text-sm font-semibold text-content">Résultats des tests</p>
      {visible.map((r) => (
        <div
          key={r.id}
          className={`rounded-xl border px-4 py-3 ${r.passed ? 'border-success-200 bg-success-50/50 dark:border-success-500/30 dark:bg-success-500/10' : 'border-error-200 bg-error-50/50 dark:border-error-500/30 dark:bg-error-500/10'}`}
        >
          <div className="flex items-center gap-2">
            {r.passed ? (
              <CheckCircle2 className="w-4 h-4 text-success-600 flex-shrink-0" />
            ) : (
              <XCircle className="w-4 h-4 text-error-600 flex-shrink-0" />
            )}
            <span className="text-sm font-medium text-content">{r.name}</span>
          </div>
          {!r.passed && (
            <div className="mt-2 text-xs text-content-muted space-y-1 ml-6">
              {r.expected != null && <p><span className="font-medium">Attendu :</span> {r.expected}</p>}
              {r.actual != null && <p><span className="font-medium">Obtenu :</span> {r.actual}</p>}
              {r.error && <p className="text-error-600">{r.error}</p>}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
