import { MESSAGES } from '@/modules/common/i18n/messages';
import type { AppLocale } from '@/modules/common/i18n/routing';

// Case studies listed in the "Realizacje" section; their texts live under
// `caseStudies.items.<key>` in the messages. Only real, working deployments
// belong here. A study shows its result once `result` there is non-empty.
// A study with `page` also gets its own subpage, `/realizacje/<slug>`, whose
// texts live under `caseStudies.items.<key>.page`.

export type CaseStudyKey = 'inquiries' | 'mangetsuHub';

// "Działa na tej stronie" or "Własny projekt".
export type CaseStudyBadge = 'live' | 'own';

export interface CaseStudyScreenshot {
  // Its alt text and caption are `page.screenshots.<id>` in the messages.
  id: string;
  // File name in `public/case-studies/<slug>/`.
  file: string;
  width: number;
  height: number;
}

export interface CaseStudyPageData {
  slug: string;
  screenshots: CaseStudyScreenshot[];
  // Technologies, shown as tags; names, so not translated.
  stack: string[];
}

export interface CaseStudy {
  key: CaseStudyKey;
  badge: CaseStudyBadge;
  page?: CaseStudyPageData;
}

export interface CaseStudyWithPage extends CaseStudy {
  page: CaseStudyPageData;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    key: 'mangetsuHub',
    badge: 'own',
    page: {
      slug: 'mangetsu-hub',
      screenshots: [
        { id: 'hub', file: 'hub-kafelki.webp', width: 2560, height: 1311 },
        { id: 'chat', file: 'czat-ai-odpowiedz.webp', width: 2560, height: 1311 },
        { id: 'sources', file: 'baza-wiedzy-dodawanie.webp', width: 2560, height: 1311 },
        { id: 'planner', file: 'planer-postaci.webp', width: 2560, height: 1311 },
      ],
      stack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind CSS', 'Vitest'],
    },
  },
  { key: 'inquiries', badge: 'live' },
];

export const CASE_STUDY_PAGES: CaseStudyWithPage[] = CASE_STUDIES.filter(
  (study): study is CaseStudyWithPage => study.page !== undefined,
);

export function getCaseStudyBySlug(slug: string): CaseStudyWithPage | undefined {
  return CASE_STUDY_PAGES.find(({ page }) => page.slug === slug);
}

// The subpage route, for links, metadata and the sitemap.
export function caseStudyHref(slug: string) {
  return { pathname: '/case-studies/[slug]' as const, params: { slug } };
}

export function screenshotSrc(slug: string, file: string) {
  return `/case-studies/${slug}/${file}`;
}

// Texts of a study's subpage in the given language, read straight from the
// messages so the page can map over its sections and lists.
export function getCaseStudyPageContent(locale: AppLocale, key: CaseStudyKey) {
  const item = MESSAGES[locale].caseStudies.items[key];
  return 'page' in item ? item.page : undefined;
}

export type CaseStudyPageContent = NonNullable<ReturnType<typeof getCaseStudyPageContent>>;
