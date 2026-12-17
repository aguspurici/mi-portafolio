import Link from 'next/link';
import { Languages } from 'lucide-react';
import { Locale } from '@/types/i18n';
import { getLocalePath } from '@/lib/paths';

interface LanguageToggleProps {
  currentLang: Locale;
  ariaLabel: string;
}

export function LanguageToggle({ currentLang, ariaLabel }: LanguageToggleProps) {
  const nextLang: Locale = currentLang === 'es' ? 'en' : 'es';
  const targetPath = getLocalePath(nextLang);

  return (
    <Link
      href={targetPath}
      scroll={false}
      hrefLang={nextLang}
      aria-label={ariaLabel}
      className="flex items-center gap-1.5 px-2 sm:px-3 min-h-11 rounded-lg text-sm font-medium text-foreground hover:bg-black/5 dark:hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <Languages className="w-4 h-4" />
      <span>{nextLang.toUpperCase()}</span>
    </Link>
  );
}
