-- Remove all demo educational content from production database.
-- Run before importing the official BAC Master curriculum.

DELETE FROM exam_answers;
DELETE FROM exam_attempts;
DELETE FROM exam_subquestions;
DELETE FROM exam_questions;
DELETE FROM exam_sections;
DELETE FROM exam_sets WHERE is_demo = true;

DELETE FROM exercise_attempts;
DELETE FROM mistakes;
DELETE FROM lesson_progress;
DELETE FROM lesson_blocks WHERE is_demo = true;
DELETE FROM lessons WHERE is_demo = true;
DELETE FROM exercises WHERE is_demo = true;

DELETE FROM skills WHERE is_demo = true;
DELETE FROM concepts WHERE is_demo = true;
DELETE FROM topics WHERE is_demo = true;
DELETE FROM chapters WHERE is_demo = true;
DELETE FROM subjects WHERE is_demo = true;

DELETE FROM sources WHERE type = 'demo' OR id = 'a0000001-0001-4001-8001-000000000001';

-- Remove legacy demo exam if present
DELETE FROM exam_sets WHERE id = 'a0000070-0001-4001-8001-000000000070';
