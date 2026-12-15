'use client';
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type SyntheticEvent } from 'react';

// Reads the same gallery-order.json the admin gallery tool writes, so uploads show here too.
type Order = { photos?: Record<string, string[]>; videos?: Record<string, string[]> };
type Item = { cat: string; src: string; video: boolean };

const LABEL: Record<string, string> = {
  tennis: 'Tennis', padel: 'Padel', pickleball: 'Pickleball', beach: 'Beach', film: 'Film',
};
// Held back: clips with identifiable kids (no guardian consent on file).
const HOLD = new Set(['/gallery/tennis-1781391146625-1.mp4']);
const isVideo = (s: string) => /\.(mp4|mov|webm)$/i.test(s);
const norm = (s: string) => (s.startsWith('/') ? s : `/gallery/${s.replace(/^gallery\//, '')}`);
const poster = (s: string) => s.replace(/\.(mp4|mov|webm)$/i, '-poster.jpg');
// Small WebP copies for the grid (public/gallery/t). New uploads without one fall back to the original.
const thumb = (s: string) => (/^\/gallery\/[^/]+\.(jpe?g|png)$/i.test(s) ? s.replace(/^\/gallery\/(.+)\.(jpe?g|png)$/i, '/gallery/t/$1.webp') : s);
const fallback = (orig: string) => (e: SyntheticEvent<HTMLImageElement>) => {
  const el = e.currentTarget;
  if (el.dataset.fb) return;
  el.dataset.fb = '1';
  el.src = orig;
};

function toItems(o: Order): Item[] {
  const out: Item[] = [];
  for (const [cat, list] of Object.entries(o.photos ?? {})) {
    if (!LABEL[cat]) continue;
    for (const s of list) out.push({ cat, src: norm(s), video: isVideo(s) });
  }
  for (const [cat, list] of Object.entries(o.videos ?? {})) {
    const c = LABEL[cat] ? cat : 'film';
    for (const s of list) out.push({ cat: c, src: norm(s), video: true });
  }
  return out.filter((i) => !HOLD.has(i.src));
}

export default function HomeGallery() {
  const [items, setItems] = useState<Item[]>([]);
  const [cat, setCat] = useState('all');
  const [more, setMore] = useState(false);
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 820px)');
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch('/gallery/gallery-order.json', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : {}))
      .then((o: Order) => setItems(toItems(o)))
      .catch(() => {});
  }, []);

  // Play videos only while on screen.
  useEffect(() => {
    const vids = grid.current?.querySelectorAll('video') ?? [];
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting) { v.muted = true; v.play().catch(() => {}); } else v.pause();
      }),
      { rootMargin: '100px' },
    );
    vids.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, [items, cat]);

  const cats = ['all', ...Object.keys(LABEL).filter((c) => items.some((i) => i.cat === c))];
  const all = cat === 'all' ? items : items.filter((i) => i.cat === cat);
  // Fills whole rows: 3 columns on wide screens, 2 on phones and tablets.
  const FIRST = narrow ? 11 : 12;
  const shown = more ? all : all.slice(0, FIRST);

  return (
    <section className="band gal" id="gallery">
      <img className="gwm gwm-1" src="/redesign/mark-lg.webp" loading="lazy" alt="" aria-hidden="true" />
      <img className="gwm gwm-2" src="/redesign/mark-lg.webp" loading="lazy" alt="" aria-hidden="true" />
      <span className="gword" aria-hidden="true">ACTIVATED</span>
      <div className="wrap">
        <div className="ghead rv in">
          <span className="cap">On court · Behind the scenes · <b>The tribe</b></span>
          <h2>Gallery</h2>
          <p className="gsub">Moments from the court. Tennis, padel, pickleball and beach.</p>
        </div>
        <div className="gbar">
          <div className="tabs" role="tablist" aria-label="Gallery filter">
            {cats.map((c) => (
              <button key={c} type="button" role="tab" aria-selected={c === cat} onClick={() => { setCat(c); setMore(false); }}>
                {c === 'all' ? 'All' : LABEL[c]}
              </button>
            ))}
          </div>
          
        </div>
        <div className="ggrid" ref={grid}>
          {shown.map((i, n) => (
            <figure key={i.src} className={i.video ? 'gi v' : 'gi'}>
              {i.video ? (
                <video muted loop playsInline preload="none" data-poster={thumb(poster(i.src))} src={i.src} />
              ) : (
                <img src={thumb(i.src)} onError={fallback(i.src)} alt={`${LABEL[i.cat]} photo`} loading="lazy" decoding="async" />
              )}
              <span className="gnum" aria-hidden="true">{String(n + 1).padStart(2, '0')}/{String(all.length).padStart(2, '0')}</span>
              <figcaption className="cap">{LABEL[i.cat]}</figcaption>
            </figure>
          ))}
        </div>
        {all.length > FIRST && (
          <div className="gmore">
            <button type="button" className="btn ghost" onClick={() => setMore((m) => !m)} aria-expanded={more}>
              {more ? 'Show fewer' : `Show all ${all.length}`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
