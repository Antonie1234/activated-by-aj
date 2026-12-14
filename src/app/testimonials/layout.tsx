import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Client Reviews – Activated by AJ',
  description:
    'What players say about padel, tennis, pickleball, beach tennis and fitness coaching with AJ.',
  alternates: { canonical: '/testimonials' },
  openGraph: {
    images: [{ url: '/og-activated.png', width: 1200, height: 630, alt: 'Activated: tennis, padel, pickleball and web design, online worldwide' }],
    title: 'Client Reviews – Activated by AJ',
    description: 'What players say about padel, tennis, pickleball, beach tennis and fitness coaching with AJ.',
    url: '/testimonials',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
