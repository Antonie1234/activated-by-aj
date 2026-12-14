'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** Every site video (except ones with controls, like the admin) plays by itself, muted, with no play or pause button. */
export default function AutoplayVideos() {
  const pathname = usePathname();
  useEffect(() => {
    const vids = (Array.from(document.querySelectorAll('video')) as HTMLVideoElement[]).filter((v) => !v.hasAttribute('controls'));
    const go = (v: HTMLVideoElement) => {
      v.muted = true;
      v.defaultMuted = true;
      v.setAttribute('muted', '');
      v.setAttribute('playsinline', '');
      v.setAttribute('disablepictureinpicture', '');
      v.setAttribute('disableremoteplayback', '');
      v.setAttribute('x-webkit-airplay', 'deny');
      if (v.paused) v.play().catch(() => {});
    };
    vids.forEach((v) => {
      go(v);
      v.addEventListener('loadeddata', () => go(v), { once: true });
    });
    const wake = () => vids.forEach(go);
    window.addEventListener('touchstart', wake, { passive: true, once: true });
    window.addEventListener('click', wake, { once: true });
    return () => {
      window.removeEventListener('touchstart', wake);
      window.removeEventListener('click', wake);
    };
  }, [pathname]);
  return null;
}
