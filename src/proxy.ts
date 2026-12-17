import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { LOCALES } from '@/types/i18n';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. If pathname is exactly "/", rewrite internally to "/es"
  if (pathname === '/') {
    const url = request.nextUrl.clone();
    url.pathname = '/es';
    return NextResponse.rewrite(url);
  }

  // 2. If pathname starts with "/es" (e.g. "/es", "/es/", "/es/about"), redirect (308) to same path without "/es"
  if (pathname === '/es' || pathname.startsWith('/es/')) {
    const newPathname = pathname.replace(/^\/es/, '') || '/';
    const url = request.nextUrl.clone();
    url.pathname = newPathname;
    return NextResponse.redirect(url, 308);
  }

  // 3. "/en" and its subpaths pass through normally
  const pathnameHasLocale = LOCALES.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) return;

  return;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, sitemap.xml, robots.txt (metadata files)
     * - cv (CV files)
     * - files with an extension (e.g. .jpg, .png, .css, .js, etc.)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|cv|.*\\..*).*)',
  ],
};
