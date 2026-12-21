import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { ImageResponse } from 'next/og';

import { BRAND_LOGO_FULL, SITE_NAME } from './site';

// Shared look of the Open Graph images: the logo above a large headline, with
// an optional mono label (e.g. "Realizacje") between them.
export const OG_SIZE = { width: 1200, height: 630 };

const logoSvg = readFile(join(process.cwd(), 'public', BRAND_LOGO_FULL), 'base64');

interface OgImageOptions {
  headline: string;
  label?: string;
  // Smaller for longer headlines.
  fontSize?: number;
}

export async function renderOgImage({ headline, label, fontSize = 92 }: OgImageOptions) {
  const logo = await logoSvg;

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 40,
        background: '#0b0c11',
        backgroundImage:
          'radial-gradient(circle at 50% 120%, rgba(123,124,246,0.22), transparent 60%)',
        color: '#ececf1',
        fontFamily: 'sans-serif',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- rendered by next/og, not the browser */}
      <img src={`data:image/svg+xml;base64,${logo}`} width={416} height={60} alt={SITE_NAME} />
      {label ? (
        <div
          style={{
            display: 'flex',
            fontSize: 26,
            letterSpacing: 4,
            textTransform: 'uppercase',
            color: '#9d9ef9',
          }}
        >
          {label}
        </div>
      ) : null}
      <div
        style={{
          display: 'flex',
          maxWidth: 1040,
          textAlign: 'center',
          fontSize,
          fontWeight: 600,
          lineHeight: 1.05,
          letterSpacing: -3,
        }}
      >
        {headline}
      </div>
    </div>,
    OG_SIZE,
  );
}
