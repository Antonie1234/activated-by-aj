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
        const poster = v.getAttribute('poster');
        if (host && poster && !host.style.backgroundImage) {
          host.style.backgroundImage = `url(${poster})`;
          host.style.backgroundSize = 'cover';
          host.style.backgroundPosition = 'center';
        }
      });
    };
    const go = (v: HTMLVideoElement) => {
      v.muted = true;
      v.defaultMuted = true;
      v.setAttribute('muted', '');
      v.setAttribute('playsinline', '');
      v.setAttribute('disablepictureinpicture', '');
      v.setAttribute('disableremoteplayback', '');
      v.setAttribute('x-webkit-airplay', 'deny');
      if (v.paused) play(v);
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
