import { Locale } from '@/types/i18n';
import { Dictionary } from '@/types/dictionary';
import { es } from './es';
import { en } from './en';

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  es: () => Promise.resolve(es),
  en: () => Promise.resolve(en),
};

export const getDictionary = async (locale: Locale): Promise<Dictionary> => {
  if (dictionaries[locale]) {
    return dictionaries[locale]();
  }
  return dictionaries.es();
};
