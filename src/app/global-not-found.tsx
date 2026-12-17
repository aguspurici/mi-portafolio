import './globals.css';
import Link from 'next/link';
import { Brand } from '@/components/ui/Brand';
import { missing } from '@/data/notFound';
import { es } from '@/dictionaries/es';
import { en } from '@/dictionaries/en';

export const metadata = { title: missing.es + ' | Agustín Purici' };

export default function GlobalNotFound() {
  return (
    <html lang="es" className="dark">
      <body className="grid min-h-dvh place-items-center p-6 text-center">
        <main className="flex flex-col items-center gap-5">
          <Brand />
          <p className="font-mono text-8xl font-bold tracking-tight text-accent">404</p>
          <h1 className="text-3xl font-bold">{missing.es}</h1>
          <p lang="en" className="text-muted">{missing.en}</p>
          <div className="flex gap-4">
            <Link className="rounded-xl bg-accent px-6 py-3 font-semibold text-accent-foreground" href="/">{es.nav.home}</Link>
            <Link lang="en" className="rounded-xl border border-border px-6 py-3" href="/en">{en.nav.home}</Link>
          </div>
        </main>
      </body>
    </html>
  );
}
