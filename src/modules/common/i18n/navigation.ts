import { createNavigation } from 'next-intl/navigation';

import { routing } from './routing';

export const { Link, getPathname, usePathname, useRouter, redirect } = createNavigation(routing);

// A route as the navigation helpers take it: a path, or a path with its params,
// e.g. `{ pathname: '/case-studies/[slug]', params: { slug } }`.
export type AppHref = Parameters<typeof getPathname>[0]['href'];
