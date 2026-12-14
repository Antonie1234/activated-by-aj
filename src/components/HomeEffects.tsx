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

    // Background videos: make sure muted autoplay starts on mobile.
    document.querySelectorAll<HTMLVideoElement>('.cx video').forEach((v) => {
      v.muted = true;
      v.play().catch(() => {});
    });

    // Web design mock: tilts flat as it scrolls into view.
    const mock = document.querySelector('.cx .mock') as HTMLElement | null;
    let raf = 0;
    const tilt = () => {
      raf = 0;
      if (!mock) return;
      const r = mock.getBoundingClientRect();
      const t = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight * 0.75)));
      mock.style.setProperty('--t', t.toFixed(3));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(tilt); };
    if (mock && !reduce) { tilt(); window.addEventListener('scroll', onScroll, { passive: true }); }

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
      reveal?.disconnect();
      spy.disconnect();
      document.documentElement.classList.remove('cx-js');
    };
  }, []);

  return null;
}
