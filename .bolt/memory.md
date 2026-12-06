# Project memory

## Product intent & audience

- **SkillBridge AI**: AI-style skill gap analyzer + career roadmap platform for college students; React + TypeScript + Vite + Tailwind.
- Full student flow: landing → profile form → career goal selection → skill gap analysis → career recommendations → 30-day roadmap → progress dashboard.
- Positioned as a professional portfolio piece; fully client-side, no backend.

## Brand personality & voice

- Professional, encouraging, student-friendly; transparent about limitations.
- Clearly labels all data as "Demo data"; explicitly states no external AI service is connected yet.

## Visual design & UX direction

- Premium SaaS look: deep violet primary, white cards on very light lavender app background.
- Typography: Sora (display) + Inter (body); rounded cards; modern sidebar with grouped sections ("Getting started" / "Your plan"), violet indicator bar for active nav, and spring-animated mobile drawer (closes on Escape).
- App-wide consistent card hover: gentle lift + deeper shadow; icons invert to violet on hover.
- Buttons: subtle gradient on primary, lift on hover, arrow nudge on hover, press compression.
- Charts: staggered skill-bar animations that turn green at 60% of target; weekly bars turn green when a week is complete; score rings animate smoothly with tabular numerals.
- Micro-interactions: page content fades up on load; ringed empty-state icon treatment.
- Forms: sticky save bar on the profile page so the save CTA stays reachable; inline validation errors; success feedback on save.
- Accessibility: labeled forms, checkbox roles on tasks, screen-reader chart descriptions, visible focus outlines, Escape-to-close drawer.

## Decisions, constraints & rationale

- Persistence via localStorage (user-requested) — data is per-browser/device; Supabase is available in the project if cross-device sync is wanted later.
- Match score uses a transparent, documented formula (proficiency vs. role target levels), not a black box.
- Five career goals: Java Developer, Frontend Developer, UI/UX Designer, Data Analyst, Cloud Engineer.
- Local demo data (career skill targets, roadmap tasks) with a "Reset demo data" action in the sidebar.
- Custom lightweight chart components; no UI/theme/icon libraries beyond the defaults noted in `.bolt/prompt`.
- A full design-polish pass is complete (spacing, hierarchy, cards, sidebar, buttons, charts, responsive/mobile usability, empty states) with no functional changes — regression risk is in restyled markup, so verify hover/active states if touching shared UI components.

## Open questions & assumptions

- Roadmap tasks are generated from demo data, not a real AI model — may need real generation logic later.
- No auth; single-user-per-browser assumption.
- Cross-device persistence deferred until requested.