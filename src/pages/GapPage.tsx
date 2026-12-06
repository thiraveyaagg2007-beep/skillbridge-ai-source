import { AlertTriangle, CheckCircle2, Info, Sparkles, TrendingUp } from 'lucide-react';
import { navigate } from '@/lib/router';
import { useApp } from '@/lib/store';
import { getGoal } from '@/lib/goals';
import { PageHeader, DemoBanner, EmptyState } from '@/components/ui';
import { DonutScore, SkillBarChart } from '@/components/charts';

export default function GapPage() {
  const { analysis, profile, goalId } = useApp();
  const goal = getGoal(goalId);

  if (!profile) {
    return (
      <EmptyState
        icon={<Info size={26} aria-hidden="true" />}
        title="No profile yet"
        description="Create your profile with your current skills, then pick a career goal to see your personalized gap analysis."
        actionLabel="Create my profile"
        onAction={() => navigate('profile')}
      />
    );
  }

  if (!analysis || !goal) {
    return (
      <EmptyState
        icon={<Info size={26} aria-hidden="true" />}
        title="No analysis yet"
        description="Choose a career goal and we'll instantly compare your skills against that role's requirements."
        actionLabel="Choose a career goal"
        onAction={() => navigate('goals')}
      />
    );
  }

  const chartData = goal.requiredSkills.map((req) => {
    const cur = profile.skills.find((s) => s.id === req.id);
    return { label: req.name, current: cur?.level ?? 0, target: req.level };
  });

  const scoreLabel =
    analysis.matchScore >= 70
      ? 'Strong fit — you are close'
      : analysis.matchScore >= 40
        ? 'Promising — a focused month gets you far'
        : 'Early stage — the roadmap below matters most';

  return (
    <div>
      <PageHeader
        eyebrow="Step 3 of 4"
        title="Skill gap analysis"
        description={`How your current skills stack up against the ${analysis.goalTitle} role.`}
      />
      <div className="mb-6">
        <DemoBanner>
          <strong className="font-semibold">Demo mode:</strong> this score is calculated locally
          with a transparent rule-based formula (see below). No external AI service is connected
          yet.
        </DemoBanner>
      </div>

      {/* Score summary */}
      <section className="card mb-6 flex flex-col items-center gap-8 p-6 md:flex-row md:p-8" aria-labelledby="score-heading">
        <div className="flex flex-col items-center">
          <DonutScore score={analysis.matchScore} />
          <p className="mt-4 max-w-44 text-center text-sm font-semibold leading-snug text-slate-700">{scoreLabel}</p>
        </div>
        <div className="flex-1">
          <h2 id="score-heading" className="section-title">
            How this score is calculated
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            Each of the {goal.requiredSkills.length} required skills contributes up to 100 points
            based on how close your proficiency is to the role's target level. The average of those
            coverage points is your match score — nothing hidden, nothing invented.
          </p>
          <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              { label: 'Matched skills', value: analysis.matched.length, color: 'text-emerald-600' },
              { label: 'Partially ready', value: analysis.partial.length, color: 'text-amber-600' },
              { label: 'Missing skills', value: analysis.missing.length, color: 'text-red-600' },
              { label: 'Your skill avg', value: `${analysis.currentAverage}%`, color: 'text-violet-700' },
              { label: 'Role target avg', value: `${analysis.requiredAverage}%`, color: 'text-slate-700' },
              { label: 'Extra skills', value: analysis.extras.length, color: 'text-slate-700' },
            ].map((s) => (
              <div key={s.label} className="stat-chip transition duration-200 hover:-translate-y-0.5 hover:shadow-sm">
                <dt className="text-[11px] font-medium text-slate-400">{s.label}</dt>
                <dd className={`mt-0.5 font-display text-xl font-bold tabular-nums ${s.color}`}>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Chart */}
      <section className="card mb-6 p-6 md:p-8" aria-labelledby="chart-heading">
        <h2 id="chart-heading" className="section-title">
          Your proficiency vs. role target
        </h2>
        <p className="section-sub mb-6">
          The light bar is what the role typically expects; the filled bar is where you are today.
        </p>
        <SkillBarChart data={chartData} />
      </section>

      {/* Skill lists */}
      <div className="grid gap-5 lg:grid-cols-3">
        <SkillList
          title="Matched skills"
          subtitle="At or above 60% of the role's target"
          tone="emerald"
          icon={<CheckCircle2 size={16} aria-hidden="true" />}
          skills={analysis.matched.map((s) => `${s.name} — ${s.level}% (target ${goal.requiredSkills.find(r => r.id === s.id)?.level ?? '–'}%)`)}
          emptyText="No matched skills yet — that's exactly what the roadmap will fix."
        />
        <SkillList
          title="Partial skills"
          subtitle="Started, but below the target"
          tone="amber"
          icon={<TrendingUp size={16} aria-hidden="true" />}
          skills={analysis.partial.map((s) => `${s.name} — ${s.level}% (target ${goal.requiredSkills.find(r => r.id === s.id)?.level ?? '–'}%)`)}
          emptyText="Nothing half-done — you're either all in or not yet started."
        />
        <SkillList
          title="Missing skills"
          subtitle="Not on your profile yet"
          tone="red"
          icon={<AlertTriangle size={16} aria-hidden="true" />}
          skills={analysis.missing.map((s) => s.name)}
          emptyText="Great news — nothing is completely missing."
        />
      </div>

      {analysis.extras.length > 0 && (
        <section className="card mt-5 p-6">
          <h2 className="section-title">
            Bonus skills outside this role
          </h2>
          <p className="section-sub mt-1">
            These aren't required for {analysis.goalTitle}, but they make you a more versatile
            candidate.
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {analysis.extras.map((s) => (
              <span key={s.id} className="badge bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-100">
                {s.name} · {s.level}%
              </span>
            ))}
          </div>
        </section>
      )}

      <div className="mt-8 flex flex-col items-center justify-between gap-3 sm:flex-row">
        <button type="button" onClick={() => navigate('goals')} className="btn-ghost">
          Change goal
        </button>
        <button type="button" onClick={() => navigate('recommendations')} className="btn-primary group">
          See my recommendations
          <Sparkles size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:rotate-12" />
        </button>
      </div>
    </div>
  );
}

function SkillList({
  title,
  subtitle,
  skills,
  emptyText,
  tone,
  icon,
}: {
  title: string;
  subtitle: string;
  skills: string[];
  emptyText: string;
  tone: 'emerald' | 'amber' | 'red';
  icon: React.ReactNode;
}) {
  const tones = {
    emerald: { header: 'bg-emerald-50 text-emerald-800', chip: 'bg-emerald-50 text-emerald-700 ring-emerald-100' },
    amber: { header: 'bg-amber-50 text-amber-800', chip: 'bg-amber-50 text-amber-700 ring-amber-100' },
    red: { header: 'bg-red-50 text-red-800', chip: 'bg-red-50 text-red-700 ring-red-100' },
  }[tone];

  return (
    <section className="card overflow-hidden">
      <header className={`flex items-center gap-2 px-5 py-3.5 ${tones.header}`}>
        {icon}
        <div>
          <h2 className="text-sm font-bold">{title}</h2>
          <p className="text-[11px] opacity-70">{subtitle}</p>
        </div>
      </header>
      {skills.length === 0 ? (
        <p className="px-5 py-6 text-sm text-slate-400">{emptyText}</p>
      ) : (
        <ul className="space-y-2 p-5">
          {skills.map((s) => (
            <li
              key={s}
              className={`rounded-lg px-3 py-2 text-sm font-medium ring-1 ring-inset ${tones.chip}`}
            >
              {s}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
