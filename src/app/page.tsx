import type { Metadata } from 'next';
import { pageMeta, SITE_URL } from '@/lib/meta';
import JsonLd, { faqPage } from '@/components/JsonLd';
import Hero from '@/components/Hero';

export const metadata: Metadata = pageMeta('StateWisePro - Hassle-free Incorporation & Accounting Worldwide', 'Start your business with fast online company incorporation. Expert accounting, corporate secretary, and compliance services for businesses in the USA, UK, Singapore & Hong Kong.', '');
import ServiceCard from '@/components/ServiceCard';
import PersonaCard from '@/components/PersonaCard';
import TestimonialSection from '@/components/TestimonialSection';
import CTABanner from '@/components/CTABanner';
import Link from 'next/link';
import {
  LaptopUserIcon,
  BusinessWomanIcon,
  RocketIcon,
  LaptopIcon,
} from '@/components/icons';

const FAQS = [
  {
    q: 'What does StateWisePro do?',
    a: 'We form companies in the USA, UK, Singapore and Hong Kong, then keep them compliant: bookkeeping, tax filings, annual returns and corporate secretary work, handled online by one team.',
  },
  {
    q: 'Can I start a company if I live in another country?',
    a: 'Yes. All four countries allow 100% foreign ownership. Singapore needs at least one locally resident director, which we can provide as a nominee. Hong Kong needs a local company secretary, the UK a UK registered office and a US LLC a registered agent in its state.',
  },
  {
    q: 'Which US state should I form my LLC in?',
    a: 'Form where the business operates. With no US location, most founders compare Wyoming, New Mexico and Delaware. Our LLC guide lists filing fees, yearly costs and due dates for every state.',
  },
  {
    q: 'What happens after my company is formed?',
    a: 'You get your formation documents and tax number, then we track every filing deadline, keep your books and prepare your returns, so nothing is missed in the first year or after.',
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <Hero
        headline="Hassle-free incorporation and"
        highlightedText="expert accounting across the globe"
        primaryCTA={{ label: 'Get Started', href: '/contact' }}
        showRating
        imageSrc="/images/hero-illustration.webp"
        imageAlt="Business team collaborating with charts and technology"
      />

      {/* What We Do */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
            Flexible services for every stage of your business
          </h2>
          <div className="space-y-8">
            <ServiceCard
              title="Start My Business"
              description="Start your business in Singapore, USA, UK, or Hong Kong with fast online company incorporation. Plus, a bank account and registered address from day one."
              imageSrc="/images/service-start-business.webp"
              ctas={[
                { label: 'For locals', href: '/incorporation' },
                { label: 'For foreigners', href: '/incorporation/for-foreigners' },
              ]}
            />
            <ServiceCard
              title="Switch to StateWisePro"
              description="Get expert accounting and corporate secretarial services alongside easy-to-use software and unlimited bookkeeping."
              imageSrc="/images/service-accounting.webp"
              reverse
              ctas={[
                { label: 'Accounting', href: '/accounting' },
                { label: 'Corporate secretary', href: '/secretary' },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Who We Help */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
            For founders ready to ditch the books and do business
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <PersonaCard
              headline="Solo founders who want to reclaim their weekends from financial admin"
              highlightedWord="Solo founders"
              icon={<LaptopUserIcon size={28} />}
              bgColor="bg-beige-light"
            />
            <PersonaCard
              headline="Business owners who know their needs and value quality service"
              highlightedWord="Business owners"
              icon={<BusinessWomanIcon size={28} />}
              bgColor="bg-beige"
            />
            <PersonaCard
              headline="Companies looking to scale their business globally"
              highlightedWord="Companies"
              icon={<RocketIcon size={28} />}
              bgColor="bg-beige-light"
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
            From founding to filing and beyond, we&apos;re with you
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 md:p-10 border border-beige-dark group hover:shadow-lg transition-shadow">
              <div className="w-full h-48 bg-gradient-to-br from-beige-light to-beige rounded-xl mb-6 flex items-center justify-center">
                <div className="w-20 h-20 bg-accent/10 rounded-2xl flex items-center justify-center group-hover:bg-accent/15 transition-colors">
                  <BusinessWomanIcon className="text-accent" size={40} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">
                Accountants That Know Your Business
              </h3>
              <p className="text-muted leading-relaxed mb-6">
                We take a proactive approach to help you make informed financial decisions to grow revenue. Our team helps you pay the right tax, track deadlines and manage filing.
              </p>
              <Link
                href="/accounting"
                className="inline-flex items-center text-accent font-semibold hover:underline"
              >
                Learn more about our accounting services
                <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
            <div className="bg-white rounded-2xl p-8 md:p-10 border border-beige-dark group hover:shadow-lg transition-shadow">
              <div className="w-full h-48 bg-gradient-to-br from-beige-light to-beige rounded-xl mb-6 flex items-center justify-center">
                <div className="w-20 h-20 bg-accent/10 rounded-2xl flex items-center justify-center group-hover:bg-accent/15 transition-colors">
                  <LaptopIcon className="text-accent" size={40} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">
                Smart Software Made for Business Owners
              </h3>
              <p className="text-muted leading-relaxed mb-6">
                Our in-house software helps manage bookkeeping, invoicing and much more. It&apos;s your financial data, all in one place.
              </p>
              <button className="inline-flex items-center text-accent font-semibold hover:underline">
                Watch demo
                <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {/* FAQ */}
      <JsonLd data={faqPage(FAQS, `${SITE_URL}/#faq`)} />
      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-10">Common questions</h2>
          {FAQS.map((f) => (
            <details key={f.q} className="bg-beige rounded-xl p-5 mb-3">
              <summary className="font-semibold text-foreground cursor-pointer">{f.q}</summary>
              <p className="mt-3 text-muted leading-relaxed">{f.a}</p>
            </details>
          ))}
          <p className="mt-6 text-center text-muted">
            Comparing US states? See our <Link href="/llc" className="text-accent underline">LLC cost guide for all 50 states and DC</Link>.
          </p>
        </div>
      </section>

      <TestimonialSection />

      {/* CTA Banner */}
      <CTABanner />
    </>
  );
}
