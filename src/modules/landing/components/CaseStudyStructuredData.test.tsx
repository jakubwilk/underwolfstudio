import { describe, expect, it } from 'vitest';

import { render } from '@/test/render';

import { CaseStudyStructuredData } from './CaseStudyStructuredData';
import { getCaseStudyBySlug } from '../utils/caseStudies';

describe('CaseStudyStructuredData', () => {
  it('renders the project and its breadcrumbs as JSON-LD', () => {
    const study = getCaseStudyBySlug('mangetsu-hub');
    if (!study) throw new Error('missing case study');
    const { container } = render(<CaseStudyStructuredData study={study} />);
    const script = container.querySelector('script[type="application/ld+json"]');
    const data = JSON.parse(script?.textContent ?? '{}');
    const types = data['@graph'].map((node: { '@type': string }) => node['@type']);
    expect(types).toEqual(['CreativeWork', 'BreadcrumbList']);
  });
});
