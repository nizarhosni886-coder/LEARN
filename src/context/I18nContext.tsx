import { createContext, useContext, useEffect, useCallback, useState, type ReactNode } from 'react';
import { t as translate, setLocale as setI18nLocale, getLocale } from '@/i18n';
import type { InterfaceLocale } from '@/lib/locale';
import { normalizeInterfaceLocale } from '@/lib/locale';
import { useAuth } from '@/context/AuthContext';

const STORAGE_KEY = 'bac_master_interface_locale';

interface I18nContextValue {
  locale: InterfaceLocale;
  t: (key: string, params?: Record<string, string | number>) => string;
  setInterfaceLocale: (code: InterfaceLocale) => Promise<void>;
  isRtl: boolean;
}

const I18nContext = createContext<I18nContextValue>({
  locale: 'fr',
  t: translate,
  setInterfaceLocale: async () => {},
  isRtl: false,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const { profile, user, refreshProfile } = useAuth();
  const [guestLocale, setGuestLocale] = useState<InterfaceLocale>(() =>
    normalizeInterfaceLocale(localStorage.getItem(STORAGE_KEY)),
  );
  const locale = normalizeInterfaceLocale(profile?.interface_locale ?? guestLocale ?? getLocale());
  const isRtl = locale === 'ar';

  useEffect(() => {
    setI18nLocale(locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [locale, isRtl]);

  const setInterfaceLocale = useCallback(async (code: InterfaceLocale) => {
    setI18nLocale(code);
    localStorage.setItem(STORAGE_KEY, code);
    setGuestLocale(code);
    if (user) {
      const { supabase } = await import('@/lib/supabase');
      await supabase.from('profiles').update({
        interface_locale: code,
        updated_at: new Date().toISOString(),
      }).eq('id', user.id);
      await refreshProfile();
    }
  }, [user, refreshProfile]);

  return (
    <I18nContext.Provider value={{ locale, t: translate, setInterfaceLocale, isRtl }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
