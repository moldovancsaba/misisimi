import { NextResponse, type NextRequest } from 'next/server';
import { defaultLocale, locales, type Locale } from '@/i18n/config';

import registry from '../comic-issues.json';

const latest = registry.filter(issue => issue.status === 'published').sort((a,b) => b.published.localeCompare(a.published) || b.number-a.number)[0];

const supportedLocales = new Set<Locale>(locales);

function normalizeCandidate(value: string): string[] {
  const trimmed = value.trim().toLowerCase();

  if (!trimmed) {
    return [];
  }

  const base = trimmed.split(';', 1)[0];
  const primary = base.split('-', 1)[0];

  return [base, primary].filter(Boolean);
}

function detectLocale(headerValue: string | null): Locale {
  if (!headerValue) {
    return defaultLocale;
  }

  for (const token of headerValue.split(',')) {
    for (const candidate of normalizeCandidate(token)) {
      if (supportedLocales.has(candidate as Locale)) {
        return candidate as Locale;
      }
    }
  }

  return defaultLocale;
}

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname !== '/') {
    return NextResponse.next();
  }

  const locale = detectLocale(request.headers.get('accept-language'));
  if (latest?.number !== 1) {
    if (locale === 'hu' && latest?.languages.includes('hu')) {
      const url = request.nextUrl.clone();
      url.pathname = '/issue/' + latest.number + '/hu';
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}`;

  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/'],
};
