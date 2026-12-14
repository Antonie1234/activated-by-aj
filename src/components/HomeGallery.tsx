'use client';
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from 'react';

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
  const shown = cat === 'all' ? items : items.filter((i) => i.cat === cat);

  return (
    <section className="band gal" id="gallery">
      <div className="wrap">
        <div className="head rv in">
          <h2>Gallery</h2>
          <div className="tabs" role="tablist" aria-label="Gallery filter">
            {cats.map((c) => (
              <button key={c} type="button" role="tab" aria-selected={c === cat} onClick={() => setCat(c)}>
                {c === 'all' ? 'All' : LABEL[c]}
              </button>
            ))}
          </div>
        </div>
        <div className="ggrid" ref={grid}>
          {shown.map((i) => (
            <figure key={i.src} className="gi">
              {i.video ? (
                <video muted loop playsInline preload="none" poster={poster(i.src)} src={i.src} />
              ) : (
                <img src={i.src} alt={`${LABEL[i.cat]} photo`} loading="lazy" />
              )}
              <figcaption className="cap">{LABEL[i.cat]}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
