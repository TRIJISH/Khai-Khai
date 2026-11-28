import React from 'react';
import { PALACE_IMAGES } from '../data/palaceData';
import { AlponaDivider, PalaceImage } from './AlponaMotifs';

export type JaminiArtworkVariant = 'pujarinis' | 'baul' | 'bankura-horse';

interface JaminiRoySvgCanvasProps {
  variant: JaminiArtworkVariant;
  className?: string;
}

/**
 * Hand-crafted folk-modernist SVG paintings inspired by Bengal's Kalighat & Jamini Roy tempera tradition,
 * strictly rendered in the 5-color KHAI KHAI palette: #8E2025, #C89B36, #F5EBD7, #FFFFFF, #171412.
 */
export function JaminiRoySvgCanvas({ variant, className = '' }: JaminiRoySvgCanvasProps) {
  if (variant === 'pujarinis') {
    return (
      <svg
        viewBox="0 0 360 460"
        className={`w-full h-full bg-[#F5EBD7] ${className}`}
        role="img"
        aria-label="Three Pujarinis — Bengali folk-modernist tempera painting in royal red, yellow ochre, and black"
      >
        {/* Hand-woven canvas ground & Kalighat border */}
        <rect x="0" y="0" width="360" height="460" fill="#F5EBD7" />
        <rect x="14" y="14" width="332" height="432" fill="none" stroke="#8E2025" strokeWidth="6" />
        <rect x="24" y="24" width="312" height="412" fill="none" stroke="#171412" strokeWidth="2.5" />

        {/* Corner Alpona scallops */}
        <path d="M24 62 Q62 62 62 24" fill="none" stroke="#C89B36" strokeWidth="3" />
        <path d="M336 62 Q298 62 298 24" fill="none" stroke="#C89B36" strokeWidth="3" />
        <path d="M24 398 Q62 398 62 436" fill="none" stroke="#C89B36" strokeWidth="3" />
        <path d="M336 398 Q298 398 298 436" fill="none" stroke="#C89B36" strokeWidth="3" />

        {/* Left Figure (Crimson Sari) */}
        <g>
          <path d="M58 388 L74 176 Q94 162 114 176 L124 388 Z" fill="#8E2025" stroke="#171412" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M74 176 L114 235 L70 250 Z" fill="#C89B36" stroke="#171412" strokeWidth="3.5" />
          <circle cx="94" cy="138" r="24" fill="#C89B36" stroke="#171412" strokeWidth="4.5" />
          <circle cx="77" cy="142" r="10" fill="#171412" />
          <path d="M84 134 Q96 126 108 134 Q96 142 84 134 Z" fill="#FFFFFF" stroke="#171412" strokeWidth="2.5" />
          <circle cx="96" cy="134" r="3" fill="#171412" />
          <circle cx="101" cy="125" r="2.5" fill="#8E2025" />
          <path d="M110 212 Q128 214 134 196" fill="none" stroke="#171412" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="136" cy="192" r="6" fill="#FFFFFF" stroke="#171412" strokeWidth="2.5" />
        </g>

        {/* Center Figure (Ivory & Red Border Sari) */}
        <g>
          <path d="M144 388 L158 164 Q180 148 202 164 L214 388 Z" fill="#FFFFFF" stroke="#171412" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M150 350 H208" stroke="#8E2025" strokeWidth="8" />
          <path d="M158 164 L202 226 L154 244 Z" fill="#8E2025" stroke="#171412" strokeWidth="3.5" />
          <circle cx="180" cy="126" r="25" fill="#C89B36" stroke="#171412" strokeWidth="4.5" />
          <circle cx="164" cy="116" r="11" fill="#171412" />
          <path d="M170 122 Q182 114 194 122 Q182 130 170 122 Z" fill="#FFFFFF" stroke="#171412" strokeWidth="2.5" />
          <circle cx="182" cy="122" r="3" fill="#171412" />
          <circle cx="184" cy="112" r="3" fill="#8E2025" />
          <path d="M158 218 L142 200" stroke="#171412" strokeWidth="4.5" strokeLinecap="round" />
        </g>

        {/* Right Figure (Ochre & Black Sari) */}
        <g>
          <path d="M234 388 L246 176 Q268 162 288 176 L300 388 Z" fill="#C89B36" stroke="#171412" strokeWidth="4.5" strokeLinejoin="round" />
          <path d="M240 356 H294" stroke="#171412" strokeWidth="7" />
          <path d="M246 176 L288 232 L242 248 Z" fill="#FFFFFF" stroke="#171412" strokeWidth="3.5" />
          <circle cx="266" cy="138" r="24" fill="#8E2025" stroke="#171412" strokeWidth="4.5" />
          <circle cx="283" cy="142" r="10" fill="#171412" />
          <path d="M252 134 Q264 126 276 134 Q264 142 252 134 Z" fill="#FFFFFF" stroke="#171412" strokeWidth="2.5" />
          <circle cx="264" cy="134" r="3" fill="#171412" />
          <circle cx="261" cy="124" r="2.5" fill="#F5EBD7" />
          <path d="M246 212 Q228 212 222 196" fill="none" stroke="#171412" strokeWidth="4.5" strokeLinecap="round" />
        </g>

        {/* Decorative dots & floor band */}
        <rect x="28" y="388" width="304" height="22" fill="#171412" />
        {[64, 108, 152, 196, 240, 284].map((cx) => (
          <circle key={cx} cx={cx} cy="399" r="4" fill="#C89B36" />
        ))}
      </svg>
    );
  }

  if (variant === 'baul') {
    return (
      <svg
        viewBox="0 0 360 460"
        className={`w-full h-full bg-[#F5EBD7] ${className}`}
        role="img"
        aria-label="Baul Minstrel with Ektara — Bengali folk-modernist painting in saffron ochre, crimson, and black"
      >
        <rect x="0" y="0" width="360" height="460" fill="#F5EBD7" />
        <rect x="14" y="14" width="332" height="432" fill="none" stroke="#C89B36" strokeWidth="6" />
        <rect x="24" y="24" width="312" height="412" fill="none" stroke="#171412" strokeWidth="2.5" />

        {/* Radiant ochre halo behind Baul */}
        <circle cx="176" cy="150" r="88" fill="#C89B36" fillOpacity="0.24" stroke="#8E2025" strokeWidth="2.5" strokeDasharray="6 6" />

        {/* Flowing Alkhalla robe */}
        <path
          d="M110 400 L132 184 Q174 162 218 184 L248 400 Z"
          fill="#C89B36"
          stroke="#171412"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        {/* Crimson sash */}
        <path d="M132 214 L218 260 L224 294 L126 244 Z" fill="#8E2025" stroke="#171412" strokeWidth="4" />
        {/* Head & Topknot */}
        <circle cx="174" cy="136" r="28" fill="#FFFFFF" stroke="#171412" strokeWidth="4.5" />
        <path d="M150 116 Q174 88 198 116 Z" fill="#171412" />
        <circle cx="174" cy="94" r="11" fill="#171412" />
        {/* Expressive almond eyes */}
        <path d="M156 134 Q166 127 174 134 Q166 141 156 134 Z" fill="#FFFFFF" stroke="#171412" strokeWidth="2.2" />
        <circle cx="165" cy="134" r="2.6" fill="#171412" />
        <path d="M178 134 Q188 127 196 134 Q188 141 178 134 Z" fill="#FFFFFF" stroke="#171412" strokeWidth="2.2" />
        <circle cx="187" cy="134" r="2.6" fill="#171412" />
        <path d="M168 150 Q174 156 182 150" fill="none" stroke="#8E2025" strokeWidth="3" strokeLinecap="round" />

        {/* Ektara Instrument */}
        <line x1="256" y1="92" x2="256" y2="274" stroke="#171412" strokeWidth="5.5" strokeLinecap="round" />
        <line x1="266" y1="92" x2="266" y2="274" stroke="#171412" strokeWidth="5.5" strokeLinecap="round" />
        <ellipse cx="261" cy="292" rx="28" ry="34" fill="#8E2025" stroke="#171412" strokeWidth="4.5" />
        <circle cx="261" cy="292" r="10" fill="#F5EBD7" stroke="#171412" strokeWidth="2.5" />
        <line x1="261" y1="92" x2="261" y2="258" stroke="#C89B36" strokeWidth="2" />
        {/* Raised arm holding Ektara */}
        <path d="M214 206 L254 186" stroke="#171412" strokeWidth="5" strokeLinecap="round" />

        {/* Sacred river wave base */}
        <path d="M24 400 Q90 382 156 400 T288 400 L336 400 V436 H24 Z" fill="#8E2025" />
        <circle cx="96" cy="418" r="4" fill="#F5EBD7" />
        <circle cx="180" cy="418" r="4" fill="#F5EBD7" />
        <circle cx="264" cy="418" r="4" fill="#F5EBD7" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 460"
      className={`w-full h-full bg-[#F5EBD7] ${className}`}
      role="img"
      aria-label="Sacred Bankura Horse and Lotus — Bengali folk tempera motif in crimson, ochre, and black"
    >
      <rect x="0" y="0" width="360" height="460" fill="#F5EBD7" />
      <rect x="14" y="14" width="332" height="432" fill="none" stroke="#171412" strokeWidth="5" />
      <rect x="24" y="24" width="312" height="412" fill="none" stroke="#8E2025" strokeWidth="2.5" />

      {/* Upper Lotus Motif */}
      <path d="M180 48 C166 76 164 96 180 116 C196 96 194 76 180 48 Z" fill="#8E2025" stroke="#171412" strokeWidth="3.5" />
      <path d="M180 116 C152 108 134 88 138 64 C156 76 170 94 180 116 Z" fill="#C89B36" stroke="#171412" strokeWidth="3.5" />
      <path d="M180 116 C208 108 226 88 222 64 C204 76 190 94 180 116 Z" fill="#C89B36" stroke="#171412" strokeWidth="3.5" />

      {/* Bankura Terracotta Steed Silhouette */}
      <path
        d="M114 374 L126 266 L94 252 Q84 242 96 228 L128 216 L154 146 L176 124 L194 148 L184 218 L244 218 L266 254 L256 374 L224 374 L226 276 L152 276 L146 374 Z"
        fill="#8E2025"
        stroke="#171412"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {/* Ceremonial Neck & Saddle Markings */}
      <path d="M142 184 L188 188" stroke="#FFFFFF" strokeWidth="4" />
      <path d="M138 202 L186 206" stroke="#C89B36" strokeWidth="5" />
      <rect x="164" y="220" width="66" height="42" fill="#C89B36" stroke="#171412" strokeWidth="3.5" />
      <circle cx="197" cy="241" r="10" fill="#FFFFFF" stroke="#171412" strokeWidth="2.5" />
      <circle cx="166" cy="148" r="5" fill="#FFFFFF" stroke="#171412" strokeWidth="2.5" />
      <circle cx="166" cy="148" r="2" fill="#171412" />

      {/* Plinth & Dots */}
      <rect x="44" y="374" width="272" height="18" fill="#171412" />
      <rect x="56" y="396" width="248" height="10" fill="#C89B36" />
    </svg>
  );
}

interface JaminiRoyGallerySectionProps {
  onSelectArtwork?: (title: string, caption: string, imageSrc?: string, svgVariant?: JaminiArtworkVariant) => void;
}

export function JaminiRoyGallerySection({ onSelectArtwork }: JaminiRoyGallerySectionProps) {
  const curatedPieces: Array<{
    id: string;
    title: string;
    bengaliTitle: string;
    medium: string;
    placement: string;
    description: string;
    imageSrc?: string;
    svgVariant?: JaminiArtworkVariant;
  }> = [
    {
      id: 'jr-panel',
      title: 'Festival of the Padma Lotus',
      bengaliTitle: 'পদ্ম উৎসব',
      medium: 'Natural earth tempera on hand-woven cloth',
      placement: 'First Floor Dining Colonnade',
      description:
        'Flat planes of royal crimson and yellow ochre anchored by confident calligraphic black strokes in the authentic Kalighat-Bankura lineage.',
      imageSrc: PALACE_IMAGES.jaminiRoyArt,
    },
    {
      id: 'jr-pujarinis',
      title: 'Three Pujarinis in Crimson & Ochre',
      bengaliTitle: 'তিন পূজারিণী',
      medium: 'Digital archival study after tempera on pat',
      placement: 'Ground Floor Reception Parlour',
      description:
        'Elongated almond eyes and rhythmic sari borders celebrating the quiet poise of Bengali temple offerings.',
      svgVariant: 'pujarinis',
    },
    {
      id: 'jr-baul',
      title: 'Baul Minstrel with Ektara',
      bengaliTitle: 'বাউল ও একতারা',
      medium: 'Folk-modernist line & pigment study',
      placement: 'Fourth Floor Exclusive Club',
      description:
        'Homage to Bengal’s wandering mystic musicians whose melodies still echo through our Fourth Floor acoustic evenings.',
      svgVariant: 'baul',
    },
    {
      id: 'jr-bankura',
      title: 'Sacred Bankura Steed & Lotus',
      bengaliTitle: 'বাঁকুড়ার ঘোড়া',
      medium: 'Terracotta & mineral ochre composition',
      placement: 'Third Floor Wedding Foyer',
      description:
        'The iconic Bishnupur terracotta silhouette symbolising auspicious protection at the threshold of celebrations.',
      svgVariant: 'bankura-horse',
    },
  ];

  return (
    <section className="py-20 px-6 max-w-6xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-xs uppercase tracking-[0.26em] text-[#8E2025] font-medium mb-3">
          Cultural Heritage &amp; Fine Art
        </p>
        <h2 className="text-3xl md:text-5xl font-serif text-[#171412] leading-tight">
          Jamini Roy Paintings &amp; Courtyard Alpona
        </h2>
        <p className="font-bengali text-lg text-[#8E2025] mt-2">
          যামিনী রায়ের লোকশিল্প ও বাংলার আলপনা ঐতিহ্য
        </p>
        <AlponaDivider />
        <p className="text-base text-[#171412]/80 leading-relaxed">
          Across all five floors, Khai Khai curates folk-modernist works inspired by Jamini Roy alongside daily hand-drawn rice-paste alpona borders—honouring Bengal’s visual soul in lamp-black, crimson, ochre, and ivory.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {curatedPieces.map((piece) => (
          <article
            key={piece.id}
            className="bg-[#FFFFFF] border border-[#C89B36]/60 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
          >
            <div>
              <button
                type="button"
                onClick={() =>
                  onSelectArtwork?.(
                    piece.title,
                    `${piece.medium} — ${piece.placement}. ${piece.description}`,
                    piece.imageSrc,
                    piece.svgVariant
                  )
                }
                className="w-full aspect-[3/4] overflow-hidden bg-[#F5EBD7] border-b border-[#C89B36]/40 block text-left cursor-zoom-in"
                aria-label={`Inspect ${piece.title} in full view`}
              >
                {piece.imageSrc ? (
                  <PalaceImage
                    src={piece.imageSrc}
                    alt={`${piece.title} — ${piece.medium}`}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                ) : (
                  piece.svgVariant && <JaminiRoySvgCanvas variant={piece.svgVariant} />
                )}
              </button>
              <div className="p-5">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#8E2025] mb-1">
                  {piece.placement}
                </p>
                <h3 className="font-serif text-xl text-[#171412] leading-snug">
                  {piece.title}
                </h3>
                <p className="font-bengali text-sm text-[#C89B36] mt-0.5 mb-2">
                  {piece.bengaliTitle}
                </p>
                <p className="text-sm text-[#171412]/75 leading-relaxed">
                  {piece.description}
                </p>
              </div>
            </div>
            <div className="px-5 py-3 border-t border-[#C89B36]/25 text-xs text-[#171412]/65">
              {piece.medium}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
