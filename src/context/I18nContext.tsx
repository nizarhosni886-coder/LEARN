import { createContext, useContext, type ReactNode } from 'react';
import { t as translate } from '@/i18n';

interface I18nContextValue {
  t: (key: string, params?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextValue>({ t: translate });

export function I18nProvider({ children }: { children: ReactNode }) {
  return <I18nContext.Provider value={{ t: translate }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
