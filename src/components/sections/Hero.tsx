'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Locale } from '@/types/i18n';
import { Dictionary } from '@/types/dictionary';
import { profile } from '@/data/profile';
import { ArrowRight, MapPin, Code2, FileText } from 'lucide-react';
import { Reveal, SplitText } from '@/components/effects/Reveal';

interface HeroProps {
  lang: Locale;
  dict: Dictionary['hero'];
}

export function Hero({ lang, dict }: HeroProps) {
  const cvPath = `/cv/cv-${lang}.pdf`;
  const availableText = profile.available[lang];
  const titlePre = profile.titlePre[lang];
  const titleAccent = profile.titleAccent[lang];
  const titlePost = profile.titlePost[lang];
  const description = profile.description[lang];
  const experienceYears = profile.experienceYears[lang];
  const location = profile.location[lang];
  const photoAlt = profile.photoAlt ? profile.photoAlt[lang] : 'Agustín Purici';

  const fullTitle = [titlePre, titleAccent, titlePost].filter(Boolean).join(' ');

  return (
    <div className="flex flex-col justify-center py-9 sm:py-14 lg:py-16 w-full">
      <motion.div
        initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 1.1, delay: 0, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-6"
      >
        {/* Photo or Initials Avatar */}
        {profile.photoUrl ? (
          <div className="relative size-24 sm:size-32 rounded-full overflow-hidden ring-3 ring-accent shrink-0 shadow-sm">
            <Image
              src={profile.photoUrl}
              alt={photoAlt}
              width={profile.photoWidth || 400}
              height={profile.photoHeight || 400}
              priority
              className="object-cover w-full h-full"
            />
          </div>
        ) : (
          <div className="size-24 sm:size-32 rounded-full bg-surface-deep ring-3 ring-accent flex items-center justify-center text-accent-text font-bold text-3xl shadow-sm select-none shrink-0 font-mono">
            AP
          </div>
        )}

        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-black/10 dark:border-white/10 bg-surface-deep text-foreground w-fit shadow-xs">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 motion-safe:animate-pulse shrink-0" aria-hidden="true" />
          <span className="text-xs sm:text-sm font-medium">{availableText}</span>
        </div>
      </motion.div>

      <div className="flex flex-col gap-4 max-w-3xl">
        <Reveal delay={0.15} effect="blur">
          <span className="text-sm sm:text-base font-mono font-medium text-accent-text tracking-wide uppercase block">
            {dict.greeting} <strong className="text-foreground">{profile.name}</strong>
          </span>
        </Reveal>

        <h1 className="text-[clamp(1.875rem,9vw,2.75rem)] text-balance sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
          <SplitText text={fullTitle} delay={0.2} />
        </h1>

        <Reveal delay={0.3} effect="blur">
          <p className="text-base sm:text-lg lg:text-xl text-foreground/80 leading-relaxed max-w-[36rem]">
            {description}
          </p>
        </Reveal>

        <motion.div
          initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.1, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-4"
        >
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2">
            <Link
              href="#contact"
              className="inline-flex motion-safe:hover:-translate-y-0.5 items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-accent text-accent-foreground font-medium shadow-sm hover:opacity-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>{dict.primaryButton}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex motion-safe:hover:-translate-y-0.5 items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-black/15 dark:border-white/15 bg-surface hover:bg-black/5 dark:hover:bg-white/5 font-medium text-foreground transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <FileText className="w-4 h-4 text-accent-text" aria-hidden="true" />
              <span>{dict.secondaryButton}</span>
            </a>
          </div>

          <div className="w-full h-px bg-black/10 dark:bg-white/10 my-2" />

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-mono text-muted">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-accent-text shrink-0" aria-hidden="true" />
              <span>{location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-accent-text shrink-0" aria-hidden="true" />
              <span>{experienceYears}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
