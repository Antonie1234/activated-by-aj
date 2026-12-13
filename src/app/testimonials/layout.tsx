import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Client Reviews – Activated by AJ, Johannesburg',
  description:
    'What players say about padel, tennis, pickleball, beach tennis and fitness coaching with AJ.',
  alternates: { canonical: '/testimonials' },
  openGraph: {
    title: 'Client Reviews – Activated by AJ, Johannesburg',
    description: 'What players say about padel, tennis, pickleball, beach tennis and fitness coaching with AJ.',
    url: '/testimonials',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
