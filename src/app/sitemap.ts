import type { MetadataRoute } from 'next';
import { STATES, isIndexed } from '@/lib/states';

export const dynamic = 'force-static';

const baseUrl = 'https://statewisepro.com';
// Update when page content actually changes; build time is not a content date.
const lastModified = new Date('2026-09-07');

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/incorporation`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/incorporation/for-foreigners`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/incorporation/price`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/accounting`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/accounting/price`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/secretary`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    { url: `${baseUrl}/llc`, lastModified: new Date('2026-12-02'), changeFrequency: 'monthly', priority: 0.9 },
    ...STATES.filter(isIndexed).map((s) => ({
      url: `${baseUrl}/llc/${s.slug}`,
      lastModified: new Date('2026-12-02'),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
    { url: `${baseUrl}/privacy`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    {
      url: `${baseUrl}/contact`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];
}
