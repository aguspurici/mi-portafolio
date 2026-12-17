import { Brand } from '@/components/ui/Brand';
import { contactInfo } from '@/data/contact';
import { profile } from '@/data/profile';
import { ArrowUp } from 'lucide-react';
import { Dictionary } from '@/types/dictionary';
import { CopyEmailButton } from '@/components/ui/CopyEmailButton';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/effects/Reveal';

interface FooterProps {
  dict: Dictionary['footer'];
}

export function Footer({ dict }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-surface-deep pt-12 pb-24 lg:py-16">
      <Container>
        <Reveal effect="rise">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
            <div className="sm:w-1/2">
              <p className="text-lg sm:text-xl font-bold text-foreground">
                {dict.cta}
              </p>
            </div>

            <div className="sm:w-1/2 flex justify-end">
              <CopyEmailButton
                email={contactInfo.email}
                label={dict.copyEmail}
                copiedLabel={dict.emailCopied}
                errorLabel={dict.copyError}
              />
            </div>
          </div>
        </Reveal>

        <div className="my-8 border-t border-border" />

        <Reveal effect="rise" delay={0.15}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6">
            <div className="flex flex-col items-center gap-3 lg:flex-row">
              <Brand />
              <p className="text-center text-sm text-muted">© {currentYear} {profile.name}. {dict.rights}</p>
            </div>

            <p className="text-center text-sm text-muted">
              {dict.credits}
            </p>

            <a
              href="#hero"
              className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-border bg-surface px-4 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent-text"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
              {dict.backToTop}
            </a>
          </div>
        </Reveal>
      </Container>
    </footer>
  );
}