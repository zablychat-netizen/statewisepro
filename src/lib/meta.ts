import type { Metadata } from 'next';

export const SITE_URL = 'https://statewisepro.com';
const OG_IMAGE = { url: '/images/hero-illustration.png', width: 1024, height: 1024, alt: 'StateWisePro' };

// One call per page: canonical + Open Graph + Twitter all derived from the same title/description/path.
export function pageMeta(title: string, description: string, path = ''): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    // Google cuts titles near 60 characters: drop the ' | StateWisePro' suffix when it would not fit.
    title: path && title.length <= 45 ? title : { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', locale: 'en_US', siteName: 'StateWisePro', url, title, description, images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title, description, images: [OG_IMAGE.url] },
  };
}
