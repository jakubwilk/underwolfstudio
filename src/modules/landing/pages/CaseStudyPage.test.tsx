import { describe, expect, it, vi } from 'vitest';

import { render, screen, within } from '@/test/render';

import { CaseStudyPage } from './CaseStudyPage';
import { getCaseStudyBySlug, type CaseStudyWithPage } from '../utils/caseStudies';

vi.mock('@/modules/common/i18n/navigation', () => import('@/test/navigation'));

function study(): CaseStudyWithPage {
  const found = getCaseStudyBySlug('mangetsu-hub');
  if (!found) throw new Error('missing case study');
  return found;
}

describe('CaseStudyPage', () => {
  it('renders a single main heading with the project', () => {
    render(<CaseStudyPage study={study()} />);
    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent('Mangetsu Hub: chatbot AI');
  });

  it('renders the page in English', () => {
    render(<CaseStudyPage study={study()} />, { locale: 'en' });
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Mangetsu Hub: an AI chatbot that answers from a knowledge base',
    );
  });

  it('shows breadcrumbs back to the home page and the case studies', () => {
    render(<CaseStudyPage study={study()} />);
    const crumbs = screen.getByRole('navigation', { name: 'Ścieżka nawigacji' });
    expect(within(crumbs).getByRole('link', { name: 'Strona główna' })).toHaveAttribute(
      'href',
      '/',
    );
    expect(within(crumbs).getByRole('link', { name: 'Realizacje' })).toHaveAttribute(
      'href',
      '/#case-studies',
    );
    expect(within(crumbs).getByText('Chatbot AI na bazie wiedzy i hub aplikacji')).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('describes the project in sections, with the stack and the badge', () => {
    render(<CaseStudyPage study={study()} />);
    const titles = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    expect(titles).toContain('Jak działa chatbot AI na bazie wiedzy (RAG)');
    expect(titles).toContain('Co to znaczy dla Twojej firmy');
    expect(screen.getByText('PostgreSQL')).toBeInTheDocument();
    expect(screen.getByText('Własny projekt')).toBeInTheDocument();
  });

  it('shows the screenshots with their captions', () => {
    render(<CaseStudyPage study={study()} />);
    const gallery = screen.getByRole('region', { name: 'Zrzuty ekranu' });
    expect(within(gallery).getAllByRole('img')).toHaveLength(4);
    expect(
      within(gallery).getByRole('img', { name: /Czat AI Poradników z odpowiedzią/ }),
    ).toBeInTheDocument();
  });

  it('ends with a call to action pointing to the contact form', () => {
    render(<CaseStudyPage study={study()} />);
    const main = screen.getByRole('main');
    expect(within(main).getByRole('link', { name: 'Umów konsultację' })).toHaveAttribute(
      'href',
      '/#contact',
    );
  });

  it('keeps the header links pointing at the home page', () => {
    render(<CaseStudyPage study={study()} />);
    const header = screen.getByRole('banner');
    const nav = within(header).getByRole('navigation', { name: 'Nawigacja główna' });
    expect(within(nav).getByRole('link', { name: 'FAQ' })).toHaveAttribute('href', '/#faq');
  });
});
