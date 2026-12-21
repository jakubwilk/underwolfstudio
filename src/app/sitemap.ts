import type { MetadataRoute } from 'next';

import { getPathname, type AppHref } from '@/modules/common/i18n/navigation';
import { routing, type AppLocale } from '@/modules/common/i18n/routing';
import { SITE_URL } from '@/modules/common/utils/site';
import { caseStudyHref, CASE_STUDY_PAGES } from '@/modules/landing/utils/caseStudies';

const PAGES: { href: AppHref; priority: number }[] = [
  { href: '/', priority: 1 },
  ...CASE_STUDY_PAGES.map(({ page }) => ({ href: caseStudyHref(page.slug), priority: 0.7 })),
];

const url = (href: AppHref, locale: AppLocale) =>
  `${SITE_URL}${getPathname({ href, locale })}`.replace(/\/$/, '');

// One entry per page and language, each listing all its language versions.
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap(({ href, priority }) =>
    routing.locales.map((locale) => ({
      url: url(href, locale),
      changeFrequency: 'monthly' as const,
      priority,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((l) => [l, url(href, l)])),
      },
    })),
  );
}
