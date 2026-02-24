import Link from 'next/link';
import Image from 'next/image';
import React from 'react';

interface ServiceCardProps {
  title: string;
  description: string;
  ctas: { label: string; href: string }[];
  illustration?: React.ReactNode;
  imageSrc?: string;
  reverse?: boolean;
}

export default function ServiceCard({ title, description, ctas, illustration, imageSrc, reverse = false }: ServiceCardProps) {
  return (
    <div className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 items-center bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-beige-dark`}>
      {/* Image / Illustration */}
      <div className="flex-shrink-0 w-full md:w-80 h-56 bg-gradient-to-br from-beige-light to-beige rounded-xl flex items-center justify-center overflow-hidden">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={title}
            width={320}
            height={224}
            className="w-full h-full object-cover rounded-xl"
          />
        ) : illustration ? (
          <div className="w-full h-full flex items-center justify-center p-4">
            {illustration}
          </div>
        ) : null}
      </div>

      {/* Content */}
      <div className="flex-1">
        <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">{title}</h3>
        <p className="text-muted text-lg leading-relaxed mb-6">{description}</p>
        <div className="flex flex-wrap gap-3">
          {ctas.map((cta, i) => (
            <Link
              key={cta.label}
              href={cta.href}
              className={`inline-flex items-center px-6 py-2.5 text-sm font-semibold rounded-full transition-colors ${i === 0
                  ? 'text-white bg-accent hover:bg-accent-hover'
                  : 'text-accent bg-accent/10 hover:bg-accent/20'
                }`}
            >
              {cta.label}
              <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
