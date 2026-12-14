import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Book a Session or Enquire – Activated by AJ',
  description:
    'Book coaching or make a confidential investor enquiry. AJ replies within 24 hours.',
  alternates: { canonical: '/contact' },
  openGraph: {
    images: [{ url: '/og-activated.png', width: 1200, height: 630, alt: 'Activated: tennis, padel, pickleball and web design, online worldwide' }],
    title: 'Book a Session or Enquire – Activated by AJ',
    description: 'Book coaching or make a confidential investor enquiry. AJ replies within 24 hours.',
    url: '/contact',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
