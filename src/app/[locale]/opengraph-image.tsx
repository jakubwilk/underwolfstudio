import { hasLocale } from 'next-intl';

import { MESSAGES } from '@/modules/common/i18n/messages';
import { routing } from '@/modules/common/i18n/routing';
import { OG_SIZE, renderOgImage } from '@/modules/common/utils/ogImage';
import { SITE_NAME } from '@/modules/common/utils/site';

export const alt = SITE_NAME;
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function OpengraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { metadata } =
    MESSAGES[hasLocale(routing.locales, locale) ? locale : routing.defaultLocale];

  return renderOgImage({ headline: metadata.ogHeadline });
}
