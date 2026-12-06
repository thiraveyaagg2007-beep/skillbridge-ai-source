interface BarDatum {
  label: string;
  current: number;
  target: number;
}

export function SkillBarChart({ data }: { data: BarDatum[] }) {
  if (data.length === 0) {
    return <p className="text-sm text-slate-500">No skills to compare yet.</p>;
  }
  return (
    <div className="space-y-4" role="img" aria-label="Bar chart comparing your proficiency with the target level for each required skill">
      {data.map((d, i) => (
        <div key={d.label} style={{ animationDelay: `${i * 50}ms` }} className="animate-fade-up">
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="font-medium text-slate-700">{d.label}</span>
            <span className="text-slate-400">
              <span
                className={`font-semibold ${
                  d.current >= 0.6 * d.target ? 'text-emerald-600' : 'text-violet-700'
                }`}
              >
                {d.current}%
              </span>{' '}
              / {d.target}% target
            </span>
          </div>
          <div className="group relative h-2.5 w-full overflow-hidden rounded-full bg-lavender-100">
            <div
              className="absolute h-full rounded-full bg-violet-200/70 transition-all duration-700"
              style={{ width: `${d.target}%` }}
              aria-hidden="true"
            />
            <div
              className={`absolute inset-y-0 left-0 rounded-full transition-all duration-700 ease-out group-hover:brightness-110 ${
                d.current >= 0.6 * d.target ? 'bg-gradient-to-r from-violet-600 to-emerald-500' : 'bg-gradient-to-r from-violet-600 to-violet-400'
              }`}
              style={{ width: `${Math.min(100, d.current)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function DonutScore({
  score,
  size = 168,
  label = 'match score',
}: {
  score: number;
  size?: number;
  label?: string;
}) {
  const radius = size / 2 - 12;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - score / 100);
  const color = score >= 70 ? '#059669' : score >= 40 ? '#7c3aed' : '#e11d48';

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90 drop-shadow-sm" role="img" aria-label={`${label}: ${score} out of 100`}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#ede9fe" strokeWidth={12} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={12}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1s cubic-bezier(0.16, 1, 0.3, 1)' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-3xl font-extrabold tabular-nums text-slate-900">{score}</span>
        <span className="mt-0.5 text-[11px] font-semibold uppercase tracking-eyebow text-slate-400">{label}</span>
      </div>
    </div>
  );
}

export function ProgressRing({
  completed,
  total,
  size = 120,
}: {
  completed: number;
  total: number;
  size?: number;
}) {
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);
  const radius = size / 2 - 10;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - pct / 100);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90 drop-shadow-sm" role="img" aria-label={`${pct}% of roadmap completed`}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#ede9fe" strokeWidth={10} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#7c3aed"
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 800ms cubic-bezier(0.16, 1, 0.3, 1)' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-xl font-extrabold tabular-nums text-slate-900">{pct}%</span>
        <span className="text-[11px] font-medium text-slate-400">
          {completed}/{total} done
        </span>
      </div>
    </div>
  );
}
