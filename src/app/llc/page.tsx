import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta } from '@/lib/meta';
import { STATES, FEES_CHECKED, FEES_CHECKED_ISO, usd } from '@/lib/states';
import { SITE_URL } from '@/lib/meta';
import JsonLd, { breadcrumbs, faqPage } from '@/components/JsonLd';
import CTABanner from '@/components/CTABanner';

export const metadata: Metadata = pageMeta(
  'LLC Cost by State (2026): Fees for All 50 States and DC',
  'LLC filing fees, annual report fees and due dates for all 50 states and DC, checked against official state sources, with a step-by-step guide for each.',
  '/llc',
);

const FAQS = [
  {
    q: 'Which state is cheapest to form an LLC in?',
    a: 'By state filing fee, Montana ($35), Kentucky ($40) and Arkansas ($45) are the lowest. Ongoing cost matters more: Arizona, Missouri, New Mexico and Ohio have no annual report fee at all. For most owners the right state is the one where the business actually operates, because operating elsewhere means registering there too.',
  },
  {
    q: 'Should a non-US founder form an LLC in Delaware or Wyoming?',
    a: 'If you have no US location, any state works. Wyoming has low fees ($100 to file, $60 minimum each year) and no state income tax. Delaware costs more ($110 to file plus a $400 annual LLC tax) and is mainly chosen when investors expect it. New Mexico has no annual report at all, so it costs the least to keep.',
  },
  {
    q: 'Do I need to live in the US to start an LLC?',
    a: 'No. Anyone can own a US LLC. You need a registered agent with a street address in the formation state, and an EIN from the IRS, which non-residents can get without a Social Security Number.',
  },
  {
    q: 'What else does an LLC cost after formation?',
    a: 'Expect a registered agent fee each year, the state annual or biennial report fee shown in the table, and any state tax. Foreign-owned single-member LLCs also file IRS Form 5472 with a pro forma Form 1120 in any year the LLC has a reportable transaction with its foreign owner (money put in, taken out or lent counts); the penalty for a missed form starts at $25,000.',
  },
];

export default function LlcHubPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: 'Home', path: '' }, { name: 'LLC by State', path: '/llc' }])} />
      <JsonLd data={faqPage(FAQS, `${SITE_URL}/llc#faq`)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          '@id': `${SITE_URL}/llc#webpage`,
          url: `${SITE_URL}/llc`,
          name: 'LLC cost by state',
          isPartOf: { '@id': `${SITE_URL}/#website` },
          dateModified: FEES_CHECKED_ISO,
          mainEntity: {
            '@type': 'ItemList',
            '@id': `${SITE_URL}/llc#states`,
            name: 'LLC formation guides by US state',
            numberOfItems: STATES.length,
            itemListElement: STATES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: `${SITE_URL}/llc/${s.slug}` })),
          },
        }}
      />

      <section className="bg-beige-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <nav aria-label="Breadcrumb" className="text-sm text-muted mb-6">
            <Link href="/" className="hover:text-accent">Home</Link> / <span>LLC by State</span>
          </nav>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight max-w-4xl">
            How to start an LLC in any US state: fees and filings compared
          </h1>
          <p className="mt-6 text-lg text-foreground max-w-3xl leading-relaxed">
            State filing fees run from $35 in Montana to $520 in Massachusetts, and yearly costs from $0 to over $800.
            Below is every state&apos;s formation fee, ongoing filing and due date, checked against official state
            sources in {FEES_CHECKED}. Pick a state for the full step-by-step guide.
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <caption className="sr-only">LLC fees by US state</caption>
            <thead>
              <tr className="border-b-2 border-beige-dark text-foreground">
                <th scope="col" className="py-3 pr-4">State</th>
                <th scope="col" className="py-3 pr-4">Filing fee</th>
                <th scope="col" className="py-3 pr-4">Ongoing state filing</th>
                <th scope="col" className="py-3 pr-4">How often</th>
                <th scope="col" className="py-3">Yearly state cost</th>
              </tr>
            </thead>
            <tbody>
              {STATES.map((s) => (
                <tr key={s.slug} className="border-b border-beige align-top">
                  <th scope="row" className="py-3 pr-4 font-semibold">
                    <Link href={`/llc/${s.slug}`} className="text-accent hover:underline">{s.name}</Link>
                  </th>
                  <td className="py-3 pr-4 text-foreground">{s.filing}</td>
                  <td className="py-3 pr-4 text-muted">{s.report}</td>
                  <td className="py-3 pr-4 text-muted">{s.cadence}</td>
                  <td className="py-3 text-muted">{s.yearlyUsd == null ? 'Check state' : s.yearlyUsd === 0 ? 'None' : `About ${usd(s.yearlyUsd)}`}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-6 text-xs text-muted">
            State fees only; our service fees are on the <Link href="/incorporation/price" className="underline">pricing page</Link>.
            Fees change, so each state page links to its official source.
          </p>
        </div>
      </section>

      <section className="pb-12 md:pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-4">Which state should you choose?</h2>
          <p className="text-muted leading-relaxed mb-4">
            If your business has an office, staff or customers it serves in person in one state, form there: operating in a state
            means registering there anyway, and forming elsewhere adds a second set of fees. If you have no US location, these are the usual choices:
          </p>
          <ul className="space-y-3 list-disc pl-5 text-muted leading-relaxed">
            <li><Link href="/llc/wyoming" className="text-accent underline">Wyoming</Link>: $100 to form, $60 minimum a year, no state income tax, owners not on the public record.</li>
            <li><Link href="/llc/new-mexico" className="text-accent underline">New Mexico</Link>: $50 to form and no annual report, the cheapest to keep.</li>
            <li><Link href="/llc/delaware" className="text-accent underline">Delaware</Link>: $110 to form and a $400 annual tax; mainly chosen when investors expect it.</li>
            <li>Full walkthrough: <Link href="/us-llc-for-non-residents" className="text-accent underline">US LLC for non-residents</Link>, and for Indian founders, <Link href="/us-llc-from-india" className="text-accent underline">US LLC from India</Link>.</li>
            <li><Link href="/llc/texas" className="text-accent underline">Texas</Link> and <Link href="/llc/florida" className="text-accent underline">Florida</Link>: no state personal income tax and large markets, if you plan to operate there.</li>
          </ul>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-beige">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8">Frequently asked questions</h2>
          {FAQS.map((f) => (
            <details key={f.q} className="bg-white rounded-xl p-5 mb-3">
              <summary className="font-semibold text-foreground cursor-pointer">{f.q}</summary>
              <p className="mt-3 text-muted leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <CTABanner
        headline="Want us to form your LLC?"
        description="We file your Articles, get your EIN and keep your annual filings on time, from anywhere in the world."
        primaryCTA={{ label: 'Talk to us', href: '/contact' }}
        secondaryCTA={{ label: 'See pricing', href: '/incorporation/price' }}
        variant="dark"
      />
    </>
  );
}
