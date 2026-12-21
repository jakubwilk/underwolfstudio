'use client';

import { Anchor, type AnchorProps } from '@mantine/core';
import type { ComponentProps, MouseEventHandler, ReactNode } from 'react';

import { Link } from '../i18n/navigation';

interface LocaleAnchorProps extends AnchorProps {
  // A route, optionally with params or a hash, e.g. `{ pathname: '/', hash: 'contact' }`.
  href: ComponentProps<typeof Link>['href'];
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

// Mantine Anchor rendered as a locale-aware link. A client component, since
// server components can't pass `Link` to Mantine's `component` prop.
export function LocaleAnchor({ href, children, ...props }: LocaleAnchorProps) {
  return (
    <Anchor component={Link} href={href} {...props}>
      {children}
    </Anchor>
  );
}
