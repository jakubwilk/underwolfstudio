import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { render, screen, within } from '@/test/render';

import { CaseStudyGallery, type GalleryScreenshot } from './CaseStudyGallery';

const SHOTS: GalleryScreenshot[] = [
  { id: 'tiles', file: 'tiles.png', width: 1600, height: 1000, alt: 'Kafelki', caption: 'Hub' },
  { id: 'chat', file: 'chat.png', width: 1600, height: 1000, alt: 'Czat', caption: 'Czat AI' },
];

describe('CaseStudyGallery', () => {
  it('renders nothing without screenshots', () => {
    render(<CaseStudyGallery slug="x" screenshots={[]} />);
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('shows each screenshot with its alt text and caption', () => {
    render(<CaseStudyGallery slug="mangetsu-hub" screenshots={SHOTS} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    expect(screen.getByRole('img', { name: 'Kafelki' }).getAttribute('src')).toContain(
      encodeURIComponent('/case-studies/mangetsu-hub/tiles.png'),
    );
    expect(screen.getByText('Czat AI').tagName).toBe('FIGCAPTION');
  });

  it('opens a screenshot full size on click', async () => {
    render(<CaseStudyGallery slug="mangetsu-hub" screenshots={SHOTS} />);
    await userEvent.click(screen.getByRole('button', { name: 'Powiększ zrzut: Czat AI' }));
    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByRole('img', { name: 'Czat' })).toBeInTheDocument();
  });
});
