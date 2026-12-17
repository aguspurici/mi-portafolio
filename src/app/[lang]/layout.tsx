import Script from "next/script";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { ThemeSync } from "@/components/providers/ThemeSync";
import { ParticlesBackground } from "@/components/effects/ParticlesBackground";
import { LOCALES, isLocale, DEFAULT_LOCALE } from "@/types/i18n";
import { getDictionary } from "@/dictionaries";
import { getLocalePath } from "@/lib/paths";
import { WhatsappFloat } from "@/components/layout/WhatsappFloat";

import { site } from "@/lib/site";

export const dynamicParams = false;

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

interface RootLayoutProps {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}

export async function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : DEFAULT_LOCALE;
  const dict = await getDictionary(locale);

  const title = dict.meta?.title ?? "Portafolio Profesional";
  const description = dict.meta?.description ?? "Portafolio profesional de Full Stack Developer";
  const canonicalPath = getLocalePath(locale);

  return {
    metadataBase: site,
    title,
    description,
    alternates: {
      canonical: canonicalPath,
      languages: { es: "/", en: "/en", "x-default": "/" },
    },
    openGraph: {
      title,
      description,
      url: canonicalPath,
      type: "website",
      locale: locale === "es" ? "es_AR" : "en_US",
      images: [{ url: "/brand/share-" + locale + ".png", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title, description,
      images: ["/brand/share-" + locale + ".png"],
    },
  };
}

export default async function RootLayout({ children, params }: RootLayoutProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <html
      lang={lang}
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <Script
          id="initial-theme"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var persistedTheme = localStorage.getItem('theme');
                  var systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                  var theme = persistedTheme || systemTheme;
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col relative">
        <ParticlesBackground />
        <ThemeSync />
        <MotionProvider>
          {children}
        </MotionProvider>
        <WhatsappFloat dict={dict.contact} />
      </body>
    </html>
  );
}
