import type { ComponentProps } from 'react';

// Stand-in for `@/modules/common/i18n/navigation` in tests:
//   vi.mock('@/modules/common/i18n/navigation', () => import('@/test/navigation'));
// Links render as plain anchors. An href object becomes its route template
// with the params filled in plus its hash, a `locale` prop a `/<locale>` prefix
// and a `data-locale` attribute. Route templates are not translated.

interface HrefObject {
  pathname: string;
  params?: Record<string, string | string[]>;
  hash?: string | null;
}

export function mockHref(href: string | HrefObject) {
  if (typeof href === 'string') return href;
  const path = Object.entries(href.params ?? {}).reduce(
    (result, [key, value]) => result.replace(`[${key}]`, String(value)),
    href.pathname,
  );
  return href.hash ? `${path}#${href.hash}` : path;
}

type LinkProps = Omit<ComponentProps<'a'>, 'href'> & { href: string | HrefObject; locale?: string };

export function Link({ href, locale, ...props }: LinkProps) {
  const path = mockHref(href);
  return <a href={locale ? `/${locale}${path}` : path} data-locale={locale} {...props} />;
}

export const usePathname = () => '/';

export const getPathname = ({ href }: { href: string | HrefObject }) => mockHref(href);
