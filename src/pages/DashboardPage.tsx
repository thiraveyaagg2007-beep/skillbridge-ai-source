import { ArrowRight, CalendarCheck, Flame, Target, TrendingUp, Trophy } from 'lucide-react';
import { navigate } from '@/lib/router';
import { useApp } from '@/lib/store';
import { getGoal } from '@/lib/goals';
import { PageHeader, DemoBanner, EmptyState } from '@/components/ui';
import { DonutScore, ProgressRing, SkillBarChart } from '@/components/charts';

export default function DashboardPage() {
  const { profile, analysis, roadmap, goalId } = useApp();
  const goal = getGoal(goalId);

  if (!profile) {
    return (
      <EmptyState
        icon={<TrendingUp size={26} aria-hidden="true" />}
        title="Your dashboard awaits"
        description="Create your profile and pick a career goal — your match score, roadmap progress and skill chart will appear here."
        actionLabel="Create my profile"
        onAction={() => navigate('profile')}
      />
    );
  }

  const tasks = roadmap?.tasks ?? [];
  const completed = tasks.filter((t) => t.completed);
  const total = tasks.length;
  const pct = total === 0 ? 0 : Math.round((completed.length / total) * 100);
  const nextTask = tasks.find((t) => !t.completed);
  const currentWeek = nextTask ? nextTask.week : tasks.length > 0 ? Math.ceil(30 / 7) : 0;

  const weeklyProgress = Array.from({ length: 5 }, (_, w) => {
    const weekTasks = tasks.filter((t) => t.week === w + 1);
    return {
      week: w + 1,
      done: weekTasks.filter((t) => t.completed).length,
      total: weekTasks.length,
    };
  }).filter((w) => w.total > 0);

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${profile.name.split(' ')[0]}`}
        description="A snapshot of your skill-building journey. Everything below is demo data saved on this device."
      />
      <div className="mb-6">
        <DemoBanner />
      </div>

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={<Target size={18} aria-hidden="true" />}
          label="Career goal"
          value={goal ? goal.title : 'Not set'}
          hint={goal ? goal.tagline : 'Choose one to unlock analysis'}
          onClick={() => navigate('goals')}
        />
        <StatCard
          icon={<Trophy size={18} aria-hidden="true" />}
          label="Match score"
          value={analysis ? `${analysis.matchScore}%` : '—'}
          hint={analysis ? `vs. ${analysis.goalTitle} requirements` : 'Run an analysis first'}
          onClick={() => navigate(analysis ? 'gap' : 'goals')}
        />
        <StatCard
          icon={<CalendarCheck size={18} aria-hidden="true" />}
          label="Tasks completed"
          value={`${completed.length}/${total}`}
          hint={nextTask ? `Next: Day ${nextTask.day}` : total > 0 ? 'All done!' : 'No roadmap yet'}
          onClick={() => navigate('roadmap')}
        />
        <StatCard
          icon={<Flame size={18} aria-hidden="true" />}
          label="Completion rate"
          value={`${pct}%`}
          hint={pct >= 70 ? 'On a strong pace' : pct > 0 ? 'Keep the streak going' : 'Start day 1 today'}
          onClick={() => navigate('roadmap')}
        />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {/* Roadmap progress */}
        <section className="card p-6" aria-labelledby="progress-heading">
          <h2 id="progress-heading" className="section-title">
            Roadmap progress
          </h2>
          <div className="mt-4 flex items-center justify-center py-2">
            <ProgressRing completed={completed.length} total={total} size={150} />
          </div>
          <p className="mt-3 text-center text-xs text-slate-500">
            {total === 0
              ? 'Generate a roadmap to start tracking.'
              : `You're in week ${currentWeek} of your 30-day plan.`}
          </p>
        </section>

        {/* Weekly completion */}
        <section className="card p-6" aria-labelledby="weekly-heading">
          <h2 id="weekly-heading" className="section-title">
            Weekly completion
          </h2>
          <div className="mt-5 flex h-40 items-end gap-3 sm:gap-4" role="img" aria-label="Bar chart of completed tasks per week">
            {weeklyProgress.map((w) => {
              const h = w.total === 0 ? 0 : (w.done / w.total) * 100;
              const full = w.total > 0 && w.done === w.total;
              return (
                <div key={w.week} className="group flex flex-1 flex-col items-center gap-2">
                  <span className="text-xs font-semibold tabular-nums text-slate-600 transition group-hover:text-violet-700">
                    {w.done}/{w.total}
                  </span>
                  <div className="flex h-28 w-full items-end overflow-hidden rounded-lg bg-lavender-100">
                    <div
                      className={`w-full rounded-lg transition-all duration-700 ease-out group-hover:brightness-110 ${
                        full ? 'bg-gradient-to-t from-emerald-500 to-emerald-400' : 'bg-gradient-to-t from-violet-600 to-violet-400'
                      }`}
                      style={{ height: `${h}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-medium text-slate-400">W{w.week}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Match score donut */}
        <section className="card flex flex-col items-center justify-center p-6" aria-labelledby="score-heading">
          <h2 id="score-heading" className="section-title self-start">
            Skill match
          </h2>
          <div className="py-4">
            {analysis ? (
              <DonutScore score={analysis.matchScore} size={150} label={`${analysis.goalTitle}`} />
            ) : (
              <div className="flex h-[150px] w-[150px] items-center justify-center rounded-full bg-lavender-100 text-sm text-slate-400">
                No analysis yet
              </div>
            )}
          </div>
          <button type="button" onClick={() => navigate(analysis ? 'gap' : 'goals')} className="btn-secondary w-full">
            {analysis ? 'View full analysis' : 'Run analysis'}
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </section>
      </div>

      {/* Skill comparison chart */}
      <section className="card mt-6 p-6" aria-labelledby="skills-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="skills-heading" className="section-title">
              Skill growth tracker
            </h2>
            <p className="section-sub mt-1">
              {goal
                ? `Your proficiency against ${goal.title} targets.`
                : 'Pick a career goal to compare your skills.'}
            </p>
          </div>
          <button type="button" onClick={() => navigate('profile')} className="btn-ghost text-violet-700">
            Update my skills
          </button>
        </div>
        <div className="mt-5">
          {goal ? (
            <SkillBarChart
              data={goal.requiredSkills.map((req) => {
                const cur = profile.skills.find((s) => s.id === req.id);
                return { label: req.name, current: cur?.level ?? 0, target: req.level };
              })}
            />
          ) : (
            <p className="text-sm text-slate-400">No career goal selected yet.</p>
          )}
        </div>
      </section>

      {/* Completed tasks log */}
      <section className="card mt-6 p-6" aria-labelledby="completed-heading">
        <h2 id="completed-heading" className="section-title">
          Completed tasks ({completed.length})
        </h2>
        {completed.length === 0 ? (
          <div className="mt-4 flex animate-scale-in flex-col items-center rounded-xl border-2 border-dashed border-violet-100 bg-lavender-50/60 px-6 py-10 text-center">
            <CalendarCheck size={26} className="mb-3 text-violet-300" aria-hidden="true" />
            <p className="text-sm font-semibold text-slate-600">No tasks checked off yet</p>
            <p className="mt-1 max-w-sm text-xs leading-relaxed text-slate-400">
              Open your roadmap and complete day 1 — it takes about two hours.
            </p>
            <button type="button" onClick={() => navigate('roadmap')} className="btn-primary mt-5">
              Go to roadmap
            </button>
          </div>
        ) : (
          <ul className="mt-4 divide-y divide-slate-50">
            {completed
              .slice()
              .reverse()
              .map((t) => (
                <li
                  key={t.id}
                  className="flex items-center gap-3 rounded-lg px-2 py-2.5 transition duration-200 hover:bg-lavender-100/50"
                >
                  <CalendarCheck size={16} className="shrink-0 text-emerald-600" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-700">{t.title}</p>
                    <p className="text-[11px] tabular-nums text-slate-400">
                      Day {t.day} · Week {t.week} · {t.skillName}
                    </p>
                  </div>
                </li>
              ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  hint,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  hint: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="card card-hover group animate-fade-up p-5 text-left"
    >
      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600 ring-1 ring-violet-100 transition duration-300 group-hover:bg-violet-600 group-hover:text-white group-hover:ring-violet-600">
        {icon}
      </div>
      <p className="text-xs font-medium text-slate-400">{label}</p>
      <p className="mt-0.5 truncate font-display text-lg font-bold tabular-nums text-slate-900">{value}</p>
      <p className="mt-1 truncate text-xs text-slate-400">{hint}</p>
    </button>
  );
}
