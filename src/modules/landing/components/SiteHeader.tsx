'use client';

import { Anchor, Box, Burger, Button, Drawer, Group, Stack } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';

import { BrandLogo } from '@/modules/common/components/BrandLogo';
import { LanguageSwitcher } from '@/modules/common/components/LanguageSwitcher';
import { LocaleAnchor } from '@/modules/common/components/LocaleAnchor';
import { Link } from '@/modules/common/i18n/navigation';

const LINKS = [
  { key: 'services', hash: 'services' },
  { key: 'caseStudies', hash: 'case-studies' },
  { key: 'process', hash: 'process' },
  { key: 'faq', hash: 'faq' },
] as const;

const LINK_CLASS = 'text-(--text-nav)! hover:text-(--text-primary)!';

interface SectionLinkProps {
  hash: string;
  onHome: boolean;
  fz: number;
  onClick?: () => void;
  children: ReactNode;
}

// A link to a section of the home page: a plain fragment there, a link to the
// home page with that fragment from any other page.
function SectionLink({ hash, onHome, fz, onClick, children }: SectionLinkProps) {
  const props = { underline: 'never', fz, onClick, className: LINK_CLASS } as const;
  return onHome ? (
    <Anchor href={`#${hash}`} {...props}>
      {children}
    </Anchor>
  ) : (
    <LocaleAnchor href={{ pathname: '/', hash }} {...props}>
      {children}
    </LocaleAnchor>
  );
}

interface SiteHeaderProps {
  // False on subpages, where the section links lead back to the home page.
  onHome?: boolean;
}

// Sticky top bar: logo, section links, language and the consultation button.
// Below `md` the links move into a drawer behind a burger button.
export function SiteHeader({ onHome = true }: SiteHeaderProps) {
  const t = useTranslations('header');
  const [opened, { toggle, close }] = useDisclosure(false);

  const ctaProps = {
    size: 'sm',
    fz: 14,
    'data-umami-event': 'header_cta_click',
    onClick: close,
    children: t('cta'),
  } as const;
  const cta = onHome ? (
    <Button component="a" href="#contact" {...ctaProps} />
  ) : (
    <Button component={Link} href={{ pathname: '/', hash: 'contact' }} {...ctaProps} />
  );

  const logo = <BrandLogo className="w-36 h-auto text-(--text-primary)" />;

  return (
    <Box
      component="header"
      className="sticky top-0 z-50 border-b border-(--border-subtle) bg-[rgb(11_12_17/0.88)] backdrop-blur-[10px]"
    >
      <Box className="max-w-300 mx-auto h-17 px-6 md:px-8 flex items-center justify-between gap-6">
        {onHome ? (
          <Anchor href="#top" className="flex shrink-0">
            {logo}
          </Anchor>
        ) : (
          <LocaleAnchor href="/" className="flex shrink-0">
            {logo}
          </LocaleAnchor>
        )}

        <Group component="nav" aria-label={t('ariaLabel')} gap={32} visibleFrom="md">
          {LINKS.map(({ key, hash }) => (
            <SectionLink key={key} hash={hash} onHome={onHome} fz={14}>
              {t(`links.${key}`)}
            </SectionLink>
          ))}
        </Group>

        <Group gap={20} wrap="nowrap">
          <LanguageSwitcher />
          <Box visibleFrom="sm">{cta}</Box>
          <Burger
            opened={opened}
            onClick={toggle}
            size="sm"
            color="var(--text-primary)"
            aria-label={t('openMenu')}
            aria-expanded={opened}
            hiddenFrom="md"
          />
        </Group>
      </Box>

      <Drawer
        opened={opened}
        onClose={close}
        position="right"
        size={280}
        title={t('menu')}
        hiddenFrom="md"
        classNames={{ content: 'bg-(--bg-card)!', header: 'bg-(--bg-card)!' }}
      >
        <Stack component="nav" aria-label={t('ariaLabel')} gap={20} className="pt-4">
          {LINKS.map(({ key, hash }) => (
            <SectionLink key={key} hash={hash} onHome={onHome} fz={17} onClick={close}>
              {t(`links.${key}`)}
            </SectionLink>
          ))}
          <Box className="pt-2">{cta}</Box>
        </Stack>
      </Drawer>
    </Box>
  );
}
