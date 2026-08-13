import { supabase } from '@/lib/supabase';
import { t } from '@/i18n';

export interface AchievementDef {
  code: string;
  title: string;
  description: string;
  icon: string;
}

export const ACHIEVEMENT_DEFS: AchievementDef[] = [
  { code: 'first_lesson', title: t('achievements.first_lesson.title'), description: t('achievements.first_lesson.desc'), icon: 'BookOpen' },
  { code: 'first_correct', title: t('achievements.first_correct.title'), description: t('achievements.first_correct.desc'), icon: 'Check' },
  { code: 'streak_3', title: t('achievements.streak_3.title'), description: t('achievements.streak_3.desc'), icon: 'Flame' },
  { code: 'streak_7', title: t('achievements.streak_7.title'), description: t('achievements.streak_7.desc'), icon: 'Flame' },
  { code: 'ten_correct', title: t('achievements.ten_correct.title'), description: t('achievements.ten_correct.desc'), icon: 'Target' },
  { code: 'exam_complete', title: t('achievements.exam_complete.title'), description: t('achievements.exam_complete.desc'), icon: 'FileText' },
];

export async function awardAchievement(userId: string, code: string): Promise<boolean> {
  const def = ACHIEVEMENT_DEFS.find((a) => a.code === code);
  if (!def) return false;

  const { data: existing } = await supabase
    .from('achievements')
    .select('id')
    .eq('user_id', userId)
    .eq('code', code)
    .maybeSingle();
  if (existing) return false;

  const { error } = await supabase.from('achievements').insert({
    user_id: userId,
    code: def.code,
    title: def.title,
    description: def.description,
    icon: def.icon,
  });
  return !error;
}

export async function checkAndAwardAchievements(
  userId: string,
  context: {
    totalCorrect?: number;
    currentStreak?: number;
    lessonsCompleted?: number;
    examsCompleted?: number;
    justCorrect?: boolean;
    justLessonComplete?: boolean;
    justExamComplete?: boolean;
  },
): Promise<string[]> {
  const awarded: string[] = [];

  if (context.justLessonComplete || (context.lessonsCompleted ?? 0) >= 1) {
    if (await awardAchievement(userId, 'first_lesson')) awarded.push('first_lesson');
  }
  if (context.justCorrect) {
    if (await awardAchievement(userId, 'first_correct')) awarded.push('first_correct');
  }
  if ((context.totalCorrect ?? 0) >= 10) {
    if (await awardAchievement(userId, 'ten_correct')) awarded.push('ten_correct');
  }
  if ((context.currentStreak ?? 0) >= 3) {
    if (await awardAchievement(userId, 'streak_3')) awarded.push('streak_3');
  }
  if ((context.currentStreak ?? 0) >= 7) {
    if (await awardAchievement(userId, 'streak_7')) awarded.push('streak_7');
  }
  if (context.justExamComplete || (context.examsCompleted ?? 0) >= 1) {
    if (await awardAchievement(userId, 'exam_complete')) awarded.push('exam_complete');
  }

  return awarded;
}
