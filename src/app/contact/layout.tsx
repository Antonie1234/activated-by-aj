import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Book a Session or Enquire – Activated by AJ',
  description:
    'Book coaching or make a confidential investor enquiry. AJ replies within 24 hours.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Book a Session or Enquire – Activated by AJ',
    description: 'Book coaching or make a confidential investor enquiry. AJ replies within 24 hours.',
    url: '/contact',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
