/** Client-side environment validation (Phase M). Never log secret values. */

export interface ClientEnvStatus {
  ok: boolean;
  missing: string[];
  warnings: string[];
}

export function validateClientEnv(): ClientEnvStatus {
  const missing: string[] = [];
  const warnings: string[] = [];

  if (!import.meta.env.VITE_SUPABASE_URL) missing.push('VITE_SUPABASE_URL');
  if (!import.meta.env.VITE_SUPABASE_ANON_KEY) missing.push('VITE_SUPABASE_ANON_KEY');

  if (import.meta.env.VITE_AI_API_KEY && !import.meta.env.VITE_AI_API_URL) {
    warnings.push('VITE_AI_API_KEY is set without VITE_AI_API_URL');
  }

  if (import.meta.env.DEV && missing.length > 0) {
    console.warn(
      `[BAC Master] Missing environment variables: ${missing.join(', ')}. Copy .env.example → .env`,
    );
  }

  return { ok: missing.length === 0, missing, warnings };
}

/** True when running in a secure context (HTTPS or localhost). */
export function isSecureContext(): boolean {
  return typeof window !== 'undefined' ? window.isSecureContext : true;
}
