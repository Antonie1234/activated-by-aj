import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { createElement as h } from 'react';

// Link-preview card (WhatsApp, iMessage, socials): built once at deploy time.
export const dynamic = 'force-static';

const NAVY = '#0b1626';
const GOLD = '#C8A951';
const INK = '#f1f6fb';

async function font(url: string) {
  try {
    const r = await fetch(url);
    return r.ok ? await r.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export async function GET() {
  const mark = await readFile(path.join(process.cwd(), 'public/redesign/mark-lg.png'));
  const markSrc = `data:image/png;base64,${mark.toString('base64')}`;
  const [barlow, inter] = await Promise.all([
    font('https://fonts.gstatic.com/s/barlowcondensed/v13/HTxwL3I-JCGChYJ8VI-L6OO_au7B47b1_3E.ttf'),
    font('https://fonts.gstatic.com/s/inter/v21/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuI6fMZg.ttf'),
  ]);
  const fonts = [
    ...(barlow ? [{ name: 'Barlow', data: barlow, weight: 800 as const }] : []),
    ...(inter ? [{ name: 'Inter', data: inter, weight: 500 as const }] : []),
  ];

  const corner = (pos: { [k: string]: number }, sides: { [k: string]: string }) =>
    h('div', { style: { position: 'absolute', width: 36, height: 36, ...pos, ...sides } });
  const line = `3px solid ${GOLD}`;

  return new ImageResponse(
    h(
      'div',
      {
        style: {
          width: '100%', height: '100%', display: 'flex', alignItems: 'center', position: 'relative',
          backgroundColor: NAVY,
          backgroundImage: `radial-gradient(circle at 30% 40%, #16305a 0%, ${NAVY} 60%)`,
          fontFamily: 'Inter',
        },
      },
      corner({ left: 36, top: 36 }, { borderLeft: line, borderTop: line }),
      corner({ right: 36, bottom: 36 }, { borderRight: line, borderBottom: line }),
      h('img', { src: markSrc, width: 320, height: 315, style: { marginLeft: 80 } }),
      h(
        'div',
        { style: { display: 'flex', flexDirection: 'column', marginLeft: 56 } },
        h('div', { style: { fontFamily: 'Barlow', fontSize: 150, lineHeight: 1, color: INK, letterSpacing: 2 } }, 'ACTIVATED'),
        h('div', { style: { marginTop: 30, fontSize: 24, letterSpacing: 5, color: '#9fb1c4' } }, 'TENNIS · PADEL · PICKLEBALL'),
        h(
          'div',
          { style: { display: 'flex', marginTop: 6, fontSize: 24, letterSpacing: 5, color: '#9fb1c4' } },
          'WEB DESIGN · ',
          h('span', { style: { color: GOLD, marginLeft: 12 } }, 'ONLINE WORLDWIDE'),
        ),
        h('div', { style: { marginTop: 22, fontSize: 24, color: GOLD } }, 'activatedbyaj.co.za'),
      ),
    ),
    { width: 1200, height: 630, fonts },
  );
}
