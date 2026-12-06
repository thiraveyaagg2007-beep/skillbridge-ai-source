# Project memory

## Product intent & audience

- **SkillBridge AI**: AI-style skill gap analyzer + career roadmap platform for college students; React + TypeScript + Vite + Tailwind.
- Full student flow: landing → profile form → career goal selection → skill gap analysis → career recommendations → 30-day roadmap → progress dashboard.
- Positioned as a professional portfolio piece.
- Now has a Supabase backend scaffolded (additive only); app still runs fully client-side with localStorage + demo data.

## Brand personality & voice

- Professional, encouraging, student-friendly; transparent about limitations.
- Clearly labels all data as "Demo data"; explicitly states no external AI service is connected yet (Gemini not wired until user adds a key).

## Visual design & UX direction

- Premium SaaS look: deep violet primary, white cards on very light lavender app background.
- Typography: Sora (display) + Inter (body); rounded cards; modern sidebar with grouped sections ("Getting started" / "Your plan"), violet indicator bar for active nav, spring-animated mobile drawer (closes on Escape).
- App-wide consistent card hover: gentle lift + deeper shadow; icons invert to violet on hover.
- Buttons: subtle gradient on primary, lift on hover, arrow nudge on hover, press compression.
- Charts: staggered skill-bar animations that turn green at 60% of target; weekly bars turn green when a week is complete; score rings animate smoothly with tabular numerals.
- Micro-interactions: page content fades up on load; ringed empty-state icon treatment.
- Forms: sticky save bar on the profile page; inline validation errors; success feedback on save.
- Accessibility: labeled forms, checkbox roles on tasks, screen-reader chart descriptions, visible focus outlines, Escape-to-close drawer.

## Decisions, constraints & rationale

- Persistence via localStorage remains the app's source of truth; user explicitly required no changes to existing features, UI, profile, roadmap, or localStorage when adding Supabase.
- Supabase schema (applied via migration, was empty before): `student_profiles` (keyed to device identifier, mirrors profile form fields), `career_goals` (catalog of the five career paths + required skills), `gap_analyses` (match scores + results), `roadmaps` (30-day plans with task completion state), `gemini_requests` (AI request/response log with pending/completed/failed statuses). All additive; nothing existing was altered.
- RLS enabled on all tables; single-tenant design with anon-role policies open, documented as intentional since there's no auth. `career_goals` is read-only for the app — writes only via service role.
- Gemini integration: deployed server-side "gemini-coach" edge function scaffold; all AI calls must flow through it so the API key stays server-side, never in the browser. No API key added yet (user instruction); function responds with a "not configured" message until one is set. Every request logged to `gemini_requests`.
- Match score uses a transparent, documented formula (proficiency vs. role target levels), not a black box.
- Five career goals: Java Developer, Frontend Developer, UI/UX Designer, Data Analyst, Cloud Engineer (also seeded into `career_goals`).
- Custom lightweight chart components; no UI/theme/icon libraries beyond the defaults noted in `.bolt/prompt`.
- Design-polish pass complete; regression risk is in restyled markup — verify hover/active states when touching shared UI components.

## Open questions & assumptions

- App is not yet connected to Supabase — next step is adding the Gemini API key and wiring the frontend to sync profiles/roadmaps (pending user request).
- Roadmap/gap content still generated from demo data; Gemini function will replace or supplement this once configured.
- No auth; single-user-per-browser assumption; cross-device sync deferred until the app is wired to Supabase.