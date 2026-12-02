import type { Metadata } from 'next';
import { pageMeta } from '@/lib/meta';
import CTABanner from '@/components/CTABanner';
import { STATS } from '@/lib/constants';
import { HeartIcon, SparkleIcon, ShieldIcon } from '@/components/icons';
import Image from 'next/image';

export const metadata: Metadata = pageMeta('About Us', 'Learn about StateWisePro - the team behind hassle-free incorporation, accounting and compliance for businesses in the USA, UK, Singapore and Hong Kong.', '/about');

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-beige-light py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              We make business <span className="text-accent italic">admin simple</span>
            </h1>
            <p className="text-lg md:text-xl text-muted leading-relaxed">
              StateWisePro is an online company incorporation, accounting and corporate secretary service for founders in the USA, UK, Singapore and Hong Kong. Founded in 2024, we pair expert accountants with smart software so you can focus on building your business.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              ...STATS,
              { value: '4', label: 'countries worldwide' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">{stat.value}</div>
                <p className="text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Our story</h2>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>
                  StateWisePro was born out of frustration. Our founders experienced firsthand how painful business admin could be: mountains of paperwork, confusing regulations, and hours wasted on compliance.
                </p>
                <p>
                  We set out to build something better. By combining qualified accountants with proprietary technology, we created a service that handles the boring but essential parts of running a business.
                </p>
                <p>
                  Today, we serve businesses across Singapore, Hong Kong, the UK, and the USA. Our mission remains the same: free entrepreneurs to focus on growth, not paperwork.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-beige-light to-beige rounded-2xl h-80 flex items-center justify-center overflow-hidden">
              <Image
                src="/images/about-story.webp"
                alt="StateWisePro global office"
                width={400}
                height={320}
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground text-center mb-12">Our values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Customer First',
                description: 'Every decision we make starts with our customers. We build for the people who use our services every day.',
                icon: <HeartIcon size={24} />,
              },
              {
                title: 'Simplicity',
                description: 'Business admin is complex enough. We work hard to make our services and software as simple as possible.',
                icon: <SparkleIcon size={24} />,
              },
              {
                title: 'Reliability',
                description: 'Deadlines matter. Our clients trust us to file on time, every time, and we take that responsibility seriously.',
                icon: <ShieldIcon size={24} />,
              },
            ].map((value) => (
              <div key={value.title} className="bg-white rounded-2xl p-8 group hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4 text-accent group-hover:bg-accent/15 transition-colors">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">Where we operate</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { flag: '🇸🇬', country: 'Singapore', label: 'Headquarters' },
              { flag: '🇭🇰', country: 'Hong Kong', label: 'Asia Pacific' },
              { flag: '🇬🇧', country: 'United Kingdom', label: 'Europe' },
              { flag: '🇺🇸', country: 'United States', label: 'Americas' },
            ].map((office) => (
              <div key={office.country} className="bg-beige-light rounded-2xl p-6 hover:shadow-md transition-shadow">
                <span className="text-5xl mb-3 block">{office.flag}</span>
                <h3 className="text-lg font-bold text-foreground">{office.country}</h3>
                <p className="text-sm text-muted">{office.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        headline="Join businesses in four countries"
        description="See why entrepreneurs choose StateWisePro for their business admin."
      />
    </>
  );
}
