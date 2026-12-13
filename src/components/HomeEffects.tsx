'use client';

import { useEffect } from 'react';

/** Scroll reveals and the active pill-nav link for the homepage. */
export default function HomeEffects() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.cx .rv'));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let reveal: IntersectionObserver | undefined;
    if ('IntersectionObserver' in window && !reduce) {
      document.documentElement.classList.add('cx-js');
      reveal = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add('in');
              reveal?.unobserve(e.target);
            }
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
      );
      els.forEach((el, i) => {
        if (el.closest('.hero')) el.style.transitionDelay = `${i * 0.12}s`;
        reveal?.observe(el);
      });
    }

    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.cx .pill .links a[href^="#"]'));
    const spy = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            links.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === `#${e.target.id}`));
          }
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    links.forEach((a) => {
      const sec = document.querySelector(a.getAttribute('href') ?? '');
      if (sec) spy.observe(sec);
    });

    // Archive strip: Previous / Next buttons and arrow keys.
    const strip = document.getElementById('strip');
    const step = (d: number) => {
      const f = strip?.querySelector('figure');
      if (strip && f) strip.scrollBy({ left: d * (f.offsetWidth + 16), behavior: 'smooth' });
    };
    const prev = () => step(-1);
    const next = () => step(1);
    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    document.getElementById('sprev')?.addEventListener('click', prev);
    document.getElementById('snext')?.addEventListener('click', next);
    strip?.addEventListener('keydown', key);

    // Background videos: make sure muted autoplay starts on mobile.
    document.querySelectorAll<HTMLVideoElement>('.cx video').forEach((v) => {
      v.muted = true;
      v.play().catch(() => {});
    });

    return () => {
      document.getElementById('sprev')?.removeEventListener('click', prev);
      document.getElementById('snext')?.removeEventListener('click', next);
      strip?.removeEventListener('keydown', key);
      reveal?.disconnect();
      spy.disconnect();
      document.documentElement.classList.remove('cx-js');
    };
  }, []);

  return null;
}
