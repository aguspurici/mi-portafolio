import { notFound } from "next/navigation";
import { isLocale } from "@/types/i18n";
import { getDictionary } from "@/dictionaries";
import { NAVIGATION_ITEMS } from "@/data/navigation";
import { Section } from "@/components/ui/Section";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { ExperienceSection } from "@/components/sections/Experience";
import { EducationSection } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const dict = await getDictionary(lang);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar lang={lang} dict={dict.nav} />
      <main id="main-content" className="flex-1 flex flex-col">
        <Section id="hero" className="py-0! md:py-0!">
          <Hero lang={lang} dict={dict.hero} />
        </Section>
        <Section id="about" className="py-12! md:py-18!">
          <About dict={dict.about} />
        </Section>
        <Section id="skills" className="py-12! md:py-18!">
          <Skills lang={lang} dict={dict.skills} />
        </Section>
        {NAVIGATION_ITEMS.filter((item) => item.id !== 'about' && item.id !== 'skills').map((item) => {
          const sectionTitle = dict[item.labelKey]?.title || dict.nav[item.labelKey];
          if (item.id === 'projects') {
            return (
              <Section key={item.id} id={item.id}>
                <Projects lang={lang} dict={dict.projects} />
              </Section>
            );
          }
          if (item.id === 'experience') {
            return (
              <Section key={item.id} id={item.id}>
                <ExperienceSection lang={lang} dict={dict.experience} />
              </Section>
            );
          }
          if (item.id === 'education') {
            return (
              <Section key={item.id} id={item.id}>
                <EducationSection lang={lang} dict={dict.education} />
              </Section>
            );
          }
          if (item.id === 'contact') {
            return (
              <Section key={item.id} id={item.id}>
                <Contact dict={dict.contact} />
              </Section>
            );
          }
          return (
            <Section key={item.id} id={item.id}>
              <div className="flex flex-col gap-4">
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  {sectionTitle}
                </h2>
                <div className="h-32 rounded-xl border border-dashed border-black/15 dark:border-white/15 flex items-center justify-center text-muted text-sm">
                  [{sectionTitle} - Placeholder]
                </div>
              </div>
            </Section>
          );
        })}
      </main>
      <Footer dict={dict.footer} />
    </div>
  );
}

