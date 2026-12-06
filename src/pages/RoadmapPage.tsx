import { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Circle,
  ClipboardCheck,
  Code2,
  Hammer,
  RefreshCw,
} from 'lucide-react';
import { navigate } from '@/lib/router';
import { useApp } from '@/lib/store';
import { PageHeader, DemoBanner, EmptyState, Alert } from '@/components/ui';
import { ProgressRing } from '@/components/charts';

const TYPE_META: Record<string, { icon: typeof BookOpen; color: string }> = {
  Learn: { icon: BookOpen, color: 'bg-violet-50 text-violet-600' },
  Practice: { icon: Code2, color: 'bg-sky-50 text-sky-600' },
  Project: { icon: Hammer, color: 'bg-amber-50 text-amber-600' },
  Review: { icon: RefreshCw, color: 'bg-emerald-50 text-emerald-600' },
  Assess: { icon: ClipboardCheck, color: 'bg-fuchsia-50 text-fuchsia-600' },
};

export default function RoadmapPage() {
  const { roadmap, profile, goalId, toggleTask, regenerateRoadmap } = useApp();
  const [openWeek, setOpenWeek] = useState<number>(1);
  const [justToggled, setJustToggled] = useState<string | null>(null);

  const weeks = useMemo(() => {
    if (!roadmap) return [];
    const map = new Map<number, typeof roadmap.tasks>();
    for (const t of roadmap.tasks) {
      if (!map.has(t.week)) map.set(t.week, []);
      map.get(t.week)!.push(t);
    }
    return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
  }, [roadmap]);

  if (!profile || !roadmap || !goalId) {
    return (
      <EmptyState
        icon={<BookOpen size={26} aria-hidden="true" />}
        title="No roadmap yet"
        description="Your 30-day plan is generated after you pick a career goal. It takes one click."
        actionLabel={profile ? 'Choose a career goal' : 'Create my profile'}
        onAction={() => navigate(profile ? 'goals' : 'profile')}
      />
    );
  }

  const completed = roadmap.tasks.filter((t) => t.completed).length;
  const total = roadmap.tasks.length;

  function handleToggle(taskId: string) {
    toggleTask(taskId);
    setJustToggled(taskId);
    window.setTimeout(() => setJustToggled(null), 1200);
  }

  return (
    <div>
      <PageHeader
        title="Your 30-day learning roadmap"
        description={`Daily tasks generated from your gap analysis. Each task takes 1–3 hours — check them off as you go.`}
      >
        <div className="flex items-center gap-4">
          <ProgressRing completed={completed} total={total} />
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Regenerate the roadmap? All check marks will be reset.')) {
                regenerateRoadmap();
              }
            }}
            className="btn-secondary"
          >
            <RefreshCw size={15} aria-hidden="true" />
            Regenerate
          </button>
        </div>
      </PageHeader>

      <div className="mb-6">
        <DemoBanner>
          <strong className="font-semibold">Demo mode:</strong> this plan is built by a scheduling
          rule that orders your missing and partial skills first. Progress is saved on this device.
          No external AI service is connected yet.
        </DemoBanner>
      </div>

      <div className="space-y-4">
        {weeks.map(([week, tasks]) => {
          const weekDone = tasks.filter((t) => t.completed).length;
          const open = openWeek === week;
          return (
            <section key={week} className="card overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenWeek(open ? -1 : week)}
                aria-expanded={open}
                className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition duration-200 hover:bg-lavender-100/60 sm:px-6 ${
                  open ? 'bg-lavender-100/50' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold transition duration-300 ${
                      weekDone === tasks.length
                        ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-200'
                        : 'bg-gradient-to-br from-violet-600 to-violet-700 text-white shadow-sm shadow-violet-300'
                    }`}
                  >
                    W{week}
                  </span>
                  <div>
                    <h2 className="font-display text-sm font-bold text-slate-900">
                      Week {week} · Days {(week - 1) * 7 + 1}–{Math.min(week * 7, 30)}
                    </h2>
                    <p className="text-xs tabular-nums text-slate-400">
                      {weekDone}/{tasks.length} tasks completed
                      {weekDone === tasks.length && ' · All done!'}
                    </p>
                  </div>
                </div>
                <ChevronDown
                  size={18}
                  className={`shrink-0 text-slate-400 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {open && (
                <ul className="divide-y divide-slate-50 border-t border-violet-100/70 animate-fade-in">
                  {tasks.map((task) => {
                    const meta = TYPE_META[task.type] ?? TYPE_META.Learn;
                    const Icon = meta.icon;
                    return (
                      <li key={task.id} className="transition-colors duration-300">
                        <div
                          className={`group flex items-start gap-4 px-5 py-4 transition-colors sm:px-6 ${
                            justToggled === task.id ? 'bg-emerald-50/60' : 'hover:bg-lavender-100/50'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => handleToggle(task.id)}
                            role="checkbox"
                            aria-checked={task.completed}
                            aria-label={`Day ${task.day}: ${task.title}`}
                            className="mt-0.5 shrink-0 transition duration-200 hover:scale-125 active:scale-95"
                          >
                            {task.completed ? (
                              <CheckCircle2 size={22} className="text-emerald-600 drop-shadow-sm" />
                            ) : (
                              <Circle size={22} className="text-slate-300 transition-colors group-hover:text-violet-400" />
                            )}
                          </button>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[11px] font-bold uppercase tracking-eyebow text-violet-500">
                                Day {task.day}
                              </span>
                              <span className={`badge ${meta.color} ring-1 ring-inset ring-black/[0.03]`}>
                                <Icon size={11} aria-hidden="true" />
                                {task.type}
                              </span>
                              <span className="badge bg-slate-50 text-slate-500 ring-1 ring-inset ring-slate-100">
                                {task.skillName}
                              </span>
                              <span className="text-[11px] font-medium tabular-nums text-slate-400">
                                ~{task.durationHours}h
                              </span>
                            </div>
                            <p
                              className={`mt-1.5 text-sm font-semibold ${
                                task.completed ? 'text-slate-400 line-through' : 'text-slate-800'
                              }`}
                            >
                              {task.title}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-slate-500">
                              {task.detail}
                            </p>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          );
        })}
      </div>

      {completed === total && total > 0 && (
        <div className="mt-6">
          <Alert type="success">
            Roadmap complete! Head to your dashboard to see your overall progress, or regenerate the
            plan to go deeper.
          </Alert>
        </div>
      )}
    </div>
  );
}
