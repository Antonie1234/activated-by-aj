/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';

const QUICK = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/faq', label: 'FAQ' },
  { href: '/investor-pathway', label: 'Investor pathway' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/testimonials', label: 'Reviews' },
  { href: '/contact', label: "Let's activate" },
];

const SERVICES = [
  { href: '/services#tennis', label: 'Tennis coaching' },
  { href: '/services#padel', label: 'Padel & pickleball' },
  { href: '/services#fitness', label: 'Fitness & conditioning' },
  { href: '/services#movement', label: 'Movement & beach sports' },
  { href: '/services#programs', label: 'Programs & plans' },
  { href: '/web-design', label: 'Web design' },
];

/** Full site footer, same links as the original site, in the redesign style. */
export default function SiteFooter() {
  return (
    <div className="cx cx-chrome">
      <footer className="ft">
        <div className="ft-top">
          <div className="ft-brand">
            <img src="/redesign/logo.webp" alt="Activated by AJ logo" width={140} height={136} loading="lazy" decoding="async" style={{ height: 'auto' }} />
            <p>Your vibe activates your tribe. Coaching, padel venues and websites, all online.</p>
          </div>
          <div>
            <h4>Quick links</h4>
            {QUICK.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
          </div>
          <div>
            <h4>Our services</h4>
            {SERVICES.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
          </div>
          <div>
            <h4>Get in touch</h4>
            <a href="https://wa.me/27713325218" target="_blank" rel="noopener noreferrer">WhatsApp AJ</a>
            <a href="mailto:activatedbookingsbyaj@gmail.com">activatedbookingsbyaj@gmail.com</a>
            <a href="https://www.instagram.com/activatedbyaj_" target="_blank" rel="noopener noreferrer">@activatedbyaj_</a>
          </div>
        </div>
        <div className="ft-bot">
          <span>© 2026 Activated. All rights reserved.</span>
          <span className="ft-legal">
            <Link href="/reviews">Leave a review</Link>
            <Link href="/privacy-policy">Privacy policy</Link>
            <Link href="/terms-of-service">Terms of service</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
