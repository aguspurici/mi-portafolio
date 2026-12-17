import { Locale } from '@/types/i18n';
import { Dictionary } from '@/types/dictionary';
import { projects } from '@/data/projects';
import { ProjectCard } from './ProjectCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { getSectionNumber } from '@/data/navigation';
import { Reveal } from '@/components/effects/Reveal';

interface ProjectsProps {
  lang: Locale;
  dict: Dictionary['projects'];
}

export function Projects({ lang, dict }: ProjectsProps) {
  return (
    <div className="relative">
      <SectionHeader compact index={Number(getSectionNumber('projects'))} label={dict.title} title={dict.title} />
      <div className="mt-8 grid gap-5 md:grid-cols-6">
        {projects.map((project, index) => (
          <Reveal key={project.id} effect="rise" duration={0.7}
            className={project.wide ? 'md:col-span-full' : project.featured ? 'md:col-span-3' : 'md:col-span-2'}>
            <ProjectCard project={project} position={index + 1} lang={lang} dict={dict} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
