import { Localized } from './i18n';

export interface ProfileData {
  name: string;
  available: Localized<string>;
  titlePre: Localized<string>;
  titleAccent: Localized<string>;
  titlePost: Localized<string>;
  description: Localized<string>;
  experienceYears: Localized<string>;
  location: Localized<string>;
  photoUrl?: string;
  photoWidth?: number;
  photoHeight?: number;
  photoAlt?: Localized<string>;
}
