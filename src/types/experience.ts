import { Localized } from './i18n';

export interface Experience {
  id: string;
  role: Localized<string>;
  company: Localized<string> | string;
  location: Localized<string>;
  period: Localized<string>;
  description: Localized<string>;
  tasks: Localized<string[]>;
  tags: string[];
}

export interface Education {
  id: string;
  degree: Localized<string>;
  institution: string;
  period: Localized<string>;
  description?: Localized<string>;
  location: Localized<string>;
  tags?: Localized<string[]>;
  hours?: number;
  certificateUrl?: string;
}
