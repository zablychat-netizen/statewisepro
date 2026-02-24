import type { Metadata } from 'next';
import Hero from '@/components/Hero';

export const metadata: Metadata = {
  title: 'StateWisePro - Hassle-free Incorporation & Accounting Worldwide',
  description: 'Start your business with fast online company incorporation. Expert accounting, corporate secretary, and compliance services for businesses in the USA, UK, Singapore & Hong Kong.',
  alternates: { canonical: 'https://statewisepro.com' },
};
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

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <Hero
        headline="Hassle-free incorporation and"
        highlightedText="expert accounting across the globe"
        primaryCTA={{ label: 'Get Started', href: '#' }}
        showRating
        imageSrc="/images/hero-illustration.png"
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
              imageSrc="/images/service-start-business.png"
              ctas={[
                { label: 'For locals', href: '/incorporation' },
                { label: 'For foreigners', href: '/incorporation/for-foreigners' },
              ]}
            />
            <ServiceCard
              title="Switch to StateWisePro"
              description="Get expert accounting and corporate secretarial services alongside easy-to-use software and unlimited bookkeeping."
              imageSrc="/images/service-accounting.png"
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
                Learn more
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
      <TestimonialSection />

      {/* CTA Banner */}
      <CTABanner />
    </>
  );
}
