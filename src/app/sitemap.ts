import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { getLocalePath } from '@/lib/paths';
import { LOCALES } from '@/types/i18n';

export default function sitemap(): MetadataRoute.Sitemap {
  return LOCALES.map(lang => ({
    url: new URL(getLocalePath(lang), site).href,
    alternates: { languages: { es: site.href, en: new URL('/en', site).href } },
  }));
}
