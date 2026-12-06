export interface Skill {
  id: string;
  name: string;
  category: 'Programming' | 'Database' | 'Tools' | 'Design' | 'Data' | 'Cloud' | 'Soft Skills';
  level: number; // 0-100 proficiency used by the gap engine
}

export interface UserProfile {
  name: string;
  email: string;
  degree: string;
  department: string;
  graduationYear: string;
  experience: string;
  skills: Skill[];
}

export interface CareerGoal {
  id: string;
  title: string;
  tagline: string;
  description: string;
  avgSalary: string;
  demand: 'High' | 'Very High' | 'Growing';
  requiredSkills: Skill[];
  icon: string; // lucide icon name resolved in components
  matchTags: string[];
}

export interface GapAnalysis {
  goalId: string;
  goalTitle: string;
  matched: Skill[];
  partial: Skill[];
  missing: Skill[];
  extras: Skill[];
  matchScore: number; // 0-100
  currentAverage: number;
  requiredAverage: number;
}

export interface RoadmapTask {
  id: string;
  day: number;
  week: number;
  title: string;
  detail: string;
  skillName: string;
  type: 'Learn' | 'Practice' | 'Project' | 'Review' | 'Assess';
  durationHours: number;
  completed: boolean;
}

export interface Roadmap {
  goalId: string;
  createdAt: string;
  tasks: RoadmapTask[];
}

export interface AppState {
  profile: UserProfile | null;
  goalId: string | null;
  analysis: GapAnalysis | null;
  roadmap: Roadmap | null;
  recommendationsRead: boolean;
}

export const DEGREES = [
  'B.Tech / B.E.',
  'B.Sc. Computer Science',
  'BCA',
  'M.Tech / M.E.',
  'MCA',
  'B.Sc. Design',
  'BBA / MBA',
  'Other',
] as const;

export const DEPARTMENTS = [
  'Computer Science & Engineering',
  'Information Technology',
  'Electronics & Communication',
  'Mechanical Engineering',
  'Artificial Intelligence & Data Science',
  'Visual Communication / Design',
  'Business Administration',
  'Other',
] as const;

export const EXPERIENCE_LEVELS = [
  { value: 'none', label: 'No experience yet' },
  { value: 'personal', label: 'Personal / academic projects' },
  { value: 'internship', label: '1 internship' },
  { value: 'multiple', label: 'Internships + freelance work' },
] as const;

export const SKILL_CATALOG: Skill[] = [
  { id: 'java', name: 'Java', category: 'Programming', level: 0 },
  { id: 'spring', name: 'Spring Boot', category: 'Programming', level: 0 },
  { id: 'python', name: 'Python', category: 'Programming', level: 0 },
  { id: 'javascript', name: 'JavaScript', category: 'Programming', level: 0 },
  { id: 'typescript', name: 'TypeScript', category: 'Programming', level: 0 },
  { id: 'react', name: 'React', category: 'Programming', level: 0 },
  { id: 'sql', name: 'SQL', category: 'Database', level: 0 },
  { id: 'mongodb', name: 'MongoDB', category: 'Database', level: 0 },
  { id: 'figma', name: 'Figma', category: 'Design', level: 0 },
  { id: 'design-systems', name: 'Design Systems', category: 'Design', level: 0 },
  { id: 'ux-research', name: 'UX Research', category: 'Design', level: 0 },
  { id: 'prototyping', name: 'Prototyping', category: 'Design', level: 0 },
  { id: 'excel', name: 'Excel / Spreadsheets', category: 'Data', level: 0 },
  { id: 'powerbi', name: 'Power BI', category: 'Data', level: 0 },
  { id: 'statistics', name: 'Statistics', category: 'Data', level: 0 },
  { id: 'pandas', name: 'Pandas', category: 'Data', level: 0 },
  { id: 'aws', name: 'AWS', category: 'Cloud', level: 0 },
  { id: 'linux', name: 'Linux & Shell', category: 'Cloud', level: 0 },
  { id: 'docker', name: 'Docker', category: 'Cloud', level: 0 },
  { id: 'terraform', name: 'Terraform', category: 'Cloud', level: 0 },
  { id: 'git', name: 'Git & GitHub', category: 'Tools', level: 0 },
  { id: 'rest', name: 'REST APIs', category: 'Tools', level: 0 },
  { id: 'communication', name: 'Communication', category: 'Soft Skills', level: 0 },
  { id: 'problem-solving', name: 'Problem Solving', category: 'Soft Skills', level: 0 },
];

export function skillById(id: string): Skill | undefined {
  return SKILL_CATALOG.find((s) => s.id === id);
}
