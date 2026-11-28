import React, { useState } from 'react';

interface AlponaDividerProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function AlponaDivider({ variant = 'light', className = '' }: AlponaDividerProps) {
  const strokeColor = variant === 'dark' ? '#C89B36' : '#8E2025';
  const accentColor = '#C89B36';

  return (
    <div
      className={`flex items-center justify-center gap-4 my-6 select-none ${className}`}
      aria-hidden="true"
    >
      <div className="h-px flex-1 max-w-[140px] bg-[#C89B36]/50" />
      <svg
        width="132"
        height="34"
        viewBox="0 0 132 34"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left Alpona lotus vine */}
        <path
          d="M4 17C14 9 24 9 34 17C24 25 14 25 4 17Z"
          stroke={accentColor}
          strokeWidth="1.2"
        />
        <path
          d="M34 17C40 12 46 12 50 17C46 22 40 22 34 17Z"
          stroke={strokeColor}
          strokeWidth="1.2"
        />
        <circle cx="19" cy="17" r="2.2" fill={accentColor} />
        {/* Central Sacred Padma (Lotus) */}
        <path
          d="M66 4C62 11 60 17 66 24C72 17 70 11 66 4Z"
          stroke={strokeColor}
          strokeWidth="1.4"
          fill={accentColor}
          fillOpacity="0.22"
        />
        <path
          d="M66 24C57 22 52 16 54 9C59 12 63 17 66 24Z"
          stroke={accentColor}
          strokeWidth="1.2"
        />
        <path
          d="M66 24C75 22 80 16 78 9C73 12 69 17 66 24Z"
          stroke={accentColor}
          strokeWidth="1.2"
        />
        <path d="M56 29H76" stroke={strokeColor} strokeWidth="1.1" />
        <circle cx="66" cy="29" r="2" fill={strokeColor} />
        {/* Right Alpona lotus vine */}
        <path
          d="M98 17C108 9 118 9 128 17C118 25 108 25 98 17Z"
          stroke={accentColor}
          strokeWidth="1.2"
        />
        <path
          d="M82 17C86 12 92 12 98 17C92 22 86 22 82 17Z"
          stroke={strokeColor}
          strokeWidth="1.2"
        />
        <circle cx="113" cy="17" r="2.2" fill={accentColor} />
      </svg>
      <div className="h-px flex-1 max-w-[140px] bg-[#C89B36]/50" />
    </div>
  );
}

interface AlponaMandalaProps {
  size?: number;
  tone?: 'ivory' | 'ochre' | 'red';
  className?: string;
}

export function AlponaMandala({
  size = 240,
  tone = 'ochre',
  className = '',
}: AlponaMandalaProps) {
  const stroke =
    tone === 'ivory' ? '#F5EBD7' : tone === 'red' ? '#8E2025' : '#C89B36';
  const secondary = tone === 'ivory' ? '#C89B36' : '#8E2025';
  const petals = Array.from({ length: 12 }, (_, idx) => idx * 30);
  const outerPetals = Array.from({ length: 16 }, (_, idx) => idx * 22.5);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="120" cy="120" r="112" stroke={stroke} strokeWidth="1.2" strokeDasharray="4 4" />
      <circle cx="120" cy="120" r="102" stroke={stroke} strokeWidth="1.5" />
      <circle cx="120" cy="120" r="70" stroke={secondary} strokeWidth="1.1" />
      <circle cx="120" cy="120" r="36" stroke={stroke} strokeWidth="1.4" />
      <circle cx="120" cy="120" r="12" stroke={secondary} strokeWidth="1.5" fill={stroke} fillOpacity="0.18" />

      {outerPetals.map((deg) => (
        <g key={`outer-${deg}`} transform={`rotate(${deg} 120 120)`}>
          <path
            d="M120 18C127 28 128 40 120 50C112 40 113 28 120 18Z"
            stroke={stroke}
            strokeWidth="1.2"
          />
          <circle cx="120" cy="12" r="2" fill={secondary} />
        </g>
      ))}

      {petals.map((deg) => (
        <g key={`inner-${deg}`} transform={`rotate(${deg} 120 120)`}>
          <path
            d="M120 50C128 60 128 74 120 84C112 74 112 60 120 50Z"
            stroke={secondary}
            strokeWidth="1.2"
            fill={stroke}
            fillOpacity="0.1"
          />
          <path
            d="M120 84C124 90 124 98 120 104C116 98 116 90 120 84Z"
            stroke={stroke}
            strokeWidth="1"
          />
        </g>
      ))}
    </svg>
  );
}

interface PalaceImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function PalaceImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle = 'KHAI KHAI Palace Archive',
}: PalaceImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#171412] border border-[#C89B36]/40 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <AlponaMandala size={76} tone="ochre" className="mb-3 opacity-80" />
        <p className="font-serif text-sm text-[#F5EBD7] tracking-wide">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
