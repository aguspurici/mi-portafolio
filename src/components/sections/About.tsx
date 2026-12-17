import { Dictionary } from '@/types/dictionary';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { getSectionNumber } from '@/data/navigation';
import { Reveal } from '@/components/effects/Reveal';

interface AboutProps {
  dict: Dictionary['about'];
}

export function About({ dict }: AboutProps) {
  const sectionNum = Number(getSectionNumber('about'));

  return (
    <div className="flex flex-col gap-6 w-full">
      <SectionHeader compact index={sectionNum} label={dict.title} title={dict.title} />
      <Reveal direction="left" effect="rise" className="w-full">
        <div className="flex flex-col max-w-[65ch]">
          <p className="text-[1.0625rem] leading-[1.7] text-foreground/80">
            {dict.content}
          </p>
        </div>
      </Reveal>
      <Reveal direction="right" effect="veil" className="w-full">
        <div className="mt-2 p-4 rounded-r-[4px] bg-surface border-l-[3px] border-accent flex flex-col gap-1.5 shadow-sm max-w-[65ch]">
          <span className="font-mono text-xs text-accent-text tracking-wider uppercase font-semibold">
            {`// ${dict.currentlyLabel}`}
          </span>
          <p className="text-sm sm:text-base font-medium text-foreground">
            {dict.currently}
          </p>
        </div>
      </Reveal>
    </div>
  );
}
