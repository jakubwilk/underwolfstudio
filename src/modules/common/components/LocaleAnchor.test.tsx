import type { ComponentProps } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { mockHref } from '@/test/navigation';
import { render, screen } from '@/test/render';

import { LocaleAnchor } from './LocaleAnchor';

vi.mock('../i18n/navigation', () => ({
  Link: ({ href, ...props }: Omit<ComponentProps<'a'>, 'href'> & { href: string }) => (
    <a href={`/en${mockHref(href)}`} {...props} />
  ),
}));

describe('LocaleAnchor', () => {
  it('renders a locale-aware link', () => {
    render(<LocaleAnchor href="/">Home</LocaleAnchor>);
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/en/');
  });

  it('takes a route with params and a hash', () => {
    render(
      <>
        <LocaleAnchor href={{ pathname: '/case-studies/[slug]', params: { slug: 'x' } }}>
          Study
        </LocaleAnchor>
        <LocaleAnchor href={{ pathname: '/', hash: 'contact' }}>Contact</LocaleAnchor>
      </>,
    );
    expect(screen.getByRole('link', { name: 'Study' })).toHaveAttribute(
      'href',
      '/en/case-studies/x',
    );
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/en/#contact');
  });
});
