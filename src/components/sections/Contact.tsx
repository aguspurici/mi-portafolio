import { Dictionary } from '@/types/dictionary';
import { CopyEmailButton } from '@/components/ui/CopyEmailButton';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { getSectionNumber } from '@/data/navigation';
import { contactInfo } from '@/data/contact';
import { GithubIcon } from '@/components/icons/GithubIcon';
import { LinkedinIcon } from '@/components/icons/LinkedinIcon';
import { WhatsappIcon } from '@/components/icons/WhatsappIcon';
import { Mail } from 'lucide-react';
import { Reveal } from '@/components/effects/Reveal';

interface ContactProps {
  dict: Dictionary['contact'];
}

export function Contact({ dict }: ContactProps) {
  const sectionNumber = getSectionNumber('contact');

  const socialLinks = [
    contactInfo.github
      ? {
          name: 'GitHub',
          icon: <GithubIcon className="w-8 h-8" />,
          url: contactInfo.github,
          label: 'GitHub',
        }
      : null,
    contactInfo.linkedin
      ? {
          name: 'LinkedIn',
          icon: <LinkedinIcon className="w-8 h-8" />,
          url: contactInfo.linkedin,
          label: 'LinkedIn',
        }
      : null,
    {
      name: 'Email',
      icon: <Mail className="w-8 h-8 text-accent" />,
      url: `mailto:${contactInfo.email}`,
      label: dict.sendEmail,
    },
    {
      name: 'WhatsApp',
      icon: <WhatsappIcon className="w-8 h-8" />,
      url: `https://wa.me/${contactInfo.whatsapp}`,
      label: dict.sendMessage,
    },
  ].filter(Boolean);

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-4xl mx-auto text-center">
      <SectionHeader
        index={Number(sectionNumber)}
        label={dict.title}
        title={dict.title}
        centered
      />

      <Reveal className="flex flex-col items-center gap-8 w-full max-w-2xl" effect="rise">
        <p className="text-muted text-base sm:text-lg -mt-4">
          {dict.subtitle}
        </p>

        {/* Click to Copy Email Button */}
        <CopyEmailButton
          email={contactInfo.email}
          label={dict.copyEmail}
          copiedLabel={dict.emailCopied}
          errorLabel={dict.copyError}
        />

        {/* Social Links Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
          {socialLinks.map((social) => {
            if (!social) return null;
            return (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-3 p-5 rounded-xl border border-border bg-surface hover:border-accent hover:-translate-y-0.5 transition-all duration-200 group shadow-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                title={social.label}
              >
                <div className="w-9 h-9 flex items-center justify-center transition-transform group-hover:scale-110">
                  {social.icon}
                </div>
                <span className="text-sm font-medium text-foreground text-center">
                  {social.name}
                </span>
              </a>
            );
          })}
        </div>
      </Reveal>
    </div>
  );
}
