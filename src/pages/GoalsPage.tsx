import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  CloudCog,
  Coffee,
  LayoutTemplate,
  PenTool,
  Check,
} from 'lucide-react';
import { navigate } from '@/lib/router';
import { useApp } from '@/lib/store';
import { CAREER_GOALS } from '@/lib/goals';
import { PageHeader, DemoBanner, EmptyState } from '@/components/ui';

const ICONS: Record<string, typeof Coffee> = {
  Coffee,
  LayoutTemplate,
  PenTool,
  BarChart3,
  CloudCog,
};

export default function GoalsPage() {
  const { profile, goalId, saveGoal } = useApp();

  if (!profile) {
    return (
      <EmptyState
        icon={<UserRoundIcon />}
        title="Profile needed first"
        description="Add your degree, department and current skills so we can score each career path against what you already know."
        actionLabel="Create my profile"
        onAction={() => navigate('profile')}
      />
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow="Step 2 of 4"
        title="Choose your career goal"
        description={`Hi ${profile.name.split(' ')[0]} — pick the path you want to pursue. You can change this anytime and your plan will rebuild automatically.`}
      />
      <div className="mb-6">
        <DemoBanner />
      </div>

      <div className="grid gap-5 md:grid-cols-2" role="list" aria-label="Career goal options">
        {CAREER_GOALS.map((goal) => {
          const Icon = ICONS[goal.icon] ?? LayoutTemplate;
          const selected = goalId === goal.id;
          return (
            <article
              key={goal.id}
              className={`card card-hover group relative flex animate-fade-up flex-col p-6 md:p-7 ${
                selected ? 'ring-2 ring-violet-600' : ''
              }`}
              style={{ animationDelay: `${CAREER_GOALS.indexOf(goal) * 70}ms` }}
            >
              {selected && (
                <span className="badge absolute -top-3 right-4 bg-violet-600 text-white shadow-md shadow-violet-300">
                  <Check size={12} aria-hidden="true" />
                  Current goal
                </span>
              )}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-50 to-lavender-200 text-violet-600 ring-1 ring-violet-100 transition duration-300 group-hover:from-violet-600 group-hover:to-violet-700 group-hover:text-white">
                  <Icon size={24} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-lg font-bold text-slate-900">{goal.title}</h2>
                  <p className="text-sm font-medium text-violet-600">{goal.tagline}</p>
                </div>
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-500">
                {goal.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {goal.matchTags.map((t) => (
                  <span key={t} className="badge bg-lavender-100 text-violet-700 ring-1 ring-inset ring-violet-100/60">
                    {t}
                  </span>
                ))}
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-lavender-100/70 p-3.5 text-xs">
                <div>
                  <dt className="text-slate-400">Entry salary</dt>
                  <dd className="mt-0.5 font-semibold tabular-nums text-slate-700">{goal.avgSalary}</dd>
                </div>
                <div>
                  <dt className="text-slate-400">Market demand</dt>
                  <dd className="mt-0.5 font-semibold text-slate-700">{goal.demand}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => {
                  saveGoal(goal.id);
                  navigate('gap');
                }}
                className={`group mt-5 ${selected ? 'btn-secondary' : 'btn-primary'}`}
              >
                {selected ? 'Re-analyze with this goal' : 'Analyze my fit for this goal'}
                <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function UserRoundIcon() {
  return <CheckCircle2 size={26} aria-hidden="true" />;
}
