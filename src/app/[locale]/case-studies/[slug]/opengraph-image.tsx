import { hasLocale } from 'next-intl';

import { MESSAGES } from '@/modules/common/i18n/messages';
import { routing } from '@/modules/common/i18n/routing';
import { OG_SIZE, renderOgImage } from '@/modules/common/utils/ogImage';
import { SITE_NAME } from '@/modules/common/utils/site';
import { getCaseStudyBySlug, getCaseStudyPageContent } from '@/modules/landing/utils/caseStudies';

export const alt = SITE_NAME;
export const size = OG_SIZE;
export const contentType = 'image/png';

// The case study's headline under the "Case studies" label.
export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: requested, slug } = await params;
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const { caseStudies, metadata } = MESSAGES[locale];
  const study = getCaseStudyBySlug(slug);
  const content = study ? getCaseStudyPageContent(locale, study.key) : undefined;

  return renderOgImage({
    headline: content?.ogHeadline ?? metadata.ogHeadline,
    label: content ? caseStudies.label : undefined,
    fontSize: 80,
  });
}
