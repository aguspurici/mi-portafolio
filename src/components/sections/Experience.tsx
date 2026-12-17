import { Locale } from '@/types/i18n';
import { Dictionary } from '@/types/dictionary';
import { experiences } from '@/data/experience';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Tag } from '@/components/ui/Tag';
import { getSectionNumber } from '@/data/navigation';
import { Stagger, StaggerItem } from '@/components/effects/Reveal';
import { Briefcase, MapPin } from 'lucide-react';

interface ExperienceProps {
  lang: Locale;
  dict: Dictionary['experience'];
}

export function ExperienceSection({ lang, dict }: ExperienceProps) {
  const sectionNum = Number(getSectionNumber('experience'));

  return (
    <div className="flex flex-col gap-6">
      <SectionHeader index={sectionNum} label={dict.title} title={dict.title} />

      <Stagger
        className="relative flex flex-col gap-6 pl-6 sm:pl-8 ml-2 sm:ml-4 border-l-2 border-border/70"
        step={0.12}
      >
        {experiences.map((exp) => {
          const role = exp.role[lang];
          const companyName =
            typeof exp.company === 'string' ? exp.company : exp.company[lang];
          const period = exp.period[lang];
          const description = exp.description[lang];
          const location = exp.location[lang];
          const tasks = exp.tasks[lang];

          return (
            // El wrapper evita que el overflow-hidden de StaggerItem recorte el punto de la línea de tiempo.
            <div key={exp.id} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[39px] top-7 w-4 h-4 rounded-full bg-accent border-2 border-background ring-4 ring-background"
              />

              <StaggerItem effect="veil">
                <div className="group relative rounded-2xl border border-border/60 bg-surface/40 backdrop-blur-md p-6 sm:p-7 flex flex-col gap-5 shadow-[0_10px_40px_-18px_rgba(0,0,0,0.5)] transition-[border-color,background-color] duration-500 hover:border-accent/50 hover:bg-surface/60">
                  {/* Cabecera: rol y periodo */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-6">
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                      {role}
                    </h3>
                    <span className="font-mono text-xs font-medium text-foreground bg-surface-deep/80 px-3 py-1.5 rounded-full w-fit shrink-0 border border-border">
                      {period}
                    </span>
                  </div>

                  {/* Empresa y ubicación */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-accent-text">
                    <span className="inline-flex items-center gap-2">
                      <Briefcase className="w-4 h-4 shrink-0" aria-hidden="true" />
                      {companyName}
                    </span>
                    <span className="inline-flex items-center gap-2 text-muted font-medium">
                      <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                      {location}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    {description}
                  </p>

                  {tasks && tasks.length > 0 && (
                    <ul className="flex flex-col gap-2.5" aria-label={`Tareas de ${role}`}>
                      {tasks.map((task, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-sm sm:text-base text-foreground/90 leading-relaxed"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1 text-accent font-bold select-none"
                          >
                            ▸
                          </span>
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {exp.tags && exp.tags.length > 0 && (
                    <div className="pt-4 border-t border-dashed border-border/70 flex flex-wrap gap-2">
                      {exp.tags.map((tag, idx) => (
                        <Tag key={idx}>{tag}</Tag>
                      ))}
                    </div>
                  )}
                </div>
              </StaggerItem>
            </div>
          );
        })}
      </Stagger>
    </div>
  );
}