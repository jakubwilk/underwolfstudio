import { describe, expect, it, vi } from 'vitest';

import { MESSAGES } from '@/modules/common/i18n/messages';
import { render, screen, within } from '@/test/render';

import { CaseStudiesSection } from './CaseStudiesSection';

vi.mock('@/modules/common/i18n/navigation', () => import('@/test/navigation'));

const rows = () => screen.getAllByRole('listitem');

describe('CaseStudiesSection', () => {
  it('lists the case studies under the section heading', () => {
    render(<CaseStudiesSection />);
    const section = screen.getByRole('region', { name: 'Realizacje' });
    expect(section).toHaveAttribute('id', 'case-studies');
    expect(within(section).getByRole('heading', { level: 2 })).toHaveTextContent(
      'Jak to działa w praktyce',
    );
    expect(
      within(section)
        .getAllByRole('heading', { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual(['Chatbot AI na bazie wiedzy i hub aplikacji', 'Obsługa zapytań od klientów']);
  });

  it('marks each study as an own project or a deployment running on this site', () => {
    render(<CaseStudiesSection />);
    const [hub, inquiries] = rows();
    expect(within(hub).getByText('Własny projekt')).toBeInTheDocument();
    expect(within(inquiries).getByText('Działa na tej stronie')).toBeInTheDocument();
  });

  it('links a study with its own page to it', () => {
    render(<CaseStudiesSection />);
    const [hub, inquiries] = rows();
    expect(
      within(hub).getByRole('link', {
        name: 'Zobacz realizację: Chatbot AI na bazie wiedzy i hub aplikacji',
      }),
    ).toHaveAttribute('href', '/case-studies/mangetsu-hub');
    expect(within(inquiries).queryByRole('link')).not.toBeInTheDocument();
  });

  it('lists only real deployments, with no demo projects', () => {
    render(<CaseStudiesSection />);
    expect(screen.queryByText('Demo')).not.toBeInTheDocument();
    expect(Object.keys(MESSAGES.pl.caseStudies.items)).toEqual(['mangetsuHub', 'inquiries']);
  });

  it('labels the situation before and after', () => {
    render(<CaseStudiesSection />);
    const inquiries = rows()[1];
    expect(within(inquiries).getByText('Przed').nextElementSibling).toHaveTextContent(
      'musi przeczytać, ocenić',
    );
    expect(within(inquiries).getByText('Po').nextElementSibling).toHaveTextContent(
      'AI klasyfikuje zapytanie',
    );
  });

  it('hides the result until it is filled in', () => {
    render(<CaseStudiesSection />);
    for (const item of Object.values(MESSAGES.pl.caseStudies.items)) {
      expect(item.result).toBe('');
    }
    // The "after" cell holds only its label and the effect.
    for (const row of rows()) {
      expect(row.lastElementChild?.children).toHaveLength(2);
    }
  });
});
