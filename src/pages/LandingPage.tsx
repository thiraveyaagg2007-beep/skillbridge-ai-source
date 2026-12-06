import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Map,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import { navigate } from '@/lib/router';
import { useApp } from '@/lib/store';
import { Logo } from '@/components/AppShell';
import { DemoBadge } from '@/components/ui';

const FEATURES = [
  {
    icon: Target,
    title: 'Pick a career goal',
    text: 'Choose from five curated tech career paths, each with a transparent, research-informed skill profile.',
  },
  {
    icon: BarChart3,
    title: 'See your exact gap',
    text: 'A clear match score shows what you already have, what is partially there, and what is missing.',
  },
  {
    icon: Map,
    title: 'Follow a 30-day plan',
    text: 'Every gap becomes a daily task with time estimates you can check off, week by week.',
  },
  {
    icon: Sparkles,
    title: 'Track your progress',
    text: 'A personal dashboard keeps your streak, completion rate and skill growth visible.',
  },
];

const STEPS = ['Create your profile', 'Choose a goal', 'Analyze your gap', 'Follow your roadmap'];

export default function LandingPage() {
  const { profile, goalId } = useApp();

  return (
    <div className="min-h-screen bg-white">
      <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Logo />
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate('dashboard')}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-600 transition duration-200 hover:bg-violet-50 hover:text-violet-700"
            >
              Dashboard
            </button>
            <button type="button" onClick={() => navigate('profile')} className="btn-primary">
              {profile ? 'Continue' : 'Get started free'}
              <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-lavender-50">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-violet-200/40 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-violet-100/60 blur-3xl"
          />
          <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
                <DemoBadge />
                <span className="badge bg-violet-100 text-violet-700 ring-1 ring-inset ring-violet-200">
                  <Zap size={12} aria-hidden="true" />
                  Built for college students
                </span>
              </div>
              <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 md:text-6xl">
                Find the skills you're missing.
                <span className="block bg-gradient-to-r from-violet-700 via-violet-500 to-violet-400 bg-clip-text text-transparent">
                  Bridge them in 30 days.
                </span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
                SkillBridge AI compares your current skills against real career goals, gives you a
                transparent match score, and turns every gap into a day-by-day plan you can actually
                finish.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => navigate(profile ? (goalId ? 'roadmap' : 'goals') : 'profile')}
                  className="btn-primary group px-7 py-3 text-base"
                >
                  {profile ? (goalId ? 'Open my roadmap' : 'Choose my career goal') : 'Start my skill analysis'}
                  <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
                </button>
                <button type="button" onClick={() => navigate('goals')} className="btn-secondary px-7 py-3 text-base">
                  Explore career goals
                </button>
              </div>
              <p className="mt-5 text-xs font-medium text-slate-400">
                Free · No sign-up needed · Your progress stays on your device
              </p>
            </div>

            {/* Steps */}
            <ol className="relative mx-auto mt-16 grid max-w-4xl gap-3 sm:grid-cols-4">
              {STEPS.map((step, i) => (
                <li
                  key={step}
                  className="flex items-center gap-3 rounded-xl border border-violet-100 bg-white/80 px-4 py-3 shadow-sm backdrop-blur"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-violet-600 text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="text-sm font-semibold text-slate-700">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-2 text-xs font-bold uppercase tracking-eyebow text-violet-600">Why SkillBridge</p>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900">
              Everything a student needs to get career-ready
            </h2>
            <p className="mt-3 text-slate-500">
              Four steps, one clear outcome: a skill plan you can start today.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f, i) => (
              <article
                key={f.title}
                className="card card-hover group animate-fade-up p-6"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600 ring-1 ring-violet-100 transition duration-300 group-hover:bg-violet-600 group-hover:text-white group-hover:ring-violet-600">
                  <f.icon size={22} aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-semibold text-slate-900">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{f.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 pb-20 sm:px-6">
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-violet-800 via-violet-700 to-violet-600 px-6 py-16 text-center shadow-2xl shadow-violet-300 sm:px-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-400/40 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-violet-300/30 blur-3xl"
            />
            <h2 className="relative font-display text-3xl font-extrabold tracking-tight text-white">
              Your career plan is 4 steps away
            </h2>
            <p className="relative mx-auto mt-3 max-w-xl text-violet-100">
              Take five minutes to map your skills and get a personal 30-day roadmap.
            </p>
            <button
              type="button"
              onClick={() => navigate('profile')}
              className="btn-primary group relative mt-8 bg-white px-8 py-3 text-base text-violet-700 shadow-lg shadow-violet-900/20 ring-0 hover:bg-violet-50"
            >
              Build my roadmap
              <ArrowRight size={18} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <ul className="relative mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-violet-100">
              {['No sign-up', 'Works offline', 'Transparent scoring'].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <CheckCircle2 size={15} aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-100 bg-lavender-50/50 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-sm text-slate-400 sm:flex-row sm:px-6">
          <p>© 2026 SkillBridge AI — a student portfolio project.</p>
          <p>Demo data only · No external AI service connected yet</p>
        </div>
      </footer>
    </div>
  );
}
