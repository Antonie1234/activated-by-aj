'use client';
/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LINKS = [
  { section: 'padel', label: 'Padel' },
  { section: 'pickleball', label: 'Pickleball' },
  { section: 'coaching', label: 'Coaching' },
  { section: 'web', label: 'Web design', page: '/web-design' },
  { section: 'reviews', label: 'Reviews', page: '/testimonials' },
  { section: 'partners', label: 'Partners' },
];

/** Floating pill nav used on every public page. On the homepage links jump to sections. */
export default function PillNav() {
  const pathname = usePathname() ?? '';
  const home = pathname === '/';
  return (
    <div className="cx cx-chrome">
      <nav className="pill" aria-label="Main">
        <Link className="logo" href="/">
          <img src="/redesign/mark.png" alt="" width={26} height={26} />
          Activated
        </Link>
        <div className="links">
          {LINKS.map((l) => {
            const href = home ? `#${l.section}` : l.page ?? `/#${l.section}`;
            const on = !home && l.page === pathname;
            return (
              <a key={l.section} href={href} className={on ? 'on' : undefined}>{l.label}</a>
            );
          })}
          <Link href="/about" className={pathname === '/about' ? 'on' : undefined}>About</Link>
        </div>
        <Link className="cta" href="/contact">Let&apos;s talk</Link>
      </nav>
    </div>
  );
}
