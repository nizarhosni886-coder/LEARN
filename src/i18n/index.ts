import { fr, type TranslationKeys } from '@/i18n/fr';
import { en } from '@/i18n/en';
import { ar } from '@/i18n/ar';
import { de } from '@/i18n/de';
import { ru } from '@/i18n/ru';
import type { InterfaceLocale } from '@/lib/locale';

type Dict = Record<string, unknown>;

function deepMerge(base: Dict, patch: Dict): Dict {
  const out: Dict = { ...base };
  for (const [k, v] of Object.entries(patch)) {
    if (v && typeof v === 'object' && !Array.isArray(v) && typeof out[k] === 'object' && out[k] != null) {
      out[k] = deepMerge(out[k] as Dict, v as Dict);
    } else {
      out[k] = v;
    }
  }
  return out;
}

const translations: Record<InterfaceLocale, TranslationKeys> = {
  fr,
  en,
  ar: deepMerge(en as Dict, ar as Dict) as TranslationKeys,
  de: deepMerge(en as Dict, de as Dict) as TranslationKeys,
  ru: deepMerge(en as Dict, ru as Dict) as TranslationKeys,
};

const FALLBACK_CHAIN: InterfaceLocale[] = ['en', 'fr'];

let locale: InterfaceLocale = 'fr';

export function getLocale(): InterfaceLocale {
  return locale;
}

export function setLocale(code: string) {
  if (code in translations) locale = code as InterfaceLocale;
}

export function getSupportedLocales(): InterfaceLocale[] {
  return Object.keys(translations) as InterfaceLocale[];
}

function lookup(key: string, loc: InterfaceLocale): string | null {
  const parts = key.split('.');
  let value: unknown = translations[loc];
  for (const part of parts) {
    if (value && typeof value === 'object' && part in value) {
      value = (value as Record<string, unknown>)[part];
    } else {
      return null;
    }
  }
  return typeof value === 'string' ? value : null;
}

export function t(key: string, params?: Record<string, string | number>): string {
  let value = lookup(key, locale);
  if (value == null) {
    for (const fb of FALLBACK_CHAIN) {
      if (fb === locale) continue;
      value = lookup(key, fb);
      if (value != null) break;
    }
  }
  if (value == null) return key;
  if (!params) return value;
  return Object.entries(params).reduce(
    (str, [k, v]) => str.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v)),
    value,
  );
}

export { fr, en, ar, de, ru };
