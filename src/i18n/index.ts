import { fr, type TranslationKeys } from '@/i18n/fr';

const translations: Record<string, TranslationKeys> = { fr };

let locale = 'fr';

export function setLocale(code: string) {
  if (translations[code]) locale = code;
}

export function t(key: string, params?: Record<string, string | number>): string {
  const parts = key.split('.');
  let value: unknown = translations[locale];
  for (const part of parts) {
    if (value && typeof value === 'object' && part in value) {
      value = (value as Record<string, unknown>)[part];
    } else {
      return key;
    }
  }
  if (typeof value !== 'string') return key;
  if (!params) return value;
  return Object.entries(params).reduce(
    (str, [k, v]) => str.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v)),
    value,
  );
}

export { fr };
