// Escapes "<" so a value can never close the <script> tag early.
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

export const breadcrumbs = (items: { name: string; path: string }[], id?: string) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  ...(id && { '@id': id }),
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `https://statewisepro.com${it.path}`,
  })),
});

export const faqPage = (faqs: { q: string; a: string }[], id?: string) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  ...(id && { '@id': id }),
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});
