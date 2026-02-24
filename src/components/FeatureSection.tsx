import Link from 'next/link';
import React from 'react';

interface Feature {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

interface FeatureSectionProps {
  headline: string;
  description?: string;
  features: Feature[];
  cta?: { label: string; href: string };
  columns?: 2 | 3 | 4;
  background?: 'white' | 'beige' | 'beige-light';
}

export default function FeatureSection({
  headline,
  description,
  features,
  cta,
  columns = 3,
  background = 'white',
}: FeatureSectionProps) {
  const bgClasses = {
    white: 'bg-white',
    beige: 'bg-beige',
    'beige-light': 'bg-beige-light',
  };

  const gridClasses = {
    2: 'md:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <section className={`py-16 md:py-24 ${bgClasses[background]}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{headline}</h2>
          {description && (
            <p className="text-lg text-muted max-w-2xl mx-auto">{description}</p>
          )}
        </div>
        <div className={`grid grid-cols-1 ${gridClasses[columns]} gap-8`}>
          {features.map((feature) => (
            <div key={feature.title} className="bg-white rounded-2xl p-8 border border-beige-dark hover:shadow-md transition-shadow">
              {feature.icon && (
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4 text-accent">
                  {feature.icon}
                </div>
              )}
              <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
        {cta && (
          <div className="text-center mt-12">
            <Link
              href={cta.href}
              className="inline-flex items-center px-8 py-3.5 text-base font-semibold text-white bg-accent hover:bg-accent-hover rounded-full transition-colors"
            >
              {cta.label}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
