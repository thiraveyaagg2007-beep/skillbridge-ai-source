import { GapAnalysis, Skill, UserProfile } from './types';
import { CareerGoal } from './goals';

/**
 * Transparent scoring model (no AI involved — rule-based demo logic):
 * - Each required skill contributes up to 100 points based on how well the
 *   student's proficiency covers the target level, floored at 0.
 * - matchScore = sum(coverage) / number of required skills.
 * - A skill with proficiency >= 60% of target counts as "matched".
 * - A skill with > 0 but < 60% of target counts as "partial".
 * - A skill with 0 counts as "missing".
 * - "extras" are student skills not required by the goal (not scored).
 */
export function analyzeGap(profile: UserProfile, goal: CareerGoal): GapAnalysis {
  const matched: Skill[] = [];
  const partial: Skill[] = [];
  const missing: Skill[] = [];

  let coverageSum = 0;

  for (const req of goal.requiredSkills) {
    const current = profile.skills.find((s) => s.id === req.id);
    const currentLevel = current ? Math.max(0, Math.min(100, current.level)) : 0;
    const coverage = Math.min(1, currentLevel / req.level);
    coverageSum += coverage * 100;

    const skill: Skill = { ...req, level: currentLevel };
    if (currentLevel <= 0) {
      missing.push(req);
    } else if (coverage >= 0.6) {
      matched.push(skill);
    } else {
      partial.push(skill);
    }
  }

  const extras = profile.skills.filter(
    (s) => !goal.requiredSkills.some((r) => r.id === s.id) && s.level > 0
  );

  const matchScore = Math.round(coverageSum / goal.requiredSkills.length);

  return {
    goalId: goal.id,
    goalTitle: goal.title,
    matched,
    partial,
    missing,
    extras,
    matchScore,
    currentAverage: currentAvg(profile.skills),
    requiredAverage: Math.round(
      goal.requiredSkills.reduce((a, s) => a + s.level, 0) / goal.requiredSkills.length
    ),
  };
}

function currentAvg(skills: Skill[]): number {
  if (skills.length === 0) return 0;
  return Math.round(skills.reduce((a, s) => a + s.level, 0) / skills.length);
}
