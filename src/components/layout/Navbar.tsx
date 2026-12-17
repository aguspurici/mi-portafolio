import { Brand } from '@/components/ui/Brand';
import { profile } from '@/data/profile';
import { NAVIGATION_ITEMS } from '@/data/navigation';
import { ThemeToggle } from '@/components/layout/ThemeToggle';
import { LanguageToggle } from '@/components/layout/LanguageToggle';
import { MobileMenu } from '@/components/layout/MobileMenu';
import { ActiveSectionLinks } from '@/components/layout/ActiveSectionLinks';
import { Container } from '@/components/ui/Container';
import { Locale } from '@/types/i18n';
import type { Dictionary } from '@/types/dictionary';

interface NavbarProps {
  lang: Locale;
  dict: Dictionary['nav'];
}

export function Navbar({ lang, dict }: NavbarProps) {
  const navLinks = [
    { id: 'hero', label: dict.home },
    ...NAVIGATION_ITEMS.map((item) => ({
      id: item.id,
      label: dict[item.labelKey],
    })),
  ];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-4 focus:bg-background focus:text-foreground focus:ring-2 focus:ring-accent"
      >
        {dict.skipToContent}
      </a>
      <header className="sticky top-0 z-40 w-full h-[var(--navbar-height)] bg-background/80 backdrop-blur-md border-b border-border flex items-center">
        <Container className="flex items-center justify-between max-sm:px-3">
          <a
            href="#hero"
            aria-label={profile.name + ' · ' + dict.home}
            className="flex h-11 shrink-0 items-center rounded-sm motion-safe:transition-transform motion-safe:hover:scale-105"
          >
            <Brand />
          </a>

          <ActiveSectionLinks items={navLinks} />

          <div className="flex items-center gap-1 sm:gap-2">
            <ThemeToggle ariaLabel={dict.toggleTheme} />
            <LanguageToggle currentLang={lang} ariaLabel={dict.switchLanguage} />
            <MobileMenu dict={dict} />
          </div>
        </Container>
        <div aria-hidden="true" className="reading-progress absolute inset-x-0 bottom-0 h-0.5 origin-left bg-accent" />
      </header>
    </>
  );
}

