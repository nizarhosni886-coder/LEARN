import { useEffect, useState } from 'react';
import { CalendarDays, Clock, Target, Plus, CheckCircle2, Circle, Trash2, BookOpen, Pencil, RefreshCw } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import { fetchSubjects, fetchConceptMastery, fetchDueReviewItems, fetchConceptById } from '@/lib/data';
import { fetchConceptTree, buildConceptMaps } from '@/lib/conceptTree';
import type { Subject, StudyTask, StudyPlan } from '@/types';
import { LoadingState, ErrorState, EmptyState, PageHeader } from '@/components/ui/Feedback';

export function PlannerPage({ onNavigate }: { onNavigate: (p: string) => void }) {
  const { user, profile, refreshProfile } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [tasks, setTasks] = useState<StudyTask[]>([]);
  const [plan, setPlan] = useState<StudyPlan | null>(null);
  const [showConfig, setShowConfig] = useState(false);
  const [targetDate, setTargetDate] = useState(profile?.target_bac_date ?? '');
  const [targetScore, setTargetScore] = useState(profile?.target_score ?? 75);
  const [hoursPerDay, setHoursPerDay] = useState(profile?.hours_per_day ?? 2);
  const [availableDays, setAvailableDays] = useState<number[]>(profile?.available_days ?? [1, 2, 3, 4, 5]);
  const [preferredSubjects, setPreferredSubjects] = useState<string[]>(profile?.preferred_subject_ids ?? []);

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const subs = await fetchSubjects();
        setSubjects(subs);
        setPreferredSubjects(profile?.preferred_subject_ids ?? subs.map((s) => s.id));

        // Load existing plan
        const { data: existingPlan } = await supabase
          .from('study_plans')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false })
          .limit(1)
          .maybeSingle();
        setPlan(existingPlan as StudyPlan | null);

        // Load tasks
        const { data: existingTasks } = await supabase
          .from('study_tasks')
          .select('*')
          .eq('user_id', user.id)
          .order('scheduled_date', { ascending: true });
        setTasks(existingTasks as StudyTask[] ?? []);

        const mastery = await fetchConceptMastery(user.id);
        const synced = ((existingTasks as StudyTask[]) ?? []).map((task) => {
          if (task.is_completed || !task.concept_id) return task;
          const m = mastery.find((row) => row.concept_id === task.concept_id);
          if (m && m.mastery_score >= 60) {
            void supabase.from('study_tasks').update({
              is_completed: true,
              completed_at: new Date().toISOString(),
            }).eq('id', task.id);
            return { ...task, is_completed: true, completed_at: new Date().toISOString() };
          }
          return task;
        });
        setTasks(synced);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load planner');
      } finally {
        setLoading(false);
      }
    })();
  }, [user, profile]);

  const toggleDay = (day: number) => {
    setAvailableDays((prev) => prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day].sort());
  };

  const toggleSubject = (id: string) => {
    setPreferredSubjects((prev) => prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]);
  };

  const generatePlan = async () => {
    if (!user) return;
    setLoading(true);
    try {
      // Save profile settings
      await supabase.from('profiles').update({
        target_bac_date: targetDate || null,
        target_score: targetScore,
        hours_per_day: hoursPerDay,
        available_days: availableDays,
        preferred_subject_ids: preferredSubjects,
      }).eq('id', user.id);
      await refreshProfile();

      // Create or update plan
      let planId = plan?.id;
      if (planId) {
        await supabase.from('study_plans').update({
          target_date: targetDate || null,
          target_score: targetScore,
          hours_per_day: hoursPerDay,
          available_days: availableDays,
          preferred_subject_ids: preferredSubjects,
        }).eq('id', planId);
      } else {
        const { data: newPlan } = await supabase.from('study_plans').insert({
          user_id: user.id,
          name: 'My BAC Study Plan',
          target_date: targetDate || null,
          target_score: targetScore,
          hours_per_day: hoursPerDay,
          available_days: availableDays,
          preferred_subject_ids: preferredSubjects,
        }).select().single();
        planId = newPlan?.id;
        setPlan(newPlan as StudyPlan | null);
      }

      // Delete old tasks
      if (planId) {
        await supabase.from('study_tasks').delete().eq('plan_id', planId);
      }

      // Generate tasks using weak concepts + reviews
      const [mastery, reviews, tree] = await Promise.all([
        fetchConceptMastery(user.id),
        fetchDueReviewItems(user.id),
        fetchConceptTree(),
      ]);
      const { conceptNames } = buildConceptMaps(tree);
      const weak = mastery.filter((m) => m.mastery_score < 60).sort((a, b) => a.mastery_score - b.mastery_score);

      const newTasks: StudyTask[] = [];
      const startDate = new Date();
      const endDate = targetDate
        ? new Date(targetDate)
        : new Date(startDate.getTime() + 28 * 86400000);
      const totalDays = Math.max(7, Math.ceil((endDate.getTime() - startDate.getTime()) / 86400000));
      const totalWeeks = Math.max(1, Math.ceil(totalDays / 7));
      let taskIdx = 0;

      for (let week = 0; week < totalWeeks; week++) {
        for (let dayIdx = 0; dayIdx < 7; dayIdx++) {
          const date = new Date(startDate);
          date.setDate(date.getDate() + week * 7 + dayIdx);
          const dayOfWeek = date.getDay();
          if (!availableDays.includes(dayOfWeek)) continue;

          const subj = preferredSubjects[(week + dayIdx) % preferredSubjects.length] ?? preferredSubjects[0];
          if (!subj) continue;

          const weakConcept = weak[taskIdx % Math.max(weak.length, 1)];
          const reviewConcept = reviews[taskIdx % Math.max(reviews.length, 1)];
          const taskType = taskIdx % 3 === 0 ? 'learn' : taskIdx % 3 === 1 ? 'practice' : 'review';
          const conceptId = taskType === 'review' ? reviewConcept?.concept_id : weakConcept?.concept_id;
          const conceptName = conceptId ? conceptNames[conceptId] : null;
          const title = conceptName
            ? `${taskType === 'learn' ? 'Leçon' : taskType === 'practice' ? 'Pratique' : 'Révision'} : ${conceptName}`
            : `${taskType === 'learn' ? 'Étudier une leçon' : taskType === 'practice' ? 'Pratiquer' : 'Réviser'}`;

          newTasks.push({
            id: crypto.randomUUID(),
            plan_id: planId ?? '',
            user_id: user.id,
            title,
            subject_id: subj,
            concept_id: conceptId ?? null,
            task_type: taskType,
            estimated_minutes: Math.round(hoursPerDay * 60 / 2),
            difficulty: weakConcept ? (weakConcept.mastery_score < 40 ? 2 : 3) : 3,
            scheduled_date: date.toISOString().split('T')[0],
            sort_order: newTasks.length,
            is_completed: false,
            completed_at: null,
            reason: weakConcept
              ? `Maîtrise ${weakConcept.mastery_score}% — priorité faiblesse`
              : 'Plan généré selon tes préférences',
          } as StudyTask);
          taskIdx++;
        }
      }

      if (newTasks.length > 0 && planId) {
        await supabase.from('study_tasks').insert(newTasks.map((t) => ({
          plan_id: planId,
          user_id: user.id,
          title: t.title,
          subject_id: t.subject_id,
          task_type: t.task_type,
          estimated_minutes: t.estimated_minutes,
          difficulty: t.difficulty,
          scheduled_date: t.scheduled_date,
          sort_order: t.sort_order,
          is_completed: false,
          reason: t.reason,
        })));
      }

      setTasks(newTasks);
      setShowConfig(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to generate plan');
    } finally {
      setLoading(false);
    }
  };

  const toggleTaskComplete = async (taskId: string, completed: boolean) => {
    setTasks((prev) => prev.map((t) => t.id === taskId ? { ...t, is_completed: completed, completed_at: completed ? new Date().toISOString() : null } : t));
    await supabase.from('study_tasks').update({
      is_completed: completed,
      completed_at: completed ? new Date().toISOString() : null,
    }).eq('id', taskId);
  };

  const deleteTask = async (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    await supabase.from('study_tasks').delete().eq('id', taskId);
  };

  if (loading) return <LoadingState label="Loading your study plan..." />;
  if (error) return <ErrorState message={error} />;

  const today = new Date().toISOString().split('T')[0];
  const todayTasks = tasks.filter((t) => t.scheduled_date === today);
  const upcomingTasks = tasks.filter((t) => t.scheduled_date && t.scheduled_date > today && !t.is_completed).slice(0, 10);
  const completedCount = tasks.filter((t) => t.is_completed).length;
  const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const subjectMap = new Map(subjects.map((s) => [s.id, s]));

  return (
    <div className="animate-fade-in space-y-6">
      <PageHeader
        title="Study Planner"
        subtitle="Build a personalized study schedule for your BAC."
        action={
          <button onClick={() => setShowConfig(!showConfig)} className="btn-primary">
            <Plus className="w-4 h-4" /> {plan ? 'Edit plan' : 'Create plan'}
          </button>
        }
      />

      {/* Config form */}
      {showConfig && (
        <div className="card p-5 space-y-5 animate-scale-in">
          <h2 className="font-semibold text-content">Plan Settings</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-content mb-1.5">Target BAC date</label>
              <input type="date" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} className="input" />
            </div>
            <div>
              <label className="block text-sm font-medium text-content mb-1.5">Target score (%)</label>
              <input type="number" min={50} max={100} value={targetScore} onChange={(e) => setTargetScore(parseInt(e.target.value))} className="input" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-content mb-1.5">Hours per study day</label>
            <input type="number" min={1} max={12} value={hoursPerDay} onChange={(e) => setHoursPerDay(parseInt(e.target.value))} className="input max-w-xs" />
          </div>
          <div>
            <label className="block text-sm font-medium text-content mb-2">Available days</label>
            <div className="flex gap-2 flex-wrap">
              {dayLabels.map((day, i) => (
                <button
                  key={i}
                  onClick={() => toggleDay(i)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    availableDays.includes(i) ? 'bg-primary-600 text-white' : 'bg-surface text-content-muted border border-border'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-content mb-2">Preferred subjects</label>
            <div className="flex gap-2 flex-wrap">
              {subjects.map((sub) => (
                <button
                  key={sub.id}
                  onClick={() => toggleSubject(sub.id)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    preferredSubjects.includes(sub.id) ? 'bg-secondary-600 text-white' : 'bg-surface text-content-muted border border-border'
                  }`}
                >
                  {sub.name}
                </button>
              ))}
            </div>
          </div>
          <button onClick={generatePlan} className="btn-primary">
            <CalendarDays className="w-4 h-4" /> Generate study plan
          </button>
        </div>
      )}

      {/* Stats */}
      {plan && (
        <div className="grid grid-cols-3 gap-4">
          <div className="card p-4">
            <div className="flex items-center gap-2 text-content-muted"><Clock className="w-4 h-4" /><span className="text-xs">Total tasks</span></div>
            <p className="text-2xl font-bold text-content mt-1">{tasks.length}</p>
          </div>
          <div className="card p-4">
            <div className="flex items-center gap-2 text-content-muted"><CheckCircle2 className="w-4 h-4" /><span className="text-xs">Completed</span></div>
            <p className="text-2xl font-bold text-content mt-1">{completedCount}</p>
          </div>
          <div className="card p-4">
            <div className="flex items-center gap-2 text-content-muted"><Target className="w-4 h-4" /><span className="text-xs">Today</span></div>
            <p className="text-2xl font-bold text-content mt-1">{todayTasks.length}</p>
          </div>
        </div>
      )}

      {/* Today's tasks */}
      <div>
        <h2 className="font-semibold text-content mb-3">Today</h2>
        {todayTasks.length === 0 ? (
          <EmptyState title="No tasks for today" description="Generate a plan or add tasks manually." />
        ) : (
          <div className="space-y-2">
            {todayTasks.map((task) => (
              <TaskRow key={task.id} task={task} subject={task.subject_id ? subjectMap.get(task.subject_id) : null} onToggle={toggleTaskComplete} onDelete={deleteTask} onNavigate={onNavigate} />
            ))}
          </div>
        )}
      </div>

      {/* Upcoming */}
      {upcomingTasks.length > 0 && (
        <div>
          <h2 className="font-semibold text-content mb-3">Upcoming</h2>
          <div className="space-y-2">
            {upcomingTasks.map((task) => (
              <TaskRow key={task.id} task={task} subject={task.subject_id ? subjectMap.get(task.subject_id) : null} onToggle={toggleTaskComplete} onDelete={deleteTask} onNavigate={onNavigate} />
            ))}
          </div>
        </div>
      )}

      {!plan && !showConfig && (
        <EmptyState
          icon={<CalendarDays className="w-6 h-6" />}
          title="No study plan yet"
          description="Create a personalized study plan based on your target date, available time, and preferred subjects."
          action={<button onClick={() => setShowConfig(true)} className="btn-primary"><Plus className="w-4 h-4" /> Create plan</button>}
        />
      )}
    </div>
  );
}

function TaskRow({ task, subject, onToggle, onDelete, onNavigate }: {
  task: StudyTask;
  subject: Subject | null | undefined;
  onToggle: (id: string, completed: boolean) => void;
  onDelete: (id: string) => void;
  onNavigate: (p: string) => void;
}) {
  const taskIcons: Record<string, typeof BookOpen> = { learn: BookOpen, practice: Pencil, review: RefreshCw };
  const Icon = taskIcons[task.task_type] ?? Circle;

  return (
    <div className={`card p-4 flex items-center gap-3 ${task.is_completed ? 'opacity-60' : ''}`}>
      <button onClick={() => onToggle(task.id, !task.is_completed)} className="flex-shrink-0">
        {task.is_completed ? <CheckCircle2 className="w-5 h-5 text-success-500" /> : <Circle className="w-5 h-5 text-content-subtle" />}
      </button>
      <div className="w-9 h-9 rounded-lg bg-surface-muted flex items-center justify-center text-primary-600 dark:text-primary-400 flex-shrink-0">
        <Icon className="w-4 h-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium ${task.is_completed ? 'line-through text-content-subtle' : 'text-content'}`}>{task.title}</p>
        <div className="flex items-center gap-3 mt-0.5 text-xs text-content-subtle">
          {subject && <span>{subject.name}</span>}
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {task.estimated_minutes}m</span>
          {task.scheduled_date && <span>{new Date(task.scheduled_date).toLocaleDateString('en', { weekday: 'short', month: 'short', day: 'numeric' })}</span>}
        </div>
      </div>
      <button onClick={() => onDelete(task.id)} className="btn-ghost p-1.5 text-content-subtle hover:text-error-500">
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
}
