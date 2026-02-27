import createMiddleware from 'next-intl/middleware';
import { locales } from './i18n';

export default createMiddleware({
  locales,
  defaultLocale: 'fr',
  localePrefix: 'as-needed',
});

export const config = {
  matcher: ['/', '/(fr|de|en)/:path*', '/((?!api|_next|_vercel|.*\\..*).*)'],
};
