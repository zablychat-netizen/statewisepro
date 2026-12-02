import Link from 'next/link';
import Image from 'next/image';
import React from 'react';

interface HeroProps {
  headline: string;
  highlightedText?: string;
  description?: string;
  primaryCTA?: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
  showRating?: boolean;
  imageSrc?: string;
  imageAlt?: string;
}

export default function Hero({
  headline,
  highlightedText,
  description,
  primaryCTA = { label: 'Get Started', href: '/contact' },
  secondaryCTA,
  showRating = false,
  imageSrc,
  imageAlt = 'Hero illustration',
}: HeroProps) {
  return (
    <section className="relative bg-beige-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
        <div className={`${imageSrc ? 'grid grid-cols-1 lg:grid-cols-2 gap-12 items-center' : ''}`}>
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              {headline}{' '}
              {highlightedText && (
                <span className="text-accent italic">{highlightedText}</span>
              )}
            </h1>
            {description && (
              <p className="mt-6 text-lg md:text-xl text-muted leading-relaxed max-w-2xl">
                {description}
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={primaryCTA.href}
                className="inline-flex items-center px-8 py-3.5 text-base font-semibold text-white bg-accent hover:bg-accent-hover rounded-full transition-colors shadow-lg shadow-accent/25"
              >
                {primaryCTA.label}
              </Link>
              {secondaryCTA && (
                <Link
                  href={secondaryCTA.href}
                  className="inline-flex items-center px-8 py-3.5 text-base font-semibold text-foreground bg-white hover:bg-beige rounded-full transition-colors border border-beige-dark"
                >
                  {secondaryCTA.label}
                </Link>
              )}
            </div>
          </div>
          {imageSrc && (
            <div className="hidden lg:flex items-center justify-center">
              <Image
                src={imageSrc}
                alt={imageAlt}
                width={500}
                height={500}
                className="w-full h-auto max-w-md rounded-2xl"
                priority
              />
            </div>
          )}
        </div>
      </div>
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-beige to-transparent opacity-50 hidden lg:block pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-8 right-1/4 w-32 h-32 bg-accent/5 rounded-full blur-2xl pointer-events-none" />
    </section>
  );
}
