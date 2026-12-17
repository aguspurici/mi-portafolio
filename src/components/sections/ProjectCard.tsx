import Image from 'next/image';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ArrowUpRight } from 'lucide-react';
import { Project } from '@/types/project';
import { Locale } from '@/types/i18n';
import { Dictionary } from '@/types/dictionary';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectCardProps {
  project: Project;
  position: number;
  lang: Locale;
  dict: Dictionary['projects'];
}

function webUrl(value?: string) {
  return value && /^https?:\/\//i.test(value) && URL.canParse(value);
}

export function ProjectCard({ project, position, lang, dict }: ProjectCardProps) {
  const { cover, featured, links, title, stack, wide } = project;
  const image = cover && existsSync(join(process.cwd(), 'public', cover.src)) ? cover : null;
  const actions = [
    { label: dict.viewLive, href: [links?.demo, project.demoUrl].find(webUrl) },
    { label: dict.viewCode, href: [links?.repo, project.githubUrl].find(webUrl) },
  ];

  return (
    <article className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-accent/10 ${wide ? 'md:flex-row' : ''}`}>
      <div className={`relative overflow-hidden bg-surface-deep ${wide ? 'aspect-[3/2] md:aspect-auto md:w-1/2 md:shrink-0' : 'aspect-[16/9]'}`}>
        <div className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105">
          {image ? (
            <Image src={image.src} alt={image.alt[lang]} fill
              sizes="(max-width: 767px) 100vw, (max-width: 1024px) 50vw, 472px"
              className={wide ? 'object-contain' : 'object-cover object-top'} />
          ) : <ProjectArtwork id={project.id} />}
        </div>
        <span aria-hidden="true" className="absolute left-3 top-3 rounded-full border border-white/20 bg-slate-950/70 px-2.5 py-1 font-mono text-xs text-white">
          {String(position).padStart(2, '0')}
        </span>
      </div>
      <div className={`flex grow flex-col p-5 ${featured ? 'lg:p-6' : ''}`}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span className="font-semibold text-accent-text">{project.category[0]}</span>
          <span className="text-foreground/70">{project.period[lang]}</span>
        </div>
        <h3 className={`text-balance text-xl leading-tight font-bold tracking-tight ${featured ? 'lg:text-2xl' : ''}`}>{title[lang]}</h3>
        <p className="mt-2 mb-5 text-sm leading-relaxed text-foreground/75">{project.summary[lang]}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5">
          {stack.map(tech => (
            <li key={tech} className="rounded-md border border-border bg-background px-2 py-1 text-xs font-medium text-foreground/85">{tech}</li>
          ))}
        </ul>
        {actions.some(action => action.href) && (
          <div className="mt-4 flex flex-wrap gap-4 border-t border-border pt-3">
            {actions.map(({ label, href }) => href && (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-accent-text hover:underline">
                {label}<ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
