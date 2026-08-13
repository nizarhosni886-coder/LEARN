import { FileText, ChevronRight } from 'lucide-react';
import { useI18n } from '@/context/I18nContext';
import type { Exercise } from '@/types';

export function BacQuestionsPanel({
  exercises,
  onStartExercise,
  onStartFullExam,
  examId,
  examTitle,
}: {
  exercises: Exercise[];
  onStartExercise: (exerciseId: string) => void;
  onStartFullExam?: (examId: string) => void;
  examId?: string;
  examTitle?: string;
}) {
  const { t } = useI18n();

  if (exercises.length === 0) return null;

  return (
    <div className="mt-3 rounded-xl border border-accent-200 dark:border-accent-500/30 bg-accent-50/40 dark:bg-accent-500/5 p-4">
      <div className="flex items-center gap-2 mb-2">
        <FileText className="w-4 h-4 text-accent-600 dark:text-accent-400" />
        <h4 className="text-sm font-semibold text-content">{t('learn.bacQuestions')}</h4>
      </div>
      <p className="text-xs text-content-muted mb-3">{t('learn.bacQuestionsDesc')}</p>
      <ul className="space-y-2">
        {exercises.map((ex) => (
          <li key={ex.id}>
            <button
              type="button"
              onClick={() => onStartExercise(ex.id)}
              className="w-full flex items-center justify-between gap-2 text-left text-sm text-content hover:text-primary-600 dark:hover:text-primary-400 transition-colors py-1"
            >
              <span>{ex.original_title ?? ex.bac_status ?? t('learn.bacExercise')}</span>
              <ChevronRight className="w-4 h-4 shrink-0 text-content-subtle" />
            </button>
          </li>
        ))}
      </ul>
      {examId && onStartFullExam && examTitle && (
        <button
          type="button"
          onClick={() => onStartFullExam(examId)}
          className="btn-secondary text-xs mt-3 w-full"
        >
          {t('learn.fullExam')}: {examTitle}
        </button>
      )}
    </div>
  );
}
