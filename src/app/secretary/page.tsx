import type { Metadata } from 'next';
import { pageMeta, SITE_URL } from '@/lib/meta';
import JsonLd, { breadcrumbs } from '@/components/JsonLd';
import Hero from '@/components/Hero';
import FeatureSection from '@/components/FeatureSection';
import CTABanner from '@/components/CTABanner';
import { ClipboardIcon, CalendarIcon, UsersIcon, MapPinIcon, BookOpenIcon, ClockIcon } from '@/components/icons';

export const metadata: Metadata = pageMeta('Company Secretary Services', 'Reliable corporate secretary services for your company. Stay compliant with local regulations.', '/secretary');

export default function SecretaryPage() {
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          '@id': `${SITE_URL}/secretary#service`,
          name: 'Corporate secretary services',
          serviceType: 'Corporate secretary',
          url: `${SITE_URL}/secretary`,
          provider: { '@id': `${SITE_URL}/#organization` },
          areaServed: ['United States', 'United Kingdom', 'Singapore', 'Hong Kong'].map((name) => ({ '@type': 'Country', name })),
        }}
      />
      <JsonLd data={breadcrumbs([{ name: 'Home', path: '' }, { name: 'Corporate secretary', path: '/secretary' }], `${SITE_URL}/secretary#breadcrumb`)} />
      <Hero
        headline="Corporate secretary services"
        highlightedText="you can rely on"
        description="Companies in many jurisdictions must appoint a qualified company secretary. We handle all your statutory compliance so you stay on the right side of local regulations."
        primaryCTA={{ label: 'Get Started', href: '/contact' }}
      />

      <FeatureSection
        headline="What our secretary service covers"
        features={[
          {
            title: 'Annual Returns',
            description: 'We prepare and file your annual returns with the relevant authority on time, every time.',
            icon: <ClipboardIcon size={22} />,
          },
          {
            title: 'AGM Organisation',
            description: 'We help organise your Annual General Meeting and prepare all required resolutions.',
            icon: <CalendarIcon size={22} />,
          },
          {
            title: 'Director Changes',
            description: 'Filing of any changes in directors, shareholders, or company details with the relevant authorities.',
            icon: <UsersIcon size={22} />,
          },
          {
            title: 'Registered Address',
            description: 'Use our office as your company registered address in your chosen jurisdiction.',
            icon: <MapPinIcon size={22} />,
          },
          {
            title: 'Statutory Registers',
            description: 'Maintenance of all statutory registers and minute books.',
            icon: <BookOpenIcon size={22} />,
          },
          {
            title: 'Compliance Calendar',
            description: 'Never miss a filing deadline with our proactive compliance reminders.',
            icon: <ClockIcon size={22} />,
          },
        ]}
      />

      <section className="py-16 md:py-24 bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Why is a company secretary mandatory?
            </h2>
            <p className="text-lg text-muted leading-relaxed mb-8">
              Under the local Companies Act in many jurisdictions, all companies must appoint a qualified company secretary. The secretary ensures your company meets all statutory filing requirements and maintains proper corporate governance.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { stat: '6 months', label: 'Deadline to appoint after incorporation' },
                { stat: '100%', label: 'On-time filing rate for our clients' },
                { stat: '24/7', label: 'Access to your compliance dashboard' },
              ].map((item) => (
                <div key={item.label} className="bg-white rounded-xl p-6">
                  <div className="text-2xl font-bold text-accent mb-1">{item.stat}</div>
                  <p className="text-sm text-muted">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        headline="Stay compliant with StateWisePro"
        description="Let our experienced corporate secretaries handle your compliance needs."
        variant="dark"
      />
    </>
  );
}
