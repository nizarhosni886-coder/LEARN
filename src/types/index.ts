// Domain types for BAC Master. These mirror the database schema.

export type Role = 'student' | 'admin';

export type ContentStatus = 'draft' | 'pending_review' | 'approved' | 'archived';
export type ExerciseContentStatus = 'unreviewed' | 'reviewed' | 'approved' | 'rejected' | 'archived';
export type ExerciseSourceType =
  | 'unknown'
  | 'lycee'
  | 'devoir_controle'
  | 'devoir_synthese'
  | 'bac'
  | 'platform_generated'
  | 'teacher'
  | 'series';

export interface Source {
  id: string;
  name: string;
  type: string;
  year: number | null;
  url: string | null;
  is_official: boolean;
  author: string | null;
  source_type: string | null;
  license: string | null;
  verification_state: string;
  document_ref: string | null;
  notes: string | null;
  created_at: string;
}

export interface Profile {
  id: string;
  display_name: string;
  role: Role;
  avatar_url: string | null;
  preferences: { theme: 'light' | 'dark' | 'system' };
  target_bac_date: string | null;
  target_score: number | null;
  available_days: number[];
  hours_per_day: number;
  preferred_subject_ids: string[];
  interface_locale?: string;
  content_locale_override?: string | null;
  created_at: string;
  updated_at: string;
}

export type SubjectFamily = 'stem' | 'tic' | 'language';
export type PedagogicalMode =
  | 'concept_viz'
  | 'concept_lab'
  | 'algo_theory'
  | 'programming'
  | 'web_lab'
  | 'database'
  | 'systems_theory'
  | 'chemistry'
  | 'language'
  | 'tic_theory'
  | 'tic_practical';

export interface Subject {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  color: string | null;
  icon: string | null;
  sort_order: number;
  is_active: boolean;
  is_demo: boolean;
  subject_family?: SubjectFamily;
  pedagogical_mode?: PedagogicalMode;
  content_locale?: string;
  assessment_modes?: string[];
  supported_exercise_types?: string[];
  supported_block_types?: string[];
  practical_environment?: string | null;
  metadata?: Record<string, unknown>;
}

export interface Chapter {
  id: string;
  subject_id: string;
  slug: string;
  name: string;
  description: string | null;
  sort_order: number;
  is_demo: boolean;
  prerequisites_text?: string | null;
}

export interface ConceptPrerequisite {
  id: string;
  concept_id: string;
  prerequisite_concept_id: string;
  strength: number;
}

export interface ChapterPrerequisite {
  id: string;
  chapter_id: string;
  prerequisite_chapter_id: string;
}

export interface ExerciseCollection {
  id: string;
  subject_id: string;
  slug: string;
  title: string;
  description: string | null;
  source_type: ExerciseSourceType | string;
  source_year: number | null;
  author: string | null;
  original_title: string | null;
  original_url: string | null;
  verification_state: string;
  content_status: ExerciseContentStatus;
  intended_duration_minutes: number | null;
  difficulty: number;
  chapter_slugs: string[];
  concept_slugs: string[];
  tags: string[];
  is_demo: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface ExerciseCollectionItem {
  id: string;
  collection_id: string;
  exercise_id: string;
  sort_order: number;
  label: string | null;
  part_group: string | null;
}

export interface CollectionProgress {
  id: string;
  user_id: string;
  collection_id: string;
  exercises_completed: number;
  exercises_correct: number;
  score_pct: number | null;
  started_at: string;
  completed_at: string | null;
  updated_at: string;
}

export interface Topic {
  id: string;
  chapter_id: string;
  slug: string;
  name: string;
  description: string | null;
  sort_order: number;
  is_demo: boolean;
}

export interface Concept {
  id: string;
  topic_id: string;
  slug: string;
  name: string;
  description: string | null;
  sort_order: number;
  is_demo: boolean;
}

export interface Skill {
  id: string;
  concept_id: string;
  slug: string;
  name: string;
  description: string | null;
  sort_order: number;
  is_demo: boolean;
}

export interface Lesson {
  id: string;
  concept_id: string;
  slug: string;
  title: string;
  summary: string | null;
  sort_order: number;
  estimated_minutes: number;
  is_demo: boolean;
  content_status?: ContentStatus;
  source_document?: string | null;
  source_pages?: string | null;
}

export type BlockType =
  | 'heading'
  | 'explanation'
  | 'formula'
  | 'image'
  | 'interactive_graph'
  | 'interactive_simulation'
  | 'worked_example'
  | 'question'
  | 'prediction'
  | 'summary'
  | 'checkpoint'
  | 'common_mistakes'
  | 'recognition_guide'
  | 'source_reference'
  | 'chemical_equation'
  | 'reaction_diagram'
  | 'molar_calculation'
  | 'concentration_calculation'
  | 'experimental_data'
  | 'diagram'
  | 'definition'
  | 'algorithm_trace'
  | 'pseudo_code'
  | 'lab_instructions'
  | 'code_starter'
  | 'test_spec'
  | 'vocabulary'
  | 'grammar_rule'
  | 'reading_passage'
  | 'writing_prompt'
  | 'model_answer'
  | 'correction_rubric';

export interface LessonBlock {
  id: string;
  lesson_id: string;
  block_type: BlockType;
  sort_order: number;
  data: Record<string, unknown>;
  is_demo: boolean;
}

export type QuestionType =
  | 'multiple_choice'
  | 'numeric'
  | 'text'
  | 'true_false'
  | 'multi_part';

export interface Exercise {
  id: string;
  concept_id: string | null;
  skill_id: string | null;
  subject_id: string | null;
  question_type: QuestionType;
  difficulty: number;
  source_id: string | null;
  source_year: number | null;
  bac_status: string | null;
  estimated_seconds: number;
  tags: string[];
  prerequisite_skill_ids: string[];
  body: string;
  figures: unknown[];
  config: Record<string, unknown>;
  solution: string | null;
  solution_steps: string[];
  hints: string[];
  common_mistakes: string[];
  is_demo: boolean;
  content_status?: ExerciseContentStatus;
  source_type?: ExerciseSourceType | string | null;
  verification_state?: string | null;
  original_title?: string | null;
  original_url?: string | null;
  document_page?: string | null;
  author?: string | null;
}

export interface LessonProgress {
  id: string;
  user_id: string;
  lesson_id: string;
  status: 'not_started' | 'in_progress' | 'completed';
  completion_pct: number;
  last_block_index: number;
  last_accessed_at: string | null;
  completed_at: string | null;
}

export interface ConceptMastery {
  id: string;
  user_id: string;
  concept_id: string;
  mastery_score: number;
  attempts: number;
  correct: number;
  hints_used: number;
  last_attempted_at: string | null;
  first_attempted_at: string | null;
}

export interface Mistake {
  id: string;
  user_id: string;
  exercise_id: string;
  concept_id: string | null;
  skill_id: string | null;
  subject_id: string | null;
  category: string;
  description: string | null;
  user_answer: unknown;
  resolved: boolean;
  resolved_at: string | null;
  attempt_count: number;
  last_made_at: string;
  created_at: string;
}

export interface ReviewItem {
  id: string;
  user_id: string;
  concept_id: string;
  subject_id: string | null;
  last_reviewed_at: string | null;
  next_review_at: string;
  review_count: number;
  confidence: number;
  mastery: number;
}

export interface PracticeSession {
  id: string;
  user_id: string;
  mode: string;
  subject_id: string | null;
  config: Record<string, unknown>;
  concept_ids: string[];
  total_questions: number;
  answered: number;
  correct: number;
  started_at: string;
  completed_at: string | null;
}

export interface ExerciseAttempt {
  id: string;
  user_id: string;
  exercise_id: string;
  concept_id: string | null;
  subject_id: string | null;
  is_correct: boolean;
  answer: unknown;
  hints_used: number;
  time_spent_seconds: number;
  student_confidence: number | null;
  session_id: string | null;
  mistake_id: string | null;
  created_at: string;
}

export interface StudyPlan {
  id: string;
  user_id: string;
  name: string;
  target_date: string | null;
  target_score: number | null;
  hours_per_day: number;
  available_days: number[];
  preferred_subject_ids: string[];
}

export interface StudyTask {
  id: string;
  plan_id: string;
  user_id: string;
  title: string;
  subject_id: string | null;
  concept_id: string | null;
  task_type: string;
  estimated_minutes: number;
  difficulty: number;
  scheduled_date: string | null;
  sort_order: number;
  is_completed: boolean;
  completed_at: string | null;
  reason: string | null;
}

export interface StudyLog {
  id: string;
  user_id: string;
  study_date: string;
  study_time_seconds: number;
  questions_answered: number;
  lessons_completed: number;
}

export interface Achievement {
  id: string;
  user_id: string;
  code: string;
  title: string;
  description: string | null;
  icon: string | null;
  earned_at: string;
}

export interface ExamSet {
  id: string;
  subject_id: string | null;
  slug?: string | null;
  title: string;
  year: number | null;
  session?: string | null;
  section: string | null;
  category: string | null;
  time_limit_minutes: number | null;
  total_marks: number;
  instructions: string | null;
  source_id: string | null;
  source_url?: string | null;
  original_document?: string | null;
  verification_state?: string | null;
  chapter_slugs?: string[];
  concept_slugs?: string[];
  tags?: string[];
  is_demo: boolean;
  content_status?: ContentStatus;
  sort_order?: number;
}

export interface BacExerciseContext {
  exercise: Exercise;
  exam: ExamSet;
  question: ExamQuestion;
}

export interface TagSuggestion {
  chapter_slug: string;
  concept_slug: string;
  confidence: number;
  reason: string;
}

export interface ContentImportJob {
  id: string;
  source_id: string | null;
  title: string;
  job_type: string;
  status: string;
  payload: Record<string, unknown>;
  item_count: number;
  approved_count: number;
  rejected_count: number;
  notes: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
}

export interface ContentImportItem {
  id: string;
  job_id: string;
  item_type: 'exercise' | 'exam' | 'collection' | 'lesson' | 'curriculum_draft';
  status: 'unreviewed' | 'reviewed' | 'approved' | 'rejected' | 'archived';
  title: string | null;
  subject_slug: string | null;
  chapter_slugs: string[];
  concept_slugs: string[];
  payload: Record<string, unknown>;
  suggested_tags: TagSuggestion[];
  quality_flags: Record<string, boolean>;
  review_notes: string | null;
  published_table: string | null;
  published_id: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface ExamSection {
  id: string;
  exam_id: string;
  title: string;
  instructions: string | null;
  sort_order: number;
  marks: number;
}

export interface ExamQuestion {
  id: string;
  section_id: string;
  exercise_id: string | null;
  slug?: string | null;
  label?: string | null;
  title: string | null;
  body: string;
  question_type: string;
  marks: number;
  sort_order: number;
  config: Record<string, unknown>;
  figures: unknown[];
  chapter_slugs?: string[];
  concept_slugs?: string[];
  explanation_text?: string | null;
  content_status?: string;
}

export interface ExamSubquestion {
  id: string;
  question_id: string;
  label: string;
  body: string | null;
  question_type: string;
  marks: number;
  sort_order: number;
  config: Record<string, unknown>;
  solution: string | null;
  hints: string[];
}

export interface ExamAttempt {
  id: string;
  user_id: string;
  exam_id: string;
  mode: 'study' | 'exam';
  status: 'in_progress' | 'completed' | 'abandoned';
  score: number | null;
  percentage: number | null;
  time_used_seconds: number;
  started_at: string;
  completed_at: string | null;
}

export interface ExamAnswer {
  id: string;
  attempt_id: string;
  user_id: string;
  question_id: string | null;
  subquestion_id: string | null;
  answer: unknown;
  is_correct: boolean | null;
  marks_awarded: number;
  time_spent_seconds: number;
}
