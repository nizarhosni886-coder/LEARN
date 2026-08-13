import { Brain, ArrowRight, Clock, AlertTriangle, CheckCircle2, BookOpen } from 'lucide-react';
import type { TeacherInsight } from '@/lib/diagnostics';
import type { RecoveryBlock } from '@/lib/diagnostics';
import { useI18n } from '@/context/I18nContext';

const insightIcons = {
  strength: CheckCircle2,
  weakness: AlertTriangle,
  pattern: Brain,
  review: BookOpen,
  exam: Clock,
};

export function TeacherInsightsList({ insights }: { insights: TeacherInsight[] }) {
  const { t } = useI18n();
  if (insights.length === 0) {
    return <p className="text-sm text-content-muted">{t('diagnostics.noInsights')}</p>;
  }

  return (
    <ul className="space-y-3">
      {insights.map((insight, i) => {
        const Icon = insightIcons[insight.type] ?? Brain;
        return (
          <li key={i} className="flex gap-3 rounded-xl border border-border p-3 bg-surface-muted/30">
            <Icon className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-content">{insight.title}</p>
              <p className="text-xs text-content-muted mt-0.5">{insight.detail}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export function RecoveryPlanList({
  blocks,
  onNavigate,
}: {
  blocks: RecoveryBlock[];
  onNavigate: (path: string) => void;
}) {
  const { t } = useI18n();

  return (
    <div className="space-y-2">
      {blocks.map((block, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onNavigate(block.action)}
          className="w-full flex items-center gap-4 rounded-xl border border-border p-4 text-left hover:bg-surface-hover transition-colors group"
        >
          <div className="w-10 h-10 rounded-xl bg-accent-50 dark:bg-accent-500/10 flex items-center justify-center text-accent-600 dark:text-accent-400 flex-shrink-0">
            <span className="text-sm font-bold">{block.minutes}m</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-content text-sm">{block.title}</p>
            <p className="text-xs text-content-muted mt-0.5">{block.reason}</p>
          </div>
          <ArrowRight className="w-4 h-4 text-content-subtle group-hover:translate-x-0.5 transition-transform flex-shrink-0" />
        </button>
      ))}
      <p className="text-xs text-content-subtle mt-2">{t('diagnostics.recoveryNote')}</p>
    </div>
  );
}

export function ExamReportPanel({
  diagnosis,
  recoveryPlan,
  conceptScores,
  onNavigate,
}: {
  diagnosis: string;
  recoveryPlan: RecoveryBlock[];
  conceptScores: Array<{ conceptName: string; pct: number; correct: number; total: number }>;
  onNavigate: (path: string) => void;
}) {
  const { t } = useI18n();

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border bg-surface-muted/40 p-4">
        <h3 className="text-sm font-semibold text-content mb-2">{t('diagnostics.examDiagnosis')}</h3>
        <p className="text-sm text-content-muted">{diagnosis}</p>
      </div>

      {conceptScores.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-content mb-3">{t('diagnostics.conceptBreakdown')}</h3>
          <div className="space-y-2">
            {conceptScores.map((c) => (
              <div key={c.conceptName} className="flex items-center gap-3">
                <span className="text-sm text-content flex-1 truncate">{c.conceptName}</span>
                <span className="text-xs text-content-subtle">{c.correct}/{c.total}</span>
                <span className={`text-xs font-semibold w-10 text-right ${c.pct >= 60 ? 'text-success-600' : 'text-warning-600'}`}>
                  {c.pct}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="text-sm font-semibold text-content mb-3">{t('diagnostics.recoveryPlan')}</h3>
        <RecoveryPlanList blocks={recoveryPlan} onNavigate={onNavigate} />
      </div>
    </div>
  );
}
