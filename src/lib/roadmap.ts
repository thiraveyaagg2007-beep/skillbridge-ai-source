import { GapAnalysis, Roadmap, RoadmapTask, UserProfile } from './types';
import { CareerGoal } from './goals';

const TYPE_ROTATION: RoadmapTask['type'][] = ['Learn', 'Practice', 'Practice', 'Review'];

interface Template {
  title: string;
  detail: string;
  hours: number;
}

/**
 * Deterministic 30-day roadmap builder (demo rule engine — not AI).
 * Missing skills are scheduled first, then partial skills, then a final
 * assessment + portfolio sprint. Each day = one task of 1–3 hours.
 */
export function buildRoadmap(profile: UserProfile, goal: CareerGoal, analysis: GapAnalysis): Roadmap {
  const queue: { skillName: string; templates: Template[] }[] = [];

  for (const s of analysis.missing) queue.push({ skillName: s.name, templates: templatesFor(s.name, 0) });
  for (const s of analysis.partial) queue.push({ skillName: s.name, templates: templatesFor(s.name, s.level) });

  const tasks: RoadmapTask[] = [];
  let day = 0;
  let qi = 0;

  while (day < 30) {
    const week = Math.floor(day / 7) + 1;
    day += 1;

    // Milestone days: weekly review, final assessment and portfolio sprint
    if (day === 30) {
      tasks.push({
        id: `d${day}`,
        day,
        week,
        skillName: 'Career Prep',
        title: 'Final assessment & portfolio polish',
        detail: `Retake the gap analysis, update your resume with everything you built this month, and publish your ${goal.title} project to GitHub or Behance.`,
        type: 'Assess',
        durationHours: 3,
        completed: false,
      });
      continue;
    }
    if (day === 29) {
      tasks.push({
        id: `d${day}`,
        day,
        week,
        skillName: 'Career Prep',
        title: 'Build the capstone piece',
        detail: `Spend the day completing a portfolio-ready artifact for ${goal.title} applications: a deployed project, dashboard, case study or design file.`,
        type: 'Project',
        durationHours: 3,
        completed: false,
      });
      continue;
    }
    if (day % 7 === 0) {
      tasks.push({
        id: `d${day}`,
        day,
        week,
        skillName: 'Review',
        title: `Week ${week} review & catch-up`,
        detail: 'Revisit anything unfinished from this week, rewrite your notes, and quiz yourself on the concepts you covered. Log what to improve next week.',
        type: 'Review',
        durationHours: 2,
        completed: false,
      });
      continue;
    }

    const slot = queue[qi % Math.max(1, queue.length)];
    const tpl = slot ? slot.templates[Math.floor(day / 7) % slot.templates.length] : fallbackTemplate();

    tasks.push({
      id: `d${day}`,
      day,
      week,
      skillName: slot ? slot.skillName : 'General',
      title: tpl.title,
      detail: tpl.detail,
      type: TYPE_ROTATION[day % TYPE_ROTATION.length],
      durationHours: tpl.hours,
      completed: false,
    });

    if (slot) qi += 1;
  }

  return { goalId: goal.id, createdAt: new Date().toISOString(), tasks };
}

function fallbackTemplate(): Template {
  return {
    title: 'Strengthen an existing skill',
    detail: 'Pick one skill from your matched list and push it 10% deeper: a harder exercise, a tougher problem set, or a mini feature built from scratch.',
    hours: 2,
  };
}

function templatesFor(skill: string, currentLevel: number): Template[] {
  const verb = currentLevel > 0 ? 'Level up' : 'Start learning';
  return [
    {
      title: `${verb}: ${skill} fundamentals`,
      detail: currentLevel > 0
        ? `Fill the gaps in your ${skill} knowledge. Work through the official beginner-to-intermediate path and take structured notes.`
        : `Work through a beginner course or documentation track for ${skill}. Set up your environment and write your first working example.`,
      hours: 2,
    },
    {
      title: `Hands-on practice: ${skill}`,
      detail: `Complete 2–3 guided exercises or challenges in ${skill}. Focus on doing, not watching — keep every solution in one place.`,
      hours: 2,
    },
    {
      title: `Mini project with ${skill}`,
      detail: `Build something small but real using ${skill}. It should run end to end and be worth showing in an interview.`,
      hours: 3,
    },
    {
      title: `Checkpoint: ${skill}`,
      detail: `Take a short quiz or rebuild a past exercise from scratch in ${skill} without help. Note what still feels shaky.`,
      hours: 1,
    },
  ];
}
