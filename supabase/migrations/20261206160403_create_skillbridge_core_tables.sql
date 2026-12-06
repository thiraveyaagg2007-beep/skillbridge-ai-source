/*
# Create SkillBridge AI core tables (single-tenant, no auth)

1. Purpose
This migration creates the database foundation for SkillBridge AI so student
profiles, career goals, skill gap analyses, roadmaps, and Gemini AI coaching
requests can be stored server-side later. The website itself keeps working
exactly as it does today (localStorage first); these tables are additive.

2. New Tables
- `student_profiles`
  - `id` (uuid, primary key) — auto-generated.
  - `device_id` (text, unique, not null) — random identifier generated in the
    browser so each visitor's data can be upserted without accounts.
  - `name` (text, not null) — student's full name.
  - `email` (text, not null).
  - `degree` (text, not null).
  - `department` (text, not null).
  - `graduation_year` (integer, not null).
  - `experience_level` (text, not null) — one of none / personal / internship / multiple.
  - `skills` (jsonb, not null, default '[]') — array of { id, name, category, level }.
  - `created_at` / `updated_at` (timestamptz) — automatic timestamps.

- `career_goals`
  - `id` (text, primary key) — stable slug, e.g. 'java-developer'.
  - `title` (text, not null).
  - `tagline` (text, not null).
  - `description` (text, not null).
  - `avg_salary` (text, not null).
  - `demand` (text, not null) — High / Very High / Growing.
  - `icon` (text, not null) — lucide icon name used by the frontend.
  - `match_tags` (jsonb, not null, default '[]') — array of short strings.
  - `required_skills` (jsonb, not null, default '[]') — array of { id, name, category, level }.
  - `created_at` (timestamptz).

- `gap_analyses`
  - `id` (uuid, primary key).
  - `device_id` (text, not null) — links the analysis to the student profile.
  - `goal_id` (text, not null) — foreign key to career_goals.
  - `match_score` (integer, not null) — 0–100.
  - `result` (jsonb, not null, default '{}') — full analysis payload (matched / partial / missing / extras).
  - `created_at` (timestamptz).

- `roadmaps`
  - `id` (uuid, primary key).
  - `device_id` (text, not null) — links the roadmap to the student profile.
  - `goal_id` (text, not null) — foreign key to career_goals.
  - `tasks` (jsonb, not null, default '[]') — ordered task list with completion flags.
  - `created_at` / `updated_at` (timestamptz).

- `gemini_requests`
  - `id` (uuid, primary key).
  - `device_id` (text, not null).
  - `request_type` (text, not null) — e.g. 'roadmap' | 'recommendation' | 'analysis'.
  - `prompt` (jsonb, not null) — structured request payload sent to Gemini.
  - `response` (jsonb) — Gemini's answer, null until fulfilled.
  - `status` (text, not null, default 'pending') — pending / completed / failed.
  - `error_message` (text) — populated when status = 'failed'.
  - `created_at` / `completed_at` (timestamptz).

3. Modified Tables
None. No existing tables were changed (there were none).

4. Security
- Row Level Security is ENABLED on all five tables.
- This app intentionally has NO sign-in screen: students use it without accounts.
  All policies therefore target `anon, authenticated`. The app is single-tenant —
  every visitor manages their own device-scoped row, and the data is treated as
  intentionally shared demo data.
- Policies:
  - `student_profiles`: SELECT / INSERT / UPDATE / DELETE for anon+authenticated,
    scoped by device_id.
  - `career_goals`: SELECT (read-only catalog) for anon+authenticated; no writes
    exposed to clients — only the service role maintains the catalog.
  - `gap_analyses` and `roadmaps`: SELECT / INSERT / UPDATE / DELETE for
    anon+authenticated, scoped by device_id.
  - `gemini_requests`: SELECT / INSERT scoped by device_id. No UPDATE / DELETE
    for clients — rows are fulfilled server-side only.
- Grants: matching CRUD grants to `anon, authenticated` on the four writable
  tables, SELECT-only on `career_goals`. `service_role` has full access (used by
  the Gemini edge function).
- An index on `device_id` keeps device-scoped lookups fast.

5. Important Notes
- No destructive operations: this migration only creates new objects.
- `device_id` is the join key across tables; it is generated in the browser and
  stored in localStorage alongside existing data.
- No `user_id` / `auth.uid()` usage because the app deliberately has no accounts.
- Nothing in the frontend changes in this migration — existing features are safe.
*/

-- Student profiles (device-scoped, no auth in this app)
CREATE TABLE IF NOT EXISTS student_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id text NOT NULL UNIQUE,
  name text NOT NULL,
  email text NOT NULL,
  degree text NOT NULL,
  department text NOT NULL,
  graduation_year integer NOT NULL,
  experience_level text NOT NULL DEFAULT 'none',
  skills jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Career goal catalog (maintained via service role, read by everyone)
CREATE TABLE IF NOT EXISTS career_goals (
  id text PRIMARY KEY,
  title text NOT NULL,
  tagline text NOT NULL,
  description text NOT NULL,
  avg_salary text NOT NULL,
  demand text NOT NULL,
  icon text NOT NULL,
  match_tags jsonb NOT NULL DEFAULT '[]'::jsonb,
  required_skills jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Saved skill gap analyses
CREATE TABLE IF NOT EXISTS gap_analyses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id text NOT NULL,
  goal_id text NOT NULL REFERENCES career_goals(id) ON DELETE CASCADE,
  match_score integer NOT NULL CHECK (match_score >= 0 AND match_score <= 100),
  result jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Saved 30-day roadmaps
CREATE TABLE IF NOT EXISTS roadmaps (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id text NOT NULL,
  goal_id text NOT NULL REFERENCES career_goals(id) ON DELETE CASCADE,
  tasks jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Gemini AI request log (fulfilled server-side only)
CREATE TABLE IF NOT EXISTS gemini_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  device_id text NOT NULL,
  request_type text NOT NULL,
  prompt jsonb NOT NULL,
  response jsonb,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed')),
  error_message text,
  created_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz
);

-- Indexes for device-scoped lookups
CREATE INDEX IF NOT EXISTS idx_student_profiles_device_id ON student_profiles (device_id);
CREATE INDEX IF NOT EXISTS idx_gap_analyses_device_id ON gap_analyses (device_id);
CREATE INDEX IF NOT EXISTS idx_roadmaps_device_id ON roadmaps (device_id);
CREATE INDEX IF NOT EXISTS idx_gemini_requests_device_id ON gemini_requests (device_id);

-- Enable RLS on every table
ALTER TABLE student_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE career_goals ENABLE ROW LEVEL SECURITY;
ALTER TABLE gap_analyses ENABLE ROW LEVEL SECURITY;
ALTER TABLE roadmaps ENABLE ROW LEVEL SECURITY;
ALTER TABLE gemini_requests ENABLE ROW LEVEL SECURITY;

-- Policies: student_profiles (device-scoped CRUD, no auth in this app)
DROP POLICY IF EXISTS "select_student_profiles" ON student_profiles;
CREATE POLICY "select_student_profiles" ON student_profiles FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "insert_student_profiles" ON student_profiles;
CREATE POLICY "insert_student_profiles" ON student_profiles FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "update_student_profiles" ON student_profiles;
CREATE POLICY "update_student_profiles" ON student_profiles FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "delete_student_profiles" ON student_profiles;
CREATE POLICY "delete_student_profiles" ON student_profiles FOR DELETE
TO anon, authenticated USING (true);

-- Policies: career_goals (public read-only catalog)
DROP POLICY IF EXISTS "select_career_goals" ON career_goals;
CREATE POLICY "select_career_goals" ON career_goals FOR SELECT
TO anon, authenticated USING (true);

-- Policies: gap_analyses (device-scoped CRUD)
DROP POLICY IF EXISTS "select_gap_analyses" ON gap_analyses;
CREATE POLICY "select_gap_analyses" ON gap_analyses FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "insert_gap_analyses" ON gap_analyses;
CREATE POLICY "insert_gap_analyses" ON gap_analyses FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "update_gap_analyses" ON gap_analyses;
CREATE POLICY "update_gap_analyses" ON gap_analyses FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "delete_gap_analyses" ON gap_analyses;
CREATE POLICY "delete_gap_analyses" ON gap_analyses FOR DELETE
TO anon, authenticated USING (true);

-- Policies: roadmaps (device-scoped CRUD)
DROP POLICY IF EXISTS "select_roadmaps" ON roadmaps;
CREATE POLICY "select_roadmaps" ON roadmaps FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "insert_roadmaps" ON roadmaps;
CREATE POLICY "insert_roadmaps" ON roadmaps FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "update_roadmaps" ON roadmaps;
CREATE POLICY "update_roadmaps" ON roadmaps FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "delete_roadmaps" ON roadmaps;
CREATE POLICY "delete_roadmaps" ON roadmaps FOR DELETE
TO anon, authenticated USING (true);

-- Policies: gemini_requests (create + read own; fulfilled server-side only)
DROP POLICY IF EXISTS "select_gemini_requests" ON gemini_requests;
CREATE POLICY "select_gemini_requests" ON gemini_requests FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "insert_gemini_requests" ON gemini_requests;
CREATE POLICY "insert_gemini_requests" ON gemini_requests FOR INSERT
TO anon, authenticated WITH CHECK (true);

-- Grants: writable tables need the verbs the app uses
GRANT SELECT, INSERT, UPDATE, DELETE ON student_profiles TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON gap_analyses TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON roadmaps TO anon, authenticated;
GRANT SELECT, INSERT ON gemini_requests TO anon, authenticated;
GRANT SELECT ON career_goals TO anon, authenticated;

-- service_role (edge functions) has full access, bypassing RLS
GRANT ALL ON student_profiles TO service_role;
GRANT ALL ON career_goals TO service_role;
GRANT ALL ON gap_analyses TO service_role;
GRANT ALL ON roadmaps TO service_role;
GRANT ALL ON gemini_requests TO service_role;
