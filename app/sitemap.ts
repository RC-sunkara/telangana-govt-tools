import { MetadataRoute } from 'next';
import { TELANGANA_CALCULATOR_PAGES } from '@/data/telanganaPages';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://yourdomain.in';

  const calculatorEntries = TELANGANA_CALCULATOR_PAGES.map((page) => ({
    url: `${baseUrl}/calculators/${page.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    ...calculatorEntries,
  ];
}
