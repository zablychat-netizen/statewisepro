import type { Metadata } from 'next';
import { pageMeta, SITE_URL } from '@/lib/meta';
import JsonLd, { breadcrumbs } from '@/components/JsonLd';
import Hero from '@/components/Hero';
import FeatureSection from '@/components/FeatureSection';
import TestimonialSection from '@/components/TestimonialSection';
import CTABanner from '@/components/CTABanner';
import { FormIcon, MapPinIcon, BankIcon, ShieldCheckIcon, TieIcon, ChatIcon } from '@/components/icons';

export const metadata: Metadata = pageMeta('Company Incorporation | USA, UK, Singapore & Hong Kong', 'Register your company online in Singapore, USA, UK, or Hong Kong. Fast, easy incorporation with registered address and bank account from day one.', '/incorporation');

export default function IncorporationPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${SITE_URL}/incorporation#service`,
          name: 'Company incorporation',
          serviceType: 'Incorporation',
          url: `${SITE_URL}/incorporation`,
          provider: { '@id': `${SITE_URL}/#organization` },
          areaServed: ['United States', 'United Kingdom', 'Singapore', 'Hong Kong'].map((name) => ({ '@type': 'Country', name })),
        }}
      />
      <JsonLd data={breadcrumbs([{ name: 'Home', path: '' }, { name: 'Incorporation', path: '/incorporation' }], `${SITE_URL}/incorporation#breadcrumb`)} />
      <Hero
        headline="Fast and easy"
        highlightedText="company incorporation worldwide"
        description="Register your company in Singapore, USA, UK, or Hong Kong in just a few steps. Get a registered address, bank account, and all the compliance support you need from day one."
        primaryCTA={{ label: 'Get Started', href: '/contact' }}
        secondaryCTA={{ label: 'See Pricing', href: '/incorporation/price' }}
      />

      <FeatureSection
        headline="Everything you need to start your business"
        description="We handle the paperwork so you can focus on building your business."
        features={[
          {
            title: 'Online Registration',
            description: 'Complete your company registration entirely online. No need to visit any government offices.',
            icon: <FormIcon size={22} />,
          },
          {
            title: 'Registered Address',
            description: 'Get a local registered address in your chosen jurisdiction included with your incorporation package.',
            icon: <MapPinIcon size={22} />,
          },
          {
            title: 'Bank Account Opening',
            description: 'We help you open a corporate bank account with our partner banks quickly and easily.',
            icon: <BankIcon size={22} />,
          },
          {
            title: 'Regulatory Compliance',
            description: 'All filings and compliance requirements handled by our expert team in each jurisdiction.',
            icon: <ShieldCheckIcon size={22} />,
          },
          {
            title: 'Company Secretary',
            description: 'Mandatory company secretary service included for your first year.',
            icon: <TieIcon size={22} />,
          },
          {
            title: 'Expert Support',
            description: 'Dedicated support team to guide you through every step of the process.',
            icon: <ChatIcon size={22} />,
          },
        ]}
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
            How it works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Fill in your details', description: 'Complete our simple online form with your company and personal details.' },
              { step: '2', title: 'We prepare documents', description: 'Our team prepares all necessary incorporation documents for you.' },
              { step: '3', title: 'Government registration', description: 'We submit your application to the relevant authority and handle the registration.' },
              { step: '4', title: 'You\'re ready to go', description: 'Receive your incorporation certificate and start doing business.' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialSection />
      <CTABanner
        headline="Incorporate your company today"
        description="Join thousands of entrepreneurs who chose StateWisePro for their company incorporation across Singapore, USA, UK, and Hong Kong."
      />
    </>
  );
}
