import { Localized } from '@/types/i18n';

export interface SkillItem {
  name: string;
  icon?: string;
}

export interface SkillCategory {
  category: Localized<string>;
  items: SkillItem[];
}

export const skills: SkillCategory[] = [
  {
    category: {
      es: 'Frontend',
      en: 'Frontend',
    },
    items: [
      { name: 'React', icon: 'react' },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'HTML5', icon: 'html' },
      { name: 'CSS3', icon: 'css' },
      { name: 'Redux', icon: 'redux' },
    ],
  },
  {
    category: {
      es: 'Backend',
      en: 'Backend',
    },
    items: [
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'Express.js', icon: 'express' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'REST APIs', icon: 'rest-apis' },
    ],
  },
  {
    category: {
      es: 'Bases de datos',
      en: 'Databases',
    },
    items: [
      { name: 'PostgreSQL', icon: 'postgres' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'Firebase', icon: 'firebase' },
    ],
  },
  {
    category: {
      es: 'Lenguajes',
      en: 'Languages',
    },
    items: [
      { name: 'JavaScript', icon: 'js' },
      { name: 'TypeScript', icon: 'ts' },
      { name: 'Python', icon: 'py' },
    ],
  },
  {
    category: {
      es: 'Herramientas',
      en: 'Tools',
    },
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'Vercel', icon: 'vercel' },
      { name: 'Figma', icon: 'figma' },
      { name: 'VS Code', icon: 'vscode' },
    ],
  },
];
