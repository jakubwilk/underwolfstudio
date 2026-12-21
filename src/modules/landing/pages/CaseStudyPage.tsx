import { Box, Stack, Text, Title } from '@mantine/core';
import { useLocale, useTranslations } from 'next-intl';

import { LocaleAnchor } from '@/modules/common/components/LocaleAnchor';

import { CaseStudyGallery, type GalleryScreenshot } from '../components/CaseStudyGallery';
import { CaseStudyStructuredData } from '../components/CaseStudyStructuredData';
import { Section } from '../components/Section';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { getCaseStudyPageContent, type CaseStudyWithPage } from '../utils/caseStudies';
import {
  BADGE,
  BADGE_CLASS,
  BODY,
  BODY_CLASS,
  EYEBROW,
  EYEBROW_CLASS,
  H2,
  H2_CLASS,
  LEAD,
  LEAD_CLASS,
  META,
  META_CLASS,
} from '../utils/typography';

const CRUMB_CLASS = 'text-(--text-tertiary)! hover:text-(--text-primary)!';
const BUTTON_CLASS =
  'inline-block rounded-md px-5.5! py-3.5! bg-(--accent)! text-(--bg)! text-[15px]! font-semibold! hover:bg-(--accent-hover)!';

interface CaseStudyPageProps {
  study: CaseStudyWithPage;
}

// A case study's own page: what the project solves, how it works, what it
// means for a client, screenshots, and a way to get in touch.
export function CaseStudyPage({ study }: CaseStudyPageProps) {
  const locale = useLocale();
  const t = useTranslations('caseStudies');
  const content = getCaseStudyPageContent(locale, study.key);
  if (!content) return null;

  const { key, badge, page } = study;
  const title = t(`items.${key}.title`);

  const texts: Record<string, { alt: string; caption: string } | undefined> = content.screenshots;
  const screenshots = page.screenshots.flatMap((shot): GalleryScreenshot[] => {
    const text = texts[shot.id];
    return text ? [{ ...shot, ...text }] : [];
  });

  return (
    <>
      <CaseStudyStructuredData study={study} />

      <SiteHeader onHome={false} />

      <Box component="main">
        <Section ariaLabel={title} className="flex flex-col gap-10">
          <Box component="nav" aria-label={t('subpage.breadcrumbLabel')}>
            <Box
              component="ol"
              className={`${META_CLASS} list-none m-0 p-0 flex flex-wrap gap-2 text-[12px] text-(--text-tertiary)`}
            >
              <li>
                <LocaleAnchor href="/" inherit underline="never" className={CRUMB_CLASS}>
                  {t('subpage.home')}
                </LocaleAnchor>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <LocaleAnchor
                  href={{ pathname: '/', hash: 'case-studies' }}
                  inherit
                  underline="never"
                  className={CRUMB_CLASS}
                >
                  {t('label')}
                </LocaleAnchor>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-(--text-secondary)">
                {title}
              </li>
            </Box>
          </Box>

          <Stack gap={24} className="max-w-200">
            <Text {...EYEBROW} className={EYEBROW_CLASS}>
              {content.category}
            </Text>
            <Title
              order={1}
              fz="clamp(2.25rem, 5vw, 3.5rem)"
              fw={600}
              lh={1.08}
              className="m-0 tracking-[-0.03em] text-balance text-(--text-primary)"
            >
              {content.h1}
            </Title>
            <Text {...LEAD} className={LEAD_CLASS}>
              {content.lead}
            </Text>
            <Box>
              <Text component="span" {...BADGE} className={BADGE_CLASS}>
                {t(`badges.${badge}`)}
              </Text>
            </Box>
          </Stack>

          <Box
            component="dl"
            aria-label={t('subpage.facts')}
            className="m-0 pt-8 grid gap-6 grid-cols-2 md:grid-cols-4 border-t border-(--border-subtle)"
          >
            {content.facts.map((fact) => (
              <Box key={fact.label} className="flex flex-col-reverse gap-1">
                <Box component="dt" className="text-[13px] text-(--text-tertiary)">
                  {fact.label}
                </Box>
                <Box component="dd" className="m-0 text-[16px] font-medium text-(--text-primary)">
                  {fact.value}
                </Box>
              </Box>
            ))}
          </Box>

          <Stack gap={12}>
            <Text {...META} className={`${META_CLASS} uppercase text-(--text-tertiary)`}>
              {t('subpage.stack')}
            </Text>
            <Box component="ul" className="list-none m-0 p-0 flex flex-wrap gap-2">
              {page.stack.map((tech) => (
                <Box
                  component="li"
                  key={tech}
                  className={`${META_CLASS} text-[12px] px-2.5 py-1 rounded border border-(--border) text-(--text-secondary)`}
                >
                  {tech}
                </Box>
              ))}
            </Box>
          </Stack>
        </Section>

        <Section ariaLabel={t('subpage.details')} alt className="flex flex-col gap-16">
          {content.sections.map((section) => (
            <Box
              component="article"
              key={section.title}
              className="grid gap-6 md:grid-cols-[1fr_1.6fr] md:gap-12"
            >
              <Title
                order={2}
                fz="clamp(1.5rem, 2.5vw, 1.875rem)"
                fw={600}
                lh={1.2}
                className="m-0 tracking-[-0.01em] text-balance text-(--text-primary)"
              >
                {section.title}
              </Title>
              <Stack gap={16}>
                {section.paragraphs.map((paragraph) => (
                  <Text
                    key={paragraph}
                    {...BODY}
                    className={`${BODY_CLASS} text-(--text-secondary)`}
                  >
                    {paragraph}
                  </Text>
                ))}
                {section.points.length > 0 ? (
                  <Box
                    component="ul"
                    className="m-0 pl-5 list-disc flex flex-col gap-3 marker:text-(--accent)"
                  >
                    {section.points.map((point: string) => (
                      <Text
                        component="li"
                        key={point}
                        {...BODY}
                        className={`${BODY_CLASS} list-item text-(--text-primary)`}
                      >
                        {point}
                      </Text>
                    ))}
                  </Box>
                ) : null}
              </Stack>
            </Box>
          ))}
        </Section>

        {screenshots.length > 0 ? (
          <Section ariaLabel={t('subpage.gallery')} className="flex flex-col gap-10">
            <Title order={2} {...H2} className={H2_CLASS}>
              {t('subpage.gallery')}
            </Title>
            <CaseStudyGallery slug={page.slug} screenshots={screenshots} />
          </Section>
        ) : null}

        <Section ariaLabel={content.cta.title} className="flex flex-col items-start gap-6">
          <Title order={2} {...H2} className={`${H2_CLASS} max-w-180`}>
            {content.cta.title}
          </Title>
          <Text {...LEAD} className={`${LEAD_CLASS} max-w-150`}>
            {content.cta.body}
          </Text>
          <LocaleAnchor
            href={{ pathname: '/', hash: 'contact' }}
            underline="never"
            data-umami-event="case_study_cta_click"
            className={BUTTON_CLASS}
          >
            {t('subpage.ctaButton')}
          </LocaleAnchor>
        </Section>
      </Box>

      <SiteFooter />
    </>
  );
}
