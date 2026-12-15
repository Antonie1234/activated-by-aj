'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** Every site video (except ones with controls, like the admin) plays by itself, muted, with no play or pause button. */
export default function AutoplayVideos() {
  const pathname = usePathname();
  useEffect(() => {
    const vids = (Array.from(document.querySelectorAll('video')) as HTMLVideoElement[]).filter((v) => !v.hasAttribute('controls'));
    // If the browser blocks autoplay (e.g. Low Power Mode), hide the video and
    // show its poster instead, so no play button ever appears. The first tap
    // or click anywhere starts it.
    const play = (v: HTMLVideoElement) => {
      v.play().then(() => {
        v.classList.remove('ap-blocked');
      }).catch(() => {
        v.classList.add('ap-blocked');
        const host = v.parentElement;
        const poster = v.getAttribute('poster') || v.dataset.poster;
        if (host && poster && !host.style.backgroundImage) {
          host.style.backgroundImage = `url(${poster})`;
          host.style.backgroundSize = 'cover';
          host.style.backgroundPosition = 'center';
        }
      });
    };
    // Below-the-fold videos carry data-poster so their stills don't compete
    // with the front video; the still is attached once the video is near.
    const wakePoster = (v: HTMLVideoElement) => {
      const dp = v.dataset.poster;
      if (dp && !v.getAttribute('poster')) v.setAttribute('poster', dp);
    };
    const go = (v: HTMLVideoElement) => {
      wakePoster(v);
      v.muted = true;
      v.defaultMuted = true;
      v.setAttribute('muted', '');
      v.setAttribute('playsinline', '');
      v.setAttribute('disablepictureinpicture', '');
      v.setAttribute('disableremoteplayback', '');
      v.setAttribute('x-webkit-airplay', 'deny');
      if (v.paused) play(v);
    };
    // Load and play only what is on or near the screen (fast first load);
    // pause what scrolls away. New videos (gallery "Show all") are picked up too.
    const near = (v: HTMLVideoElement) => {
      const r = v.getBoundingClientRect();
      return r.bottom > -300 && r.top < window.innerHeight + 300;
    };
    const io = 'IntersectionObserver' in window
      ? new IntersectionObserver((es) => es.forEach((e) => {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting) go(v); else if (!v.paused) v.pause();
        }), { rootMargin: '300px' })
      : undefined;
    const seen = new WeakSet<HTMLVideoElement>();
    const watch = (v: HTMLVideoElement) => {
      if (seen.has(v) || v.hasAttribute('controls')) return;
      seen.add(v);
      v.addEventListener('loadeddata', () => { if (near(v)) go(v); }, { once: true });
      if (io) io.observe(v); else go(v);
    };
    vids.forEach(watch);
    const mo = new MutationObserver(() => {
      (Array.from(document.querySelectorAll('video')) as HTMLVideoElement[]).forEach(watch);
    });
    mo.observe(document.body, { childList: true, subtree: true });
    const wake = () => (Array.from(document.querySelectorAll('video')) as HTMLVideoElement[])
      .filter((v) => !v.hasAttribute('controls') && near(v)).forEach(go);
    window.addEventListener('touchstart', wake, { passive: true, once: true });
    window.addEventListener('click', wake, { once: true });
    return () => {
      io?.disconnect();
      mo.disconnect();
      window.removeEventListener('touchstart', wake);
      window.removeEventListener('click', wake);
    };
  }, [pathname]);
  return null;
}
