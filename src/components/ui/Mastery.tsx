import { CheckCircle2, AlertTriangle, TrendingUp, Award } from 'lucide-react';
import { t } from '@/i18n';

export type MasteryLevel = 'needs_foundation' | 'developing' | 'practicing' | 'strong' | 'mastered';

export function getMasteryLevel(score: number): MasteryLevel {
  if (score < 40) return 'needs_foundation';
  if (score < 60) return 'developing';
  if (score < 80) return 'practicing';
  if (score < 95) return 'strong';
  return 'mastered';
}

export function masteryLabel(score: number): string {
  const level = getMasteryLevel(score);
  const labels: Record<MasteryLevel, string> = {
    needs_foundation: t('mastery.needsFoundation'),
    developing: t('mastery.developing'),
    practicing: t('mastery.practicing'),
    strong: t('mastery.strong'),
    mastered: t('mastery.mastered'),
  };
  return labels[level];
}

export function masteryColor(score: number): string {
  const level = getMasteryLevel(score);
  const colors: Record<MasteryLevel, string> = {
    needs_foundation: 'text-error-600 dark:text-error-400',
    developing: 'text-accent-600 dark:text-accent-400',
    practicing: 'text-primary-600 dark:text-primary-400',
    strong: 'text-secondary-600 dark:text-secondary-400',
    mastered: 'text-success-600 dark:text-success-400',
  };
  return colors[level];
}

export function masteryBg(score: number): string {
  const level = getMasteryLevel(score);
  const colors: Record<MasteryLevel, string> = {
    needs_foundation: 'bg-error-500',
    developing: 'bg-accent-500',
    practicing: 'bg-primary-500',
    strong: 'bg-secondary-500',
    mastered: 'bg-success-500',
  };
  return colors[level];
}

export function MasteryBadge({ score }: { score: number }) {
  return (
    <span
      className={`badge ${masteryBg(score)} text-white`}
      title={masteryLabel(score)}
    >
      {score}% · {masteryLabel(score)}
    </span>
  );
}

export function DifficultyDots({ level }: { level: number }) {
  return (
    <div className="flex items-center gap-0.5" title={`Difficulty ${level}/5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={`w-1.5 h-1.5 rounded-full ${
            i <= level ? 'bg-primary-500' : 'bg-border-strong'
          }`}
        />
      ))}
    </div>
  );
}

export function ProgressRing({
  value,
  size = 48,
  strokeWidth = 4,
  label,
}: {
  value: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  const color = masteryBg(value);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          className="stroke-border"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          stroke="currentColor"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={color}
          style={{ transition: 'stroke-dashoffset 0.5s ease' }}
        />
      </svg>
      <span className="absolute text-xs font-semibold text-content">
        {label ?? `${Math.round(value)}%`}
      </span>
    </div>
  );
}

export function StatPill({
  icon,
  label,
  value,
  color = 'primary',
}: {
  icon: 'check' | 'alert' | 'trending' | 'award';
  label: string;
  value: string | number;
  color?: 'primary' | 'secondary' | 'accent' | 'success' | 'error';
}) {
  const icons: Record<string, typeof CheckCircle2> = { check: CheckCircle2, alert: AlertTriangle, trending: TrendingUp, award: Award };
  const Icon = icons[icon];
  const colorMap = {
    primary: 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-500/10',
    secondary: 'text-secondary-600 dark:text-secondary-400 bg-secondary-50 dark:bg-secondary-500/10',
    accent: 'text-accent-600 dark:text-accent-400 bg-accent-50 dark:bg-accent-500/10',
    success: 'text-success-600 dark:text-success-400 bg-success-50 dark:bg-success-500/10',
    error: 'text-error-600 dark:text-error-400 bg-error-50 dark:bg-error-500/10',
  };
  return (
    <div className="flex items-center gap-2.5">
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${colorMap[color]}`}>
        <Icon className="w-4.5 h-4.5" />
      </div>
      <div>
        <p className="text-lg font-semibold text-content leading-none">{value}</p>
        <p className="text-xs text-content-muted mt-0.5">{label}</p>
      </div>
    </div>
  );
}
