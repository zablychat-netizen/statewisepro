import React from 'react';

interface PersonaCardProps {
  headline: string;
  highlightedWord: string;
  icon?: React.ReactNode;
  bgColor?: string;
}

export default function PersonaCard({ headline, highlightedWord, icon, bgColor = 'bg-beige' }: PersonaCardProps) {
  const parts = headline.split(highlightedWord);
  return (
    <div className={`${bgColor} rounded-2xl p-8 md:p-10 flex flex-col justify-between min-h-[280px] group hover:shadow-lg transition-shadow`}>
      <div>
        {icon && (
          <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-5 text-accent group-hover:bg-accent/15 transition-colors">
            {icon}
          </div>
        )}
        <h3 className="text-xl md:text-2xl font-bold text-foreground leading-snug">
          {parts[0]}
          <span className="text-accent italic">{highlightedWord}</span>
          {parts[1]}
        </h3>
      </div>
    </div>
  );
}
