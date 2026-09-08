import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
import PricingTable from '@/components/PricingTable';
import FeatureSection from '@/components/FeatureSection';
import CTABanner from '@/components/CTABanner';
import { ClipboardIcon, FileTextIcon, CloudIcon, ChatIcon } from '@/components/icons';

export const metadata: Metadata = pageMeta('Incorporation Pricing', 'Transparent pricing for company incorporation in the USA, UK, Singapore, and Hong Kong. Choose the plan that fits your needs.', '/incorporation/price');

export default function IncorporationPricingPage() {
  return (
    <>
      <section className="bg-beige-light py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Incorporation pricing
          </h1>
          <p className="text-lg text-muted">
            Transparent, all-inclusive packages to get your company up and running worldwide.
          </p>
        </div>
      </section>

      <PricingTable
        tiers={[
          {
            name: 'Essentials',
            price: '$300',
            description: 'Everything you need for a basic incorporation.',
            features: [
              'Government registration',
              'Company constitution',
              'First year registered address',
              'First year company secretary',
              'Digital document storage',
            ],
            cta: { label: 'Get Started', href: '#' },
          },
          {
            name: 'Standard',
            price: '$500',
            description: 'Our most popular package with banking support.',
            features: [
              'Everything in Essentials',
              'Bank account opening assistance',
              'Aspire business account setup',
              'Employment Pass guidance',
              'Priority support',
            ],
            cta: { label: 'Get Started', href: '#' },
            highlighted: true,
          },
          {
            name: 'Premium',
            price: '$900',
            description: 'For foreign entrepreneurs who need full support.',
            features: [
              'Everything in Standard',
              'Nominee director (1 year)',
              'Multiple bank account openings',
              'Tax advisory consultation',
              'Dedicated account manager',
            ],
            cta: { label: 'Get Started', href: '#' },
          },
        ]}
      />

      <FeatureSection
        headline="All plans include"
        background="beige"
        columns={4}
        features={[
          { title: 'Government Filing', description: 'We handle all government registrations and filings.', icon: <ClipboardIcon size={22} /> },
          { title: 'Constitution', description: 'Customised company constitution prepared for you.', icon: <FileTextIcon size={22} /> },
          { title: 'Digital Storage', description: 'Secure access to all your company documents online.', icon: <CloudIcon size={22} /> },
          { title: 'Expert Support', description: 'Chat, email and phone support from our team.', icon: <ChatIcon size={22} /> },
        ]}
      />

      <CTABanner
        headline="Not sure which plan is right?"
        description="Talk to our team and we'll help you find the best option for your business."
        primaryCTA={{ label: 'Get Started', href: '#' }}
        variant="dark"
      />
    </>
  );
}
