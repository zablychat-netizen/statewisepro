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
  primaryCTA = { label: 'Get Started', href: '#' },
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
            {showRating && (
              <div className="mt-8 flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${i < 4 ? 'text-star' : 'text-beige-dark'}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm font-medium text-foreground">4.2</span>
                <span className="text-sm text-muted">from 1,012 Google reviews</span>
              </div>
            )}
          </div>
          {imageSrc && (
            <div className="hidden lg:flex items-center justify-center">
              <Image
                src={imageSrc}
                alt={imageAlt}
                width={500}
                height={400}
                className="w-full max-w-md rounded-2xl"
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
