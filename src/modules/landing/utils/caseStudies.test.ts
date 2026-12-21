import { describe, expect, it } from 'vitest';

import { MESSAGES } from '@/modules/common/i18n/messages';
import { routing } from '@/modules/common/i18n/routing';

import {
  CASE_STUDIES,
  CASE_STUDY_PAGES,
  caseStudyHref,
  getCaseStudyBySlug,
  getCaseStudyPageContent,
} from './caseStudies';

describe('case studies', () => {
  it('has texts for every study in every language', () => {
    for (const locale of routing.locales) {
      for (const { key } of CASE_STUDIES) {
        expect(MESSAGES[locale].caseStudies.items[key].title).not.toBe('');
      }
    }
  });

  it('has subpage texts and screenshot captions for every study with a page', () => {
    for (const locale of routing.locales) {
      for (const { key, page } of CASE_STUDY_PAGES) {
        const content = getCaseStudyPageContent(locale, key);
        expect(content?.h1).toBeTruthy();
        const texts: Record<string, unknown> = content?.screenshots ?? {};
        for (const { id } of page.screenshots) expect(texts[id]).toBeDefined();
      }
    }
  });

  it('gives every subpage a unique slug', () => {
    const slugs = CASE_STUDY_PAGES.map(({ page }) => page.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('finds a study by its slug', () => {
    expect(getCaseStudyBySlug('mangetsu-hub')?.key).toBe('mangetsuHub');
    expect(getCaseStudyBySlug('missing')).toBeUndefined();
  });

  it('builds the subpage route', () => {
    expect(caseStudyHref('mangetsu-hub')).toEqual({
      pathname: '/case-studies/[slug]',
      params: { slug: 'mangetsu-hub' },
    });
  });
});
