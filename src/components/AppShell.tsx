import { useEffect, useState, type ReactNode } from 'react';
import { GraduationCap, Menu, X, Sun, Moon, Monitor, LogOut, ChevronDown } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { useI18n } from '@/context/I18nContext';
import { useStudyTools } from '@/context/StudyToolsContext';
import { getNavItems } from '@/lib/navigation';
import { SkipLink } from '@/components/a11y/SkipLink';
import type { NavItem } from '@/lib/navigation';

export function AppShell({ currentPath, onNavigate, children }: { currentPath: string; onNavigate: (p: string) => void; children: ReactNode }) {
  const { profile, signOut } = useAuth();
  const { theme, setTheme } = useTheme();
  const { t } = useI18n();
  const { setScratchpadKey } = useStudyTools();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const navItems = getNavItems(profile?.role);

  useEffect(() => {
    setScratchpadKey(currentPath.replace(/[^\w-]/g, '_') || 'default');
  }, [currentPath, setScratchpadKey]);

  const isActive = (item: NavItem) => currentPath === item.match || currentPath.startsWith(item.match + '/');

  const handleNav = (path: string) => {
    onNavigate(path);
    setMobileOpen(false);
  };

  const themeIcons = { light: Sun, dark: Moon, system: Monitor };
  const ThemeIcon = themeIcons[theme];

  const cycleTheme = () => {
    const order: ('light' | 'dark' | 'system')[] = ['light', 'dark', 'system'];
    const next = order[(order.indexOf(theme) + 1) % order.length];
    setTheme(next);
  };

  return (
    <div className="min-h-screen bg-surface-subtle">
      <SkipLink />
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-40 h-full w-64 bg-surface border-r flex flex-col transition-transform duration-200 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="h-16 flex items-center gap-2.5 px-5 border-b" style={{ borderColor: 'var(--border)' }}>
          <div className="w-9 h-9 rounded-xl bg-primary-600 flex items-center justify-center shadow-sm">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-bold text-content leading-tight">{t('app.name')}</p>
            <p className="text-[11px] text-content-subtle leading-tight">{t('app.tagline')}</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.path}
                onClick={() => handleNav(item.path)}
                aria-current={isActive(item) ? 'page' : undefined}
                className={`nav-link w-full text-left ${isActive(item) ? 'nav-link-active' : ''}`}
              >
                <Icon className="w-4.5 h-4.5 flex-shrink-0" />
                <span>{t(item.label)}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t" style={{ borderColor: 'var(--border)' }}>
          <div className="relative">
            <button
              onClick={() => setProfileMenuOpen(!profileMenuOpen)}
              className="w-full flex items-center gap-3 rounded-xl p-2 hover:bg-surface-hover transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-primary-100 dark:bg-primary-500/15 flex items-center justify-center text-primary-700 dark:text-primary-400 font-semibold text-sm flex-shrink-0">
                {profile?.display_name?.[0]?.toUpperCase() ?? 'S'}
              </div>
              <div className="flex-1 text-left min-w-0">
                <p className="text-sm font-medium text-content truncate">
                  {profile?.display_name ?? t('dashboard.student')}
                </p>
                <p className="text-xs text-content-subtle truncate">
                  {profile?.role === 'admin' ? t('nav.admin') : t('dashboard.student')}
                </p>
              </div>
              <ChevronDown className="w-4 h-4 text-content-subtle flex-shrink-0" />
            </button>

            {profileMenuOpen && (
              <div className="absolute bottom-full left-0 right-0 mb-2 card p-1.5 animate-scale-in">
                <button
                  onClick={() => { handleNav('/profile'); setProfileMenuOpen(false); }}
                  className="w-full text-left px-3 py-2 rounded-lg text-sm text-content-muted hover:bg-surface-hover hover:text-content transition-colors"
                >
                  {t('nav.profile')}
                </button>
                <button
                  onClick={() => { handleNav('/settings'); setProfileMenuOpen(false); }}
                  className="w-full text-left px-3 py-2 rounded-lg text-sm text-content-muted hover:bg-surface-hover hover:text-content transition-colors"
                >
                  {t('nav.settings')}
                </button>
                <div className="h-px bg-border my-1" />
                <button
                  onClick={() => signOut()}
                  className="w-full text-left px-3 py-2 rounded-lg text-sm text-error-600 dark:text-error-400 hover:bg-error-50 dark:hover:bg-error-500/10 transition-colors flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  {t('nav.logout')}
                </button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <header className="h-16 sticky top-0 z-20 bg-surface/80 backdrop-blur-md border-b flex items-center justify-between px-4 sm:px-6" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden btn-ghost p-2"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={cycleTheme}
              className="btn-ghost p-2"
              aria-label="Change theme"
              title={`Theme: ${theme}`}
            >
              <ThemeIcon className="w-4.5 h-4.5" />
            </button>
          </div>
        </header>

        <main id="main-content" tabIndex={-1} className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto pb-24 sm:pb-8 outline-none">
          {children}
        </main>
      </div>
    </div>
  );
}
