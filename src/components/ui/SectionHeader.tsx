import React from 'react';
import { Reveal } from '@/components/effects/Reveal';

interface SectionHeaderProps {
  compact?: boolean;
  index: number;
  label: string;
  title?: string;
  id?: string;
  centered?: boolean;
}

export function SectionHeader({ index, label, title, id, centered, compact }: SectionHeaderProps) {
  const formattedIndex = index < 10 ? `0${index}` : `${index}`;

  return (
    <Reveal effect="veil" className={`${compact ? 'mb-1 sm:mb-3' : 'mb-10 sm:mb-12'} ${centered ? 'text-center' : ''}`}>
      <span className="font-mono text-xs sm:text-sm text-accent-text tracking-wider uppercase font-semibold">
        {`// ${formattedIndex}. ${label}`}
      </span>
      {title && (
        <h2 id={id} className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          {title}
        </h2>
      )}
    </Reveal>
  );
}
