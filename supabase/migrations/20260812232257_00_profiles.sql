/*
# User profiles and roles

## Purpose
Creates the profiles table that extends auth.users with application-level
fields: display name, role (student/admin), and preferences (theme, etc.).

## New tables
- profiles: one row per auth user, keyed by auth.users.id
  - display_name: shown in the UI
  - role: 'student' (default) or 'admin'
  - preferences: jsonb for theme + future settings
  - target_bac_date, target_score, available_days, hours_per_day,
    preferred_subjects: study planner inputs

## Security
- RLS enabled.
- Each user can SELECT and UPDATE only their own profile.
- INSERT on signup is handled by a trigger that creates a profile row
  whenever a new auth.users row is created (DEFAULT auth.uid()).
- No DELETE policy: profiles are never deleted by the app.
*/

CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name text NOT NULL DEFAULT 'Student',
  role text NOT NULL DEFAULT 'student' CHECK (role IN ('student','admin')),
  avatar_url text,
  preferences jsonb NOT NULL DEFAULT '{"theme":"system"}'::jsonb,
  target_bac_date date,
  target_score int,
  available_days int[] NOT NULL DEFAULT '{}',
  hours_per_day numeric NOT NULL DEFAULT 2,
  preferred_subject_ids uuid[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "select_own_profile" ON profiles;
CREATE POLICY "select_own_profile" ON profiles FOR SELECT
  TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "update_own_profile" ON profiles;
CREATE POLICY "update_own_profile" ON profiles FOR UPDATE
  TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "insert_own_profile" ON profiles;
CREATE POLICY "insert_own_profile" ON profiles FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = id);

-- Auto-create a profile row when a new auth user signs up.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name)
  VALUES (NEW.id, coalesce(NEW.raw_user_meta_data->>'display_name', 'Student'))
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
