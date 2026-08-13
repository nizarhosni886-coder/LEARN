/** Human-readable formatting for stored attempt / mistake answers. */
export function formatUserAnswer(answer: unknown): string {
  if (answer == null) return '—';
  if (typeof answer === 'string') return answer || '—';
  if (typeof answer === 'number' || typeof answer === 'boolean') return String(answer);
  if (Array.isArray(answer)) return answer.map((v) => formatUserAnswer(v)).join(', ');
  if (typeof answer === 'object') {
    const o = answer as Record<string, unknown>;
    if ('predictAnswer' in o && o.predictAnswer != null) return String(o.predictAnswer);
    if ('python' in o && typeof o.python === 'string') return o.python.slice(0, 200) + (String(o.python).length > 200 ? '…' : '');
    if ('html' in o || 'css' in o || 'js' in o) {
      const parts = ['html', 'css', 'js'].filter((k) => o[k]).map((k) => `${k}: ${String(o[k]).slice(0, 80)}`);
      return parts.join(' | ') || JSON.stringify(answer);
    }
    try {
      const s = JSON.stringify(answer);
      return s.length > 160 ? `${s.slice(0, 160)}…` : s;
    } catch {
      return String(answer);
    }
  }
  return String(answer);
}
