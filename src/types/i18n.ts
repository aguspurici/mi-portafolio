export const LOCALES = ['es', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'es';
export type Localized<T> = Record<Locale, T>;
export const isLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);