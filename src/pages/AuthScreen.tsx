import { useState, type FormEvent } from 'react';
import { GraduationCap, Loader2, Mail, Lock, User } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';

export function AuthScreen() {
  const { signIn, signUp } = useAuth();
  const { t } = useI18n();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const authErrorMessage = (code: string) => {
    switch (code) {
      case 'email_not_confirmed':
        return t('auth.emailNotConfirmed');
      case 'invalid_credentials':
        return t('auth.invalidCredentials');
      case 'rate_limited':
        return t('auth.rateLimited');
      case 'user_exists':
        return t('auth.userExists');
      default:
        return code;
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);
    const result =
      mode === 'signin'
        ? await signIn(email, password)
        : await signUp(email, password, displayName || t('dashboard.student'));
    setLoading(false);
    if (result.error) {
      setError(authErrorMessage(result.error));
      return;
    }
    if ('needsEmailConfirmation' in result && result.needsEmailConfirmation) {
      setInfo(t('auth.checkEmail'));
      setMode('signin');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-subtle p-4">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-primary-600 flex items-center justify-center mb-4 shadow-lg shadow-primary-600/20">
            <GraduationCap className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-content">{t('app.name')}</h1>
          <p className="text-sm text-content-muted mt-1.5 text-center">{t('auth.welcome')}</p>
        </div>

        <div className="card p-6 sm:p-8">
          <div className="flex gap-1 p-1 rounded-xl bg-surface-muted mb-6">
            <button
              type="button"
              onClick={() => {
                setMode('signin');
                setError(null);
                setInfo(null);
              }}
              className={`flex-1 rounded-lg py-2 text-sm font-medium transition-colors ${
                mode === 'signin'
                  ? 'bg-surface text-content shadow-sm'
                  : 'text-content-muted hover:text-content'
              }`}
            >
              {t('auth.signIn')}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setError(null);
                setInfo(null);
              }}
              className={`flex-1 rounded-lg py-2 text-sm font-medium transition-colors ${
                mode === 'signup'
                  ? 'bg-surface text-content shadow-sm'
                  : 'text-content-muted hover:text-content'
              }`}
            >
              {t('auth.createAccount')}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="block text-sm font-medium text-content mb-1.5">
                  {t('auth.displayName')}
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-content-subtle" />
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Your name"
                    className="input pl-10"
                    required
                  />
                </div>
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-content mb-1.5">{t('auth.email')}</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-content-subtle" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="input pl-10"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-content mb-1.5">{t('auth.password')}</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-content-subtle" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="input pl-10"
                  required
                  minLength={6}
                />
              </div>
            </div>

            {info && (
              <div className="rounded-xl bg-primary-50 dark:bg-primary-500/10 border border-primary-200 dark:border-primary-500/20 px-4 py-3 text-sm text-primary-800 dark:text-primary-300">
                {info}
              </div>
            )}

            {error && (
              <div className="rounded-xl bg-error-50 dark:bg-error-500/10 border border-error-200 dark:border-error-500/20 px-4 py-3 text-sm text-error-700 dark:text-error-400">
                {error}
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : mode === 'signin' ? (
                t('auth.signInButton')
              ) : (
                t('auth.signUpButton')
              )}
            </button>
          </form>

          <p className="text-xs text-content-subtle text-center mt-6">{t('auth.demoNote')}</p>
        </div>
      </div>
    </div>
  );
}
