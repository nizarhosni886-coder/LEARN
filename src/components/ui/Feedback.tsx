import type { ReactNode } from 'react';
import { AlertCircle, Inbox } from 'lucide-react';
import { useI18n } from '@/context/I18nContext';

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-4" role="status">
      <div className="w-12 h-12 rounded-2xl bg-surface-muted flex items-center justify-center mb-4 text-content-subtle" aria-hidden="true">
        {icon ?? <Inbox className="w-6 h-6" />}
      </div>
      <h3 className="text-base font-semibold text-content">{title}</h3>
      {description && <p className="text-sm text-content-muted mt-1 max-w-sm">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  const { t } = useI18n();
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-4" role="alert">
      <div className="w-12 h-12 rounded-2xl bg-error-50 dark:bg-error-500/10 flex items-center justify-center mb-4 text-error-500" aria-hidden="true">
        <AlertCircle className="w-6 h-6" />
      </div>
      <h3 className="text-base font-semibold text-content">{t('a11y.errorTitle')}</h3>
      <p className="text-sm text-content-muted mt-1 max-w-sm">{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="btn-secondary mt-4">
          {t('common.retry')}
        </button>
      )}
    </div>
  );
}

export function LoadingState({ label }: { label?: string }) {
  const { t } = useI18n();
  const text = label ?? t('common.loading');
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4" role="status" aria-live="polite" aria-busy="true">
      <div className="w-8 h-8 border-2 border-primary-500/30 border-t-primary-600 rounded-full animate-spin mb-3" aria-hidden="true" />
      <p className="text-sm text-content-muted">{text}</p>
    </div>
  );
}

export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <header className="flex items-start justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl font-bold text-content tracking-tight">{title}</h1>
        {subtitle && <p className="text-sm text-content-muted mt-1">{subtitle}</p>}
      </div>
      {action && <div className="flex-shrink-0">{action}</div>}
    </header>
  );
}
