import { GitBranch, AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { Concept } from '@/types';
import type { ConceptMastery } from '@/types';
import { MASTERY_READY_THRESHOLD } from '@/lib/prerequisiteGraph';

interface PrerequisiteListProps {
  prerequisites: Concept[];
  mastery: ConceptMastery[];
  className?: string;
}

export function ConceptPrerequisiteList({ prerequisites, mastery, className = '' }: PrerequisiteListProps) {
  if (prerequisites.length === 0) return null;

  const score = (id: string) => mastery.find((m) => m.concept_id === id)?.mastery_score;

  return (
    <div className={`rounded-xl border border-border bg-surface-muted/40 px-4 py-3 ${className}`}>
      <div className="flex items-center gap-2 mb-2">
        <GitBranch className="w-4 h-4 text-primary-500" />
        <p className="text-xs font-semibold uppercase tracking-wide text-content-muted">Prérequis</p>
      </div>
      <ul className="space-y-1.5">
        {prerequisites.map((p) => {
          const m = score(p.id);
          const ready = m !== undefined && m >= MASTERY_READY_THRESHOLD;
          const weak = m !== undefined && m < MASTERY_READY_THRESHOLD;
          return (
            <li key={p.id} className="flex items-center gap-2 text-sm">
              {ready ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-success-500 flex-shrink-0" />
              ) : weak ? (
                <AlertTriangle className="w-3.5 h-3.5 text-warning-500 flex-shrink-0" />
              ) : (
                <GitBranch className="w-3.5 h-3.5 text-content-subtle flex-shrink-0" />
              )}
              <span className="text-content">{p.name}</span>
              {m !== undefined && (
                <span className={`text-xs ml-auto ${weak ? 'text-warning-600 dark:text-warning-400' : 'text-content-subtle'}`}>
                  {m} %
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

interface ChapterPrereqHintProps {
  prerequisiteNames: string[];
  prerequisitesText?: string | null;
}

export function ChapterPrerequisiteHint({ prerequisiteNames, prerequisitesText }: ChapterPrereqHintProps) {
  if (prerequisiteNames.length === 0 && !prerequisitesText) return null;

  return (
    <div className="px-4 pb-3 pt-0 border-b border-border bg-surface-muted/30">
      {prerequisiteNames.length > 0 && (
        <p className="text-xs text-content-muted">
          <span className="font-medium text-content">Chapitres préalables :</span>{' '}
          {prerequisiteNames.join(' · ')}
        </p>
      )}
      {prerequisitesText && (
        <p className="text-xs text-content-subtle mt-1 italic">{prerequisitesText}</p>
      )}
    </div>
  );
}
