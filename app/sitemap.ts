import type { MetadataRoute } from 'next';
import { ALL_IFMS_TUTORIALS } from '@/data/ifmsTutorials';

export const dynamic = 'force-static';

const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://tgdesk.in').replace(/\/$/, '');

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${BASE_URL}/salary-calculator`, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${BASE_URL}/income-tax-calculator`, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${BASE_URL}/pension-calculator`, changeFrequency: 'monthly', priority: 0.95 },
    { url: `${BASE_URL}/nehs-guide`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/leave-applications`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/departmental-tests`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/guides`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/go-hub`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/bill-objections`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/pay-fixation`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/portals`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/url-check`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/go-verify`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE_URL}/helplines`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE_URL}/sources`, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE_URL}/typing-master`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${BASE_URL}/about`, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${BASE_URL}/contact`, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${BASE_URL}/privacy-policy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/terms`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/disclaimer`, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const tutorialRoutes: MetadataRoute.Sitemap = ALL_IFMS_TUTORIALS.map((t) => ({
    url: `${BASE_URL}/tutorials/${t.slug}`,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...tutorialRoutes];
}
