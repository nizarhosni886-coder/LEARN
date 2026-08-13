import { useState } from 'react';
import { Settings as SettingsIcon, Sun, Moon, Monitor, User, Target, Calendar, Save, Languages } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { useI18n } from '@/context/I18nContext';
import { supabase } from '@/lib/supabase';
import {
  INTERFACE_LOCALES,
  CONTENT_LOCALES,
  INTERFACE_LOCALE_LABELS,
  CONTENT_LOCALE_LABELS,
} from '@/lib/locale';
import { LoadingState, PageHeader } from '@/components/ui/Feedback';

export function SettingsPage({ onNavigate: _onNavigate }: { onNavigate: (p: string) => void }) {
  const { user, profile, refreshProfile, signOut } = useAuth();
  const { theme, setTheme } = useTheme();
  const { t, locale, setInterfaceLocale } = useI18n();
  const [displayName, setDisplayName] = useState(profile?.display_name ?? '');
  const [targetDate, setTargetDate] = useState(profile?.target_bac_date ?? '');
  const [targetScore, setTargetScore] = useState(profile?.target_score ?? 75);
  const [hoursPerDay, setHoursPerDay] = useState(profile?.hours_per_day ?? 2);
  const [contentOverride, setContentOverride] = useState(profile?.content_locale_override ?? '');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    setError(null);
    setSaved(false);
    try {
      const { error: err } = await supabase.from('profiles').update({
        display_name: displayName,
        target_bac_date: targetDate || null,
        target_score: targetScore,
        hours_per_day: hoursPerDay,
        content_locale_override: contentOverride || null,
        updated_at: new Date().toISOString(),
      }).eq('id', user.id);
      if (err) throw err;
      await refreshProfile();
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  if (!profile) return <LoadingState label={t('common.loading')} />;

  const themeOptions: { value: 'light' | 'dark' | 'system'; label: string; icon: typeof Sun }[] = [
    { value: 'light', label: t('settings.themeLight'), icon: Sun },
    { value: 'dark', label: t('settings.themeDark'), icon: Moon },
    { value: 'system', label: t('settings.themeSystem'), icon: Monitor },
  ];

  return (
    <div className="animate-fade-in max-w-2xl space-y-6">
      <PageHeader title={t('settings.title')} subtitle={t('settings.subtitle')} />

      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <User className="w-5 h-5 text-primary-600 dark:text-primary-400" />
          <h2 className="font-semibold text-content">{t('settings.profile')}</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-content mb-1.5">{t('settings.displayName')}</label>
            <input type="text" value={displayName} onChange={(e) => setDisplayName(e.target.value)} className="input" />
          </div>
          <div>
            <label className="block text-sm font-medium text-content mb-1.5">{t('settings.email')}</label>
            <input type="email" value={user?.email ?? ''} disabled className="input opacity-60" />
          </div>
        </div>
      </div>

      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Languages className="w-5 h-5 text-primary-600 dark:text-primary-400" />
          <h2 className="font-semibold text-content">{t('settings.language')}</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-content mb-1">{t('locale.interface')}</label>
            <p className="text-xs text-content-muted mb-2">{t('locale.interfaceHelp')}</p>
            <div className="flex flex-wrap gap-2">
              {INTERFACE_LOCALES.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => void setInterfaceLocale(code)}
                  className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-colors ${
                    locale === code ? 'bg-primary-600 text-white' : 'bg-surface-muted text-content-muted hover:bg-surface-hover'
                  }`}
                >
                  {INTERFACE_LOCALE_LABELS[code]}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-content mb-1">{t('locale.content')}</label>
            <p className="text-xs text-content-muted mb-2">{t('locale.contentHelp')}</p>
            <select
              value={contentOverride}
              onChange={(e) => setContentOverride(e.target.value)}
              className="input"
            >
              <option value="">{t('locale.contentAuto')}</option>
              {CONTENT_LOCALES.map((code) => (
                <option key={code} value={code}>{CONTENT_LOCALE_LABELS[code]}</option>
              ))}
            </select>
          </div>
          <p className="text-xs text-content-subtle">{t('learn.contentLanguageNote')}</p>
        </div>
      </div>

      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <SettingsIcon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
          <h2 className="font-semibold text-content">{t('settings.appearance')}</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {themeOptions.map((opt) => {
            const Icon = opt.icon;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setTheme(opt.value)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  theme === opt.value ? 'bg-primary-600 text-white' : 'bg-surface-muted text-content-muted border border-border'
                }`}
              >
                <Icon className="w-4 h-4" /> {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Target className="w-5 h-5 text-primary-600 dark:text-primary-400" />
          <h2 className="font-semibold text-content">{t('settings.goals')}</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-content mb-1.5">
              <Calendar className="w-4 h-4 inline me-1" /> {t('settings.targetDate')}
            </label>
            <input type="date" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} className="input" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-content mb-1.5">{t('settings.targetScore')}</label>
              <input type="number" min={50} max={100} value={targetScore} onChange={(e) => setTargetScore(parseInt(e.target.value))} className="input" />
            </div>
            <div>
              <label className="block text-sm font-medium text-content mb-1.5">{t('settings.hoursPerDay')}</label>
              <input type="number" min={1} max={12} value={hoursPerDay} onChange={(e) => setHoursPerDay(parseInt(e.target.value))} className="input" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button type="button" onClick={() => void handleSave()} disabled={saving} className="btn-primary">
          {saving ? t('settings.saving') : t('settings.save')} <Save className="w-4 h-4" />
        </button>
        {saved && <span className="text-sm text-success-600 dark:text-success-400 animate-fade-in">{t('settings.saved')}</span>}
        {error && <span className="text-sm text-error-600">{error}</span>}
      </div>

      <div className="pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
        <button type="button" onClick={() => void signOut()} className="btn-secondary text-error-600 dark:text-error-400">
          {t('settings.signOut')}
        </button>
      </div>
    </div>
  );
}
