import { useState } from 'react';
import { Settings as SettingsIcon, Sun, Moon, Monitor, User, Target, Calendar, Save } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { supabase } from '@/lib/supabase';
import { LoadingState, ErrorState, PageHeader } from '@/components/ui/Feedback';

export function SettingsPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const { user, profile, refreshProfile, signOut } = useAuth();
  const { theme, setTheme } = useTheme();
  const [displayName, setDisplayName] = useState(profile?.display_name ?? '');
  const [targetDate, setTargetDate] = useState(profile?.target_bac_date ?? '');
  const [targetScore, setTargetScore] = useState(profile?.target_score ?? 75);
  const [hoursPerDay, setHoursPerDay] = useState(profile?.hours_per_day ?? 2);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    setError(null);
    setSaved(false);
    try {
      const { error } = await supabase.from('profiles').update({
        display_name: displayName,
        target_bac_date: targetDate || null,
        target_score: targetScore,
        hours_per_day: hoursPerDay,
      }).eq('id', user.id);
      if (error) throw error;
      await refreshProfile();
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  if (!profile) return <LoadingState label="Loading settings..." />;

  const themeOptions: { value: 'light' | 'dark' | 'system'; label: string; icon: typeof Sun }[] = [
    { value: 'light', label: 'Light', icon: Sun },
    { value: 'dark', label: 'Dark', icon: Moon },
    { value: 'system', label: 'System', icon: Monitor },
  ];

  return (
    <div className="animate-fade-in max-w-2xl space-y-6">
      <PageHeader title="Settings" subtitle="Manage your account and preferences." />

      {/* Profile */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <User className="w-5 h-5 text-primary-600 dark:text-primary-400" />
          <h2 className="font-semibold text-content">Profile</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-content mb-1.5">Display name</label>
            <input type="text" value={displayName} onChange={(e) => setDisplayName(e.target.value)} className="input" />
          </div>
          <div>
            <label className="block text-sm font-medium text-content mb-1.5">Email</label>
            <input type="email" value={user?.email ?? ''} disabled className="input opacity-60" />
          </div>
        </div>
      </div>

      {/* Theme */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <SettingsIcon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
          <h2 className="font-semibold text-content">Appearance</h2>
        </div>
        <div>
          <label className="block text-sm font-medium text-content mb-2">Theme</label>
          <div className="flex gap-2">
            {themeOptions.map((opt) => {
              const Icon = opt.icon;
              return (
                <button
                  key={opt.value}
                  onClick={() => setTheme(opt.value)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                    theme === opt.value
                      ? 'bg-primary-600 text-white'
                      : 'bg-surface text-content-muted border border-border hover:bg-surface-hover'
                  }`}
                >
                  <Icon className="w-4 h-4" /> {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Study goals */}
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Target className="w-5 h-5 text-primary-600 dark:text-primary-400" />
          <h2 className="font-semibold text-content">Study Goals</h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-content mb-1.5">
              <Calendar className="w-4 h-4 inline mr-1" /> Target BAC date
            </label>
            <input type="date" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} className="input" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-content mb-1.5">Target score (%)</label>
              <input type="number" min={50} max={100} value={targetScore} onChange={(e) => setTargetScore(parseInt(e.target.value))} className="input" />
            </div>
            <div>
              <label className="block text-sm font-medium text-content mb-1.5">Hours per day</label>
              <input type="number" min={1} max={12} value={hoursPerDay} onChange={(e) => setHoursPerDay(parseInt(e.target.value))} className="input" />
            </div>
          </div>
        </div>
      </div>

      {/* Save */}
      <div className="flex items-center gap-3">
        <button onClick={handleSave} disabled={saving} className="btn-primary">
          {saving ? 'Saving...' : 'Save changes'} <Save className="w-4 h-4" />
        </button>
        {saved && <span className="text-sm text-success-600 dark:text-success-400 animate-fade-in">Saved!</span>}
        {error && <span className="text-sm text-error-600 dark:text-error-400">{error}</span>}
      </div>

      {/* Sign out */}
      <div className="pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
        <button onClick={() => signOut()} className="btn-secondary text-error-600 dark:text-error-400">
          Sign out
        </button>
      </div>
    </div>
  );
}
