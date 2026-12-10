import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Coaching FAQ – Activated by AJ',
  description:
    'Where sessions run, how booking works, cancellations, levels and what to bring.',
  alternates: { canonical: '/faq' },
  openGraph: {
    title: 'Coaching FAQ – Activated by AJ',
    description: 'Where sessions run, how booking works, cancellations, levels and what to bring.',
    url: '/faq',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
