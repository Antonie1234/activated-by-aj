import type { MetadataRoute } from 'next';

const SITE_URL = 'https://activatedbyaj.co.za';

// Public pages only. Admin, API and the unlinked /apparel page are left out.
const routes: { path: string; priority: number; changeFrequency: 'weekly' | 'monthly' | 'yearly' }[] = [
  { path: '',                  priority: 1.0, changeFrequency: 'weekly' },
  { path: '/services',         priority: 0.9, changeFrequency: 'monthly' },
  { path: '/investor-pathway', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/about',            priority: 0.8, changeFrequency: 'monthly' },
  { path: '/pricing',          priority: 0.8, changeFrequency: 'monthly' },
  { path: '/testimonials',     priority: 0.7, changeFrequency: 'weekly' },
  { path: '/contact',          priority: 0.7, changeFrequency: 'yearly' },
  { path: '/faq',              priority: 0.6, changeFrequency: 'monthly' },
  { path: '/web-design',       priority: 0.5, changeFrequency: 'monthly' },
  { path: '/privacy-policy',   priority: 0.2, changeFrequency: 'yearly' },
  { path: '/terms-of-service', priority: 0.2, changeFrequency: 'yearly' },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
