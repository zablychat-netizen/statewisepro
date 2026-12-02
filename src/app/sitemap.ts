import type { MetadataRoute } from 'next';
import { STATES, isIndexed, FEES_CHECKED_ISO } from '@/lib/states';

export const dynamic = 'force-static';

const baseUrl = 'https://statewisepro.com';

// lastmod = the date the page's own content last changed (not the build date). Update it when you edit a page.
const PAGES: [path: string, lastmod: string][] = [
  ['', '2026-12-02'],
  ['/about', '2026-12-02'],
  ['/incorporation', '2026-12-02'],
  ['/incorporation/for-foreigners', '2026-12-02'],
  ['/incorporation/price', '2026-09-07'],
  ['/accounting', '2026-12-02'],
  ['/accounting/price', '2026-09-07'],
  ['/secretary', '2026-12-02'],
  ['/contact', '2026-09-07'],
  ['/privacy', '2026-09-07'],
  ['/terms', '2026-09-07'],
  ['/llc', FEES_CHECKED_ISO],
  ['/us-llc-for-non-residents', '2026-12-02'],
  ['/us-llc-from-india', '2026-12-02'],
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...PAGES.map(([path, lastmod]) => ({ url: `${baseUrl}${path}`, lastModified: new Date(lastmod) })),
    ...STATES.filter(isIndexed).map((s) => ({ url: `${baseUrl}/llc/${s.slug}`, lastModified: new Date(FEES_CHECKED_ISO) })),
  ];
}
