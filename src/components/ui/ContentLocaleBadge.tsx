import type { Subject } from '@/types';
import { CONTENT_LOCALE_LABELS } from '@/lib/locale';
import { getContentLocale, getSubjectMeta } from '@/lib/subject-behavior';
import type { ContentLocale } from '@/lib/subject-registry';
import { useI18n } from '@/context/I18nContext';

export function ContentLocaleBadge({ locale }: { locale: ContentLocale }) {
  return (
    <span className="badge text-[10px] uppercase tracking-wide bg-surface-muted text-content-muted">
      {CONTENT_LOCALE_LABELS[locale] ?? locale}
    </span>
  );
}

export function SubjectLocaleBadges({ subject }: { subject: Subject }) {
  const { t, locale: uiLocale } = useI18n();
  const contentLoc = getContentLocale(subject);
  const meta = getSubjectMeta(subject);

  return (
    <div className="flex flex-wrap gap-1.5 items-center">
      <span className="text-[10px] text-content-subtle uppercase">{t('locale.contentBadge')}</span>
      <ContentLocaleBadge locale={contentLoc} />
      {meta?.referenceSyntax === 'pascal' && (
        <span className="badge text-[10px] bg-cyan-50 text-cyan-800 dark:bg-cyan-500/10 dark:text-cyan-300">
          {t('subjects.pascalReference')}
        </span>
      )}
      {uiLocale !== contentLoc && (
        <>
          <span className="text-[10px] text-content-subtle">·</span>
          <span className="text-[10px] text-content-subtle uppercase">{t('locale.uiBadge')}</span>
          <span className="badge text-[10px] bg-primary-50 text-primary-700 dark:bg-primary-500/10 dark:text-primary-300">
            {uiLocale.toUpperCase()}
          </span>
        </>
      )}
    </div>
  );
}
