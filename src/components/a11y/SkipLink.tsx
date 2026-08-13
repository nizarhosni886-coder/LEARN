import { useI18n } from '@/context/I18nContext';

/** Skip navigation link — visible on keyboard focus (Phase M a11y). */
export function SkipLink() {
  const { t } = useI18n();
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-primary-600 focus:text-white focus:text-sm focus:font-medium focus:shadow-lg"
    >
      {t('a11y.skipToContent')}
    </a>
  );
}
