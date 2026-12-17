import { Locale } from '@/types/i18n';

export function getLocalePath(locale: Locale, hash?: string): string {
  const basePath = locale === 'es' ? '/' : '/en';
  if (!hash) return basePath;
  const cleanHash = hash.startsWith('#') ? hash : `#${hash}`;
  return `${basePath === '/' ? '' : basePath}${cleanHash}`;
}
