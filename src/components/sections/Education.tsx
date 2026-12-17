import { Locale } from '@/types/i18n';
import { Dictionary } from '@/types/dictionary';
import { educations } from '@/data/education';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Tag } from '@/components/ui/Tag';
import { getSectionNumber } from '@/data/navigation';
import { GraduationCap, Award, ExternalLink } from 'lucide-react';
import { Stagger, StaggerItem } from '@/components/effects/Reveal';

interface EducationProps {
  lang: Locale;
  dict: Dictionary['education'];
}

export function EducationSection({ lang, dict }: EducationProps) {
  const index = 5;
  const sectionNumber = Number(getSectionNumber('education'));

  return (
    <div className="flex flex-col gap-6 w-full">
      <SectionHeader
        index={isNaN(sectionNumber) ? index : sectionNumber}
        label={dict.label}
        title={dict.title}
      />

      <Stagger className="flex flex-col w-full" step={0.12}>
        {educations.map((edu, itemIndex) => {
          const degree = edu.degree[lang];
          const period = edu.period[lang];
          const description = edu.description ? edu.description[lang] : undefined;
          const tags = edu.tags ? edu.tags[lang] : undefined;
          const hoursText = edu.hours ? dict.hours.replace('{hours}', edu.hours.toString()) : undefined;

          return (
            <StaggerItem
              key={edu.id}
              effect="veil"
              className={`py-8 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-4 sm:gap-8 ${
                itemIndex !== 0 ? 'border-t border-border' : ''
              }`}
            >
              {/* Left Column: Degree, Institution, Hours, Description, Tags, Certificate */}
              <div className="flex flex-col gap-3 flex-1">
                <div className="flex flex-col gap-1">
                  <h3 className="text-lg sm:text-xl font-bold text-foreground">
                    {degree}
                  </h3>
                  <div className="flex items-center gap-3 flex-wrap text-sm sm:text-base font-medium text-accent-text">
                    <div className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{edu.institution}</span>
                    </div>
                    {hoursText && (
                      <span className="text-xs font-mono font-medium px-2.5 py-1 rounded-md bg-surface text-accent-text border border-border">
                        {hoursText}
                      </span>
                    )}
                  </div>
                </div>

                {description && (
                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    {description}
                  </p>
                )}

                {tags && tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {tags.map((tag) => (
                      <Tag key={tag} variant="text">
                        {tag}
                      </Tag>
                    ))}
                  </div>
                )}

                {edu.certificateUrl && (
                  <div className="pt-1">
                    <a
                      href={edu.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${dict.viewCertificate} - ${edu.institution}`}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-text hover:underline w-fit focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                    >
                      <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{dict.viewCertificate}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-70" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>

              {/* Right Column: Period / Year */}
              <div className="shrink-0">
                <time className="text-sm font-mono text-muted tracking-tight">
                  {period}
                </time>
              </div>
            </StaggerItem>
          );
        })}
      </Stagger>
    </div>
  );
}
