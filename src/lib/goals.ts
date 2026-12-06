import { Skill } from './types';

export interface CareerGoal {
  id: string;
  title: string;
  tagline: string;
  description: string;
  avgSalary: string;
  demand: 'High' | 'Very High' | 'Growing';
  requiredSkills: Skill[];
  icon: string;
  matchTags: string[];
}

export const CAREER_GOALS: CareerGoal[] = [
  {
    id: 'java-developer',
    title: 'Java Developer',
    tagline: 'Build backend systems and enterprise applications',
    description:
      'Design, build and maintain server-side applications using Java, Spring Boot and relational databases. One of the most in-demand paths for CS graduates in enterprise software.',
    avgSalary: '₹4.5 – 12 LPA (entry level)',
    demand: 'Very High',
    icon: 'Coffee',
    matchTags: ['Backend', 'Enterprise', 'OOP'],
    requiredSkills: [
      { id: 'java', name: 'Java', category: 'Programming', level: 85 },
      { id: 'spring', name: 'Spring Boot', category: 'Programming', level: 75 },
      { id: 'sql', name: 'SQL', category: 'Database', level: 80 },
      { id: 'rest', name: 'REST APIs', category: 'Tools', level: 70 },
      { id: 'git', name: 'Git & GitHub', category: 'Tools', level: 70 },
      { id: 'docker', name: 'Docker', category: 'Cloud', level: 50 },
      { id: 'problem-solving', name: 'Problem Solving', category: 'Soft Skills', level: 70 },
    ],
  },
  {
    id: 'frontend-developer',
    title: 'Frontend Developer',
    tagline: 'Craft fast, accessible web interfaces users love',
    description:
      'Turn designs into responsive, interactive web applications using modern JavaScript frameworks. A great fit if you enjoy visual feedback and shipping things you can see.',
    avgSalary: '₹4 – 10 LPA (entry level)',
    demand: 'Very High',
    icon: 'LayoutTemplate',
    matchTags: ['Web', 'UI Engineering', 'Modern JS'],
    requiredSkills: [
      { id: 'javascript', name: 'JavaScript', category: 'Programming', level: 85 },
      { id: 'react', name: 'React', category: 'Programming', level: 80 },
      { id: 'typescript', name: 'TypeScript', category: 'Programming', level: 65 },
      { id: 'rest', name: 'REST APIs', category: 'Tools', level: 70 },
      { id: 'git', name: 'Git & GitHub', category: 'Tools', level: 70 },
      { id: 'figma', name: 'Figma', category: 'Design', level: 45 },
      { id: 'communication', name: 'Communication', category: 'Soft Skills', level: 60 },
    ],
  },
  {
    id: 'ui-ux-designer',
    title: 'UI/UX Designer',
    tagline: 'Design intuitive product experiences end to end',
    description:
      'Research user needs, wireframe flows and design polished interfaces in Figma. Ideal for students who combine creativity with empathy and structured thinking.',
    avgSalary: '₹3.5 – 9 LPA (entry level)',
    demand: 'High',
    icon: 'PenTool',
    matchTags: ['Design', 'Research', 'Prototyping'],
    requiredSkills: [
      { id: 'figma', name: 'Figma', category: 'Design', level: 85 },
      { id: 'ux-research', name: 'UX Research', category: 'Design', level: 75 },
      { id: 'prototyping', name: 'Prototyping', category: 'Design', level: 80 },
      { id: 'design-systems', name: 'Design Systems', category: 'Design', level: 70 },
      { id: 'communication', name: 'Communication', category: 'Soft Skills', level: 70 },
      { id: 'problem-solving', name: 'Problem Solving', category: 'Soft Skills', level: 60 },
    ],
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    tagline: 'Turn raw data into decisions and stories',
    description:
      'Clean, analyze and visualize data to answer real business questions using SQL, spreadsheets and BI tools. One of the most accessible entry points into data careers.',
    avgSalary: '₹4 – 9 LPA (entry level)',
    demand: 'Very High',
    icon: 'BarChart3',
    matchTags: ['Analytics', 'SQL', 'Visualization'],
    requiredSkills: [
      { id: 'sql', name: 'SQL', category: 'Database', level: 85 },
      { id: 'excel', name: 'Excel / Spreadsheets', category: 'Data', level: 80 },
      { id: 'powerbi', name: 'Power BI', category: 'Data', level: 70 },
      { id: 'statistics', name: 'Statistics', category: 'Data', level: 70 },
      { id: 'python', name: 'Python', category: 'Programming', level: 55 },
      { id: 'communication', name: 'Communication', category: 'Soft Skills', level: 75 },
    ],
  },
  {
    id: 'cloud-engineer',
    title: 'Cloud Engineer',
    tagline: 'Run reliable, scalable infrastructure in the cloud',
    description:
      'Provision and automate cloud infrastructure, deploy applications and keep them running securely. Strong demand as companies move workloads to AWS and Azure.',
    avgSalary: '₹5 – 12 LPA (entry level)',
    demand: 'Growing',
    icon: 'CloudCog',
    matchTags: ['DevOps', 'Automation', 'Infrastructure'],
    requiredSkills: [
      { id: 'aws', name: 'AWS', category: 'Cloud', level: 80 },
      { id: 'linux', name: 'Linux & Shell', category: 'Cloud', level: 75 },
      { id: 'docker', name: 'Docker', category: 'Cloud', level: 70 },
      { id: 'terraform', name: 'Terraform', category: 'Cloud', level: 60 },
      { id: 'python', name: 'Python', category: 'Programming', level: 60 },
      { id: 'rest', name: 'REST APIs', category: 'Tools', level: 55 },
      { id: 'problem-solving', name: 'Problem Solving', category: 'Soft Skills', level: 70 },
    ],
  },
];

export function getGoal(id: string | null): CareerGoal | null {
  return CAREER_GOALS.find((g) => g.id === id) ?? null;
}
