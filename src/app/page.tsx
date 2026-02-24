import Hero from '@/components/Hero';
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
        secondaryCTA={{ label: 'Schedule a Call', href: '#' }}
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

      {/* Partners */}
      <section className="py-16 md:py-20 bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-5xl font-bold text-accent mb-4">40+</div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Driving innovation through powerful collaboration
          </h2>
          <p className="text-muted mb-8">Trusted by leading companies and partners worldwide</p>
          <div className="flex flex-wrap justify-center gap-8">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-28 h-14 bg-foreground/5 border border-foreground/8 rounded-xl flex items-center justify-center">
                <svg viewBox="0 0 48 32" fill="none" className="w-12 h-8 text-foreground/30">
                  {i === 0 && <><rect x="6" y="12" width="36" height="8" rx="4" fill="currentColor" /><circle cx="12" cy="16" r="6" fill="currentColor" opacity="0.6" /></>}
                  {i === 1 && <><rect x="10" y="8" width="28" height="16" rx="3" fill="currentColor" opacity="0.5" /><rect x="14" y="11" width="20" height="10" rx="2" fill="currentColor" opacity="0.3" /></>}
                  {i === 2 && <><circle cx="18" cy="16" r="8" fill="currentColor" opacity="0.5" /><rect x="26" y="12" width="14" height="8" rx="2" fill="currentColor" opacity="0.4" /></>}
                  {i === 3 && <polygon points="24,6 38,16 24,26 10,16" fill="currentColor" opacity="0.4" />}
                  {i === 4 && <><rect x="8" y="10" width="14" height="12" rx="2" fill="currentColor" opacity="0.5" /><rect x="26" y="10" width="14" height="12" rx="2" fill="currentColor" opacity="0.3" /></>}
                  {i === 5 && <><circle cx="16" cy="16" r="6" fill="currentColor" opacity="0.4" /><circle cx="28" cy="16" r="6" fill="currentColor" opacity="0.5" /><circle cx="22" cy="10" r="6" fill="currentColor" opacity="0.3" /></>}
                </svg>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <CTABanner />
    </>
  );
}
