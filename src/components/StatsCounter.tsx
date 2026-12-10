'use client';

import { useEffect, useRef, useState } from 'react';

const stats = [
  { prefix: '',     value: 10,  suffix: '+', label: 'Years Coaching' },
  { prefix: '',     value: 4,   suffix: '',  label: 'Sports Qualified' },
  { prefix: 'ITF ', value: 800, suffix: '',  label: 'Former World Ranking' },
  { prefix: '',     value: 4,   suffix: '',  label: 'Countries Coached' },
];

// 'static'  = real numbers (server render, no-JS visitors, Google, link previews,
//             or the section was already on screen when the page loaded)
// 'waiting' = section is below the fold: hold at 0 until it scrolls into view
// 'run'     = count up from 0 to the real number
type Phase = 'static' | 'waiting' | 'run';

function useCountUp(target: number, duration = 1400, phase: Phase = 'static') {
  const [count, setCount] = useState(target);

  useEffect(() => {
    if (phase === 'waiting') { setCount(0); return; }
    if (phase !== 'run') return;
    let rafId: number;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) rafId = requestAnimationFrame(step);
      else setCount(target);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [phase, target, duration]);

  return count;
}

function StatItem({ prefix, value, suffix, label, phase }: {
  prefix: string; value: number; suffix: string; label: string; phase: Phase;
}) {
  const count = useCountUp(value, 1400, phase);
  return (
    <div className="flex flex-col items-center text-center px-4">
      <span
        className="text-5xl sm:text-6xl font-black leading-none mb-2 tabular-nums"
        style={{ color: '#ffffff', letterSpacing: '-0.03em' }}
      >
        {prefix}{count}{suffix}
      </span>
      <span
        className="text-xs font-bold uppercase tracking-widest"
        style={{ color: '#E8F4FD', opacity: 0.75 }}
      >
        {label}
      </span>
    </div>
  );
}

export default function StatsCounter() {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>('static');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Already visible on load: keep the real numbers, no animation.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return;
    setPhase('waiting');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase('run');
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="section-padding"
      style={{ background: '#0D1B2A' }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6" data-animate="fade-up">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-4">
          {stats.map((s) => (
            <StatItem key={s.label} {...s} phase={phase} />
          ))}
        </div>
      </div>
    </section>
  );
}
