import { beforeEach, describe, expect, it, vi } from 'vitest';

import { render, screen } from '@/test/render';

import { LanguageSwitcher } from './LanguageSwitcher';

const route = vi.hoisted(() => ({
  pathname: '/',
  params: { locale: 'pl' } as Record<string, string>,
}));

vi.mock('../i18n/navigation', async () => ({
  ...(await import('@/test/navigation')),
  usePathname: () => route.pathname,
}));

vi.mock('next/navigation', () => ({ useParams: () => route.params }));

describe('LanguageSwitcher', () => {
  beforeEach(() => {
    route.pathname = '/';
    route.params = { locale: 'pl' };
  });

  it('links to the current page in the other language', () => {
    render(<LanguageSwitcher />);
    const link = screen.getByRole('link', { name: 'English version' });
    expect(link).toHaveAttribute('href', '/en/');
    expect(link).toHaveAttribute('hreflang', 'en');
    expect(link).toHaveTextContent('EN');
  });

  it('keeps the params of a dynamic page, e.g. a case study', () => {
    route.pathname = '/case-studies/[slug]';
    route.params = { locale: 'pl', slug: 'mangetsu-hub' };
    render(<LanguageSwitcher />);
    expect(screen.getByRole('link', { name: 'English version' })).toHaveAttribute(
      'href',
      '/en/case-studies/mangetsu-hub',
    );
  });

  it('shows the current language next to the link', () => {
    render(<LanguageSwitcher />);
    expect(screen.getByText('pl')).toBeInTheDocument();
  });
});
