import { GapAnalysis, Roadmap, UserProfile } from './types';

const KEY = 'skillbridge-ai-state-v1';

export interface PersistedState {
  profile: UserProfile | null;
  goalId: string | null;
  analysis: GapAnalysis | null;
  roadmap: Roadmap | null;
  recommendationsRead: boolean;
}

export const EMPTY_STATE: PersistedState = {
  profile: null,
  goalId: null,
  analysis: null,
  roadmap: null,
  recommendationsRead: false,
};

export function loadState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      profile: parsed.profile ?? null,
      goalId: parsed.goalId ?? null,
      analysis: parsed.analysis ?? null,
      roadmap: parsed.roadmap ?? null,
      recommendationsRead: parsed.recommendationsRead ?? false,
    };
  } catch {
    return EMPTY_STATE;
  }
}

export function saveState(state: PersistedState): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // storage unavailable (private mode) — app still works in-memory
  }
}

export function clearState(): void {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}
