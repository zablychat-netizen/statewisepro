import type { Metadata } from 'next';
import { pageMeta, SITE_URL } from '@/lib/meta';
import JsonLd, { breadcrumbs } from '@/components/JsonLd';
import Hero from '@/components/Hero';
import FeatureSection from '@/components/FeatureSection';
import TestimonialSection from '@/components/TestimonialSection';
import CTABanner from '@/components/CTABanner';
import { BookOpenIcon, ReceiptIcon, ChartBarIcon, MoneyIcon, BankIcon, TrendUpIcon } from '@/components/icons';

export const metadata: Metadata = pageMeta('Accounting Services', 'Expert accounting, tax filing, and bookkeeping services for businesses worldwide. Unlimited bookkeeping with smart software.', '/accounting');

export default function AccountingPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${SITE_URL}/accounting#service`,
          name: 'Accounting, bookkeeping and tax filing',
          serviceType: 'Accounting',
          url: `${SITE_URL}/accounting`,
          provider: { '@id': `${SITE_URL}/#organization` },
          areaServed: ['United States', 'United Kingdom', 'Singapore', 'Hong Kong'].map((name) => ({ '@type': 'Country', name })),
        }}
      />
      <JsonLd data={breadcrumbs([{ name: 'Home', path: '' }, { name: 'Accounting', path: '/accounting' }], `${SITE_URL}/accounting#breadcrumb`)} />
      <Hero
        headline="Expert accounting services"
        highlightedText="for your business"
        description="From bookkeeping to tax filing, our team of qualified accountants and smart software keep your finances in order. Focus on growing your business while we handle the numbers."
        primaryCTA={{ label: 'Get Started', href: '/contact' }}
        secondaryCTA={{ label: 'See Pricing', href: '/accounting/price' }}
      />

      <FeatureSection
        headline="What's included"
        description="Comprehensive accounting services tailored for your business."
        features={[
          {
            title: 'Unlimited Bookkeeping',
            description: 'We handle all your daily bookkeeping entries with no transaction limits.',
            icon: <BookOpenIcon size={22} />,
          },
          {
            title: 'Tax Filing',
            description: 'Annual tax computation and filing handled by our expert team.',
            icon: <ReceiptIcon size={22} />,
          },
          {
            title: 'Financial Statements',
            description: 'Unaudited financial statements prepared in compliance with local standards.',
            icon: <ChartBarIcon size={22} />,
          },
          {
            title: 'Sales Tax Filing',
            description: 'We handle GST/VAT registration and periodic filing when applicable.',
            icon: <MoneyIcon size={22} />,
          },
          {
            title: 'Bank Reconciliation',
            description: 'Automatic bank feed integration and monthly reconciliation.',
            icon: <BankIcon size={22} />,
          },
          {
            title: 'Management Reports',
            description: 'Monthly or quarterly management reports with insights for your business.',
            icon: <TrendUpIcon size={22} />,
          },
        ]}
      />

      <section className="py-16 md:py-24 bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
            How StateWisePro accounting works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Connect your bank',
                description: 'Link your bank account and we automatically import all transactions.',
              },
              {
                step: '2',
                title: 'We handle the books',
                description: 'Our accountants categorise, reconcile, and maintain your books every month.',
              },
              {
                step: '3',
                title: 'Stay compliant',
                description: 'We prepare and file all required reports with the relevant authorities on time.',
              },
            ].map((item) => (
              <div key={item.step} className="bg-white rounded-2xl p-8 text-center">
                <div className="w-14 h-14 bg-accent text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialSection />

      <CTABanner
        headline="Switch your accounting to StateWisePro"
        description="Businesses across four countries trust StateWisePro with their accounting and compliance."
      />
    </>
  );
}
