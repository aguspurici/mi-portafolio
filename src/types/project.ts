import { Localized } from './i18n';

export type ProjectStatus = 'en producción' | 'en desarrollo' | 'archivado';

export interface ProjectLinks {
  demo?: string;
  repo?: string;
}

export interface ProjectCover {
  src: string;
  alt: Localized<string>;
}

export interface Project {
  id: string;
  slug: string;
  year: string;
  title: Localized<string>;
  subtitle: Localized<string>;
  summary: Localized<string>;
  description: Localized<string>;
  role: Localized<string>;
  category: string[];
  status: ProjectStatus;
  cover?: ProjectCover;
  gallery?: ProjectCover[];
  stack: string[];
  links?: ProjectLinks;
  featured: boolean;
  wide?: boolean;
  client?: Localized<string>;
  duration?: Localized<string>;
  period: Localized<string>;
  demoUrl?: string;
  githubUrl?: string;
  headerTone?: 'neutral' | 'accent';
}
