import React, { useMemo, useState } from 'react';
import {
  GALLERY_ITEMS,
  PALACE_IMAGES,
  type GalleryPhoto,
} from '../data/palaceData';
import { FloorHero } from '../components/FloorHero';
import { AlponaDivider, PalaceImage } from '../components/AlponaMotifs';
import { JaminiRoySvgCanvas } from '../components/JaminiRoyArtworks';
import { LightboxModal, type LightboxItem } from '../components/LightboxModal';
import { usePageTitle } from '../utils/usePageTitle';

type GalleryFilter =
  | 'All'
  | 'Weddings'
  | 'Restaurant & Cuisine'
  | 'Palace & Bar'
  | 'Art & Alpona';

const FILTERS: GalleryFilter[] = [
  'All',
  'Weddings',
  'Restaurant & Cuisine',
  'Palace & Bar',
  'Art & Alpona',
];

export function GalleryPage() {
  usePageTitle(
    'Gallery',
    'Editorial photography of KHAI KHAI: royal Bengali weddings, fine dining kansa thalis, colonial bar, courtyard alpona, and Jamini Roy paintings.'
  );

  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);

  const visibleItems = useMemo<GalleryPhoto[]>(() => {
    if (filter === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === filter);
  }, [filter]);

  return (
    <>
      <FloorHero
        eyebrow="Curated Visual Archive"
        title="Moments Across the Five Floors"
        bengaliTitle="চিত্রশালা — খাই খাই"
        subtitle="Explore wedding mandaps, candlelit dining colonnades, Bengali feasts, colonial bar lounges, courtyard alpona, and Jamini Roy folk-modernist works."
        imageSrc={PALACE_IMAGES.weddingBanquet}
        imageAlt="KHAI KHAI Wedding Banquet and Palace Photography Gallery"
      />

      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-[#8E2025] mb-2">
              Filter Visual Collection
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-[#171412]">
              Palace, Weddings &amp; Folk Art
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Gallery category filter">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={filter === cat}
                className={`px-4 py-2 text-xs uppercase tracking-[0.12em] border transition-colors cursor-pointer whitespace-nowrap ${
                  filter === cat
                    ? 'bg-[#8E2025] text-[#FFFFFF] border-[#C89B36]'
                    : 'bg-[#FFFFFF] text-[#171412] border-[#C89B36]/60 hover:border-[#8E2025]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <AlponaDivider />

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          data-testid="gallery-grid"
        >
          {visibleItems.map((item) => (
            <article
              key={item.id}
              className="bg-[#FFFFFF] border border-[#C89B36]/75 flex flex-col justify-between"
            >
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    title: item.title,
                    caption: `${item.floorTag} — ${item.caption}`,
                    imageSrc: item.src,
                    svgVariant: item.artworkVariant,
                  })
                }
                aria-label={`Open ${item.title} in lightbox`}
                className="w-full aspect-[4/3] overflow-hidden bg-[#171412] border-b border-[#C89B36]/40 cursor-zoom-in block"
              >
                {item.src ? (
                  <PalaceImage
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                ) : (
                  item.artworkVariant && (
                    <div className="w-full h-full bg-[#F5EBD7]">
                      <JaminiRoySvgCanvas variant={item.artworkVariant} />
                    </div>
                  )
                )}
              </button>

              <div className="p-5">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#8E2025] mb-1">
                  {item.floorTag}
                </p>
                <h3 className="font-serif text-xl text-[#171412]">{item.title}</h3>
                <p className="text-sm text-[#171412]/75 mt-2 leading-relaxed">
                  {item.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <LightboxModal item={lightbox} onClose={() => setLightbox(null)} />
    </>
  );
}
