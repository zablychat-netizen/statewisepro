import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

// AI search and answer crawlers are named so the intent survives later edits.
const AI_BOTS = [
  'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: AI_BOTS, allow: '/' },
      { userAgent: '*', allow: '/' },
    ],
    sitemap: 'https://statewisepro.com/sitemap.xml',
  };
}
