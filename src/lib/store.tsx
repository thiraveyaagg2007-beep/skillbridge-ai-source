import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ReactNode } from 'react';
import { AppState } from './types';
import { analyzeGap } from './analyze';
import { buildRoadmap } from './roadmap';
import { getGoal } from './goals';
import { clearState, EMPTY_STATE, loadState, saveState } from './storage';

interface AppStore extends AppState {
  saveProfile: (profile: AppState['profile']) => void;
  saveGoal: (goalId: string) => void;
  markRecommendationsRead: () => void;
  toggleTask: (taskId: string) => void;
  resetAll: () => void;
  regenerateRoadmap: () => void;
}

const StoreContext = createContext<AppStore | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => {
    const loaded = loadState();
    return {
      profile: loaded.profile,
      goalId: loaded.goalId,
      analysis: loaded.analysis,
      roadmap: loaded.roadmap,
      recommendationsRead: loaded.recommendationsRead,
    };
  });

  useEffect(() => {
    saveState(state);
  }, [state]);

  const saveProfile = useCallback((profile: AppState['profile']) => {
    setState((prev) => ({ ...prev, profile, roadmap: null, analysis: null, goalId: null }));
  }, []);

  const saveGoal = useCallback((goalId: string) => {
    setState((prev) => {
      if (!prev.profile) return prev;
      const goal = getGoal(goalId);
      if (!goal) return prev;
      const analysis = analyzeGap(prev.profile, goal);
      const roadmap = buildRoadmap(prev.profile, goal, analysis);
      return { ...prev, goalId, analysis, roadmap, recommendationsRead: false };
    });
  }, []);

  const markRecommendationsRead = useCallback(() => {
    setState((prev) => ({ ...prev, recommendationsRead: true }));
  }, []);

  const toggleTask = useCallback((taskId: string) => {
    setState((prev) => {
      if (!prev.roadmap) return prev;
      const tasks = prev.roadmap.tasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      );
      return { ...prev, roadmap: { ...prev.roadmap, tasks } };
    });
  }, []);

  const regenerateRoadmap = useCallback(() => {
    setState((prev) => {
      if (!prev.profile || !prev.goalId) return prev;
      const goal = getGoal(prev.goalId);
      if (!goal) return prev;
      const analysis = analyzeGap(prev.profile, goal);
      return { ...prev, analysis, roadmap: buildRoadmap(prev.profile, goal, analysis) };
    });
  }, []);

  const resetAll = useCallback(() => {
    clearState();
    setState({ ...EMPTY_STATE });
  }, []);

  const value = useMemo<AppStore>(
    () => ({
      ...state,
      saveProfile,
      saveGoal,
      markRecommendationsRead,
      toggleTask,
      resetAll,
      regenerateRoadmap,
    }),
    [state, saveProfile, saveGoal, markRecommendationsRead, toggleTask, resetAll, regenerateRoadmap]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useApp(): AppStore {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useApp must be used within AppStoreProvider');
  return ctx;
}
