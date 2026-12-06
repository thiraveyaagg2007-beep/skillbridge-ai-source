import { FormEvent, useMemo, useState } from 'react';
import { ArrowRight, Plus, Trash2, UserRound } from 'lucide-react';
import { navigate } from '@/lib/router';
import { useApp } from '@/lib/store';
import {
  DEGREES,
  DEPARTMENTS,
  EXPERIENCE_LEVELS,
  SKILL_CATALOG,
  Skill,
} from '@/lib/types';
import { PageHeader, DemoBanner, Alert } from '@/components/ui';

interface Errors {
  name?: string;
  email?: string;
  degree?: string;
  department?: string;
  graduationYear?: string;
  skills?: string;
}

export default function ProfilePage() {
  const { profile, saveProfile } = useApp();
  const [name, setName] = useState(profile?.name ?? '');
  const [email, setEmail] = useState(profile?.email ?? '');
  const [degree, setDegree] = useState(profile?.degree ?? '');
  const [department, setDepartment] = useState(profile?.department ?? '');
  const [graduationYear, setGraduationYear] = useState(profile?.graduationYear ?? '');
  const [experience, setExperience] = useState(profile?.experience ?? 'none');
  const [skills, setSkills] = useState<Skill[]>(profile?.skills ?? []);
  const [errors, setErrors] = useState<Errors>({});
  const [saved, setSaved] = useState(false);

  const availableToAdd = useMemo(
    () => SKILL_CATALOG.filter((c) => !skills.some((s) => s.id === c.id)),
    [skills]
  );

  function addSkill(id: string) {
    const catalogSkill = SKILL_CATALOG.find((s) => s.id === id);
    if (!catalogSkill) return;
    setSkills((prev) => [...prev, { ...catalogSkill, level: 40 }]);
    setErrors((e) => ({ ...e, skills: undefined }));
  }

  function removeSkill(id: string) {
    setSkills((prev) => prev.filter((s) => s.id !== id));
  }

  function setLevel(id: string, level: number) {
    setSkills((prev) => prev.map((s) => (s.id === id ? { ...s, level } : s)));
  }

  function validate(): Errors {
    const e: Errors = {};
    if (name.trim().length < 2) e.name = 'Please enter your full name (at least 2 characters).';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))
      e.email = 'Please enter a valid email address.';
    if (!degree) e.degree = 'Please select your degree.';
    if (!department) e.department = 'Please select your department.';
    const year = Number(graduationYear);
    if (!graduationYear || Number.isNaN(year) || year < 2025 || year > 2035)
      e.graduationYear = 'Enter a graduation year between 2025 and 2035.';
    if (skills.length === 0)
      e.skills = 'Add at least one skill so we can analyze your gap.';
    return e;
  }

  function handleSubmit(ev: FormEvent) {
    ev.preventDefault();
    setSaved(false);
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    saveProfile({
      name: name.trim(),
      email: email.trim(),
      degree,
      department,
      graduationYear,
      experience,
      skills: skills.map((s) => ({ ...s, level: Math.max(0, Math.min(100, s.level)) })),
    });
    setSaved(true);
    window.setTimeout(() => navigate('goals'), 700);
  }

  const levelLabel = (v: number) =>
    v >= 80 ? 'Advanced' : v >= 50 ? 'Comfortable' : v >= 20 ? 'Beginner' : 'Just starting';

  return (
    <div>
      <PageHeader
        eyebrow="Step 1 of 4"
        title="Student profile"
        description="Tell us about yourself and the skills you already have. This powers every analysis on the next steps."
      />
      <div className="mb-6">
        <DemoBanner />
      </div>

      {saved && (
        <div className="mb-6">
          <Alert type="success">Profile saved. Taking you to career goals…</Alert>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <section className="card p-6 md:p-8" aria-labelledby="personal-heading">
          <h2 id="personal-heading" className="section-title">
            About you
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="label">
                Full name <span aria-hidden="true" className="text-red-500">*</span>
              </label>
              <input
                id="name"
                type="text"
                className={`input ${errors.name ? 'input-error' : ''}`}
                placeholder="e.g. Priya Sharma"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'name-error' : undefined}
                autoComplete="name"
              />
              {errors.name && (
                <p id="name-error" className="field-error">
                  {errors.name}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="email" className="label">
                Email <span aria-hidden="true" className="text-red-500">*</span>
              </label>
              <input
                id="email"
                type="email"
                className={`input ${errors.email ? 'input-error' : ''}`}
                placeholder="you@college.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
                autoComplete="email"
              />
              {errors.email && (
                <p id="email-error" className="field-error">
                  {errors.email}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="degree" className="label">
                Degree <span aria-hidden="true" className="text-red-500">*</span>
              </label>
              <select
                id="degree"
                className={`input ${errors.degree ? 'input-error' : ''}`}
                value={degree}
                onChange={(e) => setDegree(e.target.value)}
                aria-invalid={!!errors.degree}
              >
                <option value="">Select degree…</option>
                {DEGREES.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              {errors.degree && (
                <p className="field-error">{errors.degree}</p>
              )}
            </div>
            <div>
              <label htmlFor="department" className="label">
                Department <span aria-hidden="true" className="text-red-500">*</span>
              </label>
              <select
                id="department"
                className={`input ${errors.department ? 'input-error' : ''}`}
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                aria-invalid={!!errors.department}
              >
                <option value="">Select department…</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              {errors.department && (
                <p className="field-error">{errors.department}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="gradYear"
                className="label"
              >
                Graduation year <span aria-hidden="true" className="text-red-500">*</span>
              </label>
              <input
                id="gradYear"
                type="number"
                min={2025}
                max={2035}
                className={`input ${errors.graduationYear ? 'input-error' : ''}`}
                placeholder="2027"
                value={graduationYear}
                onChange={(e) => setGraduationYear(e.target.value)}
                aria-invalid={!!errors.graduationYear}
              />
              {errors.graduationYear && (
                <p className="field-error">{errors.graduationYear}</p>
              )}
            </div>
            <div>
              <label htmlFor="experience" className="label">
                Experience so far
              </label>
              <select
                id="experience"
                className="input"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
              >
                {EXPERIENCE_LEVELS.map((x) => (
                  <option key={x.value} value={x.value}>
                    {x.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        <section className="card p-6 md:p-8" aria-labelledby="skills-heading">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 id="skills-heading" className="section-title">
                Current skills
              </h2>
              <p className="section-sub">
                Add skills and rate how confident you feel with each.
              </p>
            </div>
            <div>
              <label htmlFor="add-skill" className="sr-only">
                Add a skill
              </label>
              <select
                id="add-skill"
                className="input min-w-52"
                value=""
                onChange={(e) => {
                  if (e.target.value) addSkill(e.target.value);
                }}
              >
                <option value="">Add a skill…</option>
                {availableToAdd.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.category})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {errors.skills && (
            <p className="field-error" role="alert">
              {errors.skills}
            </p>
          )}

          {skills.length === 0 ? (
            <div className="mt-5 flex animate-scale-in flex-col items-center rounded-xl border-2 border-dashed border-violet-100 bg-lavender-50/60 px-6 py-12 text-center">
              <UserRound size={28} className="mb-3 text-violet-300" aria-hidden="true" />
              <p className="text-sm font-semibold text-slate-600">No skills added yet</p>
              <p className="mt-1 max-w-sm text-xs leading-relaxed text-slate-400">
                Use the dropdown above to add the tools and languages you've touched in class,
                projects or internships.
              </p>
            </div>
          ) : (
            <ul className="mt-5 grid animate-fade-in gap-4 sm:grid-cols-2">
              {skills.map((s) => (
                <li
                  key={s.id}
                  className="rounded-xl border border-violet-100 bg-gradient-to-br from-white to-lavender-100 p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-card"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{s.name}</p>
                      <p className="text-[11px] uppercase tracking-wide text-slate-400">
                        {s.category}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeSkill(s.id)}
                      className="rounded-lg p-1.5 text-slate-400 transition duration-200 hover:scale-110 hover:bg-red-50 hover:text-red-600"
                      aria-label={`Remove ${s.name}`}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={s.level}
                      onChange={(e) => setLevel(s.id, Number(e.target.value))}
                      className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-200 accent-violet-600 transition hover:accent-violet-500"
                      aria-label={`${s.name} proficiency: ${levelLabel(s.level)}`}
                    />
                    <span className="w-24 text-right text-xs font-semibold tabular-nums text-violet-700">
                      {s.level}% · {levelLabel(s.level)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <div className="sticky bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-white/90 px-4 py-3 shadow-card backdrop-blur-md sm:px-5">
          <button type="button" onClick={() => navigate('landing')} className="btn-ghost">
            Back to home
          </button>
          <button type="submit" className="btn-primary group">
            Save & choose goal
            <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>
      </form>
    </div>
  );
}
