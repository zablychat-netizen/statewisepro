import Link from 'next/link';

interface PricingTier {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  cta: { label: string; href: string };
  highlighted?: boolean;
}

interface PricingTableProps {
  headline?: string;
  description?: string;
  tiers: PricingTier[];
}

export default function PricingTable({ headline, description, tiers }: PricingTableProps) {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {headline && (
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{headline}</h2>
            {description && <p className="text-lg text-muted max-w-2xl mx-auto">{description}</p>}
          </div>
        )}
        <div className={`grid grid-cols-1 ${tiers.length === 2 ? 'md:grid-cols-2 max-w-4xl' : 'md:grid-cols-3'} gap-8 mx-auto`}>
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-2xl p-8 ${
                tier.highlighted
                  ? 'bg-accent text-white shadow-xl shadow-accent/20 scale-105'
                  : 'bg-white border border-beige-dark'
              }`}
            >
              {tier.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-star text-foreground text-xs font-bold rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className={`text-xl font-bold mb-2 ${tier.highlighted ? '' : 'text-foreground'}`}>
                {tier.name}
              </h3>
              <p className={`text-sm mb-4 ${tier.highlighted ? 'opacity-80' : 'text-muted'}`}>
                {tier.description}
              </p>
              <div className="mb-6">
                <span className="text-4xl font-bold">{tier.price}</span>
                {tier.period && (
                  <span className={`text-sm ${tier.highlighted ? 'opacity-70' : 'text-muted'}`}>
                    /{tier.period}
                  </span>
                )}
              </div>
              <ul className="space-y-3 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <svg
                      className={`w-5 h-5 flex-shrink-0 ${tier.highlighted ? 'text-white' : 'text-green'}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={tier.cta.href}
                className={`block text-center px-6 py-3 font-semibold rounded-full transition-colors ${
                  tier.highlighted
                    ? 'bg-white text-accent hover:bg-beige'
                    : 'bg-accent text-white hover:bg-accent-hover'
                }`}
              >
                {tier.cta.label}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
