import { useLocale } from 'next-intl';

import type { CaseStudyWithPage } from '../utils/caseStudies';
import { buildCaseStudyJsonLd, serializeJsonLd } from '../utils/seo';

// JSON-LD of a case study subpage: the project and its breadcrumbs.
export function CaseStudyStructuredData({ study }: { study: CaseStudyWithPage }) {
  const locale = useLocale();
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildCaseStudyJsonLd(study, locale)) }}
    />
  );
}
