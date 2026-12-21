'use client';

import { Box, Modal, Text, UnstyledButton } from '@mantine/core';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { screenshotSrc, type CaseStudyScreenshot } from '../utils/caseStudies';
import { META_CLASS, SMALL, SMALL_CLASS } from '../utils/typography';

export interface GalleryScreenshot extends CaseStudyScreenshot {
  alt: string;
  caption: string;
}

interface CaseStudyGalleryProps {
  slug: string;
  screenshots: GalleryScreenshot[];
}

// Screenshots in a grid with captions; a click opens one full size. Renders
// nothing until the study has screenshots.
export function CaseStudyGallery({ slug, screenshots }: CaseStudyGalleryProps) {
  const t = useTranslations('caseStudies.subpage');
  const [open, setOpen] = useState<GalleryScreenshot | null>(null);

  if (screenshots.length === 0) return null;

  return (
    <>
      <Box component="ul" className="list-none m-0 p-0 grid gap-8 md:grid-cols-2">
        {screenshots.map((shot) => (
          <Box component="li" key={shot.id}>
            <Box component="figure" className="m-0 flex flex-col gap-3">
              <UnstyledButton
                onClick={() => setOpen(shot)}
                aria-label={t('zoom', { caption: shot.caption })}
                className="block overflow-hidden rounded-lg border border-(--border) hover:border-(--accent) transition-colors"
              >
                <Image
                  src={screenshotSrc(slug, shot.file)}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  sizes="(min-width: 768px) 560px, 100vw"
                  className="block w-full h-auto"
                />
              </UnstyledButton>
              <Text
                component="figcaption"
                {...SMALL}
                className={`${SMALL_CLASS} text-(--text-secondary)`}
              >
                {shot.caption}
              </Text>
            </Box>
          </Box>
        ))}
      </Box>

      <Modal
        opened={open !== null}
        onClose={() => setOpen(null)}
        title={open?.caption}
        size="80rem"
        centered
        classNames={{
          content: 'bg-(--bg-card)!',
          header: 'bg-(--bg-card)!',
          title: `${META_CLASS} text-(--text-secondary)!`,
        }}
      >
        {open ? (
          <Image
            src={screenshotSrc(slug, open.file)}
            alt={open.alt}
            width={open.width}
            height={open.height}
            sizes="80rem"
            className="block w-full h-auto rounded"
          />
        ) : null}
      </Modal>
    </>
  );
}
