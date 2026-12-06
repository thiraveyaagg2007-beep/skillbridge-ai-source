import { ReactNode, useEffect, useState } from 'react';
import {
  BarChart3,
  Compass,
  GraduationCap,
  LayoutDashboard,
  LayoutTemplate,
  Map,
  Menu,
  RotateCcw,
  Sparkles,
  Target,
  UserRound,
  X,
} from 'lucide-react';
import { Route, navigate, useRoute } from '@/lib/router';
import { useApp } from '@/lib/store';

type IconType = typeof Compass;

const NAV_PRIMARY: { route: Route; label: string; icon: IconType }[] = [
  { route: 'landing', label: 'Home', icon: Compass },
  { route: 'profile', label: 'My Profile', icon: UserRound },
  { route: 'goals', label: 'Career Goals', icon: Target },
];

const NAV_FLOW: { route: Route; label: string; icon: IconType }[] = [
  { route: 'gap', label: 'Skill Gap', icon: LayoutTemplate },
  { route: 'recommendations', label: 'Recommendations', icon: Sparkles },
  { route: 'roadmap', label: '30-Day Roadmap', icon: Map },
  { route: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
];

function NavItem({
  item,
  active,
  onNavigate,
}: {
  item: { route: Route; label: string; icon: IconType };
  active: boolean;
  onNavigate: () => void;
}) {
  const Icon = item.icon;
  return (
    <button
      type="button"
      onClick={() => {
        navigate(item.route);
        onNavigate();
      }}
      aria-current={active ? 'page' : undefined}
      className={`group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition duration-200 ${
        active
          ? 'bg-violet-600 text-white shadow-sm shadow-violet-300/60'
          : 'text-slate-600 hover:bg-white hover:text-violet-700 hover:shadow-sm'
      }`}
    >
      <Icon
        size={18}
        aria-hidden="true"
        className={`shrink-0 transition duration-200 ${
          active ? 'text-white' : 'text-slate-400 group-hover:text-violet-600 group-hover:scale-110'
        }`}
      />
      <span className="truncate">{item.label}</span>
      {active && (
        <span
          aria-hidden="true"
          className="absolute -left-3 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-violet-600"
        />
      )}
    </button>
  );
}

function NavSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="pb-4">
      <p className="mb-1.5 px-3 text-[10px] font-bold uppercase tracking-eyebow text-slate-400">
        {title}
      </p>
      <div className="space-y-1">{children}</div>
    </div>
  );
}

export function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick ? onClick : () => navigate('landing')}
      className="flex items-center gap-2.5 rounded-xl text-left transition duration-200 hover:opacity-80"
      aria-label="SkillBridge AI home"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-violet-800 text-white shadow-sm shadow-violet-300">
        <GraduationCap size={20} aria-hidden="true" />
      </span>
      <span>
        <span className="block font-display text-base font-bold leading-tight tracking-tight text-slate-900">
          SkillBridge <span className="text-violet-600">AI</span>
        </span>
        <span className="block text-[11px] font-medium leading-tight text-slate-400">
          Career clarity for students
        </span>
      </span>
    </button>
  );
}

function SidebarContent({ onNavigate }: { onNavigate: () => void }) {
  const { profile, goalId, roadmap, resetAll } = useApp();
  const current = useRoute();

  const completed = roadmap ? roadmap.tasks.filter((t) => t.completed).length : 0;
  const total = roadmap ? roadmap.tasks.length : 0;

  return (
    <div className="flex h-full flex-col">
      <div className="px-5 pb-5 pt-6">
        <Logo onClick={() => { navigate('landing'); onNavigate(); }} />
      </div>
      <nav aria-label="Main navigation" className="flex-1 overflow-y-auto px-3">
        <NavSection title="Getting started">
          {NAV_PRIMARY.map((item) => (
            <NavItem key={item.route} item={item} active={current === item.route} onNavigate={onNavigate} />
          ))}
        </NavSection>
        <NavSection title="Your plan">
          {NAV_FLOW.map((item) => (
            <NavItem key={item.route} item={item} active={current === item.route} onNavigate={onNavigate} />
          ))}
        </NavSection>
      </nav>
      <div className="border-t border-slate-200/70 p-4">
        <div className="rounded-xl border border-violet-100 bg-gradient-to-br from-white to-lavender-100 p-3.5 shadow-sm">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-600 text-xs font-bold text-white" aria-hidden="true">
              {profile ? profile.name.trim().charAt(0).toUpperCase() : '?'}
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-slate-800">
                {profile ? profile.name : 'Guest student'}
              </p>
              <p className="truncate text-[11px] text-slate-400">
                {profile ? profile.degree : 'No profile yet'}
              </p>
            </div>
          </div>
          {profile && goalId && (
            <p className="mt-2.5 border-t border-violet-100 pt-2 text-[11px] font-medium text-violet-700">
              {total > 0 ? `${completed}/${total} roadmap tasks done` : 'Plan ready to generate'}
            </p>
          )}
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset all profile, goals and progress? This clears saved data.')) {
                resetAll();
                navigate('landing');
                onNavigate();
              }
            }}
            className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-400 transition hover:text-red-600"
          >
            <RotateCcw size={12} aria-hidden="true" />
            Reset demo data
          </button>
        </div>
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const route = useRoute();

  useEffect(() => {
    setMobileOpen(false);
  }, [route]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <div className="min-h-screen bg-lavender-50/50">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-violet-100/70 bg-white lg:block">
        <SidebarContent onNavigate={() => undefined} />
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-violet-100/70 bg-white/90 px-4 py-3 backdrop-blur-md lg:hidden">
        <Logo />
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="rounded-xl p-2 text-slate-600 transition hover:bg-violet-50 hover:text-violet-700"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div
            className="absolute inset-0 bg-violet-950/40 backdrop-blur-sm animate-fade-in"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 w-72 border-r border-violet-100 bg-white shadow-xl animate-scale-in">
            <SidebarContent onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}

      <main className="lg:pl-64">
        <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-10 lg:py-10">{children}</div>
      </main>
    </div>
  );
}
