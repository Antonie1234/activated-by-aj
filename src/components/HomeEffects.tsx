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

    // Every video autoplays, muted, with no play button. Play while on screen,
    // retry once data arrives, and on the first touch (iPhone Low Power Mode
    // blocks autoplay until the visitor touches the page).
    const vids = Array.from(document.querySelectorAll('.cx video')) as HTMLVideoElement[];
    const go = (v: HTMLVideoElement) => {
      v.muted = true;
      v.defaultMuted = true;
      v.setAttribute('muted', '');
      v.playsInline = true;
      v.removeAttribute('controls');
      v.setAttribute('disablepictureinpicture', '');
      v.setAttribute('disableremoteplayback', '');
      v.setAttribute('x-webkit-airplay', 'deny');
      v.controls = false;
      if (v.paused) v.play().then(() => v.classList.remove('ap-blocked')).catch(() => v.classList.add('ap-blocked'));
    };
    const seen = new IntersectionObserver(
      (es) => es.forEach((e) => {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting) go(v); else v.pause();
      }),
      { rootMargin: '200px' },
    );
    vids.forEach((v) => {
      go(v);
      v.addEventListener('loadeddata', () => go(v), { once: true });
      seen.observe(v);
    });
    const wake = () => vids.forEach((v) => {
      const r = v.getBoundingClientRect();
      if (r.bottom > -200 && r.top < window.innerHeight + 200) go(v);
    });
    window.addEventListener('touchstart', wake, { passive: true, once: true });
    window.addEventListener('click', wake, { once: true });

    // Cursor-follow 3D tilt on photo tiles and cards (desktop only).
    const tiltEls = Array.from(document.querySelectorAll('.cx [data-tilt], .cx .tc, .cx .gi')) as HTMLElement[];
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const onMove = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(800px) rotateY(${(x * 14).toFixed(2)}deg) rotateX(${(-y * 14).toFixed(2)}deg) scale(1.03)`;
    };
    const onLeave = (e: PointerEvent) => { (e.currentTarget as HTMLElement).style.transform = ''; };
    if (fine && !reduce) tiltEls.forEach((el) => { el.addEventListener('pointermove', onMove); el.addEventListener('pointerleave', onLeave); });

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
      tiltEls.forEach((el) => { el.removeEventListener('pointermove', onMove); el.removeEventListener('pointerleave', onLeave); });
      window.removeEventListener('touchstart', wake);
      window.removeEventListener('click', wake);
      seen.disconnect();
      if (raf) cancelAnimationFrame(raf);
      reveal?.disconnect();
      spy.disconnect();
      document.documentElement.classList.remove('cx-js');
    };
  }, []);

  return null;
}
