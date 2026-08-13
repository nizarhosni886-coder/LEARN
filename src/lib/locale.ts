import type { ContentLocale } from '@/lib/subject-registry';

export type InterfaceLocale = 'fr' | 'en' | 'ar' | 'de' | 'ru';

export const INTERFACE_LOCALES: InterfaceLocale[] = ['fr', 'en', 'ar', 'de', 'ru'];

export const CONTENT_LOCALES: ContentLocale[] = ['fr', 'en', 'ar', 'de', 'ru'];

/** Native labels — not translated via i18n (shown in locale picker). */
export const INTERFACE_LOCALE_LABELS: Record<InterfaceLocale, string> = {
  fr: 'Français',
  en: 'English',
  ar: 'العربية',
  de: 'Deutsch',
  ru: 'Русский',
};

export const CONTENT_LOCALE_LABELS: Record<ContentLocale, string> = {
  fr: 'Français',
  en: 'English',
  ar: 'العربية',
  de: 'Deutsch',
  ru: 'Русский',
};

export function normalizeInterfaceLocale(code?: string | null): InterfaceLocale {
  if (code && INTERFACE_LOCALES.includes(code as InterfaceLocale)) {
    return code as InterfaceLocale;
  }
  return 'fr';
}

export function normalizeContentLocale(code?: string | null): ContentLocale | null {
  if (!code || code === 'auto') return null;
  if (CONTENT_LOCALES.includes(code as ContentLocale)) return code as ContentLocale;
  return null;
}
