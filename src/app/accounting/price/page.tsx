import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
import PricingTable from '@/components/PricingTable';
import FeatureSection from '@/components/FeatureSection';
import CTABanner from '@/components/CTABanner';
import { LaptopIcon, LinkIcon, ShieldCheckIcon, UsersIcon } from '@/components/icons';

export const metadata: Metadata = pageMeta('Accounting Pricing', 'Transparent monthly pricing for bookkeeping, tax filing and financial statements. Plans in USD from $200/month with no hidden fees.', '/accounting/price');

export default function AccountingPricingPage() {
  return (
    <>
      <section className="bg-beige-light py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Accounting pricing
          </h1>
          <p className="text-lg text-muted">
            Simple monthly plans. No hidden fees. Cancel anytime.
          </p>
        </div>
      </section>

      <PricingTable
        tiers={[
          {
            name: 'Starter',
            price: '$200',
            period: 'month',
            description: 'For small businesses with straightforward accounting needs.',
            features: [
              'Up to 30 transactions/month',
              'Annual financial statements',
              'Corporate tax filing',
              'Basic bookkeeping',
              'Email support',
            ],
            cta: { label: 'Get Started', href: '#' },
          },
          {
            name: 'Growth',
            price: '$400',
            period: 'month',
            description: 'For growing businesses that need comprehensive accounting.',
            features: [
              'Unlimited transactions',
              'Monthly financial statements',
              'Corporate tax filing',
              'Unlimited bookkeeping',
              'GST filing',
              'Priority support',
            ],
            cta: { label: 'Get Started', href: '#' },
            highlighted: true,
          },
          {
            name: 'Enterprise',
            price: 'Custom',
            description: 'For established businesses with complex requirements.',
            features: [
              'Everything in Growth',
              'Dedicated accountant',
              'Management reports',
              'Multi-entity consolidation',
              'Tax advisory',
              'Custom integrations',
            ],
            cta: { label: 'Contact Us', href: '/contact' },
          },
        ]}
      />

      <FeatureSection
        headline="All plans include"
        background="beige"
        columns={4}
        features={[
          { title: 'Smart Software', description: 'Access your financial data anytime, anywhere.', icon: <LaptopIcon size={22} /> },
          { title: 'Bank Integration', description: 'Automatic bank feed imports and reconciliation.', icon: <LinkIcon size={22} /> },
          { title: 'Compliance', description: 'All regulatory filings handled by our team.', icon: <ShieldCheckIcon size={22} /> },
          { title: 'Expert Team', description: 'Qualified accountants managing your books.', icon: <UsersIcon size={22} /> },
        ]}
      />

      <CTABanner
        headline="Start with a free consultation"
        description="Not sure which plan is right for your business? Talk to our team."
        primaryCTA={{ label: 'Get Started', href: '#' }}
        variant="accent"
      />
    </>
  );
}
