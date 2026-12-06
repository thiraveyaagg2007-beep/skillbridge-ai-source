import { ReactNode } from 'react';
import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import { useState } from 'react';

export function DemoBadge({ className = '' }: { className?: string }) {
  return (
    <span
      className={`badge bg-amber-100 text-amber-800 ring-1 ring-inset ring-amber-200 transition hover:bg-amber-200/70 ${className}`}
      title="This app uses pre-built demo logic and sample data, not a live AI service"
    >
      <Info size={12} aria-hidden="true" />
      Demo data
    </span>
  );
}

export function DemoBanner({ children }: { children?: ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
      <Info size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
      <p>
        {children ?? (
          <>
            <strong className="font-semibold">Demo mode:</strong> SkillBridge AI currently runs on
            built-in sample data and a transparent rule-based engine. No external AI service is
            connected yet.
          </>
        )}
      </p>
    </div>
  );
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
}) {
  return (
    <div className="card flex animate-scale-in flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-50 to-lavender-200 text-violet-600 ring-8 ring-violet-50/50">
        {icon}
      </div>
      <h3 className="font-display text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-slate-500">{description}</p>
      <button type="button" onClick={onAction} className="btn-primary mt-7">
        {actionLabel}
      </button>
    </div>
  );
}

type AlertType = 'success' | 'error' | 'info';

export function Alert({
  type,
  children,
  dismissible = false,
}: {
  type: AlertType;
  children: ReactNode;
  dismissible?: boolean;
}) {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  const styles: Record<AlertType, string> = {
    success: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    error: 'border-red-200 bg-red-50 text-red-800',
    info: 'border-sky-200 bg-sky-50 text-sky-800',
  };
  const icons: Record<AlertType, ReactNode> = {
    success: <CheckCircle2 size={16} className="mt-0.5 shrink-0" aria-hidden="true" />,
    error: <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />,
    info: <Info size={16} className="mt-0.5 shrink-0" aria-hidden="true" />,
  };

  return (
    <div
      role="alert"
      className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${styles[type]}`}
    >
      {icons[type]}
      <div className="flex-1">{children}</div>
      {dismissible && (
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="rounded-md p-0.5 hover:bg-black/5"
          aria-label="Dismiss notification"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <header className="animate-fade-up mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div>
        {eyebrow && (
          <p className="mb-1.5 text-xs font-bold uppercase tracking-eyebow text-violet-600">
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-500">{description}</p>
        )}
      </div>
      {children && <div className="shrink-0">{children}</div>}
    </header>
  );
}
