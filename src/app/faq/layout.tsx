import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Coaching FAQ – Activated by AJ',
  description:
    'How online coaching works, booking, cancellations, levels and what to bring.',
  alternates: { canonical: '/faq' },
  openGraph: {
    images: [{ url: '/og-activated.png', width: 1200, height: 630, alt: 'Activated: tennis, padel, pickleball and web design, online worldwide' }],
    title: 'Coaching FAQ – Activated by AJ',
    description: 'How online coaching works, booking, cancellations, levels and what to bring.',
    url: '/faq',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
