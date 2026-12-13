/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';

const LINKS = [
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/web-design', label: 'Web design' },
  { href: '/testimonials', label: 'Reviews' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy-policy', label: 'Privacy policy' },
  { href: '/terms-of-service', label: 'Terms' },
];

export default function SiteFooter() {
  return (
    <div className="cx cx-chrome">
      <footer>
        <img src="/redesign/logo.png" alt="Activated by AJ logo" width={120} style={{ height: 'auto' }} />
        <nav aria-label="Footer">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
          <a href="https://www.instagram.com/activatedbyaj_" target="_blank" rel="noopener noreferrer">Instagram</a>
        </nav>
        <span>Online across South Africa</span>
      </footer>
    </div>
  );
}
