import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';

import { buildAlternates } from '@/modules/common/i18n/metadata';
import { OG_LOCALES, routing } from '@/modules/common/i18n/routing';
import { SITE_NAME } from '@/modules/common/utils/site';
import { CaseStudyPage } from '@/modules/landing/pages/CaseStudyPage';
import {
  caseStudyHref,
  CASE_STUDY_PAGES,
  getCaseStudyBySlug,
  getCaseStudyPageContent,
} from '@/modules/landing/utils/caseStudies';

// Only the case studies in the registry; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDY_PAGES.map(({ page }) => ({ slug: page.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/case-studies/[slug]'>): Promise<Metadata> {
  const { locale, slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!hasLocale(routing.locales, locale) || !study) return {};
  const content = getCaseStudyPageContent(locale, study.key);
  if (!content) return {};

  return {
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: buildAlternates(caseStudyHref(slug), locale),
    openGraph: {
      type: 'article',
      siteName: SITE_NAME,
      title: content.metaTitle,
      description: content.metaDescription,
      locale: OG_LOCALES[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => OG_LOCALES[l]),
    },
    twitter: {
      card: 'summary_large_image',
      title: content.metaTitle,
      description: content.metaDescription,
    },
  };
}

export default async function CaseStudy({ params }: PageProps<'/[locale]/case-studies/[slug]'>) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();
  return <CaseStudyPage study={study} />;
}
