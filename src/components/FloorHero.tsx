import React from 'react';
import { motion } from 'motion/react';
import { AlponaMandala, PalaceImage } from './AlponaMotifs';

interface FloorHeroProps {
  eyebrow: string;
  title: string;
  bengaliTitle?: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  actions?: React.ReactNode;
  compact?: boolean;
}

export function FloorHero({
  eyebrow,
  title,
  bengaliTitle,
  subtitle,
  imageSrc,
  imageAlt,
  actions,
  compact = true,
}: FloorHeroProps) {
  return (
    <section
      className={`relative w-full overflow-hidden bg-[#171412] text-[#FFFFFF] flex items-end ${
        compact ? 'min-h-[62vh] md:min-h-[68vh]' : 'min-h-[86vh] md:min-h-[92vh]'
      }`}
    >
      <PalaceImage
        src={imageSrc}
        alt={imageAlt}
        loading="eager"
        className="absolute inset-0 w-full h-full object-cover opacity-65"
        fallbackTitle={title}
      />

      {/* Measured contrast scrim for crisp readability across bright chandelier zones */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#171412] via-[#171412]/55 to-[#171412]/35"
        aria-hidden="true"
      />

      {/* Subtle architectural Alpona ornament on right */}
      <div
        className="hidden lg:block absolute right-10 bottom-10 opacity-25 pointer-events-none"
        aria-hidden="true"
      >
        <AlponaMandala size={220} tone="ivory" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-10 py-14 md:py-20"
      >
        <p className="text-xs uppercase tracking-[0.28em] text-[#C89B36] mb-3">
          {eyebrow}
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#FFFFFF] leading-[1.08] max-w-3xl">
          {title}
        </h1>
        {bengaliTitle && (
          <p className="font-bengali text-xl md:text-2xl text-[#C89B36] mt-2">
            {bengaliTitle}
          </p>
        )}
        <p className="text-base md:text-lg text-[#F5EBD7]/90 mt-4 max-w-2xl leading-relaxed">
          {subtitle}
        </p>
        {actions && <div className="mt-7 flex flex-wrap gap-3">{actions}</div>}
      </motion.div>
    </section>
  );
}
