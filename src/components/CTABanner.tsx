import Link from 'next/link';

interface CTABannerProps {
  headline?: string;
  description?: string;
  primaryCTA?: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
  variant?: 'accent' | 'dark' | 'beige';
}

export default function CTABanner({
  headline = 'Ready to get started?',
  description = 'Join 27,000+ businesses that trust StateWisePro with their incorporation, accounting, and compliance needs.',
  primaryCTA = { label: 'Get Started', href: '#' },
  secondaryCTA = { label: 'Schedule a Call', href: '#' },
  variant = 'accent',
}: CTABannerProps) {
  const bgClasses = {
    accent: 'bg-accent text-white',
    dark: 'bg-foreground text-white',
    beige: 'bg-beige text-foreground',
  };

  return (
    <section className={`${bgClasses[variant]} py-16 md:py-20`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{headline}</h2>
        <p className={`text-lg mb-8 ${variant === 'beige' ? 'text-muted' : 'opacity-90'}`}>
          {description}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href={primaryCTA.href}
            className={`inline-flex items-center px-8 py-3.5 text-base font-semibold rounded-full transition-colors ${variant === 'accent'
                ? 'bg-white text-accent hover:bg-beige'
                : variant === 'dark'
                  ? 'bg-accent text-white hover:bg-accent-hover'
                  : 'bg-accent text-white hover:bg-accent-hover'
              }`}
          >
            {primaryCTA.label}
          </Link>
          {secondaryCTA && (
            <Link
              href={secondaryCTA.href}
              className={`inline-flex items-center px-8 py-3.5 text-base font-semibold rounded-full transition-colors border ${variant === 'accent'
                  ? 'border-white/30 text-white hover:bg-white/10'
                  : variant === 'dark'
                    ? 'border-white/30 text-white hover:bg-white/10'
                    : 'border-foreground/20 text-foreground hover:bg-beige-dark'
                }`}
            >
              {secondaryCTA.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
