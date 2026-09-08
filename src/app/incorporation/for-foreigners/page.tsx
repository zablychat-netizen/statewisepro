import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
import Hero from '@/components/Hero';
import FeatureSection from '@/components/FeatureSection';
import CTABanner from '@/components/CTABanner';
import { CoinIcon, UserIcon, GlobeIcon, ScaleIcon, MapIcon, BankIcon } from '@/components/icons';

export const metadata: Metadata = pageMeta('International Incorporation for Foreigners', 'Incorporate your company in the USA, UK, Singapore, or Hong Kong as a foreigner. No local director needed with our nominee director service.', '/incorporation/for-foreigners');

export default function ForeignerIncorporationPage() {
  return (
    <>
      <Hero
        headline="Start a company in Singapore, USA, UK, or Hong Kong"
        highlightedText="from anywhere in the world"
        description="You don't need to be local to register a company. We provide nominee directors, registered addresses, and handle all compliance remotely across all four jurisdictions."
        primaryCTA={{ label: 'Get Started', href: '#' }}
        secondaryCTA={{ label: 'See Pricing', href: '/incorporation/price' }}
      />

      <FeatureSection
        headline="Why incorporate with StateWisePro?"
        description="We operate in four of the world's best jurisdictions for doing business."
        features={[
          {
            title: 'Competitive Tax Rates',
            description: 'Enjoy competitive corporate tax rates across all jurisdictions with various exemptions for new companies.',
            icon: <CoinIcon size={22} />,
          },
          {
            title: 'No Local Director Needed',
            description: 'Use our nominee director service — no need to find a local director yourself.',
            icon: <UserIcon size={22} />,
          },
          {
            title: '100% Foreign Ownership',
            description: 'Foreign entrepreneurs can own 100% of their company in all our supported jurisdictions.',
            icon: <GlobeIcon size={22} />,
          },
          {
            title: 'Strong Legal Frameworks',
            description: 'All four jurisdictions have robust legal systems with strong intellectual property protection.',
            icon: <ScaleIcon size={22} />,
          },
          {
            title: 'Global Market Access',
            description: 'Access markets in Asia, Europe, the Americas, and the Middle East from strategic business hubs.',
            icon: <MapIcon size={22} />,
          },
          {
            title: 'Easy Banking',
            description: 'Open a multi-currency corporate bank account with our partner banks.',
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
              'Share capital structure details',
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

      <CTABanner
        headline="Ready to incorporate from abroad?"
        description="Our team specialises in helping foreign entrepreneurs set up companies in Singapore, USA, UK, and Hong Kong."
        variant="dark"
      />
    </>
  );
}
