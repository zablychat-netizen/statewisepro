import type { Metadata } from 'next';
import { pageMeta, SITE_URL } from '@/lib/meta';
import JsonLd, { breadcrumbs, faqPage } from '@/components/JsonLd';
import Link from 'next/link';

const FAQS = [
  {
    q: 'Can a non-resident own 100% of a US company?',
    a: 'Yes. A US LLC or C corporation can be fully foreign-owned. The only local requirement is a registered agent in the state where the company is formed.',
  },
  {
    q: 'Do I need a local director?',
    a: 'No. US LLCs and corporations do not need a manager or director who lives in the US.',
  },
  {
    q: 'Do I need an SSN or ITIN to form a US company?',
    a: 'No. A US LLC or corporation can be formed without one, and the IRS issues an EIN to owners without an SSN when Form SS-4 is filed by fax, mail or phone.',
  },
  {
    q: 'Which US state should a non-resident choose?',
    a: 'If you have no US location, Wyoming, New Mexico and Delaware are the usual choices. Our state-by-state guide compares filing fees, yearly costs and due dates for every state.',
  },
];
import Hero from '@/components/Hero';
import FeatureSection from '@/components/FeatureSection';
import CTABanner from '@/components/CTABanner';
import { CoinIcon, UserIcon, GlobeIcon, ScaleIcon, MapIcon, BankIcon } from '@/components/icons';

export const metadata: Metadata = pageMeta('US Incorporation for Foreigners', 'Incorporate your company in the USA as a foreigner. 100% foreign ownership, no US-resident director and no SSN needed.', '/incorporation/for-foreigners');

export default function ForeignerIncorporationPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${SITE_URL}/incorporation/for-foreigners#service`,
          name: 'Company incorporation for non-residents',
          serviceType: 'Incorporation',
          url: `${SITE_URL}/incorporation/for-foreigners`,
          provider: { '@id': `${SITE_URL}/#organization` },
          areaServed: { '@type': 'Country', name: 'United States' },
        }}
      />
      <JsonLd data={breadcrumbs([{ name: 'Home', path: '' }, { name: 'Incorporation', path: '/incorporation' }, { name: 'For foreigners', path: '/incorporation/for-foreigners' }], `${SITE_URL}/incorporation/for-foreigners#breadcrumb`)} />
      <Hero
        headline="Start a company in the USA"
        highlightedText="from anywhere in the world"
        description="You don't need to live in the US to register a company there. We provide a registered address and handle your compliance remotely."
        primaryCTA={{ label: 'Get Started', href: '/contact' }}
        secondaryCTA={{ label: 'See Pricing', href: '/incorporation/price' }}
      />

      <FeatureSection
        headline="Why incorporate with StateWisePro?"
        description="Form and run a US company without living there."
        features={[
          {
            title: 'Flat Federal Corporate Tax',
            description: 'US corporations pay a flat 21% federal income tax rate. LLCs are usually taxed through their owners instead.',
            icon: <CoinIcon size={22} />,
          },
          {
            title: 'No Local Director Needed',
            description: 'US companies do not need a director or manager who lives in the US.',
            icon: <UserIcon size={22} />,
          },
          {
            title: '100% Foreign Ownership',
            description: 'Foreign entrepreneurs can own 100% of a US LLC or C corporation.',
            icon: <GlobeIcon size={22} />,
          },
          {
            title: 'Strong Legal Framework',
            description: 'The US has a robust legal system with strong intellectual property protection.',
            icon: <ScaleIcon size={22} />,
          },
          {
            title: 'US Market Access',
            description: 'Sell to US customers and work with US suppliers through a US company.',
            icon: <MapIcon size={22} />,
          },
          {
            title: 'Easy Banking',
            description: 'We help you open a US business bank account with our partner banks.',
            icon: <BankIcon size={22} />,
          },
        ]}
      />

      <section className="py-16 md:py-24 bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-4">
            What you&apos;ll need
          </h2>
          <p className="text-lg text-muted text-center mb-12 max-w-2xl mx-auto">
            Here&apos;s what we need from you to get started with your incorporation.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              'Copy of passport (all directors and shareholders)',
              'Proof of residential address (utility bill or bank statement)',
              'Brief description of your business activities',
              'Preferred company name (we\'ll check availability)',
              'Ownership details (who owns what share)',
              'Signed consent forms (we prepare these for you)',
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 bg-white rounded-xl p-5">
                <svg className="w-6 h-6 text-green flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <JsonLd data={faqPage(FAQS, `${SITE_URL}/incorporation/for-foreigners#faq`)} />
      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-10">Questions from founders abroad</h2>
          {FAQS.map((f) => (
            <details key={f.q} className="bg-beige rounded-xl p-5 mb-3">
              <summary className="font-semibold text-foreground cursor-pointer">{f.q}</summary>
              <p className="mt-3 text-muted leading-relaxed">{f.a}</p>
            </details>
          ))}
          <p className="mt-6 text-center text-muted">
            Choosing a state? Compare fees in every state in our <Link href="/llc" className="text-accent underline">LLC guide by state</Link>.
          </p>
        </div>
      </section>

      <CTABanner
        headline="Ready to incorporate from abroad?"
        description="Our team specialises in helping foreign entrepreneurs set up companies in the USA."
        variant="dark"
      />
    </>
  );
}
